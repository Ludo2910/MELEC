// ==== PROGRAMME JUSQU'AU BAC : étapes, couverture du programme, leçons à reprendre ====
const BAC_EST = '2027-06-15'; // estimation « mi-juin » tant que la convocation n'est pas connue
const bacExam = () => (S.plan && S.plan.exam) || BAC_EST;
const bacAdd = (iso, n) => { const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return dayKey(d); };
function bacPhases() { const ex = bacExam();
  return [
   { id: 'dec', ic: '📚', t: 'Tout découvrir', s: 'Faire chaque leçon une fois, en alternant métier et matières générales.', to: bacAdd(ex, -106) },
   { id: 'con', ic: '🔁', t: 'Consolider', s: 'Reprendre les leçons ratées, un sujet type bac par semaine.', to: bacAdd(ex, -57) },
   { id: 'bla', ic: '⏱', t: 'Bacs blancs', s: 'Un examen blanc par semaine, en conditions réelles.', to: bacAdd(ex, -15) },
   { id: 'spr', ic: '🏁', t: 'Sprint final', s: 'Fiches, cartes mémo, erreurs. Repos la veille.', to: ex },
  ]; }
function bacPhaseOf(date) { const k = dayKey(date); return bacPhases().find(p => k <= p.to) || bacPhases()[3]; }
function bacCoverage() { return POLES.map(p => { const ls = CHAPTERS.filter(c => c.pole === p.id).flatMap(c => UNITS[c.id] || []); return { p, n: ls.length, d: ls.filter(l => S.mdone[l.id]).length }; }).filter(x => x.n); }
// leçons ratées (moins de 70 %) à reprendre, les plus anciennes d'abord
function bacWeak() { const out = [];
  CHAPTERS.forEach(c => (UNITS[c.id] || []).forEach(l => { const r = (S.lres || {})[l.id]; if (r && r.n && r.ok / r.n < 0.7 && r.d !== today()) out.push({ l, c, r }); }));
  return out.sort((a, b) => a.r.ok / a.r.n - b.r.ok / b.r.n); }
// prochaines leçons jamais faites : un jour le métier, le lendemain les matières générales
function bacNext(date, n) {
  const gen = date.getDate() % 2 === 0; const cov = bacCoverage().filter(x => !!x.p.gen === gen && x.d < x.n).sort((a, b) => a.d / a.n - b.d / b.n);
  const out = []; for (const x of cov) { for (const c of CHAPTERS.filter(c => c.pole === x.p.id)) { for (const l of UNITS[c.id] || []) { if (!S.mdone[l.id] && out.length < n) out.push({ l, c }); } } if (out.length >= n) break; }
  return out; }
function bacPace() { const left = bacCoverage().reduce((a, x) => a + x.n - x.d, 0); const days = Math.max(1, Math.ceil((new Date(bacPhases()[0].to + 'T12:00:00') - new Date()) / 864e5)); return { left, days, per: Math.max(1, Math.ceil(left / days)) }; }

// une leçon terminée pour la première fois compte pour la tâche « nouvelles leçons » du jour
const _mlEndBac = mlEnd; mlEnd = function (m, f, c) { const was = !!S.mdone[f.l.id]; _mlEndBac(m, f, c);
  if (!was && S.mdone[f.l.id] && !String(f.ch).startsWith('_')) { const k = today(); S.plan.newl = S.plan.newl || {}; S.plan.newl[k] = (S.plan.newl[k] || 0) + 1; Object.keys(S.plan.newl).filter(x => x < bacAdd(k, -30)).forEach(x => delete S.plan.newl[x]); save(); } };

const _planTasksBac = planTasks; planTasks = function (date) {
  const had = S.plan.exam; if (!had) S.plan.exam = BAC_EST; let T; try { T = _planTasksBac(date); } finally { if (!had) delete S.plan.exam; }
  const k = dayKey(date), isToday = k === today(), dow = date.getDay(), ph = bacPhaseOf(date), D = (S.plan.done || {})[k] || {};
  const add = (id, ic, title, sub, min, act, done) => T.push({ id, ic, title, sub, min, act, done: done || !!D[id] });
  // 1) nouvelles leçons (surtout pendant la phase « Tout découvrir »)
  const want = ph.id === 'dec' ? Math.min(4, bacPace().per) : 1; const doneN = ((S.plan.newl || {})[k]) || 0;
  const nl = bacNext(date, Math.max(1, want - (isToday ? doneN : 0)));
  if (nl.length || (isToday && doneN)) add('newl', '📘', `${want} nouvelle${want > 1 ? 's' : ''} leçon${want > 1 ? 's' : ''}`, isToday && doneN >= want ? `${doneN} faite${doneN > 1 ? 's' : ''} aujourd'hui` : nl.map(x => x.l.title).join(' · ').slice(0, 80), want * 3, nl.length ? `nav('ml','${nl[0].l.id}')` : "nav('learn')", isToday && doneN >= want);
  if (T.some(t => t.id === 'newl')) ['chap', 'lab'].forEach(id => { const i = T.findIndex(t => t.id === id); if (i >= 0) T.splice(i, 1); });
  // 2) une leçon ratée à reprendre
  const wl = bacWeak(); if (wl.length && (isToday || dow % 2)) add('weakl', '🩹', 'Reprendre : ' + wl[0].l.title, `${Math.round(wl[0].r.ok / wl[0].r.n * 100)} % la dernière fois · ${wl.length} leçon${wl.length > 1 ? 's' : ''} à reprendre`, 4, `nav('ml','${wl[0].l.id}')`);
  // 3) une activité de mise en pratique qui tourne selon le jour
  const seed = date.getDate() + date.getMonth() * 31;
  if (dow === 1 && typeof MCASES !== 'undefined') { const c = MCASES.find(x => !((S.mis || {})[x.id] || {}).best) || MCASES[seed % MCASES.length]; add('mis', '🧑‍🔧', 'Mission client : ' + c.title, 'résoudre un cas concret', 10, `nav('cas','${c.id}')`); }
  if (dow === 3 && typeof ORALS !== 'undefined') { const o = ORALS[seed % ORALS.length]; add('oral', '🎤', 'Oral : ' + o.title, 'préparation + entretien avec le jury', 15, `nav('oral','${o.id}')`); }
  if (dow === 5 && typeof KLV !== 'undefined') { const kk = KLV.find(x => !(S.knx || {})[x.id]) || KLV[seed % KLV.length]; add('knx', '🎛️', 'Simulateur KNX : ' + kk.title, 'domotique', 10, `nav('knx','${kk.id}')`); }
  if (ph.id === 'bla' && dow === 6) add('exb', '⏱', 'Examen blanc de la semaine', 'en conditions réelles', 60, "nav('examblanc')");
  if (ph.id !== 'dec' && dow === 4 && typeof WRITS !== 'undefined') { const w = WRITS[(seed + 3) % WRITS.length]; add('writ2', '✍️', 'Sujet type bac : ' + w.title, w.subj, 30, `nav('writ','${w.id}')`); }
  if (ph.id === 'spr') add('cc', '🃏', 'Cartes mémo d\'un chapitre faible', '5 minutes', 5, "nav('ccardhub')");
  return T; };

function bacBlock() {
  const ex = bacExam(), est = !(S.plan && S.plan.exam), dLeft = daysTo(ex), ph = bacPhaseOf(new Date()), P = bacPhases(), pi = P.indexOf(ph);
  const cov = bacCoverage(), tot = cov.reduce((a, x) => a + x.n, 0), done = cov.reduce((a, x) => a + x.d, 0), pace = bacPace(), wl = bacWeak().length;
  const fd = s => new Date(s + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
  return `<div class="card bacprog"><div class="bph">🎓 <b>${dLeft}</b> jours avant les écrits <span class="small">(${new Date(ex + 'T12:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}${est ? ', date estimée : mets celle de ta convocation plus bas' : ''})</span></div>
   <div class="bsteps">${P.map((p, i) => `<div class="bstep ${i < pi ? 'past' : i === pi ? 'cur' : ''}"><span>${p.ic}</span><b>${p.t}</b><small>jusqu'au ${fd(p.to)}</small></div>`).join('')}</div>
   <p class="mlp" style="margin:10px 0 4px"><b>Maintenant : ${ph.t}.</b> ${ph.s}</p>
   <p class="small">${ph.id === 'dec' ? `Il te reste <b>${pace.left} leçons</b> à découvrir en ${pace.days} jours, soit environ <b>${pace.per} par jour</b> (3 min chacune).` : `Programme couvert à ${Math.round(done / tot * 100)} %.`}${wl ? ` · <b>${wl}</b> leçon${wl > 1 ? 's' : ''} ratée${wl > 1 ? 's' : ''} à reprendre.` : ''}</p>
   ${pbar(done / tot)}<p class="small" style="margin-top:4px">${done}/${tot} leçons faites</p>
   <details><summary class="small"><b>Détail par matière</b></summary>${cov.map(x => `<div class="bcov"><span>${x.p.icon} ${PSHORT[x.p.id] || x.p.name}</span>${pbar(x.d / x.n, PCOL[x.p.id])}<small>${x.d}/${x.n}</small></div>`).join('')}</details></div>`; }

const _viewPlanBac = viewPlan; viewPlan = function (m) {
  const had = S.plan.exam; if (!had) S.plan.exam = BAC_EST; try { _viewPlanBac(m); } finally { if (!had) delete S.plan.exam; }
  const h = m.querySelector('h1'); if (h) { h.textContent = 'Mon programme jusqu\'au bac'; h.insertAdjacentHTML('afterend', bacBlock()); }
  const g3 = m.querySelector('.grid3'); if (g3) g3.remove();
  const T = planTasks(new Date()); const h2 = [...m.querySelectorAll('h2')].find(x => /Aujourd/.test(x.textContent)); if (h2) h2.textContent += ` · ${T.filter(t => t.done).length}/${T.length} fait`;
  const pex = m.querySelector('#pex'); if (pex && !had) { pex.value = ''; pex.insertAdjacentHTML('afterend', '<p class="small">Sans date, le programme utilise le 15 juin 2027 (estimation).</p>'); }
};
LV.plan = viewPlan;
