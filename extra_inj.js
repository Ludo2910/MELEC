// ==== C · injection dans les leçons ====
(() => { let nx = 0, nq = 0; for (const ch in UNITS) UNITS[ch].forEach(l => {
  if (EX[l.id]) { const k = l.s.findIndex(s => s.k === 'key'); const at = k >= 0 ? k + 1 : Math.max(0, l.s.findIndex(s => ['q', 'n'].includes(s.k))); l.s.splice(at < 0 ? l.s.length : at, 0, EX[l.id]); nx++; }
  if (XQ[l.id]) { XQ[l.id].forEach(s => l.s.push(s)); nq += XQ[l.id].length; } });
  window.XSTAT = { nx, nq }; })();
