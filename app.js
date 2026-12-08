// ==== MOTEUR DE L'APPLICATION ====
const KEY = 'melec-studio-v1';
const DEF = { read: {}, quiz: {}, tests: [], pomo: { log: {}, sessions: 0 }, cards: {}, days: {},
  settings: { focus: 25, short: 5, long: 15, cycles: 4, goal: 4, sound: true } };
let S;
try { S = Object.assign({}, DEF, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = JSON.parse(JSON.stringify(DEF)); }
S.settings = Object.assign({}, DEF.settings, S.settings || {});
S.pomo = Object.assign({ log: {}, sessions: 0 }, S.pomo || {});
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
const $ = (s, r = document) => r.querySelector(s);
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const fmt = (x, d = 2) => { const r = Math.round(x * 10 ** d) / 10 ** d; return String(r).replace('.', ','); };
const pick = a => a[Math.floor(Math.random() * a.length)];
const rint = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function markActive() { S.days[today()] = true; save(); }
function streak() { let n = 0; const d = new Date(); for (;;) { const k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); if (S.days[k]) { n++; d.setDate(d.getDate() - 1); } else break; } return n; }

// ---------- Générateurs d'exercices de calcul ----------
const GENS = {
 ohm: { name: "Loi d'Ohm", pole: 'P1', f() {
   const v = pick(['U', 'I', 'R']); const R = pick([10, 22, 47, 68, 100, 220, 470]); const I = pick([0.1, 0.2, 0.25, 0.5, 1, 1.5, 2]); const U = R * I;
   if (v === 'U') return { q: `Une résistance de <b>${R} Ω</b> est traversée par <b>${fmt(I)} A</b>. Calcule la tension U.`, a: U, u: 'V', s: `U = R × I = ${R} × ${fmt(I)} = <b>${fmt(U)} V</b>` };
   if (v === 'I') return { q: `Une tension de <b>${fmt(U)} V</b> est appliquée à une résistance de <b>${R} Ω</b>. Calcule I.`, a: I, u: 'A', s: `I = U / R = ${fmt(U)} / ${R} = <b>${fmt(I)} A</b>` };
   return { q: `Sous <b>${fmt(U)} V</b>, un récepteur absorbe <b>${fmt(I)} A</b>. Calcule sa résistance.`, a: R, u: 'Ω', s: `R = U / I = ${fmt(U)} / ${fmt(I)} = <b>${R} Ω</b>` }; } },
 puissance: { name: 'Puissance (résistif)', pole: 'P1', f() {
   const P = pick([500, 750, 1000, 1500, 2000, 2500, 3000]); const U = 230; const I = P / U;
   if (Math.random() < 0.5) return { q: `Un radiateur de <b>${P} W</b> est alimenté en <b>230 V</b>. Calcule le courant absorbé.`, a: I, u: 'A', s: `I = P / U = ${P} / 230 = <b>${fmt(I)} A</b>` };
   const R = U * U / P; return { q: `Un chauffe-eau de <b>${P} W</b> fonctionne sous <b>230 V</b>. Calcule la résistance de sa résistance chauffante.`, a: R, u: 'Ω', s: `R = U² / P = 230² / ${P} = <b>${fmt(R)} Ω</b>` }; } },
 assoc: { name: 'Série / parallèle', pole: 'P1', f() {
   const a = pick([10, 15, 20, 30, 47, 60, 100]), b = pick([10, 20, 30, 40, 60, 100, 150]);
   if (Math.random() < 0.5) { const c = pick([5, 10, 22]); const r = a + b + c; return { q: `Trois résistances <b>${a} Ω</b>, <b>${b} Ω</b> et <b>${c} Ω</b> sont en <b>série</b>. Résistance équivalente ?`, a: r, u: 'Ω', s: `Réq = ${a} + ${b} + ${c} = <b>${r} Ω</b>` }; }
   const r = a * b / (a + b); return { q: `Deux résistances <b>${a} Ω</b> et <b>${b} Ω</b> sont en <b>parallèle</b>. Résistance équivalente ?`, a: r, u: 'Ω', s: `Réq = (${a} × ${b}) / (${a} + ${b}) = <b>${fmt(r)} Ω</b>` }; } },
 energie: { name: 'Énergie et coût', pole: 'P1', f() {
   const P = pick([60, 100, 800, 1200, 1500, 2000, 2400]); const h = rint(1, 8); const j = 30; const prix = 0.2; const W = P / 1000 * h * j; const c = W * prix;
   return { q: `Un appareil de <b>${P} W</b> fonctionne <b>${h} h/jour</b> pendant <b>${j} jours</b>. Prix d'exercice : <b>0,20 €/kWh</b>. Calcule le coût.`, a: c, u: '€', s: `W = ${P / 1000} kW × ${h} h × ${j} = ${fmt(W)} kWh<br>Coût = ${fmt(W)} × 0,20 = <b>${fmt(c)} €</b>` }; } },
 mono: { name: 'Monophasé (P, I, S)', pole: 'P1', f() {
   const I = pick([2, 4, 5, 8, 10, 12, 16]); const cos = pick([0.7, 0.8, 0.85, 0.9, 0.95]); const P = 230 * I * cos; const v = rint(0, 2);
   if (v === 0) return { q: `Récepteur en 230 V : I = <b>${I} A</b>, cos φ = <b>${fmt(cos)}</b>. Calcule la puissance active.`, a: P, u: 'W', s: `P = U·I·cos φ = 230 × ${I} × ${fmt(cos)} = <b>${fmt(P, 1)} W</b>` };
   if (v === 1) return { q: `Un moteur monophasé absorbe <b>${fmt(P, 0)} W</b> sous 230 V avec cos φ = <b>${fmt(cos)}</b>. Calcule I.`, a: Math.round(P) / (230 * cos), u: 'A', s: `I = P / (U·cos φ) = ${fmt(P, 0)} / (230 × ${fmt(cos)}) = <b>${fmt(Math.round(P) / (230 * cos))} A</b>` };
   const Sa = 230 * I; return { q: `Récepteur 230 V absorbant <b>${I} A</b>. Calcule la puissance apparente S.`, a: Sa, u: 'VA', s: `S = U·I = 230 × ${I} = <b>${Sa} VA</b>` }; } },
 tri: { name: 'Triphasé', pole: 'P1', f() {
   const P = pick([3, 4, 5.5, 7.5, 11, 15, 22]) * 1000; const cos = pick([0.8, 0.82, 0.85, 0.88]); const I = P / (Math.sqrt(3) * 400 * cos);
   if (Math.random() < 0.6) return { q: `Récepteur triphasé 400 V : P = <b>${fmt(P / 1000, 1)} kW</b>, cos φ = <b>${fmt(cos)}</b>. Calcule le courant en ligne.`, a: I, u: 'A', s: `I = P / (√3·U·cos φ) = ${P} / (1,732 × 400 × ${fmt(cos)}) = <b>${fmt(I)} A</b>` };
   const Ii = pick([6, 10, 16, 25, 32]); const Pp = Math.sqrt(3) * 400 * Ii * cos; return { q: `Moteur triphasé 400 V, I = <b>${Ii} A</b>, cos φ = <b>${fmt(cos)}</b>. Calcule la puissance absorbée (en W).`, a: Pp, u: 'W', s: `P = √3 × 400 × ${Ii} × ${fmt(cos)} = <b>${fmt(Pp, 0)} W</b>` }; } },
 moteur: { name: 'Moteur : vitesse, glissement, rendement', pole: 'P2', f() {
   const v = rint(0, 2); const p = pick([1, 2, 3]); const ns = 3000 / p;
   if (v === 0) return { q: `Moteur asynchrone à <b>${p} paire(s) de pôles</b> sur réseau 50 Hz. Vitesse de synchronisme ?`, a: ns, u: 'tr/min', s: `ns = 60 × f / p = 60 × 50 / ${p} = <b>${ns} tr/min</b>` };
   if (v === 1) { const g = pick([2, 3, 4, 5, 6]); const n = ns * (1 - g / 100); return { q: `ns = <b>${ns} tr/min</b>, vitesse mesurée n = <b>${fmt(n, 0)} tr/min</b>. Calcule le glissement (en %).`, a: g, u: '%', s: `g = (ns − n)/ns = (${ns} − ${fmt(n, 0)}) / ${ns} = <b>${g} %</b>` }; }
   const Pu = pick([1.5, 2.2, 4, 5.5, 7.5]); const eta = pick([0.8, 0.84, 0.86, 0.88]); const Pa = Pu / eta;
   return { q: `Un moteur fournit <b>${fmt(Pu, 1)} kW</b> utiles et absorbe <b>${fmt(Pa)} kW</b>. Calcule le rendement (en %).`, a: eta * 100, u: '%', s: `η = Pu / Pa = ${fmt(Pu, 1)} / ${fmt(Pa)} = <b>${fmt(eta * 100, 0)} %</b>` }; } },
 chute: { name: 'Chute de tension', pole: 'P4', f() {
   const L = pick([15, 20, 25, 30, 40, 50]); const S2 = pick([[1.5, 10], [2.5, 16], [2.5, 20], [6, 32], [10, 40]]); const rho = 0.023; const dU = 2 * rho * L * S2[1] / S2[0]; const pc = dU / 230 * 100;
   return { q: `Circuit monophasé 230 V, cuivre (ρ = 0,023 Ω·mm²/m), longueur <b>${L} m</b>, section <b>${fmt(S2[0], 1)} mm²</b>, courant <b>${S2[1]} A</b>. Calcule la chute de tension en %.`, a: pc, u: '%', s: `ΔU = 2 × 0,023 × ${L} × ${S2[1]} / ${fmt(S2[0], 1)} = ${fmt(dU)} V<br>ΔU% = ${fmt(dU)} / 230 × 100 = <b>${fmt(pc)} %</b> ${pc > 5 ? '→ trop élevé (> 5 %)' : pc > 3 ? '→ OK pour les prises, pas pour l\'éclairage' : '→ conforme (≤ 3 %)'}` }; } },
 tt: { name: 'Prise de terre (TT)', pole: 'P2', f() {
   const Id = pick([0.03, 0.3, 0.5, 1]); const UL = pick([50, 50, 25]); const R = UL / Id;
   return { q: `Schéma TT, différentiel <b>${Id >= 1 ? Id + ' A' : Id * 1000 + ' mA'}</b>, local ${UL === 50 ? 'sec (UL = 50 V)' : 'mouillé (UL = 25 V)'}. Résistance de terre maximale ?`, a: R, u: 'Ω', s: `RA ≤ UL / IΔn = ${UL} / ${fmt(Id, 3)} = <b>${fmt(R, 1)} Ω</b>` }; } },
 ip: { name: 'Adressage IP', pole: 'P3', f() {
   const n = pick([24, 25, 26, 27, 28, 16]); const h = 2 ** (32 - n) - 2;
   return { q: `Combien de machines peut-on adresser dans un réseau <b>/${n}</b> ?`, a: h, u: 'hôtes', s: `2^(32 − ${n}) − 2 = 2^${32 - n} − 2 = <b>${h}</b>` }; } },
};

// ---------- Navigation ----------
const TABS = [['home', '🏠', 'Accueil'], ['courses', '📚', 'Cours'], ['train', '🧮', 'Entraîn.'], ['tests', '📝', 'Contrôles'], ['wire', '🔌', 'Câblage'], ['plus', '➕', 'Plus']];
let current = 'home';
function nav(tab, arg) {
  current = tab; const m = $('#main'); m.scrollTop = 0; window.scrollTo(0, 0);
  document.querySelectorAll('.tabbar button').forEach(b => b.classList.toggle('on', b.dataset.t === tab.split(':')[0]));
  ({ home: viewHome, courses: viewCourses, chapter: viewChapter, train: viewTrain, exo: viewExo, cards: viewCards, tests: viewTests, run: viewRun, pomo: viewPomo, exam: viewExam })[tab](m, arg);
}
function buildTabs() {
  $('.tabbar').innerHTML = TABS.map(t => `<button data-t="${t[0]}" onclick="nav('${t[0]}')"><span>${t[1]}</span>${t[2]}</button>`).join('');
}

// ---------- Accueil ----------
function viewHome(m) {
  const nRead = CHAPTERS.filter(c => S.read[c.id]).length; const pct = Math.round(nRead / CHAPTERS.length * 100);
  const last = S.tests.slice(-5); const avg = last.length ? last.reduce((a, t) => a + t.note, 0) / last.length : null;
  const tmin = S.pomo.log[today()] || 0; const done = Math.floor(tmin / S.settings.focus);
  const next = CHAPTERS.find(c => !S.read[c.id]) || CHAPTERS.find(c => (S.quiz[c.id] || 0) < 80);
  const weak = CHAPTERS.filter(c => S.quiz[c.id] !== undefined && S.quiz[c.id] < 60);
  m.innerHTML = `
  <div class="hero"><div class="small">Bac Pro MELEC · référentiel 2024 · examen dès 2026</div><h1>Salut Ludovic 👋</h1>
  <p>${done >= S.settings.goal ? 'Objectif du jour atteint, bravo ! 🎉' : `Objectif du jour : ${done}/${S.settings.goal} Pomodoros`}</p></div>
  <div class="grid4">
    <div class="stat"><b>${pct}%</b><span>cours lus</span></div>
    <div class="stat"><b>${avg === null ? '–' : fmt(avg, 1)}</b><span>moy. contrôles /20</span></div>
    <div class="stat"><b>${tmin}</b><span>min aujourd'hui</span></div>
    <div class="stat"><b>${streak()}🔥</b><span>jours d'affilée</span></div>
  </div>
  <div class="bar"><i style="width:${pct}%"></i></div>
  ${next ? `<div class="card accent" onclick="nav('chapter','${next.id}')"><div class="small">Prochaine étape</div><h3>${next.title}</h3><p class="small">${S.read[next.id] ? 'Refaire le quiz pour dépasser 80 %' : `≈ ${next.mins} min de lecture`} →</p></div>` : '<div class="card accent"><h3>Tout est lu et maîtrisé 💪</h3><p class="small">Enchaîne les contrôles mixtes.</p></div>'}
  ${weak.length ? `<h2>À retravailler</h2>${weak.map(c => `<div class="row" onclick="nav('chapter','${c.id}')"><span>${c.title}</span><span class="badge bad">${S.quiz[c.id]}%</span></div>`).join('')}` : ''}
  <h2>Accès rapide</h2>
  <div class="grid2">
    <button class="tile" onclick="startPomo()">🍅<b>Lancer un Pomodoro</b></button>
    <button class="tile" onclick="nav('tests')">📝<b>Contrôle</b></button>
    <button class="tile" onclick="nav('cards')">🃏<b>Fiches mémo</b></button>
    <button class="tile" onclick="nav('exam')">🎓<b>L'examen</b></button>
  </div>
  ${S.tests.length ? `<h2>Derniers contrôles</h2>${S.tests.slice(-4).reverse().map(t => `<div class="row"><span>${t.mode}<br><span class="small">${t.date}</span></span><span class="badge ${t.note >= 10 ? 'ok' : 'bad'}">${fmt(t.note, 1)}/20</span></div>`).join('')}` : ''}
  <p class="foot">Programme : référentiel officiel du Bac Pro MELEC (annexes de l'arrêté de janvier 2024, éduscol), 1re session d'examen 2026. Cours rédigés pour la révision : ils ne remplacent pas ceux de tes profs.</p>`;
}

// ---------- Cours ----------
function viewCourses(m) {
  const sec = (gen, title) => `<div class="sect">${title}</div>` + POLES.filter(p => !!p.gen === gen).map(p => `<h2>${p.icon} ${p.name}</h2><p class="small">${gen ? p.ep + '<br>' + p.prog : 'Épreuves : ' + p.ep}</p>` + CHAPTERS.filter(c => c.pole === p.id).map((c, i) => {
     const sc = S.quiz[c.id]; return `<div class="row" onclick="nav('chapter','${c.id}')"><span>${S.read[c.id] ? '✅' : '⬜'} ${c.title}<br><span class="small">${c.mins} min${c.comp ? ' · ' + c.comp : ''}</span></span>${sc !== undefined ? `<span class="badge ${sc >= 80 ? 'ok' : sc >= 60 ? 'mid' : 'bad'}">${sc}%</span>` : '<span class="chev">›</span>'}</div>`; }).join('')).join('');
  m.innerHTML = `<h1>Cours</h1><p class="small">${CHAPTERS.length} chapitres : toutes les matières du Bac Pro MELEC, programmes officiels en vigueur.</p>
  <div class="grid2"><button class="tile" onclick="document.getElementById('s-pro').scrollIntoView({behavior:'smooth'})">⚡<b>Enseignement pro</b></button><button class="tile" onclick="document.getElementById('s-gen').scrollIntoView({behavior:'smooth'})">📚<b>Matières générales</b></button></div>
  <div id="s-pro"></div>` + sec(false, 'Enseignement professionnel') + '<div id="s-gen"></div>' + sec(true, 'Enseignement général');
}
function viewChapter(m, id) {
  const c = CHAPTERS.find(x => x.id === id); const i = CHAPTERS.indexOf(c); const p = POLES.find(x => x.id === c.pole);
  m.innerHTML = `<button class="back" onclick="nav('courses')">‹ Cours</button>
  <div class="small">${p.icon} ${p.name} · ${c.comp ? 'compétences ' + c.comp : p.ep}</div><h1>${c.title}</h1>
  <div class="lesson">${c.html}</div>
  <div class="actions">
   <button class="btn" onclick="toggleRead('${c.id}')">${S.read[c.id] ? '✅ Lu' : 'Marquer comme lu'}</button>
   <button class="btn ghost" onclick="startPomo('${c.id}')">🍅 Pomodoro sur ce chapitre</button>
  </div>
  <h2>Quiz du chapitre</h2><div id="quiz"></div>
  <div class="actions">${i > 0 ? `<button class="btn ghost" onclick="nav('chapter','${CHAPTERS[i - 1].id}')">‹ Précédent</button>` : '<span></span>'}${i < CHAPTERS.length - 1 ? `<button class="btn ghost" onclick="nav('chapter','${CHAPTERS[i + 1].id}')">Suivant ›</button>` : ''}</div>`;
  renderQuiz($('#quiz'), c);
}
function toggleRead(id) { S.read[id] = !S.read[id]; markActive(); save(); nav('chapter', id); }
function renderQuiz(el, c) {
  const st = { i: 0, ok: 0, qs: shuffle(c.quiz) };
  const draw = () => {
    if (st.i >= st.qs.length) { const pc = Math.round(st.ok / st.qs.length * 100); S.quiz[c.id] = Math.max(S.quiz[c.id] || 0, pc); if (!S.read[c.id] && pc >= 60) S.read[c.id] = true; markActive(); save();
      el.innerHTML = `<div class="card"><h3>${pc >= 80 ? '🎉' : pc >= 60 ? '👍' : '💪'} ${st.ok}/${st.qs.length} — ${pc}%</h3><p class="small">${pc >= 80 ? 'Chapitre maîtrisé.' : 'Relis les parties où tu as hésité, puis recommence.'}</p><button class="btn" id="again">Recommencer</button></div>`;
      $('#again', el).onclick = () => renderQuiz(el, c); return; }
    const q = st.qs[st.i]; const order = shuffle(q.o.map((t, k) => ({ t, k })));
    el.innerHTML = `<div class="card"><div class="small">Question ${st.i + 1}/${st.qs.length}</div><p class="q">${q.q}</p>${order.map(o => `<button class="opt" data-k="${o.k}">${esc(o.t)}</button>`).join('')}<div class="fb"></div></div>`;
    el.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      const k = +b.dataset.k; const good = k === q.a; if (good) st.ok++;
      el.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add('good'); });
      if (!good) b.classList.add('wrong');
      $('.fb', el).innerHTML = `<p class="${good ? 'okt' : 'badt'}">${good ? 'Exact !' : 'Pas tout à fait.'}</p><p class="small">${q.e}</p><button class="btn" id="nx">${st.i + 1 < st.qs.length ? 'Suivante' : 'Résultat'}</button>`;
      $('#nx', el).onclick = () => { st.i++; draw(); el.scrollIntoView({ block: 'start', behavior: 'smooth' }); };
      $('.fb', el).scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
  };
  draw();
}

// ---------- Entraînement ----------
function viewTrain(m) {
  m.innerHTML = `<h1>Entraînement</h1><p class="small">Exercices de calcul générés à l'infini, avec correction détaillée. Les valeurs changent à chaque fois.</p>
  <div class="card accent" onclick="nav('cards')"><h3>🃏 Fiches mémo</h3><p class="small">${CARDS.length} formules et définitions à retenir, avec répétition espacée.</p></div>
  <h2>Exercices de calcul</h2>` + Object.entries(GENS).map(([k, g], idx, arr) => { const head = (idx === 0 || (POLES.find(p => p.id === arr[idx - 1][1].pole) || {}).gen !== (POLES.find(p => p.id === g.pole) || {}).gen || (POLES.find(p => p.id === g.pole).gen && arr[idx - 1][1].pole !== g.pole)) ? `<div class="sect">${POLES.find(p => p.id === g.pole).gen ? POLES.find(p => p.id === g.pole).name : 'Électricité (enseignement pro)'}</div>` : ''; const st = (S.exo || {})[k]; return head + `<div class="row" onclick="nav('exo','${k}')"><span>${g.name}</span>${st ? `<span class="badge ${st.ok / st.n >= .7 ? 'ok' : 'mid'}">${st.ok}/${st.n}</span>` : '<span class="chev">›</span>'}</div>`; }).join('');
}
function parseNum(v) { return parseFloat(String(v).replace(/\s/g, '').replace(',', '.')); }
function near(a, b) { return Math.abs(a - b) <= Math.max(Math.abs(b) * 0.02, 0.011); }
function viewExo(m, k) {
  const g = GENS[k]; const e = g.f(); S.exo = S.exo || {}; const st = S.exo[k] = S.exo[k] || { n: 0, ok: 0 };
  m.innerHTML = `<button class="back" onclick="nav('train')">‹ Entraînement</button><h1>${g.name}</h1><p class="small">Score : ${st.ok}/${st.n} · tolérance 2 %</p>
  <div class="card"><p class="q">${e.q}</p><div class="inrow"><input id="ans" inputmode="decimal" placeholder="Ta réponse" autocomplete="off"><span>${e.u}</span></div>
  <button class="btn" id="chk">Vérifier</button><div class="fb"></div></div>`;
  const chk = () => { const v = parseNum($('#ans').value); if (isNaN(v)) { $('#ans').focus(); return; } const good = near(v, e.a); st.n++; if (good) st.ok++; markActive(); save();
    $('#chk').remove(); $('#ans').disabled = true;
    $('.fb').innerHTML = `<p class="${good ? 'okt' : 'badt'}">${good ? 'Bravo, c\'est juste !' : 'Pas juste.'}</p><div class="formula left">${e.s}</div><button class="btn" onclick="nav('exo','${k}')">Exercice suivant</button>`; };
  $('#chk').onclick = chk; $('#ans').onkeydown = ev => { if (ev.key === 'Enter') chk(); };
}

// ---------- Fiches mémo (Leitner) ----------
function viewCards(m) {
  const box = i => S.cards[i] || 1;
  const pool = CARDS.map((c, i) => i).sort((a, b) => box(a) - box(b) || Math.random() - .5);
  let idx = 0;
  const counts = [1, 2, 3].map(b => CARDS.filter((c, i) => box(i) === b).length);
  const draw = () => {
    const i = pool[idx % pool.length]; const c = CARDS[i];
    m.innerHTML = `<button class="back" onclick="nav('train')">‹ Entraînement</button><h1>Fiches mémo</h1>
    <div class="grid3"><div class="stat"><b>${counts[0]}</b><span>à apprendre</span></div><div class="stat"><b>${counts[1]}</b><span>en cours</span></div><div class="stat"><b>${counts[2]}</b><span>sues</span></div></div>
    <div class="flash" id="fl"><div class="small">Touchez pour retourner</div><h2>${c[0]}</h2><div class="back-face">${c[1]}</div></div>
    <div class="actions" id="ra" style="visibility:hidden"><button class="btn bad" id="no">À revoir</button><button class="btn good" id="yes">Je savais</button></div>`;
    $('#fl').onclick = () => { $('#fl').classList.add('on'); $('#ra').style.visibility = 'visible'; };
    const rate = ok => { const old = box(i); S.cards[i] = ok ? Math.min(3, old + 1) : 1; counts[old - 1]--; counts[S.cards[i] - 1]++; markActive(); save(); idx++; draw(); };
    $('#no').onclick = () => rate(false); $('#yes').onclick = () => rate(true);
  };
  draw();
}

// ---------- Contrôles ----------
const prow = p => `<div class="row" onclick="nav('run',{mode:'pole',pole:'${p.id}'})"><span>${p.icon} ${p.name}<br><span class="small">jusqu'à 15 questions · 15 min</span></span><span class="chev">›</span></div>`;
function viewTests(m) {
  m.innerHTML = `<h1>Contrôles</h1><p class="small">Conditions d'examen : chronomètre, pas de correction avant la fin, note sur 20.</p>
  <div class="card"><h3>Bac blanc mixte</h3><p class="small">20 questions tirées de tout le programme, dont 5 calculs. 25 min.</p><button class="btn" onclick="nav('run',{mode:'mix'})">Commencer</button></div>
  <div class="card"><h3>Contrôle express</h3><p class="small">10 questions, 10 min.</p><button class="btn" onclick="nav('run',{mode:'express'})">Commencer</button></div>
  <div class="card"><h3>Bac blanc matières générales</h3><p class="small">20 questions : maths, physique, français, histoire-géo-EMC, anglais, éco-gestion, PSE… 25 min.</p><button class="btn" onclick="nav('run',{mode:'gen'})">Commencer</button></div>
  <div class="sect">Enseignement professionnel</div>` + POLES.filter(p => !p.gen).map(prow).join('') + `<div class="sect">Matières générales</div>` + POLES.filter(p => p.gen).map(prow).join('') +
  (S.tests.length ? `<h2>Historique</h2>` + S.tests.slice().reverse().slice(0, 15).map(t => `<div class="row"><span>${t.mode}<br><span class="small">${t.date}</span></span><span class="badge ${t.note >= 10 ? 'ok' : 'bad'}">${fmt(t.note, 1)}/20</span></div>`).join('') : '');
}
let testTimer = null;
function viewRun(m, cfg) {
  clearInterval(testTimer);
  let chs = CHAPTERS, n = 20, calc = 5, dur = 25, label = 'Bac blanc mixte';
  if (cfg.mode === 'express') { n = 10; calc = 2; dur = 10; label = 'Contrôle express'; }
  if (cfg.mode === 'pole') { chs = CHAPTERS.filter(c => c.pole === cfg.pole); n = 15; calc = 3; dur = 15; label = POLES.find(p => p.id === cfg.pole).name; }
  if (cfg.mode === 'gen') { chs = CHAPTERS.filter(c => POLES.find(p => p.id === c.pole).gen); calc = 4; label = 'Bac blanc matières générales'; }
  const poleIds = new Set(chs.map(c => c.pole));
  const gks = Object.keys(GENS).filter(k => poleIds.has(GENS[k].pole) || (cfg.mode === 'pole' && ['P2', 'P4'].includes(cfg.pole) && GENS[k].pole === 'P1'));
  if (!gks.length) calc = 0; const nums = [];
  const mcq = shuffle(chs.flatMap(c => c.quiz.map(q => Object.assign({ t: 'mcq', ch: c.id, pole: c.pole, key: qkey(c.id, q) }, q)))).slice(0, n - calc);
  for (let i = 0; i < calc; i++) nums.push(genItem(pick(gks)));
  const qs = shuffle(mcq.concat(nums)).map(q => q.t === 'mcq' ? Object.assign({}, q, { ord: q.keep ? q.o.map((t, k) => ({ t, k })) : shuffle(q.o.map((t, k) => ({ t, k }))) }) : q);
  const ans = new Array(qs.length).fill(null); let i = 0; const end = Date.now() + dur * 60000;
  const tick = () => { const r = Math.max(0, end - Date.now()); const t = $('#tt'); if (t) t.textContent = Math.floor(r / 60000) + ':' + String(Math.floor(r / 1000) % 60).padStart(2, '0'); if (r <= 0) finish(); };
  const draw = () => {
    const q = qs[i];
    m.innerHTML = `<div class="testbar"><span>${label}</span><span id="tt" class="timer"></span></div>
    <div class="dots">${qs.map((x, k) => `<i class="${k === i ? 'cur' : ''} ${ans[k] !== null && ans[k] !== '' ? 'done' : ''}" data-k="${k}"></i>`).join('')}</div>
    <div class="card"><div class="small">Question ${i + 1}/${qs.length}${q.t === 'num' ? ' · calcul' : ''}</div><p class="q">${q.q}</p>
    ${q.t === 'mcq' ? q.ord.map(o => `<button class="opt ${ans[i] === o.k ? 'sel' : ''}" data-k="${o.k}">${o.t}</button>`).join('') : `<div class="inrow"><input id="na" inputmode="decimal" value="${ans[i] ?? ''}" placeholder="Ta réponse"><span>${q.u}</span></div>`}</div>
    <div class="actions"><button class="btn ghost" id="pv" ${i === 0 ? 'disabled' : ''}>‹</button>${i < qs.length - 1 ? '<button class="btn" id="nx">Suivante ›</button>' : '<button class="btn good" id="fin">Rendre la copie</button>'}</div>`;
    tick();
    m.querySelectorAll('.opt').forEach(b => b.onclick = () => { ans[i] = +b.dataset.k; draw(); });
    m.querySelectorAll('.dots i').forEach(d => d.onclick = () => { saveNum(); i = +d.dataset.k; draw(); });
    const saveNum = () => { const el = $('#na'); if (el) ans[i] = el.value; };
    $('#pv').onclick = () => { saveNum(); i--; draw(); };
    if ($('#nx')) $('#nx').onclick = () => { saveNum(); i++; draw(); };
    if ($('#fin')) $('#fin').onclick = () => { saveNum(); const left = ans.filter(a => a === null || a === '').length; if (!left || confirmInline(left)) finish(); };
  };
  const confirmInline = left => { const b = $('#fin'); if (b.dataset.c) return true; b.dataset.c = 1; b.textContent = `${left} sans réponse — rendre quand même ?`; return false; };
  let finished = false;
  const finish = () => {
    if (finished) return; finished = true; clearInterval(testTimer); const el = $('#na'); if (el) ans[i] = el.value;
    let ok = 0; const res = qs.map((q, k) => { const g = q.t === 'mcq' ? ans[k] === q.a : (ans[k] !== null && ans[k] !== '' && near(parseNum(ans[k]), q.a)); if (g) ok++; return g; });
    qs.forEach((q, k) => record(q, res[k])); addGrades(qs, res, 3);
    const note = ok / qs.length * 20; S.tests.push({ pole: cfg.pole, date: new Date().toLocaleDateString('fr-FR') + ' ' + new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }), mode: label, note }); markActive(); save();
    m.innerHTML = `<h1>Résultat</h1><div class="hero center"><div class="big">${fmt(note, 1)}<small>/20</small></div><p>${ok}/${qs.length} bonnes réponses</p><p class="small">${note >= 16 ? 'Excellent niveau.' : note >= 12 ? 'Solide, continue.' : note >= 10 ? 'Juste au-dessus de la moyenne : cible tes points faibles.' : 'Reprends les cours concernés puis refais un contrôle.'}</p></div>
    <h2>Correction</h2>` + qs.map((q, k) => `<div class="card ${res[k] ? 'okc' : 'badc'}"><div class="small">${k + 1}. ${res[k] ? '✅' : '❌'}</div><p class="q">${q.q}</p>
      ${q.t === 'mcq' ? `<p class="small">Ta réponse : ${ans[k] === null ? '—' : q.o[ans[k]]}<br>Bonne réponse : <b>${q.o[q.a]}</b></p><p class="small">${q.e}</p>${q.ch ? `<button class="link" onclick="nav('chapter','${q.ch}')">Revoir le cours ›</button>` : ''}`
       : `<p class="small">Ta réponse : ${ans[k] || '—'} ${q.u}</p><div class="formula left">${q.e}</div>`}</div>`).join('') +
     `<div class="actions"><button class="btn" onclick="nav('tests')">Retour aux contrôles</button></div>`;
    m.scrollTop = 0; window.scrollTo(0, 0);
  };
  draw(); testTimer = setInterval(() => { if (!finished && current === 'run') tick(); else if (current !== 'run') clearInterval(testTimer); }, 1000);
}

// ---------- Pomodoro ----------
const P = { mode: 'focus', running: false, end: 0, left: null, cycle: 0, subject: '' };
try { Object.assign(P, JSON.parse(localStorage.getItem(KEY + '-pomo') || '{}')); } catch (e) {}
function psave() { try { localStorage.setItem(KEY + '-pomo', JSON.stringify(P)); } catch (e) {} }
const pdur = mode => S.settings[mode] * 60000;
function premain() { return P.running ? Math.max(0, P.end - Date.now()) : (P.left ?? pdur(P.mode)); }
function startPomo(ch) { if (ch) P.subject = ch; if (!P.running && P.mode === 'focus') { P.left = P.left ?? pdur('focus'); pstart(); } nav('pomo'); }
function pstart() { if (P.running) return; P.end = Date.now() + (P.left ?? pdur(P.mode)); P.running = true; P.left = null; psave(); ensureNotif(); primeAudio(); }
function ppause() { if (!P.running) return; P.left = premain(); P.running = false; psave(); }
function preset(mode) { P.running = false; P.mode = mode || P.mode; P.left = pdur(P.mode); psave(); }
function ensureNotif() { try { if (window.Notification && Notification.permission === 'default') Notification.requestPermission(); } catch (e) {} }
let AC = null;
function primeAudio() { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) {} }
function beep() { if (!S.settings.sound) return; try { primeAudio(); const a = AC; [0, .25, .5].forEach(t => { const o = a.createOscillator(), g = a.createGain(); o.frequency.value = 880; o.connect(g); g.connect(a.destination); g.gain.setValueAtTime(.2, a.currentTime + t); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + t + .2); o.start(a.currentTime + t); o.stop(a.currentTime + t + .22); }); } catch (e) {} if (navigator.vibrate) navigator.vibrate([200, 100, 200]); }
function notify(msg) { try { if (window.Notification && Notification.permission === 'granted') new Notification('MELEC Studio', { body: msg }); } catch (e) {} }
function pcomplete() {
  P.running = false;
  if (P.mode === 'focus') { const d = today(); S.pomo.log[d] = (S.pomo.log[d] || 0) + S.settings.focus; S.pomo.sessions++; if (P.subject) { S.pomo.bySub = S.pomo.bySub || {}; S.pomo.bySub[P.subject] = (S.pomo.bySub[P.subject] || 0) + S.settings.focus; } markActive(); save();
    P.cycle++; P.mode = P.cycle % S.settings.cycles === 0 ? 'long' : 'short'; beep(); notify('Session terminée ! Pause ' + (P.mode === 'long' ? 'longue' : 'courte') + '.'); }
  else { P.mode = 'focus'; beep(); notify('Pause terminée, on reprend !'); }
  P.left = pdur(P.mode); psave(); pstart();
}
function pskip() { P.running = false; if (P.mode === 'focus') { P.cycle++; P.mode = P.cycle % S.settings.cycles === 0 ? 'long' : 'short'; } else P.mode = 'focus'; P.left = pdur(P.mode); psave(); nav('pomo'); }
setInterval(() => { if (P.running && premain() <= 0) pcomplete(); updPomo(); }, 500);
document.addEventListener('visibilitychange', () => { if (P.running && premain() <= 0) pcomplete(); });
const PLAB = { focus: 'Concentration', short: 'Pause courte', long: 'Pause longue' };
function updPomo() {
  const r = premain(); const txt = Math.floor(r / 60000) + ':' + String(Math.floor(r / 1000) % 60).padStart(2, '0');
  const mini = $('#mini'); if (mini) { mini.style.display = P.running ? 'flex' : 'none'; mini.innerHTML = `🍅 ${txt}`; }
  if (current !== 'pomo') return;
  const t = $('#ptime'); if (!t) return; t.textContent = txt;
  const frac = 1 - r / pdur(P.mode); $('#ring').style.strokeDashoffset = String(691 * (1 - frac));
  $('#pbtn').textContent = P.running ? 'Pause' : (r < pdur(P.mode) ? 'Reprendre' : 'Démarrer');
  document.title = P.running ? txt + ' · ' + PLAB[P.mode] : 'MELEC Studio';
}
function viewPomo(m) {
  const st = S.settings; const tmin = S.pomo.log[today()] || 0;
  const week = [...Array(7)].map((_, k) => { const d = new Date(); d.setDate(d.getDate() - 6 + k); const key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); return { l: d.toLocaleDateString('fr-FR', { weekday: 'narrow' }), v: S.pomo.log[key] || 0 }; });
  const mx = Math.max(60, ...week.map(w => w.v));
  m.innerHTML = `<h1>Pomodoro</h1>
  <div class="modes">${['focus', 'short', 'long'].map(k => `<button class="${P.mode === k ? 'on' : ''}" onclick="preset('${k}');nav('pomo')">${PLAB[k]}</button>`).join('')}</div>
  <div class="ringwrap"><svg viewBox="0 0 240 240"><circle cx="120" cy="120" r="110" class="rbg"/><circle id="ring" cx="120" cy="120" r="110" class="rfg ${P.mode}" stroke-dasharray="691" stroke-dashoffset="691"/></svg>
   <div class="rin"><div id="ptime" class="ptime"></div><div class="small">${PLAB[P.mode]} · cycle ${P.cycle % st.cycles + 1}/${st.cycles}</div></div></div>
  <div class="actions"><button class="btn ghost" onclick="preset();nav('pomo')">↺</button><button class="btn" id="pbtn" onclick="P.running?ppause():pstart();updPomo()">Démarrer</button><button class="btn ghost" onclick="pskip()">⏭</button></div>
  <label class="lbl">Chapitre travaillé</label><select id="psub"><option value="">— libre —</option>${CHAPTERS.map(c => `<option value="${c.id}" ${P.subject === c.id ? 'selected' : ''}>${c.title}</option>`).join('')}</select>
  ${P.subject ? `<button class="link" onclick="nav('chapter','${P.subject}')">Ouvrir ce chapitre ›</button>` : ''}
  <h2>Aujourd'hui : ${tmin} min · ${Math.floor(tmin / st.focus)}/${st.goal} 🍅</h2>
  <div class="week">${week.map(w => `<div><i style="height:${Math.round(w.v / mx * 80)}px"></i><span>${w.l}</span><small>${w.v}</small></div>`).join('')}</div>
  <p class="small">Total : ${S.pomo.sessions} sessions · ${Object.values(S.pomo.log).reduce((a, b) => a + b, 0)} min de travail</p>
  <h2>Réglages</h2>
  <div class="settings">${[['focus', 'Travail (min)'], ['short', 'Pause courte'], ['long', 'Pause longue'], ['cycles', 'Sessions avant pause longue'], ['goal', 'Objectif / jour']].map(([k, l]) => `<label>${l}<input type="number" min="1" max="120" value="${st[k]}" data-k="${k}"></label>`).join('')}
  <label>Son et vibration<input type="checkbox" ${st.sound ? 'checked' : ''} id="snd"></label></div>
  <p class="small">Astuce : pendant la concentration, téléphone en mode avion et une seule tâche. En pause, lève-toi, bois de l'eau, pas d'écran.</p>`;
  $('#psub').onchange = e => { P.subject = e.target.value; psave(); nav('pomo'); };
  m.querySelectorAll('.settings input[type=number]').forEach(inp => inp.onchange = () => { const v = Math.max(1, Math.min(120, parseInt(inp.value) || 1)); st[inp.dataset.k] = v; save(); if (!P.running) { P.left = null; psave(); } updPomo(); });
  $('#snd').onchange = e => { st.sound = e.target.checked; save(); };
  updPomo();
}

// ---------- Examen ----------
function viewExam(m) {
  m.innerHTML = `<button class="back" onclick="nav('home')">‹ Accueil</button><h1>L'examen</h1>
  <p class="small">Bac Pro MELEC rénové : arrêté de janvier 2024, <b>première session en 2026</b> (l'ancien diplôme a eu sa dernière session en 2025). Formes indiquées pour les candidats scolaires et apprentis.</p><div class="tip">📅 ${EXAM_NOTE}</div>
  <table class="full"><tr><th>Épreuve</th><th>Intitulé</th><th>Coef.</th><th>Forme</th></tr>${EXAMS.map(e => `<tr class="${['E2', 'E31', 'E32'].includes(e[0]) ? 'hl' : ''}"><td><b>${e[0]}</b></td><td>${e[1]}</td><td>${e[2]}</td><td>${e[3]}</td></tr>`).join('')}</table>
  <div class="tip">💡 Les épreuves professionnelles (E2 + E31 + E32) pèsent <b>12 coefficients</b>, dont 7 pour E31 : la réalisation et la mise en service sont décisives. S'y ajoute le <b>chef-d'œuvre</b> : l'écart de ta note par rapport à 10 est compté avec un coefficient 2.</div>
  <h2>Programmes des matières générales</h2>${POLES.filter(p => p.gen).map(p => `<div class="row static"><span>${p.icon} <b>${p.name}</b><br><span class="small">${p.ep} — ${p.prog}</span></span></div>`).join('')}
  <h2>Les 3 pôles d'activités</h2>
  <div class="card"><b>E2 – Préparation</b> : A1 préparation des opérations + A5 communication.</div>
  <div class="card"><b>E31 – Réalisation et mise en service</b> : A2 réalisation, A3 mise en service + A5.</div>
  <div class="card"><b>E32 – Maintenance</b> : A4 maintenance + A5.</div>
  <h2>Les 13 compétences</h2>${COMPETENCES.map(c => `<div class="row static"><span>${c}</span></div>`).join('')}
  <h2>Mes données</h2><p class="small">Ta progression est enregistrée dans ce navigateur, sur cet appareil.</p>
  <button class="btn ghost" id="rst">Réinitialiser ma progression</button>`;
  $('#rst').onclick = e => { if (!e.target.dataset.c) { e.target.dataset.c = 1; e.target.textContent = 'Touchez encore pour confirmer'; return; } S = JSON.parse(JSON.stringify(DEF)); save(); nav('home'); };
}

