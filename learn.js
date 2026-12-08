// ==== APPRENDRE AUTREMENT : tuteur, révision du jour, lexique, jeux rapides, maison, fiches ====
S.games = S.games || {}; S.revDone = S.revDone || {}; S.mdate = S.mdate || {};
Object.keys(S.mdone || {}).forEach(k => { if (!S.mdate[k]) S.mdate[k] = today(); });
function sheet(html, cls) { document.querySelectorAll('.sheetbg').forEach(x => x.remove()); const o = document.createElement('div'); o.className = 'sheetbg'; o.innerHTML = `<div class="sheet ${cls || ''}"><button class="sheetx" aria-label="Fermer">✕</button>${html}</div>`; o.onclick = e => { if (e.target === o || e.target.classList.contains('sheetx')) o.remove(); }; document.body.appendChild(o); return o.querySelector('.sheet'); }
const md = t => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');

// ---------- 1. LE TUTEUR « JE N'AI PAS COMPRIS » ----------
function openTutor(context) {
  const hist = [];
  const sh = sheet(`<div class="tuthead">🤔 <b>Je t'explique autrement</b></div><p class="small">Choisis ce qui t'aiderait, ou pose ta propre question.</p>
   <div class="pchips wrap"><button class="pchip" data-q="Explique-moi ça plus simplement, comme à quelqu'un qui découvre.">🧸 Plus simple</button><button class="pchip" data-q="Donne-moi une autre comparaison avec la vie de tous les jours.">🔍 Une autre comparaison</button><button class="pchip" data-q="Donne-moi un exemple concret de chantier ou de la vie réelle.">🏗️ Un exemple concret</button><button class="pchip" data-q="Explique-moi pourquoi c'est important pour mon métier et pour le bac.">🎯 À quoi ça sert ?</button></div>
   <div id="tutout"></div><div class="inrow"><input id="tutq" placeholder="Ta question…" autocomplete="off"><button class="btn" id="tutgo">➤</button></div>`, 'tutor');
  const out = sh.querySelector('#tutout');
  const ask = async q => { if (!q.trim()) return; const box = document.createElement('div'); box.className = 'tutmsg'; box.innerHTML = `<div class="tutq">${esc(q)}</div><div class="tuta small">…</div>`; out.appendChild(box); box.scrollIntoView({ behavior: 'smooth', block: 'end' });
    const prompt = `Tu es le professeur particulier d'un élève de terminale Bac Pro MELEC (électricité) en France. Il comprend très bien grâce aux comparaisons avec la vie de tous les jours et aux explications simples, découpées en petites étapes. Il n'aime pas les explications condensées.
Voici ce qu'il est en train d'étudier (écran de l'application) :
"""${context.slice(0, 2500)}"""
${hist.length ? 'Échanges précédents :\n' + hist.map(h => `Élève : ${h.q}\nToi : ${h.a}`).join('\n') + '\n' : ''}Sa demande : ${q}
Réponds en français, en texte simple (pas de titres, pas de tableaux, pas de liste à puces longue), 130 mots maximum, phrases courtes. Utilise une comparaison de la vie courante si elle aide vraiment. Reste exact techniquement (normes françaises, NF C 15-100, NF C 18-510). Termine par une petite question pour vérifier qu'il a compris.`;
    try { const a = await askClaude(prompt, t => { box.querySelector('.tuta').innerHTML = md(t); }); box.querySelector('.tuta').innerHTML = md(a); hist.push({ q, a }); gainXP(2, true); }
    catch (e) { box.querySelector('.tuta').innerHTML = e && e.code === 'absent' ? 'Le tuteur n\'est pas disponible sur cet appareil. Essaie le lexique 📖 ou la fiche mémo du chapitre.' : 'Je n\'ai pas pu répondre (' + esc(e && (e.code || e.message) || 'erreur') + '). Réessaie dans un instant.'; } };
  sh.querySelectorAll('[data-q]').forEach(b => b.onclick = () => ask(b.dataset.q));
  const go = () => { const i = sh.querySelector('#tutq'); ask(i.value); i.value = ''; }; sh.querySelector('#tutgo').onclick = go; sh.querySelector('#tutq').onkeydown = e => { if (e.key === 'Enter') go(); };
}
const screenText = el => (el ? el.innerText : '').replace(/\n{2,}/g, '\n').trim();

// ---------- 2. LA RÉVISION DU JOUR ----------
const REV_AGES = [1, 3, 7, 14, 30];
function reviewPool() { const t0 = new Date(today() + 'T12:00'); const items = [];
  Object.entries(S.mdate).forEach(([lid, d]) => { const age = Math.round((t0 - new Date(d + 'T12:00')) / 864e5); if (!(REV_AGES.includes(age) || (age > 30 && age % 30 === 0))) return; const f = lessonById(lid); if (!f || f.ch.startsWith('_')) return;
    f.l.s.filter(s => ['q', 'n', 'tf', 'match'].includes(s.k)).forEach(s => items.push(Object.assign({}, s, { ch: f.ch, from: f.l.title }))); });
  return items; }
function reviewSet() { let it = shuffle(reviewPool()).slice(0, 8);
  if (it.length < 6) { const extra = shuffle(dueItems().filter(x => x.t === 'mcq')).slice(0, 6 - it.length).map(x => ({ k: 'q', q: x.q, o: x.o, a: x.a, e: x.e, ch: x.ch })); it = it.concat(extra); }
  return it; }
function startReview() { const it = reviewSet(); if (!it.length) return toast('Rien à réviser aujourd\'hui : termine quelques leçons d\'abord !');
  UNITS._rev = [L('rv', 'Révision du jour', [{ k: 'idea', e: '🧠', h: 'Ta révision du jour', p: `${it.length} questions sur ce que tu as appris il y a 1, 3, 7, 14 ou 30 jours. C'est le meilleur moyen de <b>ne pas oublier</b> : on retient en se rappelant les choses au bon moment.`, ana: 'Comme un sentier en forêt : plus tu y repasses, plus il se marque. Si tu n\'y passes jamais, les herbes le recouvrent.' }].concat(it))];
  ML = null; nav('ml', 'rv'); }

// ---------- 3. LE LEXIQUE ----------
const LEX = [
 ['AGCP', 'Appareil général de commande et de protection : le disjoncteur de branchement de la maison, différentiel 500 mA.', 'Le robinet général de l\'électricité.'],
 ['ID', 'Interrupteur différentiel : coupe en cas de fuite de courant (30 mA pour protéger les personnes). Ne protège pas des surcharges.', 'Le vigile qui compte les entrées et les sorties.'],
 ['DDR', 'Dispositif différentiel résiduel : nom général des appareils différentiels (interrupteurs ou disjoncteurs).'],
 ['PdC', 'Pouvoir de coupure : le plus gros courant qu\'un disjoncteur peut couper sans être détruit.'],
 ['IΔn', 'Sensibilité d\'un différentiel : le courant de fuite qui le fait déclencher (30 mA, 300 mA, 500 mA…).'],
 ['SLT', 'Schéma de liaison à la terre (TT, TN, IT) : comment le neutre et les masses sont reliés à la terre.'],
 ['TT', 'Schéma de liaison à la terre des logements : neutre à la terre, masses à la terre. Le différentiel est obligatoire.'],
 ['TBTS', 'Très basse tension de sécurité (12 V, 24 V…) : obtenue par un transformateur de sécurité, sans lien avec le 230 V.'],
 ['TBT', 'Très basse tension : jusqu\'à 50 V en alternatif, 120 V en continu.'],
 ['BTA', 'Basse tension A : de 50 à 500 V en alternatif. Une maison en 230/400 V est en BTA.'],
 ['HTA', 'Haute tension A : de 1 à 50 kV, par exemple le réseau de distribution à 20 kV.'],
 ['NO', 'Contact « normalement ouvert » : ouvert au repos, il se ferme quand on l\'actionne (bornes 13-14, 33-34).'],
 ['NF', 'Contact « normalement fermé » : fermé au repos, il s\'ouvre quand on l\'actionne (bornes 11-12, 21-22, 95-96).'],
 ['PE', 'Conducteur de protection (la terre), toujours vert-jaune.'],
 ['DCL', 'Dispositif de connexion pour luminaire : la douille normalisée au plafond.'],
 ['GTL', 'Gaine technique logement : regroupe le tableau électrique, le tableau de communication et souvent le compteur.'],
 ['VAT', 'Vérification d\'absence de tension, ou l\'appareil (vérificateur) qui sert à la faire. Seul appareil autorisé pour consigner.'],
 ['VDI', 'Voix, données, images : le réseau de communication (Internet, télé, téléphone).'],
 ['RJ45', 'La prise réseau à 8 contacts, câblée en T568A ou T568B.'],
 ['IRVE', 'Infrastructure de recharge pour véhicules électriques. Qualification obligatoire au-delà de 3,7 kW.'],
 ['KM', 'Repère d\'un contacteur sur un schéma.'],
 ['contacteur', 'Interrupteur commandé par une bobine (A1-A2) : un petit courant de commande pilote un gros courant de puissance.', 'La pédale d\'accélérateur.'],
 ['télérupteur', 'Interrupteur commandé par impulsions : chaque appui sur un bouton change l\'état de la lampe.', 'Un stylo à bouton-poussoir.'],
 ['relais thermique', 'Protège un moteur des surcharges : il ouvre son contact 95-96 si le courant reste trop fort.'],
 ['sectionneur', 'Appareil qui sépare et isole un circuit ; on le cadenasse pour consigner.'],
 ['auto-maintien', 'Contact du contacteur en parallèle du bouton Marche : le contacteur reste enclenché quand on relâche.', 'Une porte qui se cale toute seule.'],
 ['navettes', 'Les deux fils qui relient deux interrupteurs va-et-vient.'],
 ['consignation', 'Mise en sécurité d\'une installation en 5 étapes : séparer, condamner, identifier, vérifier l\'absence de tension, mettre à la terre.', 'Cadenasser son vélo : toi seul as la clé.'],
 ['habilitation', 'Autorisation donnée par l\'employeur après formation, qui dit quelles opérations électriques tu as le droit de faire.', 'Le permis de conduire de l\'électricien.'],
 ['différentiel', 'Appareil qui compare le courant aller et retour et coupe s\'il y a une fuite.'],
 ['disjoncteur', 'Protège un circuit contre les surcharges (partie thermique) et les courts-circuits (partie magnétique).'],
 ['court-circuit', 'Contact direct entre phase et neutre (ou entre phases) : le courant devient énorme d\'un coup.'],
 ['surcharge', 'Courant un peu trop fort pendant longtemps : les câbles chauffent.'],
 ['déphasage', 'Décalage dans le temps entre la tension et le courant, noté φ.'],
 ['cos φ', 'Facteur qui mesure le décalage tension/courant : 1 = parfait, moins de 1 = du courant « perdu » en réactif.'],
 ['valeur efficace', 'La valeur « utile » d\'une tension alternative (230 V), celle qu\'affiche le multimètre.'],
 ['puissance active', 'P, en watts : la puissance vraiment utile (chaleur, mouvement).'],
 ['puissance réactive', 'Q, en var : la puissance échangée par les bobines et condensateurs, sans travail utile.'],
 ['puissance apparente', 'S, en VA : la puissance que le réseau doit fournir. S² = P² + Q².'],
 ['effet Joule', 'Échauffement d\'un conducteur traversé par un courant : P = R × I².'],
 ['résistivité', 'ρ : la capacité d\'un matériau à freiner le courant (cuivre ≈ 0,017 Ω·mm²/m).'],
 ['glissement', 'Petit écart entre la vitesse du champ tournant et la vitesse réelle du moteur asynchrone.'],
 ['onduleur', 'Appareil qui transforme le courant continu en alternatif (panneaux solaires, variateurs).'],
 ['variateur', 'Appareil qui fait varier la vitesse d\'un moteur en changeant la fréquence.'],
 ['parafoudre', 'Écoule les surtensions (foudre) vers la terre pour protéger les appareils.'],
 ['sélectivité', 'Seul l\'appareil de protection juste au-dessus du défaut doit couper, pas le général.'],
 ['masse', 'Partie métallique d\'un appareil qu\'on peut toucher, normalement hors tension (carcasse).'],
 ['Consuel', 'Organisme qui vise l\'attestation de conformité d\'une installation neuve avant sa mise en service.'],
 ['dichotomie', 'Méthode de dépannage : couper le circuit en deux par une mesure au milieu, et recommencer.'],
 ['Grafcet', 'Représentation d\'un automatisme en étapes et transitions.'],
 ['Ladder', 'Langage de programmation d\'automate qui ressemble à un schéma électrique (contacts et bobines).'],
 ['DHCP', 'Service qui distribue automatiquement les adresses IP sur un réseau.'],
 ['passerelle', 'Le routeur qui permet de sortir du réseau local.'],
 ['kWc', 'Kilowatt-crête : puissance d\'un panneau solaire dans les conditions de test standard.'],
 ['DICT', 'Déclaration d\'intention de commencement de travaux, obligatoire près des réseaux enterrés.'], ['IP', 'Indice de protection : 1er chiffre = solides et poussières (0 à 6), 2e chiffre = eau (0 à 8).', 'Comme une montre plus ou moins étanche.'],
 ['IK', 'Indice de résistance aux chocs mécaniques (00 à 10).'],
 ['ICTA', 'Gaine annelée souple, posée encastrée ou noyée dans le béton.'],
 ['IRL', 'Tube rigide lisse, pour la pose apparente.'],
 ['PTO', 'Prise terminale optique : l\'arrivée de la fibre dans le logement, avec un connecteur SC/APC vert.'],
 ['DAAF', 'Détecteur autonome avertisseur de fumée, obligatoire dans tous les logements depuis 2015 (NF EN 14604).'],
 ['BAES', 'Bloc autonome d\'éclairage de sécurité : il s\'allume en cas de coupure pour montrer la sortie.'],
 ['COP', 'Coefficient de performance d\'une pompe à chaleur : chaleur produite ÷ électricité consommée.'],
 ['fil pilote', 'Fil qui transmet aux radiateurs des ordres (confort, éco, hors-gel, arrêt…) par la forme du signal.', 'Le chef d\'orchestre des radiateurs.'],
 ['PIRL', 'Plateforme individuelle roulante légère, avec garde-corps : elle remplace l\'échelle pour travailler en hauteur.'],
 ['DEEE', 'Déchets d\'équipements électriques et électroniques : ils se trient et se recyclent.'],
 ['PoE', 'Power over Ethernet : alimentation d\'un appareil (caméra, borne Wi-Fi) par son câble réseau.'],
 ['lux', 'Unité d\'éclairement : la lumière reçue par mètre carré (1 lux = 1 lumen/m²).'],
 ['lumen', 'Unité de flux lumineux : la quantité de lumière produite par une lampe.'],
 ['transformateur', 'Appareil qui change la valeur d\'une tension alternative grâce à deux bobines sur un noyau.'],
];
const LEXM = new Map(LEX.map(([t, d, a]) => [t, { t, d, a }]));
function lexPop(t) { const x = LEXM.get(t); if (!x) return; sheet(`<div class="tuthead">📖 <b>${esc(x.t)}</b></div><p class="mlp">${x.d}</p>${x.a ? `<div class="ana"><div class="anat">🔍 Pour comprendre</div>${x.a}</div>` : ''}<button class="link" onclick="document.querySelector('.sheetbg').remove();nav('lex')">Voir tout le lexique ›</button>`); }
function lexLink(root) { if (!root) return; const done = new Set(); const terms = [...LEXM.keys()].sort((a, b) => b.length - a.length);
  const re = new RegExp('(^|[^\\wÀ-ÿ])(' + terms.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?![\\wÀ-ÿ])');
  const walk = n => { if (n.nodeType === 3) { let txt = n.nodeValue, m; if (!(m = txt.match(re))) return; const t = m[2]; if (done.has(t)) return; done.add(t);
      const i = m.index + m[1].length; const span = document.createElement('span'); span.className = 'lex'; span.textContent = t; span.onclick = e => { e.stopPropagation(); lexPop(t); };
      const after = n.splitText(i); after.nodeValue = after.nodeValue.slice(t.length); n.parentNode.insertBefore(span, after); walk(after); return; }
    if (n.nodeType === 1 && !['BUTTON', 'SVG', 'svg', 'INPUT', 'TEXTAREA', 'CODE'].includes(n.tagName) && !n.classList.contains('lex') && !n.closest('svg')) [...n.childNodes].forEach(walk); };
  root.querySelectorAll('.mlp, .mlh, .mlq, .bornes, .mlsteps li, .ana, .fb p').forEach(walk); }
function viewLex(m) { m.innerHTML = `<button class="back" onclick="nav('plus')">‹ Plus</button><h1>📖 Lexique</h1><p class="small">${LEX.length} mots du métier. Dans les leçons, les mots <span class="lex">soulignés</span> s'ouvrent d'une touche.</p><input id="lq" placeholder="Chercher un mot…"><div id="ll"></div>`;
  const draw = q => { $('#ll').innerHTML = LEX.filter(([t, d]) => !q || (t + d).toLowerCase().includes(q.toLowerCase())).sort((a, b) => a[0].localeCompare(b[0], 'fr')).map(([t, d, a]) => `<div class="card lexcard"><b>${esc(t)}</b><p>${d}</p>${a ? `<p class="small">🔍 ${a}</p>` : ''}</div>`).join('') || '<p class="small">Aucun mot trouvé.</p>'; };
  draw(''); $('#lq').oninput = e => draw(e.target.value); }

// ---------- branchements dans les leçons et les quiz ----------
const _viewMLT = viewML; viewML = function (m, id) { _viewMLT(m, id); const card = m.querySelector('.lscard'); if (!card || !ML) return; if (!ML.lexSeen) ML.lexSeen = new Set(); lexLink(card, ML.lexSeen);
  const foot = m.querySelector('.lsfoot'); if (foot && !foot.querySelector('.tutbtn')) { const b = document.createElement('button'); b.className = 'link tutbtn'; b.textContent = '🤔 Je n\'ai pas compris'; b.onclick = () => { const f = lessonById(ML.id); openTutor(`Leçon : ${f ? f.l.title : ''}\n${screenText(card)}`); }; foot.appendChild(b); } };
const _fxT = fx; fx = function (good, combo, el) { _fxT(good, combo, el); if (!el || !el.classList || !el.classList.contains('fb')) return; const card = el.closest('.card, .lscard'); setTimeout(() => { if (el.querySelector('.tutbtn')) return; lexLink(el);
  const b = document.createElement('button'); b.className = 'link tutbtn'; b.textContent = good ? '🤔 Je veux mieux comprendre' : '🤔 Je n\'ai pas compris la correction'; b.onclick = () => openTutor(`Question de quiz et sa correction :\n${screenText(card)}\n(L'élève a ${good ? 'bien' : 'mal'} répondu.)`); el.appendChild(b); }, 30); };

// ---------- 4. LES JEUX RAPIDES ----------
const SYMS = [['no', 'Contact à fermeture (NO)'], ['nf', 'Contact à ouverture (NF)'], ['bp', 'Bouton-poussoir à fermeture (marche)'], ['bpnf', 'Bouton-poussoir à ouverture (arrêt)'], ['au', 'Arrêt d\'urgence'], ['fc', 'Fin de course'], ['th', 'Contact du relais thermique'], ['fu', 'Fusible'], ['coil', 'Bobine de contacteur'], ['tele', 'Bobine de télérupteur'], ['lamp', 'Lampe ou voyant'], ['pc', 'Prise de courant'], ['sw', 'Interrupteur']];
const symSVG = t => `<svg viewBox="-34 -6 90 70" class="symsvg">${scItem({ t, r: ' ' }, 10, 0)}</svg>`;
const BORNES = [
 ['Contacteur', 'la bobine', 'A1-A2', ['13-14', '95-96', '1-2']], ['Contacteur', 'le contact auxiliaire NO', '13-14', ['21-22', 'A1-A2', '95-96']], ['Contacteur', 'le contact auxiliaire NF', '21-22', ['13-14', 'A1-A2', '97-98']],
 ['Contacteur', 'un pôle de puissance', '1-2', ['A1-A2', '13-14', '95-96']], ['Relais thermique', 'le contact NF qui coupe la commande', '95-96', ['97-98', '13-14', 'A1-A2']], ['Relais thermique', 'le contact NO du voyant défaut', '97-98', ['95-96', '21-22', '1-2']],
 ['BP arrêt', 'son contact', '11-12 (NF)', ['13-14 (NO)', 'A1-A2', '95-96']], ['BP marche', 'son contact', '13-14 (NO)', ['11-12 (NF)', '95-96', 'A1-A2']], ['Télérupteur', 'la bobine', 'A1-A2', ['1-2', '13-14', 'L-N']],
 ['Va-et-vient', 'le point qui bascule', 'L (commun)', ['1', '2', 'N']], ['Transformateur', 'le côté 230 V', 'P1-P2 (primaire)', ['S1-S2 (secondaire)', 'A1-A2', '13-14']], ['Transformateur', 'le côté très basse tension', 'S1-S2 (secondaire)', ['P1-P2 (primaire)', 'L-N', '95-96']],
 ['Moteur triphasé', 'l\'arrivée des 3 phases', 'U1, V1, W1', ['U2, V2, W2', 'L1, N, PE', 'A1, A2, PE']], ['Détecteur de présence', 'la sortie vers la lampe', 'L\'', ['L', 'N', 'PE']], ['Relais temporisé', 'le commun des contacts', '15', ['16', '18', 'A2']],
 ['Compteur Linky', 'le contact heures creuses', 'C1-C2', ['A1-A2', 'L-N', '13-14']], ['Sectionneur', 'l\'arrivée des phases', '1, 3, 5', ['2, 4, 6', 'A1, A2', 'U1, V1, W1']], ['Moteur de volet', 'la montée', 'M', ['D', 'N', 'PE']],
];
const SEQS = [
 ['La consignation', ['Séparer', 'Condamner (cadenas + pancarte)', 'Identifier l\'ouvrage', 'Vérifier l\'absence de tension', 'Mettre à la terre et en court-circuit']],
 ['Le VAT', ['Tester le VAT sur une source sous tension', 'Vérifier l\'absence de tension sur l\'ouvrage', 'Retester le VAT sur une source sous tension']],
 ['En cas d\'accident électrique', ['Protéger (couper le courant sans toucher la victime)', 'Alerter (15, 18 ou 112)', 'Secourir']],
 ['Le dépannage', ['Recueillir les symptômes', 'Analyser le schéma et faire des hypothèses', 'Mesurer', 'Localiser l\'élément défaillant', 'Remplacer sous consignation', 'Vérifier et rendre compte']],
 ['La mise en service', ['Examen visuel et serrages', 'Continuité des terres', 'Mesure d\'isolement (hors tension)', 'Mise sous tension et mesure des tensions', 'Test des différentiels', 'Essais avec le client']],
 ['Le tableau, du haut vers le bas', ['Compteur', 'AGCP', 'Interrupteur différentiel 30 mA', 'Disjoncteur divisionnaire', 'Circuit (prises, lampes)']],
 ['Le démarrage direct', ['Fermer le sectionneur Q', 'Appuyer sur Marche', 'La bobine KM est alimentée', 'Les pôles de KM se ferment', 'Le moteur tourne']],
 ['Une leçon de chose : l\'énergie', ['Centrale', 'Transport 400 kV', 'Distribution 20 kV', 'Poste HTA/BT', 'Maison 230/400 V']],
];
const CIRC = [['Éclairage', '1,5 mm² / 16 A'], ['Prises (jusqu\'à 8)', '1,5 mm² / 16 A'], ['Prises (jusqu\'à 12)', '2,5 mm² / 20 A'], ['Lave-linge', '2,5 mm² / 20 A'], ['Plaque de cuisson mono', '6 mm² / 32 A'], ['Chauffe-eau', '2,5 mm² / 20 A']];
function calcQ() { const k = rint(0, 5);
  if (k === 0) { const U = 230, I = pick([2, 4, 5, 8, 10, 16]); return mkQ(`P = ? (U = 230 V, I = ${I} A)`, U * I + ' W', [U * I / 10 + ' W', U + I + ' W', U * I * 2 + ' W']); }
  if (k === 1) { const P = pick([460, 920, 1150, 2300, 3450]); return mkQ(`I = ? (P = ${P} W sous 230 V)`, fmt(P / 230) + ' A', [fmt(P / 115) + ' A', fmt(P / 460) + ' A', fmt(P / 23) + ' A']); }
  if (k === 2) { const R = pick([10, 20, 47, 100]), I = pick([0.5, 1, 2, 3]); return mkQ(`U = ? (R = ${R} Ω, I = ${fmt(I)} A)`, fmt(R * I) + ' V', [fmt(R / I) + ' V', fmt(R + I) + ' V', fmt(R * I * 10) + ' V']); }
  if (k === 3) { const P = pick([1, 2, 3]), t = pick([2, 4, 5]); return mkQ(`Énergie ? (${P} kW pendant ${t} h)`, P * t + ' kWh', [P + t + ' kWh', P * t * 1000 + ' kWh', fmt(P / t) + ' kWh']); }
  if (k === 4) { const c = pick(CIRC); return mkQ(`${c[0]} :`, c[1], shuffle(CIRC.map(x => x[1]).filter(x => x !== c[1])).filter((x, i, a) => a.indexOf(x) === i).slice(0, 3)); }
  const v = pick([['30 mA', '0,03 A'], ['500 mA', '0,5 A'], ['2,5 kW', '2 500 W'], ['0,2 MΩ', '200 000 Ω']]); return mkQ(`${v[0]} = ?`, v[1], ['0,3 A', '25 W', '20 000 Ω', '5 A', '0,003 A'].filter(x => x !== v[1]).slice(0, 3)); }
function mkQ(q, a, wrong) { const o = shuffle([a].concat(wrong.slice(0, 3))); return { q, o, a: o.indexOf(a) }; }
let GT = null, GS = null;
function viewGames(m) { const b = k => S.games[k] !== undefined ? `<span class="badge ok">record ${S.games[k]}</span>` : '<span class="chev">›</span>';
  m.innerHTML = `<button class="back" onclick="nav('plus')">‹ Plus</button><h1>🎮 Jeux rapides</h1><p class="small">2 minutes pour réviser autrement. Chaque partie rapporte de l'XP.</p>
  ${[['sym', '🔣', 'Chasse aux symboles', 'Reconnais les symboles des schémas'], ['bornes', '🔌', 'Les bonnes bornes', 'A1-A2, 95-96, 13-14… à quoi ça sert ?'], ['ordre', '🔢', 'Remets dans l\'ordre', 'Consignation, dépannage, mise en service…'], ['calc', '⚡', 'Calcul éclair', 'Un maximum de bonnes réponses en 60 secondes']].map(([k, ic, t, s]) => `<div class="row" onclick="nav('game','${k}')"><span>${ic} <b>${t}</b><br><span class="small">${s}</span></span>${b(k)}</div>`).join('')}`; }
function viewGame(m, kind) { clearInterval(GT); GS = { kind, i: 0, ok: 0, n: kind === 'ordre' ? 3 : 10, t0: Date.now() };
  if (kind === 'sym') GS.qs = shuffle(SYMS).slice(0, 10).map(([t, name]) => { const o = shuffle([name].concat(shuffle(SYMS.filter(x => x[1] !== name)).slice(0, 3).map(x => x[1]))); return { svg: symSVG(t), q: 'Quel est ce symbole ?', o, a: o.indexOf(name) }; });
  if (kind === 'bornes') GS.qs = shuffle(BORNES).slice(0, 10).map(([c, what, a, w]) => { const o = shuffle([a].concat(w)); return { q: `${c} : sur quelles bornes se trouve <b>${what}</b> ?`, o, a: o.indexOf(a) }; });
  if (kind === 'ordre') GS.qs = shuffle(SEQS).slice(0, 3);
  if (kind === 'calc') { GS.n = 999; GS.end = Date.now() + 60000; GS.qs = []; }
  gameDraw(m); if (kind === 'calc') GT = setInterval(() => { const el = $('#gtime'); if (!el) return clearInterval(GT); const left = Math.max(0, Math.ceil((GS.end - Date.now()) / 1000)); el.textContent = left + ' s'; if (left <= 0) { clearInterval(GT); gameEnd(m); } }, 250); }
function gameDraw(m) { const G = GS; const title = { sym: '🔣 Chasse aux symboles', bornes: '🔌 Les bonnes bornes', ordre: '🔢 Remets dans l\'ordre', calc: '⚡ Calcul éclair' }[G.kind];
  const head = `<button class="back" onclick="clearInterval(GT);nav('games')">‹ Jeux</button><div class="testbar"><span>${title}</span><span class="timer" id="gtime">${G.kind === 'calc' ? '60 s' : (G.i + 1) + '/' + G.n}</span></div>`;
  if (G.kind === 'ordre') { const [name, seq] = G.qs[G.i]; G.pick = []; G.err = 0; const items = shuffle(seq.map((t, k) => ({ t, k })));
    m.innerHTML = head + `<div class="card"><p class="q">${name} : touche les étapes dans le bon ordre</p><ol class="mlsteps" id="ordl"></ol>${items.map(x => `<button class="opt" data-k="${x.k}">${x.t}</button>`).join('')}<div class="fb"></div></div>`;
    m.querySelectorAll('.opt').forEach(b => b.onclick = () => { const k = +b.dataset.k; if (k === G.pick.length) { G.pick.push(k); b.disabled = true; b.classList.add('good'); $('#ordl').insertAdjacentHTML('beforeend', `<li class="on" style="--pc:var(--ok)">${seq[k]}</li>`); sfx('step');
        if (G.pick.length === seq.length) { if (!G.err) G.ok++; fx(true, 0, null); $('.fb').innerHTML = `<p class="okt">${G.err ? 'Terminé avec ' + G.err + ' erreur(s).' : 'Parfait, aucune erreur !'}</p><button class="btn" id="gnx">${G.i + 1 < G.n ? 'Suivant' : 'Résultat'}</button>`; $('#gnx').onclick = () => { G.i++; G.i < G.n ? gameDraw(m) : gameEnd(m); }; } }
      else { G.err++; b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); sfx('ko'); buzz(60); } }); return; }
  if (G.kind === 'calc') G.cur = calcQ(); const q = G.kind === 'calc' ? G.cur : G.qs[G.i];
  m.innerHTML = head + `<div class="card">${q.svg ? `<div class="compill">${q.svg}</div>` : ''}<p class="q">${q.q}</p>${q.o.map((t, k) => `<button class="opt" data-k="${k}"><span class="optl">${'ABCD'[k]}</span>${t}</button>`).join('')}<div class="fb"></div></div>${G.kind === 'calc' ? `<p class="small center">Score : <b>${G.ok}</b></p>` : ''}`;
  m.querySelectorAll('.opt').forEach(b => b.onclick = () => { const good = +b.dataset.k === q.a; if (good) G.ok++; m.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add('good'); }); if (!good) b.classList.add('wrong');
    if (G.kind === 'calc') { good ? sfx('ok') : (sfx('ko'), buzz(50)); setTimeout(() => { if (Date.now() < G.end) gameDraw(m); }, good ? 250 : 900); return; }
    fx(good, 0, null); setTimeout(() => { G.i++; G.i < G.n ? gameDraw(m) : gameEnd(m); }, good ? 500 : 1300); }); }
function gameEnd(m) { const G = GS; const score = G.ok; const prev = S.games[G.kind]; const rec = prev === undefined || score > prev; if (rec) S.games[G.kind] = score; gainXP(5 + score * 2); markActive(); save(); if (rec && score) confetti(100);
  m.innerHTML = `<div class="endbox fadein"><div class="trophy">${rec && score ? '🏆' : '🎮'}</div><h1>${G.kind === 'calc' ? score + ' bonnes réponses' : score + '/' + G.n}</h1><p>${rec && score ? 'Nouveau record !' : 'Record : ' + prev}</p><button class="btn big" onclick="nav('game','${G.kind}')">Rejouer</button><button class="btn ghost big" onclick="nav('games')">Autres jeux</button></div>`; }

// ---------- 5. LA VISITE DE LA MAISON ----------
const ROOMS = {
 sejour: { ic: '🛋️', t: 'Séjour', r: ['Au moins <b>5 prises</b> de courant, avec en plus une prise par tranche de 4 m² (le nombre exigé pour un très grand séjour dépend des cas : vérifie avec ton prof).', 'Au moins <b>2 prises RJ45</b> (communication) dans le séjour.', 'Au moins <b>un point d\'éclairage</b>, comme dans chaque pièce.', 'Axe des prises à <b>1,30 m maximum</b> du sol, et au moins 5 cm au-dessus du sol fini pour les prises 16 A.'], q: Q('Combien de prises au minimum dans un séjour de 20 m² ?', ['5', '3', '1', '12'], 0, 'Minimum 5 prises dans le séjour.') },
 chambre: { ic: '🛏️', t: 'Chambre', r: ['<b>3 prises</b> au minimum, quelle que soit la surface.', 'Au moins un point d\'éclairage commandé.', 'Les prises sont sur un circuit prises : 8 maxi en 1,5 mm² / 16 A, 12 maxi en 2,5 mm² / 20 A.'], q: Q('Combien de prises au minimum dans une chambre ?', ['3', '5', '1', '2'], 0, '3 prises, quelle que soit la surface.') },
 cuisine: { ic: '🍳', t: 'Cuisine', r: ['<b>6 prises</b>, dont <b>4 au-dessus du plan de travail</b> (seulement 3 si la cuisine fait 4 m² ou moins).', 'Ces prises sont sur un <b>circuit dédié</b> : 2,5 mm² / 20 A, 6 prises maximum.', 'Plaque de cuisson : circuit spécialisé <b>6 mm² / 32 A</b>. Four, lave-vaisselle : un circuit 20 A chacun.', 'Plaque et lave-linge sous un différentiel de <b>type A</b>.', 'La prise de la hotte peut être placée à 1,80 m du sol.'], q: Q('Combien de prises au-dessus du plan de travail ?', ['4', '6', '2', '1'], 0, '6 prises dont 4 au-dessus du plan de travail.') },
 sdb: { ic: '🛁', t: 'Salle de bain', r: ['Trois volumes : <b>0</b> (dans la baignoire ou le receveur), <b>1</b> (au-dessus, jusqu\'à 2,25 m), <b>2</b> (60 cm autour).', 'Volumes 0 et 1 : pas de prise de courant. Volume 2 : prise rasoir à transformateur de séparation possible.', 'Hors volume : prises autorisées, protégées par un différentiel 30 mA. Au moins une prise si la pièce fait plus de 4 m².', 'Une <b>liaison équipotentielle</b> relie les éléments métalliques à la terre.'], q: Q('Une prise classique est interdite :', ['dans les volumes 0 et 1', 'hors volume', 'partout', 'nulle part'], 0, 'Volumes 0 et 1 : interdit.'), svg: 'vol' },
 wc: { ic: '🚽', t: 'WC et couloir', r: ['Les <b>WC</b> n\'ont pas de prise obligatoire.', 'Les autres pièces et dégagements de plus de 4 m² : au moins <b>1 prise</b>.', 'Un couloir à plusieurs accès : va-et-vient, ou télérupteur à partir de 3 points de commande.'], q: Q('Un couloir commandé depuis 4 endroits :', ['télérupteur + boutons-poussoirs', '4 interrupteurs simples', 'un interrupteur double', 'un va-et-vient'], 0, 'À partir de 3 points de commande : télérupteur.') },
 garage: { ic: '🚗', t: 'Garage et borne de recharge', r: ['La borne de recharge a un <b>circuit dédié</b> depuis le tableau.', 'Différentiel de <b>type B</b> (ou type A si la borne détecte elle-même les fuites en continu 6 mA).', 'Au-delà de <b>3,7 kW</b>, l\'installateur doit avoir la <b>qualification IRVE</b>.', 'Le <b>pilotage</b> évite de dépasser la puissance souscrite.'], q: Q('Une wallbox de 7,4 kW demande :', ['un installateur qualifié IRVE', 'rien de particulier', 'un différentiel 500 mA seul', 'une prise de 16 A'], 0, 'Au-delà de 3,7 kW : qualification IRVE.'), lv: 'w18' },
 gtl: { ic: '🗄️', t: 'Tableau et GTL', r: ['La <b>GTL</b> regroupe le tableau électrique, le tableau de communication et souvent le compteur.', 'Au moins <b>2 interrupteurs différentiels 30 mA</b> dans le logement.', '<b>Un disjoncteur par circuit</b>.', 'La GTL accueille aussi 2 prises sur un circuit qui leur est réservé (pour la box, par exemple).'], q: Q('Combien d\'interrupteurs différentiels 30 mA au minimum ?', ['2', '1', '4', '0'], 0, 'Au moins deux, pour ne pas tout couper en cas de fuite.'), lv: 'w17' },
};
function houseSVG() { const R = (id, x, y, w, h) => `<g class="room" onclick="nav('room','${id}')"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/><text x="${x + w / 2}" y="${y + h / 2 - 4}" text-anchor="middle" class="ric">${ROOMS[id].ic}</text><text x="${x + w / 2}" y="${y + h / 2 + 16}" text-anchor="middle" class="rt">${ROOMS[id].t.split(' ')[0]}</text>${(S.rooms || {})[id] ? `<text x="${x + w - 12}" y="${y + 18}" class="rok">✓</text>` : ''}</g>`;
  return `<svg viewBox="0 0 340 300" class="house"><path d="M10 70 L170 10 L330 70" class="roof"/>${R('sejour', 10, 70, 160, 110)}${R('cuisine', 170, 70, 90, 110)}${R('gtl', 260, 70, 70, 50)}${R('wc', 260, 120, 70, 60)}${R('chambre', 10, 180, 110, 110)}${R('sdb', 120, 180, 90, 110)}${R('garage', 210, 180, 120, 110)}</svg>`; }
function viewHouse(m) { const n = Object.keys(S.rooms || {}).length; m.innerHTML = `<button class="back" onclick="nav('plus')">‹ Plus</button><h1>🏠 Visite de la maison</h1><p class="small">Touche une pièce pour découvrir ses règles (NF C 15-100, édition 2024). ${n}/${Object.keys(ROOMS).length} pièces visitées.</p><div class="card">${houseSVG()}</div>`; }
function viewRoom(m, id) { const r = ROOMS[id]; S.rooms = S.rooms || {};
  m.innerHTML = `<button class="back" onclick="nav('maison')">‹ La maison</button><h1>${r.ic} ${r.t}</h1>${r.svg ? `<div class="illw">${SV[r.svg]}</div>` : ''}<div class="card">${r.r.map(x => `<p class="mlp roomr">• ${x}</p>`).join('')}</div>
  ${r.lv ? `<button class="btn ghost big" onclick="nav('wlevel','${r.lv}')">🔌 Le câbler dans le mini-jeu</button>` : ''}<div class="card"><p class="q">✋ ${r.q.q}</p>${shuffle(r.q.o.map((t, k) => ({ t, k }))).map((o, j) => `<button class="opt" data-k="${o.k}"><span class="optl">${'ABCD'[j]}</span>${o.t}</button>`).join('')}<div class="fb"></div></div>`;
  lexLink(m); m.querySelectorAll('.opt').forEach(b => b.onclick = () => { const good = +b.dataset.k === r.q.a; m.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (+x.dataset.k === r.q.a) x.classList.add('good'); }); if (!good) b.classList.add('wrong');
    const fb = m.querySelector('.fb'); fb.innerHTML = `<p class="${good ? 'okt' : 'badt'}">${good ? 'Bravo !' : 'Pas tout à fait.'}</p><p class="small">${r.q.e}</p>`; fx(good, 0, fb); if (!S.rooms[id]) { S.rooms[id] = true; gainXP(8); } save(); }); }

// ---------- 6. LES FICHES MÉMO À IMPRIMER ----------
function ficheChap(ch) { const c = CHAPTERS.find(x => x.id === ch); const ls = UNITS[ch]; if (!c || !ls) return '';
  const parts = ls.map(l => { const keys = l.s.filter(s => ['key', 'trap', 'sch'].includes(s.k) || (s.k === 'idea' && s.ana)); if (!keys.length) return '';
    return `<h3>${l.title}</h3>` + keys.map(s => s.k === 'key' ? `<div class="fk"><div class="ff">${s.f}</div>${s.p ? `<p>${s.p}</p>` : ''}</div>` : s.k === 'trap' ? `<p class="ft">⚠️ <b>${s.h}</b> : ${s.p}</p>` : s.k === 'sch' ? `<div class="fs">${schemaSVG(WLEVELS.find(x => x.id === s.lv))}</div>` : `<p class="fa">🔍 ${s.ana}</p>`).join(''); }).join('');
  return `<section><h2>${c.title}</h2>${parts}</section>`; }
function ficheDoc(title, body) { const css = [...document.querySelectorAll('style')].map(s => s.textContent).join('\n');
  return `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>${title}</title><style>${css}
:root{--bg:#fff;--bg2:#fff;--bg3:#f2f4f7;--tx:#111;--mu:#555;--ac:#c88a00;--bd:#ddd}body{background:#fff;color:#111;font:13px/1.5 system-ui,sans-serif;max-width:780px;margin:20px auto;padding:0 16px}
h1{font-size:22px}h2{font-size:17px;border-bottom:3px solid #ffc93c;padding-bottom:3px;margin-top:26px;page-break-after:avoid}h3{font-size:14px;margin:14px 0 6px;color:#333}
.fk{border:1.5px dashed #c88a00;border-radius:10px;padding:8px 12px;margin:6px 0;page-break-inside:avoid}.ff{font-family:ui-monospace,monospace;font-weight:700;font-size:14px}.fk p,.ft,.fa{margin:4px 0}.ft{color:#b3261e}.fa{color:#5b3fc4}
.fs{max-width:420px;page-break-inside:avoid}.fs svg{width:100%;height:auto}section{page-break-before:auto}@media print{body{margin:0}}</style></head><body><h1>${title}</h1><p style="color:#666">MELEC Studio · fiche mémo · ${new Date().toLocaleDateString('fr-FR')}</p>${body}</body></html>`; }
function ficheText(chs) { return chs.map(ch => { const c = CHAPTERS.find(x => x.id === ch); return c.title.toUpperCase() + '\n' + (UNITS[ch] || []).flatMap(l => l.s.filter(s => s.k === 'key').map(s => '• ' + s.f.replace(/<[^>]+>/g, ''))).join('\n'); }).join('\n\n'); }
function dlFiche(pole) { const p = POLES.find(x => x.id === pole); const chs = CHAPTERS.filter(c => c.pole === pole && UNITS[c.id]).map(c => c.id);
  downloadFile(`fiches-${PSHORT[pole].toLowerCase().replace(/[^a-z]+/g, '-')}.html`, ficheDoc('Fiches mémo · ' + p.name, chs.map(ficheChap).join('')), ficheText(chs)).then(ok => { if (ok) { toast('Fiche téléchargée : ouvre-la puis Imprimer'); gainXP(3, true); } }); }
function viewFiches(m) { m.innerHTML = `<button class="back" onclick="nav('plus')">‹ Plus</button><h1>🖨️ Fiches mémo</h1><p class="small">Une fiche par matière : toutes les formules, les pièges, les comparaisons et les schémas, prête à imprimer (ouvre le fichier puis « Imprimer » → PDF ou papier).</p>` +
  POLES.map(p => `<div class="row" onclick="dlFiche('${p.id}')"><span>${p.icon} <b>${p.name}</b><br><span class="small">${CHAPTERS.filter(c => c.pole === p.id).length} chapitres</span></span><span class="chev">⬇️</span></div>`).join(''); }

// ---------- intégration : accueil, Plus, chapitres, routes ----------
const _viewHomeL = viewHome; viewHome = function (m) { _viewHomeL(m); const d = m.querySelector('.cta.daily'); if (!d) return; const pool = reviewSet().length, done = S.revDone[today()];
  if (pool || done !== undefined) d.insertAdjacentHTML('beforebegin', `<div class="cta" style="--pc:#a78bfa" onclick="startReview()"><div class="ctaic">🧠</div><div><div class="small">Révision du jour · 3 min</div><b>${done !== undefined ? 'Faite : ' + fmt(done, 1) + '/20 ✅' : pool + ' questions pour ne pas oublier'}</b></div><div class="ctago">▶</div></div>`);
  const ch = m.querySelector('.pchips.wrap'); if (ch) ch.insertAdjacentHTML('afterbegin', `<button class="pchip" onclick="nav('games')">🎮 Jeux</button><button class="pchip" onclick="nav('maison')">🏠 Maison</button><button class="pchip" onclick="nav('lex')">📖 Lexique</button>`); };
const _viewPlusL = viewPlus; viewPlus = function (m) { _viewPlusL(m); const first = m.querySelector('.sect'); if (first) first.insertAdjacentHTML('beforebegin', `<div class="sect">Apprendre autrement</div>
  <div class="row" onclick="startReview()"><span>🧠 <b>Révision du jour</b><br><span class="small">3 minutes pour ne pas oublier ce que tu as appris</span></span><span class="chev">›</span></div>
  <div class="row" onclick="nav('games')"><span>🎮 <b>Jeux rapides</b><br><span class="small">Symboles, bornes, remettre dans l'ordre, calcul éclair</span></span><span class="chev">›</span></div>
  <div class="row" onclick="nav('maison')"><span>🏠 <b>Visite de la maison</b><br><span class="small">Les règles de la norme, pièce par pièce</span></span><span class="chev">›</span></div>
  <div class="row" onclick="nav('lex')"><span>📖 <b>Lexique</b><br><span class="small">${LEX.length} mots du métier expliqués simplement</span></span><span class="chev">›</span></div>
  <div class="row" onclick="nav('fiches')"><span>🖨️ <b>Fiches mémo à imprimer</b><br><span class="small">Une fiche par matière</span></span><span class="chev">›</span></div>`); };
const _viewChapterL = viewChapter; viewChapter = function (m, id) { _viewChapterL(m, id); if (!UNITS[id]) return; const f = m.querySelector('#fiche'); if (f) f.insertAdjacentHTML('afterend', `<button class="btn ghost big" onclick="(()=>{const c=CHAPTERS.find(x=>x.id==='${id}');downloadFile('fiche-${id}.html',ficheDoc('Fiche mémo · '+c.title,ficheChap('${id}')),ficheText(['${id}']))})()">🖨️ Télécharger la fiche à imprimer</button>`); };
const LV = { games: viewGames, game: viewGame, maison: viewHouse, room: viewRoom, lex: viewLex, fiches: viewFiches };
const _navL = nav; nav = function (t, a) { clearInterval(GT); document.querySelectorAll('.sheetbg').forEach(x => x.remove());
  if (LV[t]) { current = t; window.scrollTo(0, 0); if (typeof wStop === 'function') wStop(); ML = null; MLRET = null; retFloat(); document.body.classList.remove('inlesson');
    document.querySelectorAll('.tabbar button').forEach(b => b.classList.toggle('on', b.dataset.t === 'plus')); LV[t]($('#main'), a); const mm = $('#main'); mm.classList.remove('fadein'); void mm.offsetWidth; mm.classList.add('fadein'); updChip(); return; }
  return _navL(t, a); };
