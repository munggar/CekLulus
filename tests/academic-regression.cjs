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
