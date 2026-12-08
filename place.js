// ==== TEST DE DÉPART : valider ce que tu sais déjà, la frise s'ajuste ====
function placeQs(pole) { const out = [];
  CHAPTERS.filter(c => c.pole === pole && (UNITS[c.id] || []).length).forEach(c => {
    const ls = UNITS[c.id]; const pool = ls.map(l => ({ l, s: (l.s || []).filter(s => s.k === 'q' || s.k === 'tf') })).filter(x => x.s.length);
    // 3 questions par chapitre, prises dans des leçons différentes et réparties sur le chapitre
    const idx = pool.length <= 3 ? pool.map((_, i) => i) : [0, Math.floor(pool.length / 2), pool.length - 1];
    idx.forEach(i => { const x = pool[i], s = x.s[Math.floor(Math.random() * x.s.length)];
      const q = s.k === 'q' ? { q: s.q, o: s.o.slice(), a: s.a, e: s.e } : { q: s.q, o: ['Vrai', 'Faux'], a: s.a ? 0 : 1, e: s.e };
      out.push(Object.assign(q, { ch: c.id, lid: x.l.id })); }); });
  return out; }
let PT = null;
function viewPlace(m) { S.placed = S.placed || {};
  const rows = POLES.map(p => { const chs = CHAPTERS.filter(c => c.pole === p.id && (UNITS[c.id] || []).length); if (!chs.length) return '';
    const r = S.placed[p.id]; const n = chs.length * 3;
    return gi(p.icon, PCOL[p.id] || 'b', p.name, r ? `Fait le ${new Date(r.d + 'T12:00').toLocaleDateString('fr-FR')} · ${r.ok} leçon${r.ok > 1 ? 's' : ''} validée${r.ok > 1 ? 's' : ''}` : `${n} questions · environ ${Math.max(3, Math.round(n * 0.4))} min`, `nav('placet','${p.id}')`, r ? pill('✓', 'ok') : pill('à faire')); }).filter(Boolean);
  m.innerHTML = `<button class="back" onclick="nav('learn')">‹ Apprendre</button>${phead('Test de départ', 'Tu connais déjà une partie du programme. Pour chaque chapitre, 3 questions : si tu as les 3 bonnes, le chapitre est validé et sort de ta frise.')}
   <div class="card"><p class="small" style="margin:0">💡 Réponds honnêtement : si tu ne sais pas, appuie sur « Je ne sais pas ». Deviner au hasard te ferait sauter des leçons dont tu as besoin.</p></div>${glist('Une matière à la fois', rows)}`; }
function viewPlaceT(m, pole) { const p = POLES.find(x => x.id === pole); PT = { pole, qs: placeQs(pole), i: 0, res: {} };
  if (!PT.qs.length) { m.innerHTML = `<button class="back" onclick="nav('place')">‹ Test de départ</button><p>Pas de questions pour cette matière.</p>`; return; } ptDraw(m, p); }
function ptDraw(m, p) { const Q = PT.qs[PT.i], c = CHAPTERS.find(x => x.id === Q.ch); const order = shuffle(Q.o.map((t, k) => ({ t, k })));
  m.innerHTML = `<button class="back" onclick="nav('place')">‹ Test de départ</button><div class="testbar"><span>${p.icon} ${esc(p.name)}</span><span class="timer">${PT.i + 1}/${PT.qs.length}</span></div>${pbar(PT.i / PT.qs.length)}
   <div class="small" style="margin:10px 0 4px">${esc(c.title)}</div><div class="card"><p class="q">${Q.q}</p>${order.map((o, j) => `<button class="opt" data-k="${o.k}"><span class="optl">${'ABCD'[j]}</span>${o.t}</button>`).join('')}
   <button class="btn ghost" id="idk" style="width:100%;margin-top:8px">🤷 Je ne sais pas</button></div>`;
  const go = ok => { (PT.res[Q.ch] = PT.res[Q.ch] || []).push(ok); PT.i++; PT.i < PT.qs.length ? ptDraw(m, p) : ptEnd(m, p); };
  m.querySelectorAll('.opt').forEach(b => b.onclick = () => go(+b.dataset.k === Q.a)); $('#idk').onclick = () => go(false); }
function ptEnd(m, p) { const chs = Object.keys(PT.res).map(ch => ({ c: CHAPTERS.find(x => x.id === ch), r: PT.res[ch] })); const okChs = chs.filter(x => x.r.every(Boolean));
  const newL = okChs.flatMap(x => UNITS[x.c.id]).filter(l => !S.mdone[l.id]);
  m.innerHTML = `<div class="endbox fadein"><div class="trophy">🧭</div><h1>${okChs.length}/${chs.length} chapitres maîtrisés</h1><p>${newL.length ? `${newL.length} leçon${newL.length > 1 ? 's' : ''} peu${newL.length > 1 ? 'vent' : 't'} être validée${newL.length > 1 ? 's' : ''} d'office.` : 'Rien à valider d\'office : ta frise reste comme elle est.'}</p></div>
   ${glist('Détail', chs.map(x => gi(x.r.every(Boolean) ? '✅' : '📘', x.r.every(Boolean) ? 'g' : 'b', x.c.title, x.r.map(v => v ? '✓' : '✗').join(' ') + (x.r.every(Boolean) ? ' · validé' : ' · à apprendre'), `nav('chapter','${x.c.id}')`, '')))}
   <div class="actions"><button class="btn ghost" onclick="nav('place')">Annuler</button><button class="btn" id="ptok">${newL.length ? 'Valider et ajuster ma frise' : 'Terminer'}</button></div>`;
  $('#ptok').onclick = () => { S.placed = S.placed || {}; S.pvalid = S.pvalid || {};
    newL.forEach(l => { S.mdone[l.id] = true; S.pvalid[l.id] = today(); });
    S.placed[p.id] = { d: today(), ok: newL.length, ch: okChs.map(x => x.c.id) };
    // la frise repart de là : pas d'« avance » artificielle, le reste est réparti jusqu'au 1er mars
    const r = frSched().find(x => x.p.id === p.id); if (r) { const st = frStart(), end = bacPhases()[0].to, span = Math.max(1, frDays(st, end)), f = Math.max(0, Math.min(.95, frDays(st, today()) / span));
      S.plan.base = S.plan.base || {}; S.plan.base[p.id] = Math.max(0, Math.round((r.d - r.n * f) / (1 - f))); }
    const s = S.plan.sess; if (s && s.d === today() && !s.ids.some(id => ((S.lres || {})[id] || {}).d === today())) delete S.plan.sess;
    gainXP(10); save(); toast(newL.length ? `${newL.length} leçons validées · frise ajustée` : 'Test enregistré'); nav('place'); }; }
Object.assign(LV, { place: viewPlace, placet: viewPlaceT }); TABOF.place = TABOF.placet = 'learn';
// entrée : Apprendre + accueil (tant que des matières n'ont pas été testées)
const _viewLearnP = viewLearn; viewLearn = function (m) { _viewLearnP(m); const g = m.querySelector('#fmlearn'); const left = POLES.filter(p => !(S.placed || {})[p.id] && CHAPTERS.some(c => c.pole === p.id)).length;
  const html = gi('🧭', 'o', 'Test de départ', left ? `${left} matière${left > 1 ? 's' : ''} à tester · valide ce que tu sais déjà` : 'Toutes les matières sont testées', "nav('place')", left ? pill('gagne du temps') : pill('✓', 'ok'));
  if (g) g.insertAdjacentHTML('beforeend', html); };
LV.learn = viewLearn;
const _viewHomeP = viewHome; viewHome = function (m) { _viewHomeP(m); S.placed = S.placed || {}; if (S.placeHide) return; const left = POLES.filter(p => !S.placed[p.id] && CHAPTERS.some(c => c.pole === p.id)).length; if (!left) return;
  const sc = m.querySelector('.sess'); if (sc) sc.insertAdjacentHTML('beforebegin', `<div class="card placecta"><div><b>🧭 Fais le test de départ</b><p class="small" style="margin:4px 0 0">Tu connais déjà une partie du programme : 10 min par matière pour la retirer de ta frise. ${left} matière${left > 1 ? 's' : ''} restante${left > 1 ? 's' : ''}.</p></div><div class="actions" style="margin-top:8px"><button class="btn ghost" onclick="S.placeHide=true;save();nav('home')">Plus tard</button><button class="btn" onclick="nav('place')">Commencer</button></div></div>`); };
