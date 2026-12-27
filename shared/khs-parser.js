(function attachKhsParser(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.CekLulusKhsParser = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function createKhsParser() {
  function normalizeGradeToken(value) {
    const token = String(value || '')
      .toUpperCase()
      .replace(/\s+/g, '')
      .replace(/PLUS/g, '+')
      .replace(/MINUS/g, '-');
    return /^(A\+|A-|A|B\+|B-|B|C\+|C-|C|D|E)$/.test(token) ? token : null;
  }

  function normalizeKhsName(name) {
    return String(name || '')
      .replace(/^\s*\d{1,3}[.)]?\s+(?=\S)/, '')
      .replace(/\b\d{8}\b/g, ' ')
      .replace(/\b[A-Z]{1,6}[-.]?\d{4,}[A-Z]?\b/gi, ' ')
      .replace(/[\t\r\n]+/g, ' ')
      .replace(/\s+/g, ' ')
      .replace(/\b(?:semester|sks|ips|ipk|nilai|transkrip|khs|mata kuliah|matkul)\b/gi, ' ')
      .replace(/[:;|]+/g, ' ')
      .replace(/[^a-zA-Z0-9&/()\-.,\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .replace(/[-–—]+$/, '')
      .trim();
  }

  function parseKhsText(rawText) {
    const text = String(rawText || '')
      .replace(/\r/g, '\n')
      .replace(/\u00a0/g, ' ')
      .replace(/\|/g, ' ');
    if (!text.trim()) return [];

    const lines = text.split(/\n+|\t+/)
      .map(line => line.replace(/[;|]/g, ' ').replace(/\s+/g, ' ').trim())
      .filter(Boolean);
    const matches = [];

    for (const line of lines) {
      // The grade must be a standalone token and be adjacent to a valid SKS column.
      const gradeMatch = line.match(/(?:^|\s)(A\+|A-|A|B\+|B-|B|C\+|C-|C|D|E)(?=\s|$)/i);
      if (!gradeMatch) continue;

      const gradeIndex = gradeMatch.index + gradeMatch[0].indexOf(gradeMatch[1]);
      const prefix = line.slice(0, gradeIndex).trim();
      const suffix = line.slice(gradeIndex + gradeMatch[1].length).trim();
      const prefixSks = prefix.match(/(?:^|\s)(\d{1,2})\s*(?:SKS)?(?:\s+\d+(?:[.,]\d+)?)?\s*$/i);
      let nameRaw = '';
      let sks = 0;

      if (prefixSks) {
        const tokenStart = prefixSks.index + prefixSks[0].search(/\d{1,2}/);
        nameRaw = prefix.slice(0, tokenStart).trim();
        sks = Number(prefixSks[1]);
      } else {
        const suffixSks = suffix.match(/^(\d{1,2})(?:\s*SKS)?\s*$/i);
        if (!suffixSks) continue;
        nameRaw = prefix;
        sks = Number(suffixSks[1]);
      }

      const name = normalizeKhsName(nameRaw);
      const grade = normalizeGradeToken(gradeMatch[1]);
      if (!name || !/[A-Za-z]/.test(name) || !grade || !Number.isInteger(sks) || sks < 1 || sks > 12) continue;
      if (/^(?:semester|ips|ipk|nilai|sks|khs|transkrip|jumlah)$/i.test(name)) continue;
      matches.push({ name, sks, g: grade, t: 'W' });
    }

    const unique = [];
    const seen = new Set();
    for (const item of matches) {
      const key = item.name.toLowerCase() + '-' + item.sks + '-' + item.g;
      if (seen.has(key)) continue;
      seen.add(key);
      unique.push(item);
    }
    return unique;
  }

  // Compare spellings, not academic equivalence. Never invent a curriculum row.
  function titleKey(value) {
    return String(value || '').normalize('NFKD').toLowerCase()
      .replace(/[’'‘]/g, '').replace(/&/g, ' dan ')
      .replace(/[^a-z0-9]+/g, ' ').trim()
      .replace(/\baqidah\b/g, 'akidah').replace(/\bakhlaq\b/g, 'akhlak')
      .replace(/\blinier\b/g, 'linear');
  }
  function resolveCourse(course, rows) {
    const list=Array.isArray(rows)?rows:[];
    const code=String(course.code || course.curriculumCode || '').trim();
    const name=titleKey(course.name);
    const direct=code ? list.filter(row=>String(row.code).trim()===code) : [];
    let matches=direct, method='code';
    if (!matches.length) {
      method='title';
      matches=name ? list.filter(row=>titleKey(row.name)===name) : [];
      if (!matches.length && code==='030450026' &&
          /^jaringan (komp|komputer) dan (kom|komunikasi) data$/.test(name)) {
        method='format';
        matches=list.filter(row=>String(row.code)==='03045026' &&
          titleKey(row.name)==='jaringan komputer dan komunikasi data');
      }
      if (!matches.length && name==='pendidikan agama islam') {
        const possible=list.filter(row=>titleKey(row.name)==='pendidikan agama');
        if(possible.length===1)return {matches:[],review:'subject',candidate:possible[0]};
      }
    }
    if (!matches.length) return {matches:[]};
    if (new Set(matches.map(row=>String(row.code))).size>1)
      return {matches:[],review:'ambiguous'};
    const compatible=matches.filter(row=>!Number(course.sks)||Number(course.sks)===Number(row.sks));
    if (!compatible.length)return {matches:[],review:'credits',candidate:matches[0]};
    return {matches:compatible,method};
  }

  function resolvedCode(course, rows) {
    const result=resolveCourse(course,rows);
    return String(result.matches[0]?.code || course.code || course.curriculumCode || '').trim();
  }
  return Object.freeze({ resolveCourse, resolvedCode, normalizeGradeToken, normalizeKhsName, parseKhsText });
});
