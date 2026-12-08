const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const appSource = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const serverSource = fs.readFileSync(path.join(root, 'server/server.js'), 'utf8');
const workerSource = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');

function parserSandbox(source, endMarker) {
  const start = source.indexOf('function normalizeGradeToken');
  const end = source.indexOf(endMarker, start);
  assert.ok(start >= 0 && end > start, 'parser source must exist');
  const sandbox = {};
  vm.runInNewContext(source.slice(start, end) +
    '\nthis.parseKhsText = parseKhsText;', sandbox);
  return sandbox;
}

for (const [label, source, endMarker] of [
  ['frontend', appSource, 'async function extractPdfPageText'],
  ['backend', serverSource, 'function summarizeStudent']
]) {
  const parser = parserSandbox(source, endMarker);
  const detected = parser.parseKhsText([
    'Pemrograman Web 3 SKS',
    'Pemrograman Web 3 F',
    '1 03045011 Pancasila 2 A 4,00 8,00',
    'Kalkulus I 3 3.75 A-',
    'Algoritma dan Struktur Data 3 D'
  ].join('\n'));
  assert.equal(detected.length, 3, label + ': rows without a valid standalone grade must be ignored');
  assert.deepEqual(JSON.parse(JSON.stringify(detected.map(row => [row.name, row.sks, row.g]))), [
    ['Pancasila', 2, 'A'],
    ['Kalkulus I', 3, 'A-'],
    ['Algoritma dan Struktur Data', 3, 'D']
  ], label + ': course codes and quality points must not pollute course names');
}

{
  const summaryStart = serverSource.indexOf('function summarizeStudent(student)');
  const summaryEnd = serverSource.indexOf('\nfunction normalizeAcademicKey', summaryStart);
  const keyStart = summaryEnd + 1;
  const keyEnd = serverSource.indexOf('\nfunction calculateGraduationAnalysis', keyStart);
  assert.ok(summaryStart >= 0 && summaryEnd > summaryStart && keyEnd > keyStart);
  const sandbox = {};
  vm.runInNewContext(
    serverSource.slice(keyStart, keyEnd) + '\n' + serverSource.slice(summaryStart, summaryEnd) +
    '\nthis.summarizeStudent = summarizeStudent;',
    sandbox
  );
  const result = sandbox.summarizeStudent({
    khs: { semesters: [
      { semester: 1, courses: [{ name: 'Pemrograman Web', code: 'IF101', sks: 3, grade: 'D' }] },
      { semester: 2, courses: [{ name: 'Pemrograman Web', code: 'IF101', sks: 3, grade: 'A' }] }
    ] }
  });
  assert.equal(result.totalSks, 6, 'attempted credits remain visible');
  assert.equal(result.gpaSks, 3, 'GPA credits count a repeated course once');
  assert.equal(result.ipk, 4, 'GPA uses the best repeated-course grade');
  assert.equal(result.risky.length, 0, 'best passing grade removes the course from the risk list');
}


{
  const calcStart=appSource.indexOf('const sem=s=>');
  const calcEnd=appSource.indexOf('// ---------- util UI ----------',calcStart);
  assert.ok(calcStart>=0&&calcEnd>calcStart,'frontend calculation block must exist');
  const semesters=Array.from({length:3},(_,semesterIndex)=>({
    n:semesterIndex+1,
    c:Array.from({length:4},(_,courseIndex)=>({
      name:'Course '+(semesterIndex*4+courseIndex+1),sks:5,g:['A','B+','B'][semesterIndex],t:'W'
    }))
  }));
  const sandbox={
    G:{'A+':4,A:4,'A-':3.75,'B+':3.25,B:3,'B-':2.75,'C+':2.25,C:2,'C-':1.75,D:1,E:0},
    st:{sems:semesters},
    CFG:{total:144,maxSem:14,minIpk:2},
    USER:{angkatan:2024},
    normalizeCourseKey:value=>String(value||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim(),
    semesters:()=>semesters,
    latestSem:()=>3,
    academicTermForSemester:(n,cohort)=>'Semester '+n+' · '+(n%2?'Ganjil':'Genap')+' '+(cohort+Math.floor((n-1)/2))+'/'+(cohort+Math.floor((n-1)/2)+1)
  };
  vm.runInNewContext(appSource.slice(calcStart,calcEnd)+'\nthis.project=project;this.endOf=endOf;',sandbox);
  const projection=sandbox.project(20,3.5,false);
  assert.equal(projection.semLeft,7,'the three-semester / 60-SKS case should estimate Semester 7');
  assert.equal(projection.onTime,true,'the projection should agree with the on-time label');
  assert.ok(projection.pOn>0,'on-time probability must not be zero when the projection finishes by Semester 8');
  assert.ok(projection.pMax>=projection.pOn,'the maximum-study-bound probability cannot be lower than the on-time probability');
  assert.equal(sandbox.endOf(7,2024),'Januari 2028');
  assert.equal(sandbox.endOf(8,2024),'Juli 2028');
  assert.equal(sandbox.endOf(8,null),'Tahun angkatan belum diisi');
}

assert.match(appSource, /const bestCourseAttempts/);
assert.match(appSource, /onTimeLimit=Math\.min\(8/);
assert.match(appSource, /const endOf=\(n,angkatan=USER\?\.angkatan\)/);
assert.match(appSource, /sanitizeChatHTML\(m\.h\)/);
assert.match(serverSource, /app\.post\(['"]\/api\/khs\/parse['"],\s*authRequired/);
assert.match(serverSource, /finally\s*\{\s*if\(req\.file\?\.path\)/);
assert.match(serverSource, /exp:\s*now\s*\+\s*60\s*\*\s*60\s*\*\s*8/);
assert.match(appSource, /sessionStorage\.setItem\('ceklulus_token'/);
assert.match(workerSource, /ceklulus-v11/);
assert.match(workerSource, /fetch\(request\)/);
console.log('Academic regression tests passed: frontend/backend parser, repeated-course GPA, security and cache guards.');
