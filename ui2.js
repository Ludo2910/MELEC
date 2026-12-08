// ==== INTERFACE v2 : accueil en un écran, onglets rangés sans doublons, barre du haut claire, recherche, lisibilité ====
TABS.forEach(t => { if (t[0] === 'learn') t[2] = 'Cours'; if (t[0] === 'trainhub') t[2] = 'Réviser'; if (t[0] === 'pratique') t[2] = 'Atelier'; });
const genLeft = () => POLES.filter(p => p.gen && !dispSet().has(p.id)).length;
// Catalogue unique des outils : chaque outil a UNE place dans les onglets, et tous sont trouvables par la recherche
const TL = {
 review: () => { const n = reviewSet().length; return ['🧠', 'p', 'Révision du jour', n ? `${n} questions à revoir · 3 min` : 'Rien à revoir pour l\'instant', 'startReview()', S.revDone[today()] ? pill('faite', 'ok') : '']; },
 daily: () => ['🎯', 'r', 'Défi du jour', '10 questions mélangées · 5 min', "nav('practice',{kind:'daily'})", S.daily[today()] ? pill('fait', 'ok') : ''],
 feyn: ['🗣️', 'p', 'Explique-le', 'Explique une leçon avec tes mots, puis compare avec le cours', "nav('feyn')"],
 why: ['❓', 'b', 'Questions « pourquoi »', 'Réponds en 2-3 phrases, puis réponse modèle', "nav('why')"],
 audio: ['🎧', 'g', 'Mode audio', 'Leçons lues à voix haute, questions à l\'oral', "nav('audio')"],
 errbook: () => { const n = errItems().length; return ['📓', 'o', 'Mon carnet d\'erreurs', `${n ? n + ' question' + (n > 1 ? 's' : '') + ' ratée' + (n > 1 ? 's' : '') + ' à refaire · ' : ''}pourquoi tu te trompes, rattrapage ciblé`, "nav('errbook')"]; },
 srs: ['🔁', 'b', 'Révision intelligente', 'Toutes les questions à revoir, au bon moment', "nav('practice',{kind:'srs'})"],
 games: ['🎮', 'p', 'Jeux rapides', 'Symboles, bornes, ordre des étapes, calcul éclair', "nav('games')"],
 matgames: ['🧰', 'o', 'Jeux du matériel', 'Reconnaître les appareils, préparer sa caisse', "nav('matgames')"],
 ggames: ['📅', 'k', 'Jeux des matières générales', 'Dates, notions, pourcentages, anglais', "nav('ggames')"],
 ccards: ['🃏', 'g', 'Cartes mémo', 'Recto-verso par chapitre, en boîtes de révision', "nav('ccardhub')"],
 train: ['🧮', 'b', 'Exercices de calcul', 'Valeurs aléatoires, à l\'infini', "nav('train')"],
 tests: ['📝', 'r', 'Contrôles notés', 'Par matière ou par chapitre, comme en classe', "nav('tests')"],
 wire: ['🔌', 'o', 'Câblage et dépannage', 'Montages à câbler et pannes à trouver', "nav('wire')"],
 depan: ['🩺', 'r', 'Dépanneur virtuel', 'Trouve la panne avec le moins de mesures (E32)', "nav('depan')"],
 labs: ['🔬', 'b', 'Labos métier', 'Mesures et essais guidés', "nav('labs')"],
 cases: ['🧑‍🔧', 'g', 'Missions client', 'De vraies situations de travail, du devis au dépannage', "nav('cases')"],
 fil: ['🏠', 'o', 'Projet fil rouge : ma maison', 'Toute l\'installation, du besoin à la mise en service', "nav('fil')"],
 pfmp: ['📒', 'b', 'Mon carnet de stage', 'Ce que tu fais en entreprise, tes exemples pour l\'oral', "nav('pfmp')"],
 knx: ['🎛️', 'p', 'Simulateur KNX', 'Programmer une installation KNX', "nav('knxlist')"],
 scen: ['⚙️', 'b', 'Scénarios « Si… alors… »', 'Automatismes de la maison connectée', "nav('scenlist')"],
 equip: ['🏡', 'g', 'Maison à équiper', 'Choisir les équipements pièce par pièce', "nav('equiplist')"],
 net: ['🌐', 'k', 'Réseau de la maison', 'Box, switch, adresses IP', "nav('net')"],
 domo: ['📘', 'o', 'Leçons de domotique', 'Technologies, énergie, autonomie, calculs', "nav('domo')"],
 exam: ['🎓', 'b', 'Les épreuves du bac', 'Épreuves, coefficients, dates', "nav('exam')"],
 goal: ['🎯', 'o', 'Plan inverse vers ma note', 'Où gagner des points avec les coefficients', "nav('goal')"],
 comps: ['🗺️', 'g', 'Ma carte des compétences', 'Les 13 compétences en vert, orange, rouge', "nav('comps')"],
 annales: ['🏛️', 'g', 'Annales et examens blancs', 'Vrais sujets E2, sujets de l\'appli, mode examen chronométré', "nav('annales')"],
 photo: ['📷', 'b', 'Corriger ma copie papier', 'Photo de ta copie, correction par Claude (en ligne)', "nav('photohub')"],
 wdocs: ['✍️', 'k', 'Écrits du métier', 'Compte rendu, fiche de mise en service, notice', "nav('wdocs')"],
 orals: ['🎤', 'p', 'Oraux', 'Oral de projet, entretien avec le jury', "nav('orals')"],
 roles: ['🎭', 'o', 'Jeux de rôle avec Claude', 'Client mécontent, personne âgée, devis', "nav('roles')"],
 writs: ['📖', 'k', 'Sujets type bac (matières générales)', 'Français, HG-EMC, PSE, éco-gestion · corrigés par Claude', "nav('writs')"],
 bulletin: () => { const b = bulletin(); return ['📊', 'g', 'Mes notes', b.est === null ? 'Fais un contrôle pour avoir ta première note' : `Moyenne estimée : ${fmt(b.est, 1)}/20`, "nav('bulletin')"]; },
 inscr: () => { const p = inProg(); return ['📋', 'o', 'Mon inscription', `${p.d}/${p.tot} actions · contrat pro, examen, documents`, "nav('inscr')"]; },
 disp: () => { const n = dispSet().size; return ['✂️', 'p', 'Mes dispenses d\'épreuves', n ? `${n} matière(s) retirée(s) du planning` : 'Retire les matières dont tu es dispensé', "nav('disp')"]; },
 frise: ['📅', 'r', 'Ma frise jusqu\'au bac', 'Où tu en es, matière par matière', "nav('frise')"],
 plan: ['🗓️', 'b', 'Mon planning', 'Tâches, CCF, contrôles à venir', "nav('plan')"],
 semaine: ['📈', 'g', 'Bilan de la semaine', 'Temps, leçons, notes, points faibles · PDF', "nav('semaine')"],
 badges: ['🏅', 'y', 'Badges et défis', 'Tes récompenses', "nav('badges')"],
 pomo: ['🍅', 'r', 'Pomodoro', 'Minuteur de travail', "nav('pomo')"],
 save: ['💾', 'b', 'Sauvegarde et synchronisation', 'En ligne, code de restauration, fichier', "nav('save')"],
 bilan: ['📋', 'k', 'Bilan pour le prof', 'Rapport imprimable', "nav('bilan')"],
 fiches: ['📄', 'g', 'Fiches mémo à imprimer', 'L\'essentiel de chaque leçon en PDF', "nav('fiches')"],
 lex: ['📖', 'b', 'Lexique illustré', 'Les mots du métier, avec images', "nav('lex')"],
 maison: ['🏠', 'o', 'Visite de la maison', 'L\'électricité pièce par pièce', "nav('maison')"],
 place: ['🧭', 'p', 'Test de départ', 'Retire de ta frise ce que tu sais déjà', "nav('place')"],
};
const tl = k => { const v = typeof TL[k] === 'function' ? TL[k]() : TL[k]; return gi(...v.slice(0, 5), v[5] !== undefined ? v[5] : undefined); };
const tls = ks => ks.filter(Boolean).map(tl);
// ---------- Accueil : en un écran ----------
viewHome = function (m) { return withoutDisp(() => { sessToday();
  const h = new Date().getHours(), hello = h < 12 ? 'Bonjour' : h < 18 ? 'Bon après-midi' : 'Bonsoir';
  const dstr = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }); const Y = inY(), dl = daysTo(bacExam());
  const pr = inProg(), cur = INSCR.find(s => !inStepDone(s)), placedAny = Object.keys(S.placed || {}).length, pool = reviewSet().length;
  const todo = [];
  if (pr.p < 1) todo.push(gi('📋', 'o', 'Mon inscription', `Prochaine étape : ${cur.t}`, "nav('inscr')", pill(`${pr.d}/${pr.tot}`)));
  if (!S.placeHide && !placedAny) todo.push(gi('🧭', 'p', 'Test de départ', 'Retire de ta frise ce que tu sais déjà (10 min par matière)', "nav('place')"));
  if (pool && !S.revDone[today()]) todo.push(tl('review')); else if (!S.daily[today()]) todo.push(tl('daily'));
  m.innerHTML = `<div class="hhead"><div><div class="hdate">${dstr}</div><div class="hhello">${hello} ${esc(S.name || 'Ludovic')} 👋</div></div><button class="hme" onclick="nav('moi')" aria-label="Moi">👤</button></div>
   <button class="hsession" onclick="nav('inscr')"><span>🎓 Bac pro MELEC · session ${Y}</span><b>${dl > 0 ? 'J-' + dl : 'C\'est le moment !'}</b></button>
   ${sessCard()}${frMini()}${todo.length ? glist('À faire aussi', todo.slice(0, 3)) : ''}<div id="btsentry" hidden></div>`; }); };
// ---------- Cours ----------
viewLearn = function (m) { const d = dispSet();
  const card = p => { const q = chapProg(p.id), off = d.has(p.id); return `<div class="subj${off ? ' off' : ''}" onclick="S.settings.csub='${p.id}';save();nav('courses')" style="--ic:${PCOL[p.id]}"><span class="sic">${p.icon}</span><div class="stx"><b>${p.name}</b><span>${q.ld}/${q.ls} leçons${off ? ' · dispensé' : ''}</span>${pbar(q.ls ? q.ld / q.ls : 0, PCOL[p.id])}</div><span class="gend">›</span></div>`; };
  const gen = POLES.filter(p => p.gen).sort((a, b) => d.has(a.id) - d.has(b.id));
  m.innerHTML = phead('Cours', 'Des leçons courtes, une matière à la fois.') + `<div class="gsec">Matières professionnelles</div><div class="glist">${POLES.filter(p => !p.gen).map(card).join('')}</div>
   <div class="gsec">Matières générales</div><div class="glist">${gen.map(card).join('')}</div>` + glist('Outils', tls(['fiches', 'lex', 'maison', Object.keys(S.placed || {}).length ? null : 'place'])); };
// ---------- Réviser ----------
viewTrainHub = function (m) { m.innerHTML = phead('Réviser', 'Se tester souvent, c\'est la façon la plus efficace de retenir.') +
  glist('Chaque jour', tls(['review', 'daily'])) + glist('Comprendre en profondeur', tls(['feyn', 'why', 'audio'])) + glist('Revoir mes points faibles', tls(['errbook', 'srs'])) +
  glist('Jouer pour retenir', tls(['games', 'matgames', genLeft() ? 'ggames' : null, 'ccards', 'train'])) + glist('Me tester', tls(['tests'])); };
// ---------- Atelier ----------
viewPratique = function (m) { m.innerHTML = phead('Atelier', 'Le métier pour de vrai : câbler, mesurer, dépanner, s\'organiser.') +
  glist('Câbler et dépanner', tls(['wire', 'depan', 'labs'])) + glist('Situations de travail', tls(['cases', 'fil', 'pfmp'])) + glist('Domotique', tls(['knx', 'scen', 'equip', 'net', 'domo'])); };
function viewDomo(m) { const ch = ['d1', 'd2', 'd3', 'd4'].map(id => CHAPTERS.find(c => c.id === id)).filter(Boolean);
  m.innerHTML = `<button class="back" onclick="nav('pratique')">‹ Atelier</button>${phead('Leçons de domotique', 'Les 4 chapitres de domotique du programme.')}` + glist('Chapitres', ch.map(c => { const sc = mastery(c.id); return gi('📘', PCOL[c.pole], c.title, `${(UNITS[c.id] || []).length} leçons · maîtrise ${sc} %`, `nav('chapter','${c.id}')`); })); }
// ---------- Examen ----------
viewExamHub = function (m) { m.innerHTML = phead('Examen', `Tout pour réussir le bac pro MELEC · session ${inY()}.`) +
  glist('Mon objectif', tls(['exam', 'goal', 'comps'])) + glist('Sujets et examens blancs', tls(['annales', 'photo', 'wdocs'])) + glist('À l\'oral', tls(['orals', 'roles'])) +
  (genLeft() ? glist('Matières générales', tls(['writs'])) : '') + glist('Mes résultats', tls(['bulletin'])); };
// annales : les sujets de l'appli et les examens blancs y sont regroupés
const _vAnnU = viewAnnales; viewAnnales = function (m, arg) { _vAnnU(m, arg); if (arg) return; const g = [...m.querySelectorAll('.gsec')].find(x => /Matières générales/.test(x.textContent));
  const html = glist('🧩 Aussi dans l\'appli', [gi('⏱️', 'o', 'Examens blancs', 'E2 chronométré, E31, E32', "nav('examblanc')"), gi('📁', 'b', 'Sujets E2 de l\'appli', '4 dossiers techniques corrigés', "nav('e2list')")]);
  g ? g.insertAdjacentHTML('beforebegin', html) : m.insertAdjacentHTML('beforeend', html); };
// ---------- Moi : démarches, suivi, données, réglages, puis le bonus BTS ----------
const _vMoiU = viewMoi; viewMoi = function (m) { _vMoiU(m); const secs = [...m.querySelectorAll('.gsec')]; if (!secs.length) return;
  const reg = secs.find(s => /Réglages/.test(s.textContent)); const keep = []; let n = reg; while (n) { keep.push(n); n = n.nextElementSibling; }
  let f = secs[0]; const rm = []; while (f) { rm.push(f); f = f.nextElementSibling; } rm.forEach(x => x.remove());
  m.insertAdjacentHTML('beforeend', glist('Mes démarches', tls(['inscr', 'disp'])) + glist('Mon suivi', tls(['frise', 'plan', 'semaine', 'badges', 'pomo'])) + glist('Mes données', tls(['save', 'bilan'])));
  keep.forEach(x => m.appendChild(x));
  m.insertAdjacentHTML('beforeend', `<div class="card"><label class="dsp"><input type="checkbox" id="bigt" ${S.settings.bigText ? 'checked' : ''}><span class="dic">🔠</span><span><b>Texte plus grand</b><br><span class="small">Plus confortable sur téléphone</span></span></label></div>`);
  $('#bigt').onchange = e => { S.settings.bigText = e.target.checked; save(); applyBig(); }; };
function applyBig() { document.documentElement.classList.toggle('bigtext', !!(S.settings && S.settings.bigText)); } applyBig();
// ---------- Barre du haut + recherche ----------
const _updChipU = updChip; updChip = function () { _updChipU(); const c = $('#lvchip'); if (!c) return; const n = lvlOf(S.xp);
  c.innerHTML = `<span class="lvc">Niv. ${n}</span><span>${S.xp} XP</span><span>🔥 ${streak()} j</span>`; c.title = 'Niveau, points d\'expérience et jours de suite'; c.onclick = () => nav('moi');
  if (!$('#srch')) c.insertAdjacentHTML('beforebegin', '<button id="srch" onclick="nav(\'search\')" aria-label="Rechercher">🔍</button>'); };
function viewSearch(m) {
  m.innerHTML = `${phead('Rechercher', 'Une leçon, un chapitre ou un outil.')}<input id="sq" type="search" placeholder="Ex. : différentiel, KNX, annales, frise…" autocomplete="off" style="width:100%;font-size:1.05rem"><div id="sres"></div>`;
  const items = []; Object.keys(TL).forEach(k => { try { const v = typeof TL[k] === 'function' ? TL[k]() : TL[k]; items.push({ t: 'Outil', ic: v[0], col: v[1], h: v[2], s: v[3], go: v[4] }); } catch (e) {} });
  CHAPTERS.forEach(c => { const p = POLES.find(x => x.id === c.pole) || {}; items.push({ t: 'Chapitre', ic: p.icon || '📘', col: PCOL[c.pole], h: c.title, s: p.name || '', go: `nav('chapter','${c.id}')` });
    (UNITS[c.id] || []).forEach(l => items.push({ t: 'Leçon', ic: S.mdone[l.id] ? '✅' : '📘', col: PCOL[c.pole], h: l.title, s: c.title, go: `nav('ml','${l.id}')` })); });
  const run = () => { const q = nrm($('#sq').value.trim()); if (q.length < 2) { $('#sres').innerHTML = '<p class="gnote">Tape au moins 2 lettres.</p>'; return; } const ws = q.split(/\s+/);
    const hit = items.filter(it => { const t = nrm(it.h + ' ' + it.s); return ws.every(w => t.includes(w)); }).slice(0, 40);
    $('#sres').innerHTML = hit.length ? ['Outil', 'Chapitre', 'Leçon'].map(ty => { const g = hit.filter(x => x.t === ty); return g.length ? glist(ty + 's', g.map(x => gi(x.ic, x.col, esc(x.h), esc(x.s), x.go))) : ''; }).join('') : '<p class="gnote">Aucun résultat. Essaie un autre mot.</p>'; };
  $('#sq').oninput = run; run(); setTimeout(() => $('#sq') && $('#sq').focus(), 50); }
Object.assign(LV, { home: viewHome, learn: viewLearn, trainhub: viewTrainHub, pratique: viewPratique, examhub: viewExamHub, moi: viewMoi, annales: viewAnnales, domo: viewDomo, search: viewSearch });
TABOF.domo = 'pratique'; TABOF.search = 'home';
// ---------- Retours cohérents avec le nouveau rangement ----------
const BACKMAP = { frise: ['moi', 'Moi'], plan: ['moi', 'Moi'], semaine: ['moi', 'Moi'], badges: ['moi', 'Moi'], pomo: ['moi', 'Moi'], bilan: ['moi', 'Moi'], bulletin: ['examhub', 'Examen'], examblanc: ['annales', 'Annales'], e2list: ['annales', 'Annales'], stage: ['pfmp', 'Carnet de stage'], tests: ['trainhub', 'Réviser'], wire: ['pratique', 'Atelier'], labs: ['pratique', 'Atelier'], cases: ['pratique', 'Atelier'], knxlist: ['pratique', 'Atelier'], scenlist: ['pratique', 'Atelier'], equiplist: ['pratique', 'Atelier'], net: ['pratique', 'Atelier'], depan: ['pratique', 'Atelier'], fil: ['pratique', 'Atelier'], pfmp: ['pratique', 'Atelier'], errbook: ['trainhub', 'Réviser'], feyn: ['trainhub', 'Réviser'], why: ['trainhub', 'Réviser'], audio: ['trainhub', 'Réviser'], comps: ['examhub', 'Examen'], goal: ['examhub', 'Examen'], annales: ['examhub', 'Examen'] };
const _navU = nav; nav = function (t, a) { _navU(t, a); const bm = BACKMAP[t]; if (!bm || (a !== undefined && a !== null && t !== 'semaine')) return; const b = document.querySelector('#main .back'); if (b && !/Quitter/.test(b.textContent)) { b.setAttribute('onclick', `nav('${bm[0]}')`); b.textContent = '‹ ' + bm[1]; } };
