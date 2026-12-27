const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const appSource = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const serverSource = fs.readFileSync(path.join(root, 'server/server.js'), 'utf8');
const workerSource = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');

const khsParser = require('../shared/khs-parser');
{
  const detected = khsParser.parseKhsText([
    'Pemrograman Web 3 SKS',
    'Pemrograman Web 3 F',
    '1 03045011 Pancasila 2 A 4,00 8,00',
    'Kalkulus I 3 3.75 A-',
    'Algoritma dan Struktur Data 3 D'
  ].join('\n'));
  assert.equal(detected.length, 3, 'rows without a valid standalone grade must be ignored');
  assert.deepEqual(detected.map(row => [row.name, row.sks, row.g]), [
    ['Pancasila', 2, 'A'],
    ['Kalkulus I', 3, 'A-'],
    ['Algoritma dan Struktur Data', 3, 'D']
  ], 'course codes and quality points must not pollute course names');
  assert.equal(khsParser.normalizeGradeToken('c plus'), 'C+');
  assert.equal(khsParser.normalizeGradeToken('F'), null);
}
assert.match(appSource, /window\.CekLulusKhsParser/);
assert.match(serverSource, /require\(['"]\.\.\/shared\/khs-parser['"]\)/);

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
assert.match(serverSource, /expiresAt\s*=\s*Date\.now\(\)\s*\+\s*60\s*\*\s*60\s*\*\s*8\s*\*\s*1000/);
assert.match(serverSource, /exp:\s*Math\.floor\(expiresAt\s*\/\s*1000\)/);
assert.match(serverSource, /auth_sessions/);
assert.match(serverSource, /auth_rate_limits/);
assert.match(appSource, /sessionStorage\.setItem\('ceklulus_token'/);
assert.match(workerSource, /ceklulus-v11/);
assert.match(workerSource, /fetch\(request\)/);
console.log('Academic regression tests passed: frontend/backend parser, repeated-course GPA, security and cache guards.');

{
  const start=appSource.indexOf('function parseTermTranscript');
  const end=appSource.indexOf('function parseKhsSemesterText',start);
  const read=vm.runInNewContext(appSource.slice(start,end)+';parseTermTranscript',{normalizeGradeToken:khsParser.normalizeGradeToken});
  const parsed=read([
    'NO MATAKULIAH SKS NILAI',
    '2021/2022 Gasal 1 01010101 Mata Kuliah A 3 B',
    '2021/2022 Genap 2 012345678 Mata Kuliah B 1 A',
    '2021/2022 Genap 3 01010103 Mata Kuliah C 3 C',
    '2022/2023 Gasal 4 01010104 Tanpa Nilai 2'
  ].join('\n'));
  assert.equal(parsed.semesters.length,2);
  assert.equal(parsed.semesters[1].c.length,2);
  assert.equal(parsed.semesters[1].c[0].code,'012345678');
  assert.equal(read('Semester 2\nKalkulus 3 A'),null);
  console.log('Term transcript passed: repeated headers, long codes, ungraded rows.');
}

// Curriculum versions may change spellings, weights and term placement.
{
  const rows = require('../server/data/curriculum-sti.json').courses;
  const a = appSource.indexOf('function curriculumMatches(');
  const b = appSource.indexOf('function assignKhsSemesters(', a);
  const tag = vm.runInNewContext(appSource.slice(a,b)+';tagCourseWithCurriculum',
    {CURRICULUM:rows,KHS_PARSER:khsParser});
  for(const [name,code,sks,n,expected] of [
    ['Akidah','03045003',2,2,'03045105'],
    ['Ibadah Akhlak','03045006',2,3,'03045109'],
    ['Muamalah','03045007',2,4,'03045106'],
    ['Jaringan Komp. & Kom.Data','030450026',3,3,'03045026']
  ]){
    const input={name,code,sks,g:'B'};
    const mapped=tag(input,n);
    assert.equal(mapped.curriculumCode,expected);
    assert.equal(mapped.curriculumStatus,'matched');
    assert.equal(khsParser.resolvedCode(input,rows),expected);
    for(const key in input)assert.equal(mapped[key],input[key]);
  }
  for(const [code,name,n,ref] of [['03045022','Bahasa Indonesia',1,2],['03045014','Bahasa Inggris',2,1]]){
    const result=tag({code,name,sks:2},n);
    assert.equal(result.curriculumStatus,'semester-mismatch');
    assert.equal(result.curriculumSemester,ref);
    assert.equal(result.curriculumCode,code);
  }
  for(const name of ['Kalkulus','Aljabar Linear']){
    const result=tag({name,code:'LAMA',sks:2,curriculumCode:'03045101'},1);
    assert.equal(result.curriculumStatus,'credits');
    assert.equal(result.curriculumCode,undefined);
    assert.equal(result.sks,2);
  }
  assert.equal(tag({name:'Pendidikan Agama Islam',sks:2},1).curriculumStatus,'subject');
  for(const name of ['Pendidikan Pancasila','Pendidikan Kewarganegaraan',
      'Pengantar Tekn. Digital & Elek','Prinsip Sistem & Tekn. Inform'])
    assert.equal(tag({name,sks:2},1).curriculumStatus,'unmatched');
  assert.equal(tag({code:'030450026',name:'Nama lain',sks:3},3).curriculumStatus,'unmatched');
  assert.equal(khsParser.resolveCourse({name:'Akidah',sks:2},[]).matches.length,0);
  assert.equal(khsParser.resolveCourse({name:'Akidah',sks:2},[
    {code:'X',name:'Aqidah',sks:2},{code:'Y',name:'Akidah',sks:2}
  ]).review,'ambiguous');
  console.log('Course mapping regression passed: spelling, code format, credits, terms and ambiguous matches.');
}
