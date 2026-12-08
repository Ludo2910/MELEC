// ==== 3 · ÉPREUVES : E2 domotique, examens blancs, jeux de rôle, écrits du métier ====
// ---------- dossier E2 à thème domotique ----------
const E2DOM = { id: 'e2d', pole: 'P4', ep: 'E2', title: 'Sujet E2 · Rénovation connectée d\'une maison (KNX + radio)', ctx: `<p><b>Contexte.</b> M. et Mme Caillaud rénovent leur maison de 1985. Ils veulent un éclairage et des volets en <b>KNX</b> dans la partie habitable, des capteurs <b>sans fil</b> dans l'annexe (garage en béton à 25 m de la maison), un ruban LED dans la cuisine et la maîtrise de leur consommation. Abonnement actuel : <b>9 kVA</b>.</p>
  <p><b>Doc. 1 — Liste du matériel KNX</b></p>${tbl(['Appareil', 'Quantité', 'Consommation sur le bus'], [['Boutons poussoirs 4 touches', '14', '10 mA chacun'], ['Actionneurs de commutation 8 sorties', '3', '10 mA chacun'], ['Actionneurs de volets 4 voies', '3', '10 mA chacun'], ['Détecteurs de présence', '6', '10 mA chacun'], ['Interface IP', '1', '10 mA'], ['Station météo', '1', '10 mA']])}
  <p><b>Doc. 2 — Alimentations KNX disponibles</b> : 160 mA, 320 mA, 640 mA. On garde une réserve d'au moins 20 %.</p>
  <p><b>Doc. 3 — Ruban LED cuisine</b> : 24 V continu, 14,4 W par mètre, longueur 5 m. Alimentations 24 V disponibles : 30 W, 60 W, 100 W, 150 W. Réserve conseillée : 20 %.</p>
  <p><b>Doc. 4 — Capteur de température de l'annexe</b> : pile de 2 400 mAh, consommation moyenne 0,1 mA.</p>
  <p><b>Doc. 5 — Usages simultanés en hiver</b> : chauffage électrique 6 kW, four 3 kW, lave-linge 2 kW (cos φ ≈ 1).</p>`,
  steps: [
   N('Nombre total d\'appareils KNX à raccorder sur le bus :', 28, 'appareils', '14 + 3 + 3 + 6 + 1 + 1 = 28 appareils.'),
   M('Combien de lignes KNX faut-il au minimum ?', ['1 ligne (64 appareils max par ligne)', '2 lignes', '28 lignes', '4 lignes'], 0, 'Une ligne accepte jusqu\'à 64 appareils : 28 tiennent sur une seule ligne.'),
   N('Consommation totale sur le bus (mA) :', 280, 'mA', '28 × 10 mA = 280 mA.'),
   M('Alimentation KNX à choisir (réserve de 20 %) :', ['160 mA', '320 mA', '640 mA', 'aucune, le bus est passif'], 2, '280 × 1,2 = 336 mA : 320 mA est trop juste, on prend 640 mA.'),
   M('Adresse physique valable pour un bouton de la ligne 1 de la zone 1 :', ['1.1.0', '1.1.12', '0/0/12', '1.1.300'], 1, '1.1.0 est réservée au coupleur, 0/0/12 est une adresse de groupe, 300 dépasse 255.'),
   M('Adresse de groupe correctement écrite pour « Lumière séjour » :', ['1.1.5', '0/0/0', '0/1/5', '32/0/1'], 2, 'Format groupe principal (0-31) / intermédiaire (0-7) / sous-groupe (0-255). 0/0/0 est interdite.'),
   N('Puissance du ruban LED (W) :', 72, 'W', '14,4 × 5 = 72 W.'),
   N('Courant consommé par le ruban (A) :', 3, 'A', 'I = P / U = 72 / 24 = 3 A.'),
   M('Alimentation 24 V à choisir :', ['30 W', '60 W', '100 W', '150 W'], 2, '72 × 1,2 = 86,4 W : on prend 100 W.'),
   N('Autonomie du capteur de l\'annexe (en jours) :', 1000, 'jours', '2 400 mAh ÷ 0,1 mA = 24 000 h ; 24 000 ÷ 24 = 1 000 jours, soit environ 2 ans et 9 mois.'),
   M('Technologie radio la mieux adaptée pour l\'annexe en béton à 25 m :', ['Zigbee 2,4 GHz sans relais', 'une technologie sub-GHz (868 MHz), qui traverse mieux les murs', 'Bluetooth', 'infrarouge'], 1, 'Les fréquences autour de 868 MHz (Z-Wave, EnOcean…) portent plus loin et traversent mieux les obstacles que le 2,4 GHz.'),
   N('Puissance appelée en hiver par les 3 usages simultanés (kW) :', 11, 'kW', '6 + 3 + 2 = 11 kW.'),
   M('Avec un abonnement de 9 kVA, que proposes-tu pour éviter les coupures sans changer d\'abonnement ?', ['un délesteur qui coupe brièvement le chauffage quand la puissance approche 9 kVA', 'un disjoncteur plus gros', 'supprimer le différentiel', 'rien'], 0, 'Le délesteur coupe les circuits non prioritaires (chauffage) pendant les pics.'),
   M('Pour afficher la consommation en temps réel, le gestionnaire d\'énergie se raccorde au Linky sur :', ['les bornes I1 et I2 (télé-information client)', 'la phase et le neutre', 'la terre', 'le câble Ethernet'], 0, 'La sortie TIC (bornes I1 et I2) envoie les données du compteur toutes les 2 secondes environ.'),
   M('Mme Caillaud demande à quoi sert l\'interface IP : ta réponse', ['« Elle relie votre installation KNX au réseau de la maison : on peut la programmer et la piloter depuis un téléphone. »', '« C\'est obligatoire. »', '« Elle alimente le bus. »', '« Je ne sais pas. »'], 0, 'Communication (A5) : réponse simple, exacte et utile.'),
  ] };
E2S.push(E2DOM); CASES.push(E2DOM);

// ---------- examen blanc chronométré (E2) : correction seulement à la fin ----------
let EXB = null;
function viewExamBlanc(m) {
  m.innerHTML = `<button class="back" onclick="nav('metier')">‹ Le métier en vrai</button><h1>⏱ Examens blancs</h1><p class="small">Comme le jour J : pas d'aide, pas de correction avant la fin, et un chronomètre.</p>
   <h2>E2 · Préparation (écrit sur dossier)</h2><p class="small">Choisis un dossier et ta durée d'entraînement.</p>
   <div class="pchips wrap">${[20, 40, 60].map(t => `<button class="pchip ${(S.settings.exbT || 40) === t ? 'on' : ''}" onclick="S.settings.exbT=${t};save();viewExamBlanc($('#main'))">${t} min</button>`).join('')}</div>
   ${E2S.map(e => `<div class="row" onclick="exbStart('${e.id}')"><span>📁 ${e.title}<br><span class="small">${e.steps.length} questions</span></span><span class="chev">▶</span></div>`).join('')}
   <h2>E31 · Réalisation et mise en service</h2><div class="card"><p class="small">Un montage tiré au sort, à câbler et mettre en service en temps limité, sans indice. Les fautes de méthode et de sécurité sont pénalisées.</p><button class="btn" onclick="nav('wire');setTimeout(()=>typeof wExamStart==='function'&&wExamStart(),50)">🔌 Lancer une épreuve E31</button></div>
   <h2>E32 · Dépannage</h2><div class="card"><p class="small">Une panne tirée au sort. Fixe-toi 20 minutes : mesures, consignation, diagnostic, réparation.</p><button class="btn" onclick="nav('wdiag', pick(DIAGS).id)">🔧 Tirer une panne au sort</button></div>
   ${(S.exb || []).length ? `<h2>Mes examens blancs</h2>${S.exb.slice(-8).reverse().map(x => `<div class="row static"><span>${x.t}<br><span class="small">${x.d} · ${x.min} min utilisées</span></span><b>${fmt(x.note, 1)}/20</b></div>`).join('')}` : ''}`;
}
function exbStart(id) { const k = CASES.find(x => x.id === id); const T = (S.settings.exbT || 40) * 60; EXB = { k, ans: {}, t0: Date.now(), T, i: 0 }; nav('exb'); }
function viewExb(m) { if (!EXB) return nav('examblanc'); clearInterval(EXB.tm); const { k } = EXB; const it = k.steps[EXB.i];
  const left = () => EXB.T - Math.floor((Date.now() - EXB.t0) / 1000);
  m.innerHTML = `<div class="testbar"><span>${k.title}</span><span class="timer" id="exbt"></span></div><div class="bar"><i style="width:${EXB.i / k.steps.length * 100}%"></i></div>
   <details class="ctx"><summary><b>📁 Dossier technique</b> (toucher pour ouvrir)</summary>${k.ctx}</details>
   <div class="card"><div class="small">Question ${EXB.i + 1}/${k.steps.length}</div><p class="q">${it.q}</p>
   ${it.t === 'mcq' ? it.o.map((t, j) => `<button class="opt ${EXB.ans[EXB.i] === j ? 'sel' : ''}" data-k="${j}"><span class="optl">${'ABCD'[j]}</span>${t}</button>`).join('') : `<div class="inrow"><input id="na" inputmode="decimal" placeholder="Ta réponse" autocomplete="off" value="${EXB.ans[EXB.i] !== undefined ? EXB.ans[EXB.i] : ''}"><span>${it.u || ''}</span></div>`}</div>
   <div class="actions"><button class="btn ghost" id="xp" ${EXB.i ? '' : 'disabled'}>‹ Précédente</button><button class="btn" id="xn">${EXB.i + 1 < k.steps.length ? 'Suivante ›' : 'Rendre ma copie'}</button></div>
   <div class="exbnav">${k.steps.map((_, j) => `<span class="${EXB.ans[j] !== undefined && EXB.ans[j] !== '' ? 'done' : ''} ${j === EXB.i ? 'cur' : ''}" data-j="${j}">${j + 1}</span>`).join('')}</div>`;
  const tick = () => { const l = left(); const el = $('#exbt'); if (!el) return clearInterval(EXB.tm); el.textContent = '⏱ ' + mmss(Math.max(0, l)); el.classList.toggle('warn', l < 300); if (l <= 0) { clearInterval(EXB.tm); exbEnd(m, true); } };
  tick(); EXB.tm = setInterval(tick, 1000);
  const keep = () => { if ($('#na')) EXB.ans[EXB.i] = $('#na').value.trim(); };
  m.querySelectorAll('.opt').forEach(b => b.onclick = () => { EXB.ans[EXB.i] = +b.dataset.k; m.querySelectorAll('.opt').forEach(x => x.classList.toggle('sel', x === b)); });
  $('#xp').onclick = () => { keep(); EXB.i--; viewExb(m); }; $('#xn').onclick = () => { keep(); if (EXB.i + 1 < k.steps.length) { EXB.i++; viewExb(m); } else exbEnd(m, false); };
  m.querySelectorAll('[data-j]').forEach(s => s.onclick = () => { keep(); EXB.i = +s.dataset.j; viewExb(m); }); }
function exbEnd(m, timeout) { clearInterval(EXB.tm); const { k } = EXB; let ok = 0;
  const rows = k.steps.map((it, j) => { const a = EXB.ans[j]; const good = it.t === 'mcq' ? a === it.a : (a !== undefined && a !== '' && near(parseNum(String(a)), it.a)); if (good) ok++; try { record(Object.assign({ pole: k.pole }, it), good); } catch (e) {}
    return `<div class="card ${good ? 'okc' : 'bilan'}"><b>${good ? '✅' : '❌'} ${j + 1}. </b>${it.q}<p class="small">Ta réponse : ${a === undefined || a === '' ? '<i>aucune</i>' : it.t === 'mcq' ? it.o[a] : a + ' ' + (it.u || '')}${good ? '' : ` · Attendu : <b>${it.t === 'mcq' ? it.o[it.a] : fmt(it.a, 2) + ' ' + (it.u || '')}</b>`}</p><p class="small">${it.e}</p></div>`; });
  const note = Math.round(ok / k.steps.length * 200) / 10; const min = Math.round((Date.now() - EXB.t0) / 60000);
  S.exb = S.exb || []; S.exb.push({ t: k.title, note, d: new Date().toLocaleDateString('fr-FR'), min }); addTest('Examen blanc : ' + k.title, note, 'P4'); markActive(); gainXP(20 + ok * 2); save(); if (note >= 14) confetti(120);
  m.innerHTML = `<div class="endbox"><div class="trophy">${note >= 14 ? '🏆' : note >= 10 ? '👍' : '📚'}</div><h1>${fmt(note, 1)}/20</h1><p>${timeout ? '⏰ Temps écoulé : copie ramassée automatiquement.' : `Copie rendue en ${min} min.`}</p></div><h2>Correction</h2>${rows.join('')}<button class="btn big" onclick="EXB=null;nav('examblanc')">Retour aux examens blancs</button>`; EXB = null; }

// ---------- jeux de rôle avec Claude ----------
const ROLES = [
 { id: 'r1', ic: '😠', title: 'Le client mécontent', who: 'M. Martineau, client', ctx: 'Tu as installé la domotique de M. Martineau il y a 2 semaines. Depuis, ses volets descendent parfois tout seuls à 15 h. Il est très énervé et appelle l\'entreprise. À toi de le calmer, de trouver la cause en le questionnant, et de proposer une solution.',
  persona: 'Tu joues M. Martineau, 55 ans, client énervé mais pas insultant. Tes volets descendent parfois tout seuls vers 15 h, les jours de grand soleil. Tu ne sais pas qu\'il existe un scénario « protection solaire » programmé par l\'électricien (il ferme les volets quand la station météo mesure beaucoup de soleil) : c\'est la vraie cause. Tu ne donnes l\'information sur le soleil que si on te pose une bonne question (« Quel temps faisait-il ? », « À quelle heure ? »). Tu te calmes si l\'électricien t\'écoute, reste poli, explique et propose une solution claire (modifier le seuil ou désactiver le scénario).',
  tips: ['Laisse le client s\'exprimer, puis reformule : « Si je comprends bien… »', 'Pose des questions précises : quand, combien de fois, quel temps ?', 'Explique simplement et propose une solution concrète, avec un délai.'] },
 { id: 'r2', ic: '👵', title: 'Expliquer l\'appli à une personne âgée', who: 'Mme Lucas, 84 ans', ctx: 'Tu viens d\'installer chez Mme Lucas une tablette qui commande ses volets et ses lumières, plus un bouton « Je pars ». Elle n\'est pas à l\'aise avec la technologie. Tu dois lui expliquer comment s\'en servir.',
  persona: 'Tu joues Mme Lucas, 84 ans, gentille mais vite perdue avec la technologie. Tu poses des questions simples (« Et si j\'appuie sur le mauvais bouton ? », « Et s\'il y a une coupure de courant ? »). Tu es rassurée si l\'électricien parle lentement, sans mots techniques, te fait essayer, et te laisse un aide-mémoire. Tu te braques s\'il utilise du jargon (KNX, protocole, passerelle…).',
  tips: ['Zéro mot technique : « le bouton des volets » plutôt que « l\'actionneur ».', 'Fais-la essayer elle-même, une chose à la fois.', 'Rassure : ce qui se passe en cas d\'erreur ou de coupure.', 'Laisse un aide-mémoire écrit, en gros caractères.'] },
 { id: 'r3', ic: '💶', title: 'Défendre ton devis', who: 'M. Royer, client', ctx: 'Tu as remis à M. Royer un devis de 4 200 € HT pour une installation domotique (KNX pour l\'éclairage et les volets). Il a trouvé moins cher sur Internet : des prises et ampoules connectées en Wi-Fi pour 600 €.',
  persona: 'Tu joues M. Royer, 40 ans, client poli mais méfiant sur le prix. Tu compares avec des objets Wi-Fi à 600 € trouvés sur Internet. Tu te laisses convaincre si l\'électricien explique clairement les différences (fiabilité, câblage dans les murs, pas de dépendance à Internet, durée de vie, garanties, conformité) sans dénigrer, et s\'il propose éventuellement une solution adaptée à ton budget.',
  tips: ['Ne critique pas le client ni le produit concurrent : compare calmement.', 'Parle des avantages pour LUI : fiabilité, durée de vie, valeur de la maison.', 'Propose une alternative (installation en plusieurs étapes, options).'] },
 { id: 'r4', ic: '🇬🇧', title: 'An English-speaking customer', who: 'Mr Smith (en anglais)', ctx: 'Mr Smith, un client britannique installé en Vendée, ne parle pas français. Le différentiel de sa maison saute souvent. Tu lui poses des questions en anglais simple.',
  persona: 'You are Mr Smith, a friendly British retiree living in France. You speak only English, slowly and simply (level A2-B1). Your RCD (residual current device) trips when it rains heavily. You have an outdoor socket in the garden. Give this information only if asked good questions. Answer in English only.',
  tips: ['Use simple questions: « When does it trip? », « Is there an outdoor socket? »', 'Vocabulary: RCD = différentiel, socket = prise, to trip = déclencher.', 'Explain: « I will check the outdoor socket. Water can cause a leak. »'] },
];
function viewRoles(m) {
  m.innerHTML = `<button class="back" onclick="nav('metier')">‹ Le métier en vrai</button><h1>🎭 Jeux de rôle</h1><p class="small">Claude joue un client. Tu réponds comme sur un vrai chantier. À la fin, tu reçois une note et des conseils. Ça entraîne la communication, évaluée à l'examen.</p>
  ${ROLES.map(r => `<div class="row" onclick="nav('role','${r.id}')"><span>${r.ic} <b>${r.title}</b><br><span class="small">${r.who}${(S.roles || {})[r.id] ? ' · meilleure note ' + fmt(S.roles[r.id], 1) + '/20' : ''}</span></span><span class="chev">›</span></div>`).join('')}`;
}
function viewRole(m, id) {
  const r = ROLES.find(x => x.id === id); if (!r) return nav('roles'); const hist = [];
  m.innerHTML = `<button class="back" onclick="nav('roles')">‹ Jeux de rôle</button><h1>${r.ic} ${r.title}</h1><div class="card mgoal"><b>📋 La situation</b><p>${r.ctx}</p></div>
   <details class="card"><summary><b>💡 Conseils</b></summary>${r.tips.map(t => `<p>• ${t}</p>`).join('')}</details>
   <div id="rchat" class="rchat"></div><div class="inrow"><textarea id="rin" rows="2" placeholder="${r.id === 'r4' ? 'Your answer in English…' : 'Ta réponse…'}"></textarea><button class="btn" id="rgo">➤</button></div>
   <button class="btn ghost big" id="rend">🏁 Terminer et être évalué</button><div id="rres"></div>`;
  const chat = $('#rchat'); const add = (who, t) => { const d = document.createElement('div'); d.className = 'rmsg ' + who; d.innerHTML = t; chat.appendChild(d); d.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); return d; };
  const sys = `${r.persona}\nRègles : reste dans ton rôle, réponds en 1 à 3 phrases courtes, naturelles, comme à l'oral. N'écris jamais le texte de l'électricien.`;
  const play = async () => { const box = add('cli', '…'); try { const a = await askClaude(`${sys}\n\nConversation jusqu'ici :\n${hist.map(h => (h.w === 'e' ? 'Électricien : ' : 'Toi : ') + h.t).join('\n') || '(début de l\'appel ou de la visite : c\'est toi qui parles en premier)'}\n\nTa réplique :`, t => box.innerHTML = md(t)); box.innerHTML = md(a); hist.push({ w: 'c', t: a }); }
    catch (e) { box.innerHTML = e && e.code === 'absent' ? '<i>Le mode jeu de rôle a besoin de Claude, qui n\'est pas disponible sur cet appareil. Lis les conseils et entraîne-toi à voix haute avec quelqu\'un.</i>' : '<i>Pas de réponse, réessaie.</i>'; } };
  play();
  const send = () => { const t = $('#rin').value.trim(); if (!t) return; $('#rin').value = ''; add('me', esc(t)); hist.push({ w: 'e', t }); play(); };
  $('#rgo').onclick = send; $('#rin').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } };
  $('#rend').onclick = async () => { if (hist.filter(h => h.w === 'e').length < 2) return $('#rres').innerHTML = '<p class="small">Échange au moins 2 répliques avant d\'être évalué.</p>';
    $('#rres').innerHTML = '<p class="small">… évaluation en cours</p>';
    const p = `Tu es examinateur au Bac Pro MELEC, compétence « communiquer avec le client ». Situation : ${r.ctx}\nVoici l'échange (Électricien = l'élève) :\n${hist.map(h => (h.w === 'e' ? 'Électricien : ' : 'Client : ') + h.t).join('\n')}\n\nÉvalue l'élève en français, simplement et avec bienveillance, 150 mots maximum, avec ces lignes :\n**Note : X/20**\n**Points forts :** …\n**À améliorer :** … (2 conseils concrets, avec une phrase exemple qu'il aurait pu dire)\nCritères : écoute et questions, politesse et calme, clarté sans jargon, exactitude technique, solution proposée.`;
    try { const a = await askClaude(p, t => $('#rres').innerHTML = `<div class="card retain">${md(t)}</div>`); $('#rres').innerHTML = `<div class="card retain">${md(a)}</div>`; const n = String(a).match(/Note\s*:?\s*\**\s*(\d+(?:[.,]\d)?)\s*\/\s*20/i);
      if (n) { const v = parseFloat(n[1].replace(',', '.')); S.roles = S.roles || {}; S.roles[id] = Math.max(v, S.roles[id] || 0); addTest('Jeu de rôle : ' + r.title, v, 'P4'); } gainXP(25); markActive(); save(); }
    catch (e) { $('#rres').innerHTML = `<div class="card retain"><b>Auto-évaluation</b>${r.tips.map(t => `<p>☐ ${t}</p>`).join('')}<p class="small">Coche mentalement ce que tu as fait.</p></div>`; } };
}

// ---------- écrits du métier corrigés ----------
const WDOCS = [
 { id: 'w1', ic: '📝', title: 'Compte rendu d\'intervention', sit: 'Tu es intervenu ce matin chez Mme Garnier (alarme qui sonnait la nuit). Cause : son nouveau chat déclenchait le détecteur infrarouge du salon. Tu as remplacé le détecteur par un modèle « immunité animaux », testé l\'alarme, et expliqué le fonctionnement à la cliente. Durée : 1 h 15.',
  fields: ['Client et adresse', 'Date et durée', 'Demande du client (symptôme)', 'Diagnostic (cause trouvée)', 'Travaux réalisés et matériel posé', 'Essais et résultat', 'Conseils donnés / suite à donner'],
  model: ['Mme Garnier, (adresse du client)', '(date du jour), 1 h 15', 'L\'alarme se déclenche la nuit sans intrusion (3 fois en une semaine).', 'L\'historique de la centrale montre que c\'est toujours le détecteur infrarouge du salon. La cliente a adopté un chat il y a 15 jours : il déclenche le détecteur.', 'Remplacement du détecteur IR du salon par un détecteur « immunité animaux », fixé à la hauteur conseillée par le fabricant.', 'Essais : intrusion simulée détectée, passage du chat non détecté. Fonctionnement correct.', 'Explication à la cliente. Pas d\'autre intervention à prévoir.'] },
 { id: 'w2', ic: '✅', title: 'Fiche de mise en service', sit: 'Tu termines l\'installation d\'un tableau neuf dans une maison : 2 interrupteurs différentiels 30 mA (un type AC, un type A), 10 circuits, terre mesurée à 42 Ω. Tous les circuits fonctionnent. Liste les vérifications et essais à noter sur la fiche.',
  fields: ['Vérifications visuelles', 'Essais hors tension (continuité, isolement)', 'Valeur de la prise de terre et conclusion', 'Essais sous tension', 'Test des différentiels', 'Repérage et documents laissés au client'],
  model: ['Serrage des bornes, couleurs des conducteurs, sections adaptées aux protections, peignes, présence des capots.', 'Continuité des conducteurs de protection : faible valeur, correcte. Isolement entre conducteurs et avec la terre : valeurs élevées (en mégohms), conformes.', '42 Ω : avec des différentiels 30 mA, c\'est très en dessous de la limite (50 V ÷ 0,03 A ≈ 1 666 Ω). Valeur correcte (on vise souvent moins de 100 Ω).', 'Fonctionnement de chaque circuit (prises, éclairages, circuits spécialisés).', 'Bouton test de chaque interrupteur différentiel : déclenchement correct.', 'Repérage de chaque disjoncteur, schéma du tableau et notices remis au client.'] },
 { id: 'w3', ic: '📖', title: 'Notice pour le client', sit: 'Rédige une petite notice pour M. et Mme Roux, qui ont désormais un bouton « Je pars » et des radiateurs pilotés. Elle doit être simple, sans mot technique.',
  fields: ['Titre', 'Le bouton « Je pars » : ce qu\'il fait', 'Au retour : que faire ?', 'En cas de problème', 'Qui appeler'],
  model: ['Votre maison connectée : mode d\'emploi', 'Quand vous partez, appuyez sur « Je pars » : les lumières s\'éteignent, les volets descendent et le chauffage passe en économie.', 'Appuyez sur « Je rentre » (ou sur la touche Confort de l\'appli) : le chauffage repasse en confort.', 'Si un radiateur ne réagit plus, vérifiez que son disjoncteur est levé. Ne démontez rien vous-même.', 'Entreprise (nom), au (numéro), du lundi au vendredi.'] },
];
function viewWdocs(m) {
  m.innerHTML = `<button class="back" onclick="nav('metier')">‹ Le métier en vrai</button><h1>✍️ Écrits du métier</h1><p class="small">Sur un chantier, on écrit aussi : comptes rendus, fiches de mise en service, notices. Rédige, puis fais-toi corriger.</p>
  ${WDOCS.map(w => `<div class="row" onclick="nav('wdoc','${w.id}')"><span>${w.ic} <b>${w.title}</b>${(S.wdocs || {})[w.id] ? '<br><span class="small">déjà rédigé ✓</span>' : ''}</span><span class="chev">›</span></div>`).join('')}`;
}
function viewWdoc(m, id) {
  const w = WDOCS.find(x => x.id === id); S.wdocs = S.wdocs || {}; const prev = (S.wdocs[id] || {}).v || [];
  m.innerHTML = `<button class="back" onclick="nav('wdocs')">‹ Écrits du métier</button><h1>${w.ic} ${w.title}</h1><div class="card mgoal"><b>📋 La situation</b><p>${w.sit}</p></div>
   ${w.fields.map((f, i) => `<label class="wlab">${f}</label><textarea class="wfield" data-i="${i}" rows="2">${esc(prev[i] || '')}</textarea>`).join('')}
   <button class="btn big" id="wgo">Faire corriger</button><button class="btn ghost big" id="wmod">Voir un exemple de corrigé</button><div id="wres"></div>`;
  const vals = () => [...m.querySelectorAll('.wfield')].map(t => t.value.trim());
  m.querySelectorAll('.wfield').forEach(t => t.oninput = () => { S.wdocs[id] = { v: vals(), d: today() }; save(); });
  const model = () => `<div class="card retain"><b>📌 Exemple de corrigé</b>${w.fields.map((f, i) => `<p><b>${f}</b> : ${w.model[i]}</p>`).join('')}</div>`;
  $('#wmod').onclick = () => { $('#wres').innerHTML = model(); };
  $('#wgo').onclick = async () => { const v = vals(); if (v.filter(Boolean).length < Math.ceil(w.fields.length / 2)) return $('#wres').innerHTML = '<p class="small">Remplis au moins la moitié des rubriques.</p>';
    $('#wres').innerHTML = '<p class="small">… correction en cours</p>'; gainXP(10, true);
    const p = `Tu es professeur d'électricité (Bac Pro MELEC). Un élève rédige un document professionnel : « ${w.title} ». Situation : ${w.sit}\nSa copie :\n${w.fields.map((f, i) => `- ${f} : ${v[i] || '(vide)'}`).join('\n')}\nCorrigé de référence : ${w.model.join(' / ')}\nCorrige en français, simplement, 150 mots maximum :\n**Note : X/20**\n**Ce qui est bien :** …\n**À corriger :** rubrique par rubrique, seulement ce qui manque ou est faux (orthographe et phrases complètes comprises).\n**Phrase modèle :** une rubrique bien réécrite.`;
    try { const a = await askClaude(p, t => $('#wres').innerHTML = `<div class="card retain">${md(t)}</div>`); $('#wres').innerHTML = `<div class="card retain">${md(a)}</div><details class="card"><summary>Voir le corrigé complet</summary>${model()}</details>`; markActive(); save(); }
    catch (e) { $('#wres').innerHTML = `<p class="small">La correction automatique n'est pas disponible ici : compare avec le corrigé.</p>${model()}`; } };
}
