// ==== MOTEUR D'ENTRAÎNEMENT : révision espacée, erreurs, défi du jour, cas pratiques, bulletin ====
S.qs = S.qs || {}; S.grades = S.grades || {}; S.daily = S.daily || {}; S.chap = S.chap || {};
const DAY = 864e5, INTERVALS = [0, 1, 3, 7, 16, 35];
const hash = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
const qkey = (ch, q) => ch + ':' + hash(q.q);
const poleOf = ch => (CHAPTERS.find(c => c.id === ch) || {}).pole;
function bankItems(filter) { return CHAPTERS.filter(c => !filter || filter(c)).flatMap(c => c.quiz.map(q => Object.assign({ t: 'mcq' }, q, { ch: c.id, key: qkey(c.id, q), pole: c.pole }))); }
function genItem(k) { const g = GENS[k], e = g.f(); return e.t === 'mcq' ? { t: 'mcq', q: e.q, o: e.o, a: e.a, e: e.e, keep: true, gen: k, ch: GEN_CH[k], pole: g.pole } : { t: 'num', q: e.q, a: e.a, u: e.u, e: e.s, gen: k, ch: GEN_CH[k], pole: g.pole }; }
function record(it, good) {
  if (!it.key) return; const s = S.qs[it.key] || { n: 0, ok: 0, st: 0 };
  s.n++; if (good) { s.ok++; s.st = Math.min(5, s.st + 1); } else s.st = 0;
  s.last = good; s.due = Date.now() + INTERVALS[s.st] * DAY; S.qs[it.key] = s;
}
function addGrades(items, res, minN = 3) {
  const by = {}; items.forEach((it, i) => { const p = it.pole || poleOf(it.ch); if (!p) return; by[p] = by[p] || [0, 0]; by[p][0]++; if (res[i]) by[p][1]++; });
  Object.entries(by).forEach(([p, [n, ok]]) => { if (n >= minN) { S.grades[p] = (S.grades[p] || []).concat(+(ok / n * 20).toFixed(1)).slice(-12); } });
}
const prio = it => { const s = S.qs[it.key]; if (!s) return 1 + Math.random(); if (!s.last) return 3 + Math.random(); if (s.due <= Date.now()) return 2 + Math.random() - s.st * 0.2; return Math.random() * 0.5 - s.st * 0.1; };
const dueItems = () => bankItems().filter(it => { const s = S.qs[it.key]; return s && s.due <= Date.now(); });
const errItems = () => bankItems().filter(it => { const s = S.qs[it.key]; return s && s.last === false; });
function mastery(ch) { const c = CHAPTERS.find(x => x.id === ch); const n = c.quiz.length; const m = c.quiz.filter(q => (S.qs[qkey(ch, q)] || {}).st >= 2).length; return Math.round(m / n * 100); }
function gensFor(pred) { return Object.keys(GENS).filter(k => pred(k)); }

// ---------- Construction des séances ----------
function buildSession(cfg) {
  if (cfg.kind === 'chapter') {
    const c = CHAPTERS.find(x => x.id === cfg.id); let items = bankItems(x => x.id === c.id);
    items = cfg.all ? shuffle(items) : items.sort((a, b) => prio(b) - prio(a)).slice(0, 10);
    const gk = gensFor(k => GEN_CH[k] === c.id); for (let i = 0; i < Math.min(3, gk.length ? 3 : 0); i++) items.push(genItem(gk[i % gk.length]));
    return { title: c.title, items: shuffle(items), pole: c.pole, kind: 'chapter', ch: c.id };
  }
  if (cfg.kind === 'srs') {
    let items = dueItems().sort((a, b) => S.qs[a.key].due - S.qs[b.key].due).slice(0, 15);
    if (items.length < 15) { const read = bankItems(c => S.read[c.id]); const pool = (read.length ? read : bankItems()).filter(it => !S.qs[it.key]); items = items.concat(shuffle(pool).slice(0, 15 - items.length)); }
    if (items.length < 15) items = items.concat(shuffle(bankItems().filter(it => !items.includes(it))).slice(0, 15 - items.length));
    const gk = Object.keys(GENS); for (let i = 0; i < 3; i++) items.push(genItem(pick(gk)));
    return { title: 'Révision intelligente', items: shuffle(items), kind: 'srs' };
  }
  if (cfg.kind === 'errors') return { title: 'Mes erreurs', items: shuffle(errItems()).slice(0, 20), kind: 'errors' };
  if (cfg.kind === 'daily') {
    let items = shuffle(bankItems()).sort((a, b) => prio(b) - prio(a)).slice(0, 30); items = shuffle(items).slice(0, 8);
    const gk = Object.keys(GENS); items.push(genItem(pick(gk)), genItem(pick(gk)));
    return { title: 'Défi du jour', items: shuffle(items), kind: 'daily' };
  }
  if (cfg.kind === 'case') { const k = CASES.find(x => x.id === cfg.id); return { title: k.title, ctx: k.ctx, items: k.steps.map(s => Object.assign({ keep: true, pole: k.pole }, s)), kind: 'case', pole: k.pole, ordered: true, caseId: k.id }; }
}

// ---------- Séance avec correction immédiate ----------
function viewPractice(m, cfg) {
  const ses = buildSession(cfg);
  if (!ses.items.length) { m.innerHTML = `<button class="back" onclick="nav('train')">‹ Entraînement</button><h1>${ses.title}</h1><div class="card"><h3>Rien à revoir 🎉</h3><p class="small">${cfg.kind === 'errors' ? 'Aucune erreur en attente : toutes tes dernières réponses sont justes.' : 'Reviens plus tard.'}</p></div>`; return; }
  const items = ses.items.map(it => it.t === 'mcq' ? Object.assign({}, it, { ord: it.keep ? it.o.map((t, k) => ({ t, k })) : shuffle(it.o.map((t, k) => ({ t, k }))) }) : it);
  const res = []; let i = 0, streakNow = 0, best = 0;
  const back = ses.kind === 'chapter' ? `nav('chapter','${ses.ch}')` : ses.kind === 'case' ? (String(ses.caseId).startsWith('e2') ? `nav('e2list')` : `nav('tests')`) : `nav('train')`;
  const draw = () => {
    const it = items[i]; const pc = Math.round(i / items.length * 100);
    m.innerHTML = `<button class="back" onclick="${back}">‹ Quitter</button>
    <div class="testbar"><span>${ses.title}</span><span class="timer">${res.filter(Boolean).length}/${i}${streakNow >= 3 ? ' 🔥' + streakNow : ''}</span></div>
    <div class="bar"><i style="width:${pc}%"></i></div>
    ${ses.ctx ? (ses.ctx.length > 700 ? `<details class="ctx" ${i === 0 ? 'open' : ''}><summary><b>📁 Dossier technique</b> (toucher pour ouvrir/fermer)</summary>${ses.ctx}</details>` : `<div class="ctx"><b>Situation</b><br>${ses.ctx}</div>`) : ''}
    <div class="card"><div class="small">Question ${i + 1}/${items.length}${it.t === 'num' ? ' · calcul' : ''}${it.ch && ses.kind !== 'chapter' ? ' · ' + (CHAPTERS.find(c => c.id === it.ch) || {}).title : ''}</div><p class="q">${it.q}</p>
    ${it.t === 'mcq' ? it.ord.map((o, j) => `<button class="opt" data-k="${o.k}"><span class="optl">${'ABCDEF'[j]}</span>${o.t}</button>`).join('') : `<div class="inrow"><input id="na" inputmode="decimal" placeholder="Ta réponse" autocomplete="off"><span>${it.u || ''}</span></div><button class="btn" id="chk">Valider</button>`}
    <div class="fb"></div></div>`;
    const done = good => {
      res[i] = good; record(it, good); if (good) { streakNow++; best = Math.max(best, streakNow); } else streakNow = 0; markActive(); save();
      const fb = $('.fb'); fb.innerHTML = `<p class="${good ? 'okt' : 'badt'}">${good ? pick(['Exact !', 'Bravo !', 'Parfait.', 'Bien joué !']) : 'Pas tout à fait.'}</p>
        ${it.t === 'num' ? `<div class="formula left">${it.e}</div>` : `<p class="small">${it.e || ''}</p>`}
        <div class="actions">${it.ch && ses.kind !== 'chapter' ? `<button class="link" onclick="nav('chapter','${it.ch}')">Revoir le cours ›</button>` : '<span></span>'}<button class="btn" id="nx">${i + 1 < items.length ? 'Suivante' : 'Voir ma note'}</button></div>`;
      $('#nx').onclick = () => { i++; i < items.length ? (draw(), window.scrollTo(0, 0)) : finish(); };
      fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); if (typeof fx === 'function') fx(good, streakNow, fb);
    };
    m.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      const k = +b.dataset.k, good = k === it.a; m.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (+x.dataset.k === it.a) x.classList.add('good'); }); if (!good) b.classList.add('wrong'); done(good);
    });
    if ($('#chk')) { const chk = () => { const v = parseNum($('#na').value); if (isNaN(v)) { $('#na').focus(); return; } $('#na').disabled = true; $('#chk').remove(); const good = near(v, it.a); if (!good) $('.fb').insertAdjacentHTML('beforebegin', `<p class="small">Attendu : <b>${fmt(it.a, Math.abs(it.a) < 1 ? 3 : 2)} ${it.u || ''}</b></p>`); done(good); }; $('#chk').onclick = chk; $('#na').onkeydown = e => { if (e.key === 'Enter') chk(); }; $('#na').focus(); }
  };
  const finish = () => {
    const ok = res.filter(Boolean).length, note = ok / items.length * 20;
    S.tests.push({ date: new Date().toLocaleDateString('fr-FR') + ' ' + new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }), mode: ses.title, note, pole: ses.pole });
    addGrades(items, res, ses.kind === 'chapter' || ses.kind === 'case' ? 1 : 3);
    if (ses.kind === 'chapter') { const pc = Math.round(ok / items.length * 100); S.quiz[ses.ch] = Math.max(S.quiz[ses.ch] || 0, pc); S.chap[ses.ch] = { last: note, best: Math.max(note, (S.chap[ses.ch] || {}).best || 0) }; if (pc >= 60) S.read[ses.ch] = true; }
    if (ses.kind === 'daily') S.daily[today()] = note;
    if (ses.kind === 'case') { S.cases = S.cases || {}; S.cases[ses.caseId] = Math.max(note, (S.cases || {})[ses.caseId] || 0); }
    save();
    const wrong = items.map((it, k) => [it, res[k]]).filter(x => !x[1]);
    m.innerHTML = `<h1>${ses.title}</h1><div class="hero center"><div class="big">${fmt(note, 1)}<small>/20</small></div><p>${ok}/${items.length} bonnes réponses · meilleure série : ${best} ${best >= 5 ? '🔥' : ''}</p>
    <p class="small">${note >= 16 ? 'Excellent, c\'est maîtrisé.' : note >= 12 ? 'Bon travail. Les questions ratées reviendront dans tes révisions.' : note >= 10 ? 'C\'est la moyenne : relis le cours et recommence.' : 'On reprend le cours, puis on refait la série : c\'est en se trompant qu\'on apprend.'}</p></div>
    ${wrong.length ? `<h2>À retenir (${wrong.length} erreur${wrong.length > 1 ? 's' : ''})</h2>` + wrong.map(([it]) => `<div class="card badc"><p class="q">${it.q}</p><p class="small">Réponse : <b>${it.t === 'mcq' ? it.o[it.a] : fmt(it.a, 2) + ' ' + (it.u || '')}</b></p>${it.t === 'num' ? `<div class="formula left">${it.e}</div>` : `<p class="small">${it.e || ''}</p>`}</div>`).join('') : '<div class="card okc"><h3>Sans faute 💯</h3></div>'}
    <div class="actions"><button class="btn ghost" onclick="${back}">Terminer</button><button class="btn" onclick="nav('practice',${JSON.stringify(cfg).replace(/"/g, '&quot;')})">Nouvelle série</button></div>`;
    window.scrollTo(0, 0); if (typeof endFx === 'function') endFx(note);
  };
  draw();
}

// ---------- Bulletin ----------
const COEF = { PRO: 12, MA: 1.5, PC: 1.5, FR: 2.5, HG: 2.5, LV: 2, EG: 1, PS: 1, AE: 1 };
function avgOf(p) { const g = (S.grades[p] || []).slice(-5); return g.length ? g.reduce((a, b) => a + b, 0) / g.length : null; }
function bulletin() {
  const rows = [];
  const pro = ['P1', 'P2', 'P3', 'P4'].map(avgOf).filter(x => x !== null);
  rows.push({ id: 'PRO', name: 'Enseignement pro (E2 + E31 + E32)', icon: '⚡', coef: 12, avg: pro.length ? pro.reduce((a, b) => a + b, 0) / pro.length : null, sub: ['P1', 'P2', 'P3', 'P4'] });
  POLES.filter(p => p.gen).forEach(p => rows.push({ id: p.id, name: p.name, icon: p.icon, coef: COEF[p.id], avg: avgOf(p.id) }));
  const have = rows.filter(r => r.avg !== null); const tot = have.reduce((a, r) => a + r.coef, 0);
  const est = tot ? have.reduce((a, r) => a + r.avg * r.coef, 0) / tot : null;
  return { rows, est, missing: rows.length - have.length };
}
function bulletinHTML(compact) {
  const b = bulletin();
  const col = v => v === null ? '' : v >= 12 ? 'ok' : v >= 10 ? 'mid' : 'bad';
  return `<div class="hero center"><div class="small">Moyenne estimée avec les coefficients du bac</div><div class="big">${b.est === null ? '–' : fmt(b.est, 1)}<small>/20</small></div>
   <p class="small">${b.est === null ? 'Fais des quiz et des contrôles pour obtenir tes premières notes.' : b.missing ? `Il manque encore ${b.missing} matière(s) sans note.` : 'Toutes les matières ont au moins une note.'}</p></div>
   ${compact ? '' : b.rows.map(r => `<div class="row static"><span>${r.icon} ${r.name}<br><span class="small">coef. ${String(r.coef).replace('.', ',')} · ${r.sub ? r.sub.map(p => POLES.find(x => x.id === p).name + ' ' + (avgOf(p) === null ? '–' : fmt(avgOf(p), 1))).join(' · ') : ((S.grades[r.id] || []).length + ' note(s)')}</span></span><span class="badge ${col(r.avg)}">${r.avg === null ? '–' : fmt(r.avg, 1)}</span></div>`).join('') +
   `<p class="small">Moyenne de tes 5 dernières notes par matière (quiz, cas pratiques, contrôles). L'EPS, l'oral du chef-d'œuvre et les CCF pratiques ne sont pas mesurables ici : c'est un indicateur d'entraînement, pas une prédiction.</p>`}`;
}

// ---------- Vues réécrites ----------
function nav(tab, arg) {
  current = tab; window.scrollTo(0, 0);
  document.querySelectorAll('.tabbar button').forEach(b => b.classList.toggle('on', b.dataset.t === ({ chapter: 'courses', exo: 'train', cards: 'train', practice: 'train', run: 'tests', bulletin: 'tests', exam: 'home', wlevel: 'wire', wdiag: 'wire', wsbx: 'wire', pomo: 'plus', save: 'plus', plan: 'plus', labs: 'plus', lab: 'plus', e2: 'plus', e2list: 'plus', writs: 'plus', writ: 'plus', orals: 'plus', oral: 'plus', listen: 'plus', badges: 'plus', bilan: 'plus' }[tab] || tab)));
  if (typeof wStop === 'function') wStop();
  ({ home: viewHome, courses: viewCourses, chapter: viewChapter, train: viewTrain, exo: viewExo, cards: viewCards, tests: viewTests, run: viewRun, pomo: viewPomo, exam: viewExam, practice: viewPractice, bulletin: viewBulletin, wire: viewWire, wlevel: viewWLevel, wdiag: viewWDiag, wsbx: viewWSbx, plus: viewPlus, save: viewSave, plan: viewPlan, labs: viewLabs, lab: viewLab, e2list: viewE2List, e2: (m, id) => viewPractice(m, { kind: 'case', id }), writs: viewWrits, writ: viewWrit, orals: viewOrals, oral: viewOral, listen: viewListen, badges: viewBadges, bilan: viewBilan })[tab]($('#main'), arg);
  if (typeof WT !== 'undefined' && !['writ', 'oral'].includes(tab)) clearInterval(WT);
}
function viewBulletin(m) { m.innerHTML = `<button class="back" onclick="nav('tests')">‹ Contrôles</button><h1>Mon bulletin</h1>` + bulletinHTML(false) + historyChart(); }
function historyChart() {
  const t = S.tests.slice(-20); if (t.length < 2) return '';
  const w = 320, h = 120; const pts = t.map((x, i) => [10 + i * (w - 20) / (t.length - 1), h - 10 - x.note / 20 * (h - 20)]);
  return `<h2>Mes 20 dernières notes</h2><div class="card"><svg viewBox="0 0 ${w} ${h}" style="width:100%"><line x1="10" x2="${w - 10}" y1="${h - 10 - 0.5 * (h - 20)}" y2="${h - 10 - 0.5 * (h - 20)}" stroke="currentColor" opacity=".2" stroke-dasharray="4"/><polyline fill="none" stroke="var(--ac)" stroke-width="2.5" points="${pts.map(p => p.join(',')).join(' ')}"/>${pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="${t[i].note >= 10 ? 'var(--ok)' : 'var(--bad)'}"/>`).join('')}</svg><p class="small">Ligne pointillée : 10/20.</p></div>`;
}
function viewHome(m) {
  const nRead = CHAPTERS.filter(c => S.read[c.id]).length; const pct = Math.round(nRead / CHAPTERS.length * 100);
  const tmin = S.pomo.log[today()] || 0; const done = Math.floor(tmin / S.settings.focus);
  const b = bulletin(); const nDue = dueItems().length, nErr = errItems().length; const dd = S.daily[today()];
  const answered = Object.values(S.qs); const nQ = answered.reduce((a, s) => a + s.n, 0); const okQ = answered.reduce((a, s) => a + s.ok, 0);
  const next = CHAPTERS.find(c => !S.read[c.id]);
  m.innerHTML = `
  <div class="hero"><div class="small">Bac Pro MELEC · toutes matières</div><h1>Salut Ludovic 👋</h1>
  <p>${done >= S.settings.goal ? 'Objectif Pomodoro du jour atteint 🎉' : `Pomodoros : ${done}/${S.settings.goal}`} · ${dd !== undefined ? `Défi du jour : ${fmt(dd, 1)}/20 ✅` : 'Défi du jour à faire'}</p></div>
  <div class="grid4">
    <div class="stat" onclick="nav('bulletin')"><b>${b.est === null ? '–' : fmt(b.est, 1)}</b><span>moyenne estimée</span></div>
    <div class="stat"><b>${nQ}</b><span>questions faites</span></div>
    <div class="stat"><b>${nQ ? Math.round(okQ / nQ * 100) + '%' : '–'}</b><span>réussite</span></div>
    <div class="stat"><b>${streak()}🔥</b><span>jours d'affilée</span></div>
  </div>
  ${(() => { const T = typeof planTasks === 'function' ? planTasks(new Date()) : []; const ok = T.filter(t => t.done).length; const dx = S.plan && S.plan.exam ? daysTo(S.plan.exam) : null; return T.length ? `<div class="card" onclick="nav('plan')"><div style="display:flex;justify-content:space-between"><h3>🗓️ Mon programme du jour</h3><span class="small">${ok}/${T.length}</span></div><div class="track"><i style="width:${ok / T.length * 100}%"></i></div><p class="small">${dx !== null && dx >= 0 ? 'J−' + dx + ' avant les écrits · ' : ''}${T.filter(t => !t.done).slice(0, 2).map(t => t.title).join(' · ') || 'Tout est fait 🎉'}</p></div>` : ''; })()}
  <h2>S'entraîner maintenant</h2>
  <div class="card accent" onclick="nav('practice',{kind:'daily'})"><h3>🎯 Défi du jour</h3><p class="small">${dd !== undefined ? `Fait : ${fmt(dd, 1)}/20. Tu peux le refaire pour progresser.` : '10 questions toutes matières · 5 minutes'}</p></div>
  <div class="grid2">
    <button class="tile" onclick="nav('practice',{kind:'srs'})">🧠<b>Révision intelligente</b><span class="small">${nDue} à revoir</span></button>
    <button class="tile" onclick="nav('practice',{kind:'errors'})">❌<b>Mes erreurs</b><span class="small">${nErr} en attente</span></button>
    <button class="tile" onclick="nav('tests')">📝<b>Contrôle noté</b><span class="small">conditions bac</span></button>
    <button class="tile" onclick="nav('bulletin')">📊<b>Mon bulletin</b><span class="small">notes par matière</span></button>
  </div>
  <div class="bar"><i style="width:${pct}%"></i></div><p class="small">${nRead}/${CHAPTERS.length} chapitres validés</p>
  ${next ? `<div class="card" onclick="nav('chapter','${next.id}')"><div class="small">Prochain chapitre</div><h3>${next.title}</h3><p class="small">${POLES.find(p => p.id === next.pole).name} →</p></div>` : ''}
  <div class="card accent" onclick="nav('wire')"><h3>🔌 Atelier câblage — le cœur de l'entraînement</h3><p class="small">${WLEVELS.length} montages habitat, tertiaire, industrie · ${DIAGS.length} pannes à dépanner (E32) · épreuve E31 chronométrée · atelier libre.<br>${WLEVELS.filter(l => (S.wire[l.id] || {}).best >= 10).length}/${WLEVELS.length} montages réussis · ${DIAGS.filter(d => (S.wdiag[d.id] || {}).best >= 10).length}/${DIAGS.length} pannes résolues</p></div>
  <div class="grid2">
    <button class="tile" onclick="nav('labs')">🧪<b>Labos métier</b><span class="small">mesures, habilitation, réseau, automate</span></button>
    <button class="tile" onclick="nav('e2list')">📐<b>Sujets E2</b><span class="small">dossiers complets</span></button>
    <button class="tile" onclick="nav('writs')">✍️<b>Écrits</b><span class="small">français, histoire-géo</span></button>
    <button class="tile" onclick="nav('orals')">🎤<b>Oraux</b><span class="small">anglais, chef-d'œuvre</span></button>
    <button class="tile" onclick="startPomo()">🍅<b>Pomodoro</b></button>
    <button class="tile" onclick="nav('exam')">🎓<b>L'examen</b></button>
  </div>
  <p class="foot">Programmes officiels : référentiel Bac Pro MELEC (arrêté de janvier 2024) et programmes d'enseignement général de la voie professionnelle en vigueur. Cours et questions rédigés pour la révision : ils ne remplacent pas ceux de tes profs.</p>`;
}
function viewChapter(m, id) {
  const c = CHAPTERS.find(x => x.id === id); const i = CHAPTERS.indexOf(c); const p = POLES.find(x => x.id === c.pole);
  const ms = mastery(c.id); const ch = S.chap[c.id]; const ng = Object.keys(GENS).filter(k => GEN_CH[k] === c.id).length;
  const quizBox = `<div class="card accent"><h3>🧮 S'entraîner sur ce chapitre</h3>
   <p class="small">${c.quiz.length} questions${ng ? ` + ${ng} type(s) de calcul à valeurs aléatoires` : ''} · maîtrise ${ms}%${ch ? ` · dernière note ${fmt(ch.last, 1)}/20 (meilleure ${fmt(ch.best, 1)})` : ''}</p>
   <div class="bar"><i style="width:${ms}%"></i></div>
   <div class="actions"><button class="btn" onclick="nav('practice',{kind:'chapter',id:'${c.id}'})">Série de 10 questions</button><button class="btn ghost" onclick="nav('practice',{kind:'chapter',id:'${c.id}',all:true})">Tout le chapitre</button></div></div>`;
  m.innerHTML = `<button class="back" onclick="nav('courses')">‹ Cours</button>
  <div class="small">${p.icon} ${p.name} · ${c.comp ? 'compétences ' + c.comp : p.ep}</div><h1>${c.title}</h1>
  ${quizBox}
  <div class="lesson">${c.html}</div>
  <div class="actions"><button class="btn ghost" onclick="toggleRead('${c.id}')">${S.read[c.id] ? '✅ Lu' : 'Marquer comme lu'}</button><button class="btn ghost" onclick="startPomo('${c.id}')">🍅 Pomodoro</button></div>
  ${quizBox}
  <div class="actions">${i > 0 ? `<button class="btn ghost" onclick="nav('chapter','${CHAPTERS[i - 1].id}')">‹ Précédent</button>` : '<span></span>'}${i < CHAPTERS.length - 1 ? `<button class="btn ghost" onclick="nav('chapter','${CHAPTERS[i + 1].id}')">Suivant ›</button>` : ''}</div>`;
}
function viewCourses(m) {
  const sec = (gen, title) => `<div class="sect">${title}</div>` + POLES.filter(p => !!p.gen === gen).map(p => `<h2>${p.icon} ${p.name}</h2><p class="small">${gen ? p.ep + '<br>' + p.prog : 'Épreuves : ' + p.ep}</p>` + CHAPTERS.filter(c => c.pole === p.id).map(c => {
    const ms = mastery(c.id); const ch = S.chap[c.id];
    return `<div class="row" onclick="nav('chapter','${c.id}')"><span>${S.read[c.id] ? '✅' : '⬜'} ${c.title}<br><span class="small">${c.quiz.length} questions · maîtrise ${ms}%</span></span>${ch ? `<span class="badge ${ch.last >= 12 ? 'ok' : ch.last >= 10 ? 'mid' : 'bad'}">${fmt(ch.last, 1)}/20</span>` : '<span class="chev">›</span>'}</div>`; }).join('')).join('');
  const nq = CHAPTERS.reduce((a, c) => a + c.quiz.length, 0);
  m.innerHTML = `<h1>Cours</h1><p class="small">${CHAPTERS.length} chapitres · ${nq} questions · toutes les matières du Bac Pro MELEC.</p>
  <div class="grid2"><button class="tile" onclick="document.getElementById('s-pro').scrollIntoView({behavior:'smooth'})">⚡<b>Enseignement pro</b></button><button class="tile" onclick="document.getElementById('s-gen').scrollIntoView({behavior:'smooth'})">📚<b>Matières générales</b></button></div>
  <div id="s-pro"></div>` + sec(false, 'Enseignement professionnel') + '<div id="s-gen"></div>' + sec(true, 'Enseignement général');
}
function viewTrain(m) {
  const nDue = dueItems().length, nErr = errItems().length, dd = S.daily[today()];
  const groups = {}; Object.entries(GENS).forEach(([k, g]) => { const p = POLES.find(x => x.id === g.pole); const key = p.gen ? p.name : 'Électricité (enseignement pro)'; (groups[key] = groups[key] || []).push([k, g]); });
  m.innerHTML = `<h1>Entraînement</h1>
  <p class="small">La méthode la plus efficace : se tester souvent (pas seulement relire), revoir ses erreurs à intervalles croissants, mélanger les matières.</p>
  <div class="card accent" onclick="nav('practice',{kind:'daily'})"><h3>🎯 Défi du jour ${dd !== undefined ? '✅ ' + fmt(dd, 1) + '/20' : ''}</h3><p class="small">10 questions mélangées, correction immédiate.</p></div>
  <div class="row" onclick="nav('practice',{kind:'srs'})"><span>🧠 Révision intelligente<br><span class="small">Les questions à revoir aujourd'hui en priorité, puis des nouvelles</span></span><span class="badge ${nDue ? 'mid' : 'ok'}">${nDue}</span></div>
  <div class="row" onclick="nav('practice',{kind:'errors'})"><span>❌ Mes erreurs<br><span class="small">Toutes les questions ratées la dernière fois</span></span><span class="badge ${nErr ? 'bad' : 'ok'}">${nErr}</span></div>
  <div class="row" onclick="nav('cards')"><span>🃏 Fiches mémo<br><span class="small">${CARDS.length} formules et repères</span></span><span class="chev">›</span></div>
  <h2>Exercices de calcul (valeurs aléatoires, infinis)</h2>` + Object.entries(groups).map(([gname, list]) => `<div class="sect">${gname}</div>` + list.map(([k, g]) => { const st = (S.exo || {})[k]; return `<div class="row" onclick="nav('exo','${k}')"><span>${g.name}</span>${st ? `<span class="badge ${st.ok / st.n >= .7 ? 'ok' : 'mid'}">${st.ok}/${st.n}</span>` : '<span class="chev">›</span>'}</div>`; }).join('')).join('');
}
function viewExo(m, k) {
  const g = GENS[k]; const it = genItem(k); S.exo = S.exo || {}; const st = S.exo[k] = S.exo[k] || { n: 0, ok: 0 };
  m.innerHTML = `<button class="back" onclick="nav('train')">‹ Entraînement</button><h1>${g.name}</h1><p class="small">Score : ${st.ok}/${st.n}${it.t === 'num' ? ' · tolérance 2 %' : ''}</p>
  <div class="card"><p class="q">${it.q}</p>${it.t === 'mcq' ? it.o.map((o, j) => `<button class="opt" data-k="${j}">${o}</button>`).join('') : `<div class="inrow"><input id="ans" inputmode="decimal" placeholder="Ta réponse" autocomplete="off"><span>${it.u}</span></div><button class="btn" id="chk">Vérifier</button>`}<div class="fb"></div></div>`;
  const fin = good => { st.n++; if (good) st.ok++; markActive(); save();
    $('.fb').innerHTML = `<p class="${good ? 'okt' : 'badt'}">${good ? 'Bravo, c\'est juste !' : 'Pas juste.'}</p>${it.t === 'num' ? `<div class="formula left">${it.e}</div>` : `<p class="small">${it.e}</p>`}<button class="btn" onclick="nav('exo','${k}')">Exercice suivant</button>`; };
  if (it.t === 'mcq') m.querySelectorAll('.opt').forEach(b => b.onclick = () => { const good = +b.dataset.k === it.a; m.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (+x.dataset.k === it.a) x.classList.add('good'); }); if (!good) b.classList.add('wrong'); fin(good); });
  else { const chk = () => { const v = parseNum($('#ans').value); if (isNaN(v)) { $('#ans').focus(); return; } $('#chk').remove(); $('#ans').disabled = true; fin(near(v, it.a)); }; $('#chk').onclick = chk; $('#ans').onkeydown = ev => { if (ev.key === 'Enter') chk(); }; }
}
function viewTests(m) {
  const b = bulletin();
  m.innerHTML = `<h1>Contrôles</h1>
  <div class="row" onclick="nav('bulletin')"><span>📊 <b>Mon bulletin</b><br><span class="small">Moyenne par matière et moyenne estimée du bac</span></span><span class="badge ${b.est === null ? '' : b.est >= 10 ? 'ok' : 'bad'}">${b.est === null ? '–' : fmt(b.est, 1)}</span></div>
  <h2>Cas pratiques type bac</h2><p class="small">Une situation professionnelle, des questions enchaînées, correction à chaque étape.</p>` +
  CASES.map(k => { const sc = (S.cases || {})[k.id]; return `<div class="row" onclick="nav('practice',{kind:'case',id:'${k.id}'})"><span>${POLES.find(p => p.id === k.pole).icon} ${k.title}<br><span class="small">${k.ep} · ${k.steps.length} questions</span></span>${sc !== undefined ? `<span class="badge ${sc >= 12 ? 'ok' : sc >= 10 ? 'mid' : 'bad'}">${fmt(sc, 1)}</span>` : '<span class="chev">›</span>'}</div>`; }).join('') +
  `<h2>Contrôles en conditions d'examen</h2><p class="small">Chronomètre, aucune correction avant la fin, note sur 20.</p>
  <div class="card"><h3>Bac blanc mixte</h3><p class="small">20 questions tout le programme, dont 5 calculs · 25 min</p><button class="btn" onclick="nav('run',{mode:'mix'})">Commencer</button></div>
  <div class="card"><h3>Bac blanc matières générales</h3><p class="small">20 questions · 25 min</p><button class="btn" onclick="nav('run',{mode:'gen'})">Commencer</button></div>
  <div class="card"><h3>Contrôle express</h3><p class="small">10 questions · 10 min</p><button class="btn" onclick="nav('run',{mode:'express'})">Commencer</button></div>
  <div class="sect">Par matière</div>` + POLES.map(prow).join('') +
  (S.tests.length ? `<h2>Historique</h2>` + S.tests.slice().reverse().slice(0, 15).map(t => `<div class="row static"><span>${t.mode}<br><span class="small">${t.date}</span></span><span class="badge ${t.note >= 10 ? 'ok' : 'bad'}">${fmt(t.note, 1)}/20</span></div>`).join('') : '');
}
