// ==== REFONTE GRAPHIQUE : 5 onglets, pages rangées, composants unifiés ====
TABS.splice(0, TABS.length, ['home', '🏠', 'Accueil'], ['learn', '📚', 'Apprendre'], ['trainhub', '🎯', 'S\'entraîner'], ['pratique', '🔧', 'Pratiquer'], ['examhub', '🎓', 'Examen']);
const TABNAME = { home: 'Accueil', learn: 'Apprendre', trainhub: 'S\'entraîner', pratique: 'Pratiquer', examhub: 'Examen', moi: 'Moi' };
const TABOF = {}; Object.entries({
 learn: 'learn courses chapter ml lesson lex fiches maison room brief',
 trainhub: 'trainhub train exo cards practice tests run games game matgames matgame',
 pratique: 'pratique wire wlevel wdiag wsbx wdemo labs lab cases cas knxlist knx scenlist scen equiplist equip net',
 examhub: 'examhub exam plan examblanc exb e2list e2 writs writ orals oral listen roles role wdocs wdoc bulletin bilan',
 moi: 'moi badges save pomo stage stagenew stagequiz' }).forEach(([t, r]) => r.split(' ').forEach(x => TABOF[x] = t));
// ---------- composants ----------
const ICOL = { y: '#f59e0b', o: '#f97316', b: '#3b82f6', g: '#10b981', p: '#8b5cf6', r: '#ef4444', c: '#06b6d4', k: '#64748b', pk: '#ec4899' };
const gi = (ic, col, t, s, go, end) => `<div class="gi" onclick="${go}"><span class="gic" style="--ic:${ICOL[col] || col}">${ic}</span><span class="gtx"><b>${t}</b>${s ? `<span>${s}</span>` : ''}</span><span class="gend">${end || '›'}</span></div>`;
const glist = (title, items, note) => `${title ? `<div class="gsec">${title}</div>` : ''}<div class="glist">${items.join('')}</div>${note ? `<p class="gnote">${note}</p>` : ''}`;
const phead = (t, s) => `<div class="phead"><h1>${t}</h1>${s ? `<p>${s}</p>` : ''}</div>`;
const pbar = (v, col) => `<div class="pbar"><i style="width:${Math.max(0, Math.min(100, v * 100))}%;${col ? 'background:' + col : ''}"></i></div>`;
const chapProg = pole => { const cs = CHAPTERS.filter(c => c.pole === pole); const ls = cs.flatMap(c => UNITS[c.id] || []); const d = ls.filter(l => S.mdone[l.id]).length; return { cs: cs.length, cd: cs.filter(c => chapDone(c.id)).length, ls: ls.length, ld: d }; };
const pill = (t, cls) => `<span class="gpill ${cls || ''}">${t}</span>`;

// ---------- ACCUEIL ----------
viewHome = function (m) {
  const n = lvlOf(S.xp), b0 = lvlBase(n), b1 = lvlBase(n + 1), xd = S.xpDay[today()] || 0, g = S.settings.goalXP;
  const nx = nextStudy(); const rv = S.revDone[today()], pool = reviewSet().length, dd = S.daily[today()];
  const T = typeof planTasks === 'function' ? planTasks(new Date()) : []; const tOk = T.filter(t => t.done).length;
  const h = new Date().getHours(); const hello = h < 12 ? 'Bonjour' : h < 18 ? 'Bon après-midi' : 'Bonsoir';
  const dstr = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  const mis = Object.keys(S.mis || {}).length, knxN = Object.keys(S.knx || {}).length;
  m.innerHTML = `<div class="hhead"><div><div class="hdate">${dstr}</div><div class="hhello">${hello} ${esc(S.name || 'Ludovic')} 👋</div></div><button class="hme" onclick="nav('moi')"><span>${n}</span></button></div>
   <div class="hstats"><div><b>🔥 ${streak()}</b><span>jour${streak() > 1 ? 's' : ''} de suite</span></div><div><b>${xd}/${g}</b><span>XP aujourd'hui</span>${pbar(xd / g)}</div><div><b>${rankOf(n)}</b><span>niveau ${n}</span>${pbar((S.xp - b0) / (b1 - b0), '#8b5cf6')}</div></div>
   ${nx ? `<div class="hnext" onclick="${nx.go}" style="--pc:${PCOL[nx.c.pole]}"><div class="hnl">▶ Ta prochaine étape</div><div class="hnt">${esc(nx.t)}</div><div class="hns">${POLES.find(p => p.id === nx.c.pole).icon} ${esc(nx.c.title)}</div><span class="hngo">Continuer</span></div>` : ''}
   ${glist('Aujourd\'hui', [
     gi('🧠', 'p', 'Révision du jour', rv !== undefined ? 'Faite' : pool ? pool + ' questions · 3 min' : 'Rien à revoir pour l\'instant', 'startReview()', rv !== undefined ? pill(fmt(rv, 1) + '/20', 'ok') : pool ? pill('à faire') : '›'),
     gi('🎯', 'o', 'Défi du jour', dd !== undefined ? 'Fait' : '10 questions toutes matières · 5 min', "nav('practice',{kind:'daily'})", dd !== undefined ? pill(fmt(dd, 1) + '/20', 'ok') : pill('à faire')),
     T.length ? gi('🗓️', 'b', 'Mon programme', `${tOk}/${T.length} tâches faites`, "nav('plan')", tOk === T.length ? pill('✓', 'ok') : '›') : ''])}
   <div class="gsec">Continuer à progresser</div>
   <div class="hgrid">
    <div class="htile" onclick="nav('learn')" style="--ic:${ICOL.b}"><span>📚</span><b>Apprendre</b><small>${(() => { const a = Object.values(UNITS).flat().length; return Object.keys(S.mdone).length + '/' + a + ' leçons'; })()}</small></div>
    <div class="htile" onclick="nav('wire')" style="--ic:${ICOL.y}"><span>🔌</span><b>Câblage</b><small>${WLEVELS.filter(l => (S.wire[l.id] || {}).best >= 20).length}/${WLEVELS.length} montages</small></div>
    <div class="htile" onclick="nav('cases')" style="--ic:${ICOL.g}"><span>🧑‍🔧</span><b>Missions client</b><small>${mis}/${MCASES.length} faites</small></div>
    <div class="htile" onclick="nav('knxlist')" style="--ic:${ICOL.c}"><span>🎛️</span><b>Simulateur KNX</b><small>${knxN}/${KLV.length} missions</small></div>
   </div>
   ${glist('Mes notes', [gi('📊', 'g', 'Moyenne estimée', (() => { const x = bulletin(); return x.est === null ? 'Fais un contrôle pour avoir ta première note' : 'Avec les coefficients du bac'; })(), "nav('bulletin')", (() => { const x = bulletin(); return x.est === null ? '›' : pill(fmt(x.est, 1) + '/20', x.est >= 10 ? 'ok' : 'bad'); })())])}`;
};
// ---------- APPRENDRE ----------
function viewLearn(m) {
  const card = p => { const q = chapProg(p.id); return `<div class="subj" onclick="S.settings.csub='${p.id}';save();nav('courses')" style="--ic:${PCOL[p.id]}"><span class="sic">${p.icon}</span><div class="stx"><b>${p.name}</b><span>${q.ld}/${q.ls} leçons · ${q.cd}/${q.cs} chapitres</span>${pbar(q.ls ? q.ld / q.ls : 0, PCOL[p.id])}</div><span class="gend">›</span></div>`; };
  m.innerHTML = phead('Apprendre', 'Des leçons courtes, une matière à la fois.') +
   `<div class="gsec">Enseignement professionnel</div><div class="glist">${POLES.filter(p => !p.gen).map(card).join('')}</div>
    <div class="gsec">Enseignement général</div><div class="glist">${POLES.filter(p => p.gen).map(card).join('')}</div>` +
   glist('Pour comprendre', [gi('📖', 'b', 'Lexique illustré', 'Tous les mots techniques expliqués simplement', "nav('lex')"), gi('🏠', 'g', 'Visite de la maison', 'Les règles de la norme, pièce par pièce', "nav('maison')"), gi('🖨️', 'k', 'Fiches mémo', 'L\'essentiel de chaque matière, à imprimer', "nav('fiches')")]);
}
// ---------- S'ENTRAÎNER ----------
function viewTrainHub(m) {
  const nDue = dueItems().length, nErr = errItems().length, dd = S.daily[today()], rv = S.revDone[today()];
  m.innerHTML = phead('S\'entraîner', 'Se tester souvent, c\'est la façon la plus efficace de retenir.') +
   glist('Chaque jour', [gi('🧠', 'p', 'Révision du jour', '3 minutes pour ne pas oublier', 'startReview()', rv !== undefined ? pill('✓', 'ok') : '›'), gi('🎯', 'o', 'Défi du jour', '10 questions mélangées', "nav('practice',{kind:'daily'})", dd !== undefined ? pill(fmt(dd, 1) + '/20', 'ok') : '›')]) +
   glist('Réviser', [gi('🔁', 'b', 'Révision intelligente', 'Les questions à revoir en priorité', "nav('practice',{kind:'srs'})", nDue ? pill(nDue) : '›'), gi('❌', 'r', 'Mes erreurs', 'Les questions ratées la dernière fois', "nav('practice',{kind:'errors'})", nErr ? pill(nErr, 'bad') : '›'), gi('🧮', 'c', 'Exercices de calcul et cartes', 'Calculs aux valeurs aléatoires, cartes mémo', "nav('train')")]) +
   glist('Jouer pour retenir', [gi('🎮', 'pk', 'Jeux rapides', 'Symboles, bornes, ordre des étapes, calcul éclair', "nav('games')"), gi('🧰', 'y', 'Jeux du matériel', 'Reconnaître les appareils, préparer sa caisse', "nav('matgames')")]) +
   glist('Me tester', [gi('📝', 'g', 'Contrôles notés', 'Par matière ou par chapitre, comme en classe', "nav('tests')"), gi('📊', 'b', 'Mes notes', 'Bulletin et moyenne estimée', "nav('bulletin')")]);
}
// ---------- PRATIQUER ----------
function viewPratique(m) {
  const n = o => Object.keys(o || {}).length;
  m.innerHTML = phead('Pratiquer', 'Comme sur un vrai chantier, avec la domotique au centre.') +
   glist('Atelier', [gi('🔌', 'y', 'Câblage et dépannage', `${WLEVELS.length} montages · ${DIAGS.length} pannes`, "nav('wire')"), gi('🧪', 'c', 'Labos métier', 'Mise en service, mesures, habilitation, automate', "nav('labs')")]) +
   glist('Situations réelles', [gi('🧑‍🔧', 'g', 'Missions client', 'Un client appelle : à toi de résoudre', "nav('cases')", pill(n(S.mis) + '/' + MCASES.length))]) +
   glist('Simulateurs domotiques', [gi('🎛️', 'b', 'Simulateur KNX', 'Adresses, liaisons, programmation, dépannage', "nav('knxlist')", pill(n(S.knx) + '/' + KLV.length)), gi('🧩', 'p', 'Scénarios « Si… alors… »', 'Programme les automatismes d\'une maison', "nav('scenlist')", pill(n(S.scen) + '/' + SCH.length)), gi('🏡', 'o', 'Maison à équiper', 'Le bon matériel au bon endroit, puis le devis', "nav('equiplist')", pill(n(S.equip) + '/' + EMIS.length)), gi('🌐', 'c', 'Réseau de la maison', 'Adresses IP, réseau séparé, Wi-Fi', "nav('net')", pill(n(S.net) + '/4'))]) +
   glist('Leçons domotique', ['d1', 'd2', 'd3', 'd4'].map(c => { const ch = CHAPTERS.find(x => x.id === c); const ls = UNITS[c]; return gi('📘', 'b', ch.title, `${ls.filter(l => S.mdone[l.id]).length}/${ls.length} leçons`, `nav('chapter','${c}')`); }));
}
// ---------- EXAMEN ----------
function viewExamHub(m) {
  const b = bulletin();
  m.innerHTML = phead('Examen', 'Tout pour préparer le bac pro MELEC.') +
   glist('Comprendre et s\'organiser', [gi('🎓', 'b', 'Les épreuves du bac', 'Épreuves, coefficients, dates', "nav('exam')"), gi('🗓️', 'g', 'Mon planning', 'Tâches du jour et compte à rebours', "nav('plan')")]) +
   glist('Épreuves professionnelles', [gi('⏱', 'r', 'Examens blancs', 'E2 chronométré, E31, E32', "nav('examblanc')"), gi('📐', 'o', 'Sujets E2 complets', E2S.length + ' dossiers techniques corrigés', "nav('e2list')"), gi('✍️', 'k', 'Écrits du métier', 'Compte rendu, fiche de mise en service, notice', "nav('wdocs')")]) +
   glist('Communication et oraux', [gi('🎭', 'pk', 'Jeux de rôle avec Claude', 'Client mécontent, personne âgée, devis, anglais', "nav('roles')"), gi('🎤', 'p', 'Oraux', 'Anglais (3 écoutes), oral de projet, entretien avec le jury', "nav('orals')")]) +
   glist('Enseignement général', [gi('📝', 'c', 'Sujets type bac', 'Français, HG-EMC, PSE, éco-gestion · corrigés par Claude', "nav('writs')")]) +
   glist('Mes résultats', [gi('📊', 'g', 'Bulletin', 'Moyenne estimée par matière', "nav('bulletin')", b.est === null ? '›' : pill(fmt(b.est, 1) + '/20', b.est >= 10 ? 'ok' : 'bad')), gi('📋', 'k', 'Bilan pour le prof', 'Rapport imprimable de ton travail', "nav('bilan')")]);
}
// ---------- MOI ----------
function viewMoi(m) {
  const n = lvlOf(S.xp), b0 = lvlBase(n), b1 = lvlBase(n + 1); const nb = badgeList().filter(b => b.ok).length; const th = S.settings.theme || 'auto';
  m.innerHTML = `<div class="mehead"><div class="meav">${n}</div><div><b>${esc(S.name || 'Ludovic')}</b><span>${rankOf(n)} · ${S.xp} XP</span>${pbar((S.xp - b0) / (b1 - b0), '#8b5cf6')}</div></div>
   <div class="hstats"><div><b>🔥 ${streak()}</b><span>jours de suite</span></div><div><b>🏅 ${nb}</b><span>badges</span></div><div><b>📘 ${Object.keys(S.mdone).length}</b><span>leçons faites</span></div></div>` +
   glist('Mon suivi', [gi('🏅', 'y', 'Badges et défis de la semaine', nb + '/' + badgeList().length + ' badges', "nav('badges')"), gi('📒', 'g', 'Carnet de stage', S.stage.length ? S.stage.length + ' situations notées' : 'Note tes situations vécues en entreprise', "nav('stage')"), gi('🍅', 'r', 'Pomodoro', 'Minuteur de travail', "nav('pomo')")]) +
   glist('Mes données', [gi('💾', 'b', 'Sauvegarde et synchronisation', 'En ligne, code de restauration, fichier', "nav('save')"), gi('📋', 'k', 'Bilan pour le prof', 'Rapport imprimable', "nav('bilan')")]) +
   `<div class="gsec">Réglages</div><div class="glist">
    <div class="gi static"><span class="gic" style="--ic:${ICOL.p}">🌓</span><span class="gtx"><b>Apparence</b></span><span class="seg">${[['auto', 'Auto'], ['light', 'Clair'], ['dark', 'Sombre']].map(([k, l]) => `<button class="${th === k ? 'on' : ''}" onclick="setTheme('${k}');viewMoi($('#main'))">${l}</button>`).join('')}</span></div>
    <label class="gi static"><span class="gic" style="--ic:${ICOL.c}">🔊</span><span class="gtx"><b>Sons</b></span><input type="checkbox" class="tgl" ${S.settings.sound ? 'checked' : ''} onchange="S.settings.sound=this.checked;save()"></label>
    <label class="gi static"><span class="gic" style="--ic:${ICOL.c}">📳</span><span class="gtx"><b>Vibrations</b></span><input type="checkbox" class="tgl" ${S.settings.vib ? 'checked' : ''} onchange="S.settings.vib=this.checked;save()"></label>
    <div class="gi static"><span class="gic" style="--ic:${ICOL.o}">🎯</span><span class="gtx"><b>Objectif quotidien</b></span><select class="gsel" onchange="S.settings.goalXP=+this.value;save()">${[30, 60, 100, 150].map(v => `<option value="${v}" ${S.settings.goalXP === v ? 'selected' : ''}>${v} XP</option>`).join('')}</select></div></div>
   <p class="gnote">📴 Le fichier <i>MELEC-Studio-hors-ligne.html</i> s'ouvre sans connexion. Ses données sont séparées : utilise la sauvegarde pour les transférer.</p>`;
}
function setTheme(t) { S.settings.theme = t; save(); applyTheme(); }
function applyTheme() { const t = S.settings.theme || 'auto'; if (t === 'auto') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = t;
  const mt = document.querySelector('meta[name=theme-color]'); if (mt) mt.content = getComputedStyle(document.documentElement).getPropertyValue('--bg2').trim() || '#fff'; }
Object.assign(LV, { learn: viewLearn, trainhub: viewTrainHub, pratique: viewPratique, examhub: viewExamHub, moi: viewMoi });
// ---------- navigation : onglet actif, retours vers le bon hub ----------
const _navD = nav; nav = function (t, a) { if (t === 'plus') t = 'moi'; if (t === 'metier') t = 'pratique'; _navD(t, a);
  const tab = t === 'home' ? 'home' : TABOF[t] || 'home';
  document.querySelectorAll('.tabbar button').forEach(b => b.classList.toggle('on', b.dataset.t === tab));
  document.body.dataset.tab = tab;
  const ADDB = 'wire tests train games plan exam bulletin badges pomo save lex fiches maison orals writs bilan matgames moi'.split(' ');
  if (ADDB.includes(t) && !document.querySelector('#main .back')) { const hub = t === 'moi' ? 'home' : tab; document.querySelector('#main').insertAdjacentHTML('afterbegin', `<button class="back" onclick="nav('${hub}')">‹ ${TABNAME[hub]}</button>`); }
  const bk = document.querySelector('#main .back'); if (bk) { const oc = bk.getAttribute('onclick') || ''; if (/nav\('(plus|metier|home)'\)/.test(oc) && tab !== 'home') { bk.setAttribute('onclick', `nav('${tab}')`); bk.textContent = '‹ ' + TABNAME[tab]; } else if (/Le métier en vrai/.test(bk.textContent)) bk.textContent = '‹ ' + TABNAME[tab]; } };
const _updChipD = updChip; updChip = function () { _updChipD(); const c = $('#lvchip'); if (c) c.onclick = () => nav('moi'); };
const _viewCoursesD = viewCourses; viewCourses = function (m) { _viewCoursesD(m); const h = m.querySelector('h1'); if (h && /Mes cours/.test(h.textContent)) h.outerHTML = `<button class="back" onclick="nav('learn')">‹ Apprendre</button>`; };
applyTheme();
