// ==== 5 · CARNET DE STAGE + HUB « LE MÉTIER EN VRAI » ====
Object.assign(PREREQ, { d1: ['c12'], d2: ['c1', 'n5'], d3: ['d1'], d4: ['c1', 'd1'] });
S.stage = S.stage || [];
function viewStage(m) {
  m.innerHTML = `<button class="back" onclick="nav('metier')">‹ Le métier en vrai</button><h1>📒 Mon carnet de stage</h1>
   <p class="small">Note les situations vécues en entreprise : une panne, un chantier, une erreur, une astuce d'un collègue. L'appli les transforme en exercices pour réviser… et ça te servira pour l'oral !</p>
   <button class="btn big" onclick="nav('stagenew')">＋ Nouvelle situation</button>
   ${S.stage.some(e => e.qs && e.qs.length) ? `<button class="btn ghost big" onclick="nav('stagequiz')">🧠 Réviser mon carnet (${S.stage.reduce((a, e) => a + (e.qs || []).length, 0)} questions)</button>` : ''}
   ${S.stage.slice().reverse().map(e => `<div class="row" onclick="nav('stagenew','${e.id}')"><span>📒 <b>${esc(e.title)}</b><br><span class="small">${e.date}${e.qs && e.qs.length ? ' · ' + e.qs.length + ' questions créées' : ''}</span></span><span class="chev">›</span></div>`).join('') || '<div class="card"><p class="small">Ton carnet est vide. Exemple : « Le disjoncteur du four sautait : c\'était un défaut dans la prise de la hotte. »</p></div>'}`;
}
function viewStageNew(m, id) {
  const e = id ? S.stage.find(x => x.id === id) : { id: 'st' + Date.now(), date: new Date().toLocaleDateString('fr-FR'), title: '', what: '', how: '', learn: '', qs: [] };
  m.innerHTML = `<button class="back" onclick="nav('stage')">‹ Mon carnet</button><h1>${id ? 'Ma situation' : 'Nouvelle situation'}</h1>
   <label class="wlab">Titre court</label><input class="wfield" id="st_t" value="${esc(e.title)}" placeholder="Ex. : Volet qui ne descend plus">
   <label class="wlab">Ce qui s'est passé (le problème, le contexte)</label><textarea class="wfield" id="st_w" rows="3">${esc(e.what)}</textarea>
   <label class="wlab">Ce qu'on a fait (méthode, mesures, solution)</label><textarea class="wfield" id="st_h" rows="3">${esc(e.how)}</textarea>
   <label class="wlab">Ce que j'ai appris</label><textarea class="wfield" id="st_l" rows="2">${esc(e.learn)}</textarea>
   <button class="btn big" id="st_save">💾 Enregistrer</button><button class="btn ghost big" id="st_gen">🪄 Transformer en exercices</button>${id ? '<button class="link" id="st_del" style="display:block;margin:10px auto">🗑️ Supprimer</button>' : ''}<div id="st_out">${(e.qs || []).length ? `<p class="small">${e.qs.length} questions déjà créées pour cette situation.</p>` : ''}</div>`;
  const grab = () => { e.title = $('#st_t').value.trim() || 'Situation sans titre'; e.what = $('#st_w').value.trim(); e.how = $('#st_h').value.trim(); e.learn = $('#st_l').value.trim(); if (!S.stage.includes(e)) S.stage.push(e); save(); };
  $('#st_save').onclick = () => { grab(); gainXP(10, true); markActive(); nav('stage'); };
  if ($('#st_del')) $('#st_del').onclick = () => { S.stage = S.stage.filter(x => x !== e); save(); nav('stage'); };
  $('#st_gen').onclick = async () => { grab(); if ((e.what + e.how).length < 30) return $('#st_out').innerHTML = '<p class="small">Décris un peu plus la situation (au moins 2 phrases).</p>';
    $('#st_out').innerHTML = '<p class="small">… je prépare tes exercices</p>';
    const p = `Tu es professeur de Bac Pro MELEC (électricité, domotique). Voici une situation vécue en stage par un élève :\nTitre : ${e.title}\nCe qui s'est passé : ${e.what}\nCe qu'on a fait : ${e.how}\nCe qu'il a appris : ${e.learn}\nCrée 3 questions à choix multiples pour l'aider à réviser cette situation (méthode, sécurité, technique, communication). Reste exact techniquement (normes françaises). Réponds UNIQUEMENT avec du JSON valide, sans texte autour, de la forme :\n[{"q":"question","o":["réponse juste","fausse","fausse","fausse"],"a":0,"e":"explication courte"}]\nLa bonne réponse peut être à n'importe quelle position (a = son index).`;
    try { const a = await askClaude(p); const j = JSON.parse(String(a).slice(String(a).indexOf('['), String(a).lastIndexOf(']') + 1));
      e.qs = j.filter(q => q.q && Array.isArray(q.o) && q.o.length >= 2 && Number.isInteger(q.a) && q.a < q.o.length).slice(0, 5); save(); gainXP(10, true);
      $('#st_out').innerHTML = `<div class="card okc"><b>✅ ${e.qs.length} questions créées</b>${e.qs.map(q => `<p class="small">• ${esc(q.q)}</p>`).join('')}<button class="btn" onclick="nav('stagequiz','${e.id}')">S'entraîner maintenant</button></div>`; }
    catch (err) { e.qs = [{ q: `Situation « ${e.title} » : qu'avez-vous fait ?`, o: [e.how.slice(0, 140) || '—', 'Remplacer le matériel sans chercher', 'Travailler sous tension pour aller plus vite', 'Rien, attendre le chef'], a: 0, e: e.learn || 'Relis ta fiche.' }]; save();
      $('#st_out').innerHTML = `<div class="card"><p class="small">${err && err.code === 'absent' ? 'La création automatique n\'est pas disponible sur cet appareil' : 'Je n\'ai pas pu créer les exercices automatiquement'} : j'ai fait une question simple à partir de ta fiche.</p><button class="btn" onclick="nav('stagequiz','${e.id}')">S'entraîner</button></div>`; } };
}
function viewStageQuiz(m, id) {
  const pool = S.stage.filter(e => !id || e.id === id).flatMap(e => (e.qs || []).map(q => Object.assign({ from: e.title }, q)));
  const Q = shuffle(pool).slice(0, 10); let i = 0, ok = 0; if (!Q.length) return nav('stage');
  const step = () => { if (i >= Q.length) { m.innerHTML = `<div class="endbox"><div class="trophy">📒</div><h1>${ok}/${Q.length}</h1><p>Révision de ton carnet terminée.</p><button class="btn big" onclick="nav('stage')">Retour au carnet</button></div>`; gainXP(5 + ok * 2); markActive(); save(); return; }
    const x = Q[i]; const ord = shuffle(x.o.map((t, k) => ({ t, k })));
    m.innerHTML = `<button class="back" onclick="nav('stage')">‹ Carnet</button><p class="small">Question ${i + 1}/${Q.length} · ${esc(x.from)}</p><div class="lscard ml"><p class="mlq">${esc(x.q)}</p>${ord.map((o, j) => `<button class="opt" data-k="${o.k}"><span class="optl">${'ABCD'[j]}</span>${esc(o.t)}</button>`).join('')}<div class="fb"></div></div><div class="lsfoot"></div>`;
    m.querySelectorAll('.opt').forEach(b => b.onclick = () => { const g = +b.dataset.k === x.a; if (g) ok++; m.querySelectorAll('.opt').forEach(y => { y.disabled = true; if (+y.dataset.k === x.a) y.classList.add('good'); }); if (!g) b.classList.add('wrong');
      $('.fb').innerHTML = `<p class="${g ? 'okt' : 'badt'}">${g ? 'Exact !' : 'Pas tout à fait :'}</p><p>${esc(x.e || '')}</p>`; fx(g, 0, $('.fb')); $('.lsfoot').innerHTML = '<button class="btn big" id="sqn">Continuer</button>'; $('#sqn').onclick = () => { i++; step(); }; }); };
  step();
}

// ---------- le hub ----------
function viewMetier(m) {
  const n = (o, k) => Object.keys(o || {}).length;
  const card = (route, ic, t, sub, prog) => `<div class="mcard" onclick="nav('${route}')"><div class="mcic">${ic}</div><div><b>${t}</b><div class="small">${sub}</div>${prog ? `<div class="small mprog">${prog}</div>` : ''}</div><span class="chev">›</span></div>`;
  m.innerHTML = `<h1>🏗️ Le métier en vrai</h1><p class="small">Des situations de chantier, des simulateurs et des épreuves blanches, avec la domotique au centre.</p>
   <h2>1. Résoudre des cas concrets</h2>
   ${card('cases', '🧑‍🔧', 'Missions client', 'Volets, détecteurs, box, alarme, borne, solaire, KNX… et une journée de chantier complète', `${n(S.mis)}/${MCASES.length} missions faites`)}
   <h2>2. Simulateurs</h2>
   ${card('knxlist', '🎛️', 'Simulateur KNX', 'Adresses, liaisons, programmation, dépannage (logique ETS)', `${n(S.knx)}/${KLV.length} missions`)}
   ${card('scenlist', '🧩', 'Scénarios « Si… alors… »', 'Programme les automatismes d\'une maison et teste-les', `${n(S.scen)}/${SCH.length} scénarios`)}
   ${card('equiplist', '🏡', 'Maison à équiper', 'Place le matériel selon la demande du client, puis fais le devis', `${n(S.equip)}/${EMIS.length} maisons`)}
   ${card('net', '🌐', 'Le réseau de la maison', 'Adresses IP, réseau séparé, couverture Wi-Fi', `${n(S.net)}/4 exercices`)}
   <h2>3. Préparer les épreuves</h2>
   ${card('examblanc', '⏱', 'Examens blancs', 'E2 chronométré (dont un dossier domotique), E31, E32', (S.exb || []).length ? (S.exb || []).length + ' examens passés' : '')}
   ${card('roles', '🎭', 'Jeux de rôle avec Claude', 'Client mécontent, personne âgée, défendre un devis, client anglais', '')}
   ${card('wdocs', '✍️', 'Écrits du métier', 'Compte rendu, fiche de mise en service, notice client', '')}
   <h2>4. Leçons domotique</h2>
   ${['d1', 'd2', 'd3', 'd4'].map(c => { const ch = CHAPTERS.find(x => x.id === c); return ch ? `<div class="row" onclick="nav('chapter','${c}')"><span>📘 ${ch.title}<br><span class="small">${UNITS[c].filter(l => S.mdone[l.id]).length}/${UNITS[c].length} leçons</span></span><span class="chev">›</span></div>` : ''; }).join('')}
   <h2>5. Mon suivi</h2>
   ${card('stage', '📒', 'Mon carnet de stage', 'Tes situations vécues, transformées en exercices', S.stage.length ? S.stage.length + ' situations notées' : '')}
   <h2>6. Le matériel</h2>
   ${card('matgames', '🧰', 'Jeux du matériel', 'C\'est quoi ? · À quoi ça sert ? · Prépare ta caisse', MATS.length + ' appareils')}
   <div class="row" onclick="S.settings.csub='MT';save();nav('courses')"><span>📘 <b>Les cours du matériel</b><br><span class="small">${['mt1','mt2','mt3','mt4','mt5','mt6','mt7','mt8','mt9'].reduce((a, c) => a + (UNITS[c] || []).filter(l => S.mdone[l.id]).length, 0)}/${MATS.length} fiches apprises</span></span><span class="chev">›</span></div>`;
}
Object.assign(LV, { metier: viewMetier, cases: viewCases, cas: viewCase, knxlist: viewKnxList, knx: viewKnx, scenlist: viewScenList, scen: viewScen, equiplist: viewEquipList, equip: viewEquip, net: viewHomeNet,
  examblanc: viewExamBlanc, exb: viewExb, roles: viewRoles, role: viewRole, wdocs: viewWdocs, wdoc: viewWdoc, stage: viewStage, stagenew: viewStageNew, stagequiz: viewStageQuiz, matgames: viewMatGames, matgame: viewMatGame });
// accès depuis l'accueil et le menu Plus
const _viewHomeM = viewHome; viewHome = function (m) { _viewHomeM(m); const h = m.querySelector('.hero'); if (h) h.insertAdjacentHTML('afterend', `<div class="card accent mhome" onclick="nav('metier')"><h3>🏗️ Le métier en vrai</h3><p class="small">Missions client, simulateur KNX, scénarios domotiques, examens blancs, jeux de rôle, matériel…</p></div>`); };
const _viewPlusM = viewPlus; viewPlus = function (m) { _viewPlusM(m); const h = m.querySelector('h1'); if (h) h.insertAdjacentHTML('afterend', `<div class="row" onclick="nav('metier')"><span>🏗️ <b>Le métier en vrai</b><br><span class="small">Cas concrets, simulateurs, examens blancs, carnet de stage</span></span><span class="chev">›</span></div>`); };
