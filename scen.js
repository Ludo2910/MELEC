// ==== 2b · ÉDITEUR DE SCNÉNARIOS « SI… ALORS… » ====
const STRIG = { pres: { n: '🚶 Quelqu\'un passe dans le couloir' }, heure: { n: '🕐 Il est une heure précise', p: 'h' }, lux: { n: '🌇 La luminosité extérieure passe sous…', p: 'lux' }, depart: { n: '🏃 On appuie sur « Je pars »' }, fen: { n: '🪟 La fenêtre du séjour s\'ouvre' }, fumee: { n: '🔥 Le détecteur de fumée sonne' } };
const SCOND = { none: { n: 'aucune condition' }, nuit: { n: '🌙 il fait nuit (moins de 50 lux)' }, fenf: { n: '🪟 la fenêtre du séjour est fermée' }, pres: { n: '🏠 quelqu\'un est à la maison' }, absent: { n: '🚪 personne n\'est à la maison' } };
const SACT = { lumC: '💡 Allumer le couloir', lumOff: '🌑 Éteindre toutes les lumières', volF: '⬇️ Fermer les volets', volO: '⬆️ Ouvrir les volets', chEco: '🌡️ Chauffage en Éco', chHG: '❄️ Chauffage en Hors-gel', chOff: '⛔ Couper le chauffage du séjour', alarm: '🚨 Armer l\'alarme', notif: '📱 M\'envoyer une notification', lumAll: '💡 Allumer toutes les lumières' };
const SPARAM = { h: [6, 7, 8, 12, 18, 20, 22], lux: [10, 50, 200, 1000] };
// test : ev = événement, st = état, must = actions attendues, not = actions interdites, why = explication
const SCH = [
 { id: 's1', title: 'La lumière du couloir, seulement la nuit', goal: 'Quand quelqu\'un passe dans le couloir, la lumière s\'allume… mais <b>seulement s\'il fait nuit</b>.', learn: 'Un scénario = un <b>déclencheur</b> (ce qui lance) + une <b>condition</b> (ce qui doit être vrai) + une ou plusieurs <b>actions</b>.',
  tests: [{ ev: { t: 'pres' }, st: { lux: 5, home: 1, fen: 0 }, must: ['lumC'], why: 'Passage la nuit → lumière.' }, { ev: { t: 'pres' }, st: { lux: 800, home: 1, fen: 0 }, must: [], not: ['lumC'], why: 'Passage en plein jour → rien (économie d\'énergie).' }] },
 { id: 's2', title: 'Les volets au coucher du soleil', goal: 'Quand la luminosité passe sous <b>50 lux</b>, les volets se ferment… <b>sauf si la fenêtre du séjour est ouverte</b> (on ne veut pas bloquer quelqu\'un dehors ou abîmer le volet).', learn: 'Une condition de sécurité évite qu\'un automatisme pose problème. Pense toujours à « et si… ? ».',
  tests: [{ ev: { t: 'lux', v: 30 }, st: { lux: 30, home: 1, fen: 0 }, must: ['volF'], why: 'Il fait sombre, fenêtre fermée → volets fermés.' }, { ev: { t: 'lux', v: 30 }, st: { lux: 30, home: 1, fen: 1 }, must: [], not: ['volF'], why: 'Fenêtre ouverte → on ne ferme pas.' }, { ev: { t: 'lux', v: 300 }, st: { lux: 300, home: 1, fen: 0 }, must: [], not: ['volF'], why: 'Encore jour → rien.' }] },
 { id: 's3', title: 'Le scénario « Je pars »', goal: 'Un appui sur « Je pars » doit : <b>éteindre toutes les lumières</b>, <b>fermer les volets</b>, mettre le <b>chauffage en Éco</b> et <b>armer l\'alarme</b>.', learn: 'Un seul déclencheur peut lancer plusieurs actions : c\'est un vrai « scénario ».',
  tests: [{ ev: { t: 'depart' }, st: { lux: 500, home: 1, fen: 0 }, must: ['lumOff', 'volF', 'chEco', 'alarm'], why: 'Toutes les actions du départ.' }] },
 { id: 's4', title: 'Ne pas chauffer la rue', goal: 'Quand la fenêtre du séjour s\'ouvre, on <b>coupe le chauffage du séjour</b>.', learn: 'La domotique sert aussi à économiser l\'énergie, sans effort pour l\'habitant.',
  tests: [{ ev: { t: 'fen' }, st: { lux: 500, home: 1, fen: 1 }, must: ['chOff'], why: 'Fenêtre ouverte → chauffage coupé.' }] },
 { id: 's5', title: 'Le réveil en douceur', goal: 'À <b>7 h</b>, ouvrir les volets… <b>seulement si quelqu\'un est à la maison</b> (en vacances, on garde les volets fermés).', learn: 'Les conditions de présence évitent des actions inutiles, voire risquées (une maison vide aux volets ouverts).',
  tests: [{ ev: { t: 'heure', v: 7 }, st: { lux: 200, home: 1, fen: 0 }, must: ['volO'], why: '7 h, quelqu\'un est là → volets ouverts.' }, { ev: { t: 'heure', v: 7 }, st: { lux: 200, home: 0, fen: 0 }, must: [], not: ['volO'], why: 'Maison vide → volets fermés.' }, { ev: { t: 'heure', v: 12 }, st: { lux: 900, home: 1, fen: 0 }, must: [], not: ['volO'], why: 'Midi → ce n\'est pas l\'heure du réveil.' }] },
 { id: 's6', title: 'Alerte fumée', goal: 'Si le détecteur de fumée sonne : <b>allumer toutes les lumières</b>, <b>ouvrir les volets</b> (pour évacuer) et <b>m\'envoyer une notification</b>.', learn: 'La domotique peut aider à la sécurité, mais le détecteur de fumée (DAAF) doit fonctionner tout seul, même sans box.',
  tests: [{ ev: { t: 'fumee' }, st: { lux: 3, home: 1, fen: 0 }, must: ['lumAll', 'volO', 'notif'], not: ['volF'], why: 'Éclairer et ouvrir pour sortir vite, et prévenir.' }] },
];
function sRun(rules, ev, st) { const out = new Set(); rules.forEach(r => { let trig = r.t === ev.t; if (trig && r.t === 'lux') trig = ev.v < +r.p; if (trig && r.t === 'heure') trig = ev.v === +r.p;
  if (!trig) return; const ok = { none: true, nuit: st.lux < 50, fenf: !st.fen, pres: !!st.home, absent: !st.home }[r.c || 'none']; if (ok) r.a.forEach(a => out.add(a)); }); return [...out]; }
S.scen = S.scen || {}; let SCN = null;
function viewScenList(m) {
  m.innerHTML = `<button class="back" onclick="nav('metier')">‹ Le métier en vrai</button><h1>🧩 Scénarios « Si… alors… »</h1>
  <p class="small">Tu programmes les automatismes d'une maison connectée, puis l'appli les teste dans plusieurs situations.</p>
  <div class="card ana"><div class="anat">🔍 Pour comprendre</div>Un scénario, c'est une règle de vie de la maison : « <b>SI</b> quelqu'un passe <b>ET SI</b> il fait nuit, <b>ALORS</b> allume la lumière ». Comme une consigne que tu donnerais à un majordome.</div>
  ${SCH.map((c, i) => `<div class="row" onclick="nav('scen','${c.id}')"><span>🧩 <b>${i + 1}. ${c.title}</b>${S.scen[c.id] ? '<br><span class="small">réussi ✓</span>' : ''}</span><span class="badge ${S.scen[c.id] ? 'ok' : ''}">${S.scen[c.id] ? '✓' : '▶'}</span></div>`).join('')}`;
}
function viewScen(m, id) {
  const c = SCH.find(x => x.id === id); if (!c) return nav('scenlist'); if (!SCN || SCN.id !== id) SCN = { id, rules: [] };
  const opt = (o, sel) => Object.entries(o).map(([k, v]) => `<option value="${k}" ${k === sel ? 'selected' : ''}>${v.n || v}</option>`).join('');
  m.innerHTML = `<button class="back" onclick="SCN=null;nav('scenlist')">‹ Scénarios</button><h1>${c.title}</h1>
   <div class="card mgoal"><b>🎯 Objectif</b><p>${c.goal}</p></div><p class="small">💡 ${c.learn}</p>
   ${SCN.rules.map((r, i) => `<div class="card srule"><div class="srh"><b>Règle ${i + 1}</b><button class="link" data-del="${i}">🗑️ Supprimer</button></div>
     <label>SI</label><select data-f="t" data-i="${i}">${opt(STRIG, r.t)}</select>${STRIG[r.t].p ? `<select data-f="p" data-i="${i}">${SPARAM[STRIG[r.t].p].map(v => `<option ${+r.p === v ? 'selected' : ''} value="${v}">${v} ${STRIG[r.t].p === 'h' ? 'h' : 'lux'}</option>`).join('')}</select>` : ''}
     <label>ET SI</label><select data-f="c" data-i="${i}">${opt(SCOND, r.c)}</select>
     <label>ALORS</label><div class="sacts">${Object.entries(SACT).map(([k, v]) => `<label class="sact ${r.a.includes(k) ? 'on' : ''}"><input type="checkbox" data-a="${k}" data-i="${i}" ${r.a.includes(k) ? 'checked' : ''}> ${v}</label>`).join('')}</div></div>`).join('')}
   <button class="btn ghost big" id="sadd">＋ Ajouter une règle</button><button class="btn big" id="stest">▶ Tester mon scénario</button><div id="sres"></div>`;
  const re = () => viewScen(m, id);
  $('#sadd').onclick = () => { SCN.rules.push({ t: 'pres', p: '', c: 'none', a: [] }); re(); };
  m.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { SCN.rules.splice(+b.dataset.del, 1); re(); });
  m.querySelectorAll('select[data-f]').forEach(s => s.onchange = () => { const r = SCN.rules[+s.dataset.i]; r[s.dataset.f] = s.value; if (s.dataset.f === 't') r.p = STRIG[s.value].p ? SPARAM[STRIG[s.value].p][1] : ''; re(); });
  m.querySelectorAll('input[data-a]').forEach(cb => cb.onchange = () => { const r = SCN.rules[+cb.dataset.i]; r.a = cb.checked ? [...new Set([...r.a, cb.dataset.a])] : r.a.filter(x => x !== cb.dataset.a); re(); });
  $('#stest').onclick = () => { if (!SCN.rules.length) return $('#sres').innerHTML = '<p class="small">Ajoute au moins une règle.</p>';
    const res = c.tests.map(t => { const got = sRun(SCN.rules, t.ev, t.st); const miss = t.must.filter(a => !got.includes(a)); const extra = got.filter(a => !t.must.includes(a)); const forb = (t.not || []).filter(a => got.includes(a)); return { t, got, ok: !miss.length && !forb.length && !extra.length, miss, extra }; });
    const all = res.every(r => r.ok);
    $('#sres').innerHTML = `<h2>Résultats des essais</h2>${res.map((r, i) => `<div class="card ${r.ok ? 'okc' : 'bilan'}"><b>${r.ok ? '✅' : '❌'} Essai ${i + 1}</b><p class="small">${evTxt(r.t)}</p><p>La maison a fait : ${r.got.length ? r.got.map(a => SACT[a]).join(', ') : '<i>rien</i>'}</p>${r.ok ? '' : `<p class="small">${r.miss.length ? 'Il manque : ' + r.miss.map(a => SACT[a]).join(', ') + '. ' : ''}${r.extra.length ? 'En trop : ' + r.extra.map(a => SACT[a]).join(', ') + '. ' : ''}</p>`}<p class="small">Attendu : ${r.t.why}</p></div>`).join('')}
     ${all ? `<div class="card okc"><h3>🎉 Scénario validé !</h3><p class="small">Ta maison réagit correctement dans toutes les situations testées.</p></div>` : ''}`;
    if (all) { const first = !S.scen[id]; S.scen[id] = { d: today() }; markActive(); if (first) gainXP(30); save(); confetti(100); sfx('lvl'); } else sfx('bad');
    $('#sres').scrollIntoView({ behavior: 'smooth' }); };
}
function evTxt(t) { const e = t.ev, s = t.st; const ev = { pres: 'Quelqu\'un passe dans le couloir', heure: `Il est ${e.v} h`, lux: `La luminosité descend à ${e.v} lux`, depart: 'On appuie sur « Je pars »', fen: 'La fenêtre du séjour s\'ouvre', fumee: 'Le détecteur de fumée sonne' }[e.t];
  return `Situation : ${ev} · ${s.lux < 50 ? 'il fait nuit' : 'il fait jour'} (${s.lux} lux) · fenêtre ${s.fen ? 'ouverte' : 'fermée'} · ${s.home ? 'quelqu\'un à la maison' : 'maison vide'}`; }
