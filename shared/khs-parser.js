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
        const suffixSks = suffix.match(/^(\d{1,2})\s*(?:SKS)?(?:\s+\d+(?:[.,]\d+)?)?/i);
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

  return Object.freeze({ normalizeGradeToken, normalizeKhsName, parseKhsText });
});
