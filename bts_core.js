// ==== MODE BTS (bonus) : moteur des données ====
// Deux BTS : FED option C « Domotique et bâtiments communicants » et Électrotechnique.
// Les leçons BTS ont des identifiants qui commencent par une majuscule « B » : elles ne se mélangent jamais avec le bac pro.
const BTS_DS = {
 fed: { key: 'fed', short: 'BTS FED-DBC', name: 'BTS Fluides, énergies, domotique · option C Domotique et bâtiments communicants', icon: '🏢', POLES: [], CHAPTERS: [], UNITS: {}, exams: [], links: [] },
 elt: { key: 'elt', short: 'BTS Électrotechnique', name: 'BTS Électrotechnique', icon: '🏭', POLES: [], CHAPTERS: [], UNITS: {}, exams: [], links: [] },
};
// Écrans compacts → écrans de l'appli
function bScr(a) { const t = a[0];
  if (t === 'i') return { k: 'idea', e: a[1], h: a[2], p: a[3], ana: a[4] };
  if (t === 'k') return { k: 'key', h: a[1], f: a[2], p: a[3], ana: a[4] };
  if (t === 'x') return { k: 'ex', h: a[1], d: a[2], st: a[3] };
  if (t === 'w') return { k: 'trap', h: a[2] || 'Le piège classique', p: a[1] };
  if (t === 'q') return { k: 'q', q: a[1], o: a[2], a: a[3], e: a[4] };
  if (t === 't') return { k: 'tf', q: a[1], a: a[2], e: a[3] };
  if (t === 'n') return { k: 'n', q: a[1], a: a[2], u: a[3], e: a[4] };
  if (t === 'm') return { k: 'match', q: a[1], p: a[2], e: a[3] };
  return a; }
const LB = (id, title, s) => ({ id, title, s: s.map(bScr) });
function bPole(ds, p) { [].concat(ds).forEach(d => BTS_DS[d].POLES.push(Object.assign({}, p))); }
function bChap(ds, ch, lessons) { [].concat(ds).forEach(d => { const D = BTS_DS[d];
  const c = Object.assign({ mins: lessons.length * 4, comp: '', quiz: [] }, ch);
  c.html = lessons.map(l => `<h3>${l.title}</h3>` + l.s.filter(s => s.k === 'key' || s.k === 'idea').map(s => s.k === 'key' ? `<div class="formula">${s.f}</div>${s.p ? `<p>${s.p}</p>` : ''}` : `<p><b>${s.h}</b> : ${s.p}</p>`).join('')).join('');
  const seen = new Set(); lessons.forEach(l => l.s.filter(s => (s.k === 'q' || s.k === 'tf') && !seen.has(s.q)).forEach(s => { seen.add(s.q); c.quiz.push(s.k === 'tf' ? { t: 'mcq', q: 'Vrai ou faux ? ' + s.q, o: ['Vrai', 'Faux'], a: s.a ? 0 : 1, e: s.e } : { t: 'mcq', q: s.q, o: s.o, a: s.a, e: s.e }); }));
  D.CHAPTERS.push(c); D.UNITS[c.id] = lessons; }); }
