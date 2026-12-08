// ==== SÉANCE DU JOUR : la frise décide des leçons, l'appli les enchaîne ====
const SESS_CAP = 6, SESS_PER_POLE = 3;
function sessBuild(forceN) {
  const t = today(), rows = frSched(), st = frStart(), end = bacPhases()[0].to, span = Math.max(1, frDays(st, end));
  const elT = Math.max(0, Math.min(span, frDays(st, t) + 1)); // ce qui doit être fait ce soir
  const def = rows.filter(r => r.d < r.n).map(r => { const base = Math.min(r.n - 1, ((S.plan.base || {})[r.p.id]) || 0); return { r, def: base + (r.n - base) * elT / span - r.d, k: 0 }; });
  const taken = new Set(forceN ? (S.plan.sess || {}).ids || [] : []); const pick = [];
  const nextOf = pole => { for (const c of CHAPTERS.filter(c => c.pole === pole)) for (const l of UNITS[c.id] || []) if (!S.mdone[l.id] && !taken.has(l.id)) return l; return null; };
  let q = forceN ? forceN : Math.min(SESS_CAP, Math.round(def.reduce((a, x) => a + Math.max(0, x.def), 0)));
  while (q > 0) { const cand = def.filter(x => x.k < SESS_PER_POLE && nextOf(x.r.p.id)).sort((a, b) => b.def - a.def)[0]; if (!cand) break; const l = nextOf(cand.r.p.id); pick.push(l.id); taken.add(l.id); cand.def -= 1; cand.k++; q--; }
  return pick; }
function sessToday() { const t = today(); S.plan = S.plan || {};
  if (!S.plan.sess || S.plan.sess.d !== t) { const ids = sessBuild(); const wk = bacWeak().find(x => !ids.includes(x.l.id)); S.plan.sess = { d: t, ids, rev: wk ? wk.l.id : null, ahead: !ids.length }; save(); }
  return S.plan.sess; }
function sessItems() { const s = sessToday();
  const it = s.ids.map(id => ({ id, rev: false, done: !!S.mdone[id] }));
  if (s.rev) it.push({ id: s.rev, rev: true, done: ((S.lres || {})[s.rev] || {}).d === today() });
  return it.map(x => Object.assign(x, fLook(x.id) || {})).filter(x => x.l); }
function sessNext() { return sessItems().find(x => !x.done); }
function sessStart() { const n = sessNext(); if (n) nav('ml', n.id); else nav('sessend'); }
function sessMore() { const s = sessToday(); const add = sessBuild(2).filter(id => !s.ids.includes(id)); if (!add.length) { const l = bacNext(new Date(), 2).map(x => x.l.id).filter(id => !s.ids.includes(id)); add.push(...l); }
  if (!add.length) return toast('Tout le programme est découvert 🎉'); s.ids.push(...add); s.ahead = false; save(); toast(`+${add.length} leçon${add.length > 1 ? 's' : ''} d'avance ajoutée${add.length > 1 ? 's' : ''}`); sessStart(); }
function sessCard() {
  const it = sessItems(), s = S.plan.sess, done = it.filter(x => x.done).length, nx = it.find(x => !x.done), late = frSched().filter(r => r.gap < 0 && r.d < r.n).reduce((a, r) => a - r.gap, 0);
  const row = x => `<div class="ssr ${x.done ? 'ok' : x === nx ? 'cur' : ''}" onclick="nav('ml','${x.id}')"><span class="ssc">${x.done ? '✓' : x === nx ? '▶' : ''}</span><span class="ssi">${(POLES.find(p => p.id === x.c.pole) || {}).icon || '📘'}</span><span class="sst"><b>${esc(x.l.title)}</b><small>${x.rev ? '🩹 à reprendre (ratée la dernière fois)' : esc(FR_SHORT(x.c.pole) + ' · ' + x.c.title)}</small></span></div>`;
  const msg = s.ahead && !it.length ? 'Tu es en avance sur ta frise : pas de leçon obligatoire aujourd\'hui. Fais ta révision, ou prends de l\'avance.'
    : `D'après ta frise : <b>${s.ids.length} leçon${s.ids.length > 1 ? 's' : ''}</b> pour rester dans le rythme${s.rev ? ' + 1 à reprendre' : ''}, environ ${it.length * 3} min.${late > SESS_CAP ? ` Tu as ${late} leçons de retard : on rattrape ${SESS_CAP} par jour au maximum.` : ''}`;
  const btn = !it.length ? `<button class="btn big" onclick="sessMore()">➕ Prendre 2 leçons d'avance</button>` : nx ? `<button class="btn big" onclick="sessStart()">▶ ${done ? `Continuer (${done}/${it.length})` : 'Commencer ma séance'}</button>` : `<button class="btn big" onclick="nav('sessend')">🎉 Séance terminée : voir le bilan</button>`;
  return `<div class="card sess"><div class="ssh"><b>🎯 Ta séance du jour</b><span>${done}/${it.length || 0}</span></div>${it.length ? pbar(done / it.length) : ''}<p class="small" style="margin:8px 0">${msg}</p>${it.map(row).join('')}<div style="margin-top:10px">${btn}</div>${nx || !it.length ? '' : `<button class="link small" style="margin-top:6px" onclick="sessMore()">➕ Encore 2 leçons d'avance</button>`}</div>`; }
function viewSessEnd(m) { const it = sessItems(), done = it.filter(x => x.done).length, rv = S.revDone[today()], pool = reviewSet().length;
  const tmr = new Date(); tmr.setDate(tmr.getDate() + 1); const late = frSched().filter(r => r.gap < 0 && r.d < r.n).reduce((a, r) => a - r.gap, 0);
  if (done === it.length && it.length && !S.plan.sess.fin) { S.plan.sess.fin = true; gainXP(15); markActive(); save(); confetti(140); }
  m.innerHTML = `<div class="endbox fadein"><div class="trophy">${done === it.length ? '🏆' : '💪'}</div><h1>${done === it.length ? 'Séance du jour terminée !' : `${done}/${it.length} leçons faites`}</h1>
   <p>${late ? `Il te reste ${late} leçon${late > 1 ? 's' : ''} de retard sur ta frise : elles reviendront dans les prochaines séances.` : 'Tu es dans le rythme de ta frise. 👏'}</p></div>
   ${glist('Pour finir en beauté', [
     gi('🧠', 'p', 'Révision du jour', rv !== undefined ? 'Faite' : pool ? pool + ' questions · 3 min' : 'Rien à revoir', 'startReview()', rv !== undefined ? pill(fmt(rv, 1) + '/20', 'ok') : pool ? pill('3 min') : '›'),
     gi('➕', 'g', 'Prendre de l\'avance', '2 leçons de plus', 'sessMore()'),
     gi('📅', 'r', 'Ma frise', 'Voir où j\'en suis dans chaque matière', "nav('frise')"),
     gi('🏠', 'b', 'Retour à l\'accueil', 'Demain, une nouvelle séance t\'attend', "nav('home')")])}`; }

// ---------- accueil : la séance remplace « Ta prochaine étape » ----------
const _viewHomeSess = viewHome; viewHome = function (m) { _viewHomeSess(m);
  const hn = m.querySelector('.hnext'); if (hn) hn.remove();
  const anchor = m.querySelector('.hhead'); if (anchor) anchor.insertAdjacentHTML('afterend', sessCard()); };
// ---------- fin de leçon : enchaîner sur la suivante ----------
const _mlEndSess = mlEnd; mlEnd = function (m, f, c) { _mlEndSess(m, f, c); if (!f || !f.l) return; const s = (S.plan || {}).sess; if (!s || s.d !== today() || !(s.ids.includes(f.l.id) || s.rev === f.l.id)) return;
  const it = sessItems(), done = it.filter(x => x.done).length, nx = it.find(x => !x.done);
  const html = `<div class="card sessnext"><div class="ssh"><b>🎯 Séance du jour</b><span>${done}/${it.length}</span></div>${pbar(done / it.length)}
    ${nx ? `<button class="btn big" style="margin-top:10px" onclick="sessStart()">▶ Leçon suivante : ${esc(nx.l.title)}</button>` : `<button class="btn big" style="margin-top:10px" onclick="nav('sessend')">🎉 Terminer la séance</button>`}</div>`;
  m.insertAdjacentHTML('afterbegin', html); };
// ---------- le planning du jour utilise la même séance ----------
const _planTasksSess = planTasks; planTasks = function (date) { const T = _planTasksSess(date); if (dayKey(date) !== today()) return T;
  const it = sessItems(), done = it.filter(x => x.done).length; const out = T.filter(t => !['newl', 'weakl', 'chap'].includes(t.id));
  out.unshift({ id: 'sess', ic: '🎯', title: 'Séance du jour', sub: it.length ? `${done}/${it.length} leçons · d'après ta frise` : 'En avance : rien d\'obligatoire', min: it.length * 3, act: 'sessStart()', done: it.length ? done === it.length : true }); return out; };
nextStudy = (function (prev) { return function () { const n = typeof sessNext === 'function' && sessNext(); if (n) return { go: `nav('ml','${n.id}')`, t: n.l.title, c: n.c }; return prev(); }; })(nextStudy);
Object.assign(LV, { sessend: viewSessEnd, session: m => sessStart() }); TABOF.sessend = 'home';
