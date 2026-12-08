// ==== MODE BTS (bonus) : bascule, écrans dédiés, isolement du suivi bac pro ====
BTS_DS.fed.exams = [
 ['E1 · Culture générale et expression', 'U1 · coef. 4 · écrit 3 h (format 2025)'],
 ['E2 · Anglais', 'U2 · coef. 2 · CCF, 2 situations'],
 ['E3 · Mathématiques', 'U3 · sujet du groupement B'],
 ['E4 · Analyse et définition d’un système', 'U41 · coef. 4 · écrit 4 h'],
 ['E4 · Physique-chimie associées au système', 'U42 · coef. 2 · écrit 2 h'],
 ['E5 · Intervention sur les systèmes', 'U5 · coef. 5 · CCF, 2 situations'],
 ['E6 · Épreuve professionnelle de synthèse', 'coef. 8'],
];
BTS_DS.elt.exams = [
 ['E1 · Culture générale et expression', 'U1 · écrit 3 h (format 2025)'],
 ['E2 · Anglais', 'U2 · coef. 3 · CCF, 2 situations'],
 ['E3 · Mathématiques', 'U3 · coef. 2 · CCF'],
 ['E4 · Conception – étude préliminaire', 'U4 · coef. 5 · écrit 4 h'],
 ['E5 · Analyse, diagnostic, maintenance', 'U51 · coef. 3 · CCF'],
 ['E5 · Conduite de projet / chantier', 'U52 · coef. 3 · CCF'],
 ['E6 · Conception – étude détaillée du projet', 'U61'],
 ['E6 · Réalisation, mise en service d’un projet', 'U62'],
];
const BTS_LCOM = [
 ['Thème de culture générale 2027 : « Le vrai du faux »', 'https://www.education.gouv.fr/bo/2026/Hebdo17/ESRS2608144N', 'Bulletin officiel · officiel'],
 ['Groupements de mathématiques, session 2027', 'https://www.enseignementsup-recherche.gouv.fr/fr/bo/2026/Hebdo22/ESRE2625001N', 'Bulletin officiel · officiel'],
 ['Sujets d’examen STI (BTS compris)', 'https://sti.eduscol.education.fr/concours_examens', 'éduscol STI · officiel'],
];
BTS_DS.fed.links = [
 ['Arrêté de création du BTS FED (2014)', 'https://www.education.gouv.fr/bo/14/Hebdo16/ESRS1403536A.htm', 'Bulletin officiel · officiel'],
 ['Règlement d’examen modifié (2017)', 'https://www.education.gouv.fr/bo/17/Hebdo7/MENS1636524A.htm', 'Bulletin officiel · officiel'],
 ['Guide d’application du décret BACS (janvier 2026)', 'https://rt-re-batiment.developpement-durable.gouv.fr/IMG/pdf/guide_bacs_janvier_2026.pdf', 'ministère · officiel'],
 ['Éco Énergie Tertiaire (décret tertiaire)', 'https://www.ecologie.gouv.fr/politiques-publiques/eco-energie-tertiaire-eet', 'ministère · officiel'],
].concat(BTS_LCOM);
BTS_DS.elt.links = [
 ['Unités, compétences et activités du BTS Électrotechnique', 'https://eduscol.education.fr/sti/sites/eduscol.education.fr.sti/files/formations/63738-bts-electrotechnique-partir-de-2022/fichiers/63738-bts-electrotechnique-liens-unitees-de-formation-competences-et-activites.pdf', 'éduscol STI · officiel'],
].concat(BTS_LCOM);
Object.assign(PCOL, { BF1: '#f97316', BF2: '#3b82f6', BF3: '#06b6d4', BF4: '#10b981', BF5: '#8b5cf6', BE1: '#eab308', BE2: '#f97316', BE3: '#3b82f6', BE4: '#22c55e', BE5: '#ef4444', BG1: '#f472b6', BG2: '#60a5fa', BG3: '#a78bfa' });
Object.assign(PSHORT, { BF1: 'Énergétique', BF2: 'Analyse', BF3: 'Réseaux', BF4: 'Intervention', BF5: 'Projet', BE1: 'Distribution', BE2: 'Machines', BE3: 'Automatismes', BE4: 'Énergie', BE5: 'Chantier', BG1: 'Culture G.', BG2: 'Anglais', BG3: 'Maths' });

// Matières professionnelles d’abord, générales ensuite
Object.values(BTS_DS).forEach(D => { D.POLES.sort((a, b) => (!!a.gen) - (!!b.gen)); const ord = D.POLES.map(p => p.id); D.CHAPTERS.sort((a, b) => ord.indexOf(a.pole) - ord.indexOf(b.pole)); });
// Copie du bac pro, prise une fois que tout est chargé
const MEL_DS = { POLES: POLES.slice(), CHAPTERS: CHAPTERS.slice(), UNITS: Object.assign({}, UNITS), TABS: TABS.map(t => t.slice()) };
const BTS_TABS = [['home', '🏠', 'Accueil'], ['learn', '📚', 'Apprendre'], ['trainhub', '🎯', 'S\'entraîner'], ['examhub', '🎓', 'Examen']];
const btsMode = () => { const k = (S.settings || {}).mode; return k === 'fed' || k === 'elt' ? k : null; };
const btsDS = () => BTS_DS[btsMode()];
const isBtsId = id => /^B[A-Z]/.test(String(id || ''));
function btsIsolate() { // les contrôles BTS ne doivent jamais entrer dans le bulletin du bac pro
  if (!Array.isArray(S.tests)) return; const out = S.tests.filter(t => isBtsId(t.pole)); if (!out.length) return;
  S.btsTests = (S.btsTests || []).concat(out).slice(-80); S.tests = S.tests.filter(t => !isBtsId(t.pole)); }
function btsApply() { const k = btsMode(); const D = k ? BTS_DS[k] : MEL_DS;
  POLES.splice(0, POLES.length, ...D.POLES); CHAPTERS.splice(0, CHAPTERS.length, ...D.CHAPTERS);
  Object.keys(UNITS).forEach(x => delete UNITS[x]); Object.assign(UNITS, D.UNITS);
  TABS.splice(0, TABS.length, ...(k ? BTS_TABS : MEL_DS.TABS).map(t => t.slice()));
  if (!k) btsIsolate(); if (typeof buildTabs === 'function' && document.querySelector('.tabbar')) buildTabs();
  document.body.dataset.mode = k || 'melec'; }
function setMode(k) { S.settings.mode = k === 'fed' || k === 'elt' ? k : 'melec'; btsApply(); save(); window.scrollTo(0, 0); nav('home');
  toast(k === 'fed' || k === 'elt' ? `${BTS_DS[k].icon} Mode ${BTS_DS[k].short} activé (bonus)` : '⚡ Retour au Bac Pro MELEC'); }

// ---------- écrans ----------
function btsLessons(D) { return D.CHAPTERS.flatMap(c => (D.UNITS[c.id] || []).map(l => ({ l, c }))); }
function btsNext(D) { return btsLessons(D).find(x => !S.mdone[x.l.id]); }
function btsSwitch(cur) {
  const b = (k, ic, t, s) => gi(ic, k === cur ? 'g' : 'k', t, s, k === cur ? '' : `setMode('${k}')`, k === cur ? pill('actif', 'ok') : '›');
  return glist('Changer de mode', [b('melec', '⚡', 'Bac Pro MELEC', `Ta frise, tes séances et ton examen ${typeof inY === 'function' ? inY() : 2027}`), b('fed', '🏢', 'BTS FED option C', 'Domotique et bâtiments communicants · bonus'), b('elt', '🏭', 'BTS Électrotechnique', 'Distribution, machines, automatismes · bonus')]); }
function btsPoleCard(p) { const q = chapProg(p.id); return `<div class="subj" onclick="S.settings.csub='${p.id}';save();nav('courses')" style="--ic:${PCOL[p.id]}"><span class="sic">${p.icon}</span><div class="stx"><b>${p.name}</b><span>${q.ld}/${q.ls} leçons · ${p.ep}</span>${pbar(q.ls ? q.ld / q.ls : 0, PCOL[p.id])}</div><span class="gend">›</span></div>`; }
function viewBtsHome(m) { const D = btsDS(), all = btsLessons(D), done = all.filter(x => S.mdone[x.l.id]).length, nx = btsNext(D);
  m.innerHTML = `<div class="btshero"><div class="btsic">${D.icon}</div><div><div class="btstag">MODE BTS · BONUS</div><b>${D.short}</b><span>${D.name}</span></div></div>
   <div class="btsnote">🎁 Ce mode ne compte <b>pas</b> dans ta frise, tes séances du jour ni ton bulletin du bac pro. Ta priorité reste le <b>Bac Pro MELEC 2027</b>.</div>
   <div class="hstats"><div><b>📘 ${done}/${all.length}</b><span>leçons BTS</span></div><div><b>🧩 ${D.CHAPTERS.length}</b><span>chapitres</span></div><div><b>📝 ${D.CHAPTERS.reduce((a, c) => a + c.quiz.length, 0)}</b><span>questions</span></div></div>` +
   (nx ? `<div class="hnext" onclick="nav('ml','${nx.l.id}')" style="--pc:${PCOL[nx.c.pole]}"><div class="hnl">▶ Continuer le BTS</div><div class="hnt">${esc(nx.l.title)}</div><div class="hns">${esc(nx.c.title)}</div></div>` : `<div class="card okc"><h3>🎉 Toutes les leçons BTS sont faites !</h3><p class="small">Passe les contrôles de chapitre pour tout ancrer.</p></div>`) +
   `<div class="gsec">Enseignement professionnel</div><div class="glist">${POLES.filter(p => !p.gen).map(btsPoleCard).join('')}</div>
    <div class="gsec">Enseignement général</div><div class="glist">${POLES.filter(p => p.gen).map(btsPoleCard).join('')}</div>` + btsSwitch(btsMode()); }
function viewBtsLearn(m) {
  m.innerHTML = phead('Apprendre · ' + btsDS().short, 'Des leçons courtes, une matière à la fois.') +
   `<div class="gsec">Enseignement professionnel</div><div class="glist">${POLES.filter(p => !p.gen).map(btsPoleCard).join('')}</div>
    <div class="gsec">Enseignement général</div><div class="glist">${POLES.filter(p => p.gen).map(btsPoleCard).join('')}</div>` +
   glist('Pour réviser', [gi('📄', 'g', 'Fiches mémo à imprimer', 'L’essentiel de chaque leçon BTS en PDF', "nav('fiches')"), gi('🃏', 'p', 'Cartes mémo', 'Flashcards par chapitre', "nav('ccardhub')")]); }
function viewBtsTrain(m) { const ts = (S.tests || []).filter(t => isBtsId(t.pole)).concat(S.btsTests || []);
  const row = c => { const sc = S.quiz[c.id]; return gi(POLES.find(p => p.id === c.pole).icon, PCOL[c.pole], c.title, `${c.quiz.length} questions`, `nav('practice',{kind:'chapter',id:'${c.id}'})`, sc !== undefined ? pill(sc + ' %', sc >= 60 ? 'ok' : 'bad') : '›'); };
  m.innerHTML = phead('S\'entraîner · ' + btsDS().short, 'Un contrôle par chapitre, puis la révision des erreurs.') +
   glist('Réviser', [gi('🔁', 'b', 'Révision intelligente', 'Les questions BTS à revoir en priorité', "nav('practice',{kind:'srs'})"), gi('❌', 'r', 'Mes erreurs', 'Les questions BTS ratées', "nav('practice',{kind:'errors'})"), gi('🃏', 'p', 'Cartes mémo', 'Flashcards par chapitre', "nav('ccardhub')")]) +
   POLES.map(p => glist(p.icon + ' ' + p.name, CHAPTERS.filter(c => c.pole === p.id).map(row))).join('') +
   (ts.length ? glist('Mes dernières notes BTS', ts.slice(-5).reverse().map(t => gi('📝', 'k', esc(t.mode), esc(t.date), '', pill(fmt(t.note, 1) + '/20', t.note >= 10 ? 'ok' : 'bad')))) : ''); }
function viewBtsExam(m) { const D = btsDS();
  m.innerHTML = phead('Examen · ' + D.short, 'Les épreuves et les textes officiels, pour savoir où tu vas.') +
   `<div class="btsnote">📌 Rappel : avant le BTS, il y a ton <b>Bac Pro MELEC</b> en juin 2027. Après, le BTS se prépare en 2 ans, idéalement en <b>alternance</b>.</div>` +
   glist('Les épreuves', D.exams.map(([t, s]) => `<div class="gi static"><span class="gic" style="--ic:${ICOL.b}">🎓</span><span class="gtx"><b>${t}</b><span>${s}</span></span></div>`), 'Coefficients tirés des règlements d’examen officiels. La culture générale suit le format en 3 h en vigueur depuis la session 2025.') +
   `<div class="gsec">Textes et sujets officiels</div><div class="glist">${D.links.map(([t, u, s]) => `<a class="gi" style="text-decoration:none;color:inherit" href="${u}" target="_blank" rel="noopener"><span class="gic" style="--ic:#16a34a">🏛️</span><span class="gtx"><b>${esc(t)}</b><span>${esc(s)}</span></span><span class="gend">↗</span></a>`).join('')}</div>
   <p class="gnote">Liens vérifiés en novembre 2026. Sur éduscol STI, cherche « ${btsMode() === 'fed' ? 'Fluides énergies domotique' : 'Électrotechnique'} » pour les sujets.</p>` + btsSwitch(btsMode()); }

// ---------- branchement sur l'appli ----------
const _vHomeBts = viewHome; viewHome = function (m) { if (btsMode()) return viewBtsHome(m); _vHomeBts(m);
  if (!m.querySelector('#btsentry')) m.insertAdjacentHTML('beforeend', `<div id="btsentry">${glist('Bonus', [gi('🎓', 'p', 'Mode BTS', 'Découvrir les cours du BTS FED option C ou du BTS Électrotechnique', "nav('btsmode')", pill('bonus'))])}</div>`); };
const _vLearnBts = viewLearn; viewLearn = function (m) { if (btsMode()) return viewBtsLearn(m); _vLearnBts(m); };
const _vTrainBts = viewTrainHub; viewTrainHub = function (m) { if (btsMode()) return viewBtsTrain(m); _vTrainBts(m); };
const _vExamBts = viewExamHub; viewExamHub = function (m) { if (btsMode()) return viewBtsExam(m); _vExamBts(m); };
const _vPratBts = viewPratique; viewPratique = function (m) { if (btsMode()) return viewBtsLearn(m); _vPratBts(m); };
const _vMoiBts = viewMoi; viewMoi = function (m) { _vMoiBts(m); m.insertAdjacentHTML('beforeend', btsSwitch(btsMode() || 'melec').replace('Changer de mode', 'Bonus : mode BTS')); };
function viewBtsMode(m) { m.innerHTML = `<button class="back" onclick="nav('home')">‹ Accueil</button>` + phead('Mode BTS', 'En bonus : les cours de deux BTS que tu pourras faire après ton bac pro.') +
  `<div class="btsnote">🎁 Le mode BTS est <b>à part</b> : il ne modifie ni ta frise, ni tes séances du jour, ni ton bulletin MELEC. Tu reviens au bac pro quand tu veux, ici ou dans « Moi ».</div>` + btsSwitch('melec') +
  glist('Ce que contient chaque BTS', [gi('🏢', 'b', 'BTS FED option C', `${BTS_DS.fed.CHAPTERS.length} chapitres · ${btsLessons(BTS_DS.fed).length} leçons · GTB, KNX, BACS, thermique`, "setMode('fed')"), gi('🏭', 'o', 'BTS Électrotechnique', `${BTS_DS.elt.CHAPTERS.length} chapitres · ${btsLessons(BTS_DS.elt).length} leçons · distribution, machines, automatismes`, "setMode('elt')")]); }
Object.assign(LV, { learn: viewLearn, trainhub: viewTrainHub, examhub: viewExamHub, pratique: viewPratique, moi: viewMoi, btsmode: viewBtsMode }); TABOF.btsmode = 'home';
// Une leçon BTS ne doit pas faire avancer le rythme du bac pro (frise, bilan de la semaine)
const _mlEndBts = mlEnd; mlEnd = function (m, f, c) { if (!f || !f.l || !isBtsId(f.l.id)) return _mlEndBts(m, f, c);
  const newl = JSON.stringify((S.plan || {}).newl || {}), ld = JSON.stringify(S.ldays || {}); _mlEndBts(m, f, c);
  if (S.plan) S.plan.newl = JSON.parse(newl); S.ldays = JSON.parse(ld); save(); };
btsApply();
const _navBts = nav; nav = function (t, a) { if (document.body.dataset.mode !== (btsMode() || 'melec')) btsApply(); if (btsMode() && t === 'pratique') t = 'learn'; _navBts(t, a); };
