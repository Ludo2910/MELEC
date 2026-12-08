// ==== CONTENU PÉDAGOGIQUE — Bac Pro MELEC (référentiel arrêté 2024, 1re session 2026) ====
function Q(q, o, a, e) { return { t: 'mcq', q, o, a, e }; }

const POLES = [
  { id: 'P1', name: 'Grandeurs électriques', icon: '⚡', ep: 'E2 · E31 · E32' },
  { id: 'P2', name: "Chaîne d'énergie", icon: '🔌', ep: 'E2 · E31 · E32' },
  { id: 'P3', name: "Chaîne d'information", icon: '📡', ep: 'E2 · E31' },
  { id: 'P4', name: 'Sécurité · Maintenance · Communication', icon: '🦺', ep: 'E2 · E31 · E32' },
];

const CHAPTERS = [
// ---------------------------------------------------------------- P1
{ id: 'c1', pole: 'P1', title: "Loi d'Ohm, puissance et énergie (continu)", mins: 25, comp: 'C3 · C5',
html: `
<p>Toute l'électricité du bac repose sur quatre grandeurs. Maîtrise-les parfaitement : elles reviennent dans <b>chaque</b> épreuve.</p>
<table><tr><th>Grandeur</th><th>Symbole</th><th>Unité</th><th>Se mesure avec</th></tr>
<tr><td>Tension</td><td>U</td><td>volt (V)</td><td>voltmètre, en <b>parallèle</b></td></tr>
<tr><td>Intensité</td><td>I</td><td>ampère (A)</td><td>ampèremètre en <b>série</b> ou pince</td></tr>
<tr><td>Résistance</td><td>R</td><td>ohm (Ω)</td><td>ohmmètre, <b>hors tension</b></td></tr>
<tr><td>Puissance</td><td>P</td><td>watt (W)</td><td>wattmètre</td></tr>
<tr><td>Énergie</td><td>W ou E</td><td>joule (J) ou Wh / kWh</td><td>compteur</td></tr></table>
<h3>Les formules à connaître par cœur</h3>
<div class="formula">U = R × I &nbsp;&nbsp;|&nbsp;&nbsp; P = U × I = R × I² = U² / R &nbsp;&nbsp;|&nbsp;&nbsp; W = P × t</div>
<p>Avec t en heures, W est en Wh ; divise par 1 000 pour avoir des kWh (ce que facture le fournisseur).</p>
<h3>Associations de résistances</h3>
<ul><li><b>Série</b> : le même courant traverse tout. R<sub>éq</sub> = R1 + R2 + R3… Les tensions s'additionnent.</li>
<li><b>Parallèle (dérivation)</b> : même tension aux bornes. 1/R<sub>éq</sub> = 1/R1 + 1/R2… Pour deux résistances : R<sub>éq</sub> = (R1×R2)/(R1+R2). Les courants s'additionnent (loi des nœuds).</li></ul>
<div class="tip">💡 Toutes les prises et lampes d'une maison sont en <b>parallèle</b> : chacune reçoit 230 V.</div>
<h3>Résistance d'un conducteur</h3>
<div class="formula">R = ρ × L / S</div>
<p>ρ = résistivité (cuivre ≈ 0,017 Ω·mm²/m à 20 °C, on prend souvent ≈ 0,023 en service, conducteur chaud), L en m, S en mm². Plus le câble est long et fin, plus il résiste… et plus il chauffe (effet Joule : P = R·I²).</p>
<h3>Multiples à ne pas rater</h3>
<p>1 kW = 1 000 W · 1 mA = 0,001 A · 1 MΩ = 1 000 000 Ω · 1 kWh = 3 600 000 J</p>`,
quiz: [
 Q("Une résistance de 47 Ω est parcourue par 0,5 A. Quelle est la tension à ses bornes ?", ['23,5 V', '94 V', '47,5 V', '0,01 V'], 0, 'U = R × I = 47 × 0,5 = 23,5 V.'),
 Q('Deux résistances de 10 Ω en parallèle donnent :', ['20 Ω', '5 Ω', '10 Ω', '100 Ω'], 1, '(10×10)/(10+10) = 5 Ω. En parallèle, la résistance équivalente est toujours plus petite que la plus petite.'),
 Q('Un radiateur de 2 kW fonctionne 3 h. Énergie consommée ?', ['6 kWh', '0,67 kWh', '600 Wh', '5 kWh'], 0, 'W = P × t = 2 kW × 3 h = 6 kWh.'),
 Q("Comment branche-t-on un ampèremètre ?", ['En parallèle', 'En série', 'Hors tension', 'Entre phase et terre'], 1, "Le courant doit traverser l'appareil : il se place en série."),
 Q('En série, quelle grandeur est la même pour tous les récepteurs ?', ['La tension', 'La puissance', "L'intensité", 'La résistance'], 2, 'Il n\'y a qu\'un seul chemin : le même courant passe partout.'),
 Q('Si on double la longueur d\'un câble, sa résistance :', ['est divisée par 2', 'ne change pas', 'double', 'est multipliée par 4'], 2, 'R = ρL/S : R est proportionnelle à L.'),
]},

{ id: 'c2', pole: 'P1', title: 'Courant alternatif monophasé', mins: 30, comp: 'C3 · C5',
html: `
<p>Le réseau français est <b>alternatif sinusoïdal</b> : la tension change de sens 50 fois par seconde.</p>
<div class="formula">f = 50 Hz &nbsp;→&nbsp; T = 1/f = 20 ms &nbsp;|&nbsp; ω = 2πf ≈ 314 rad/s</div>
<h3>Valeur efficace et valeur maximale</h3>
<p>Les 230 V annoncés sont la <b>valeur efficace</b> (celle qu'affiche le multimètre en position AC). La valeur crête est plus élevée :</p>
<div class="formula">U<sub>max</sub> = U<sub>eff</sub> × √2 &nbsp;→&nbsp; 230 × 1,414 ≈ 325 V</div>
<h3>Les trois types de récepteurs</h3>
<table><tr><th>Récepteur</th><th>Déphasage courant / tension</th><th>Exemple</th></tr>
<tr><td>Résistif (R)</td><td>en phase (φ = 0, cos φ = 1)</td><td>radiateur, chauffe-eau</td></tr>
<tr><td>Inductif (L)</td><td>I en <b>retard</b></td><td>moteur, transformateur</td></tr>
<tr><td>Capacitif (C)</td><td>I en <b>avance</b></td><td>condensateur</td></tr></table>
<h3>Les trois puissances</h3>
<div class="formula">P = U·I·cos φ (W) &nbsp;|&nbsp; Q = U·I·sin φ (var) &nbsp;|&nbsp; S = U·I (VA)<br>S² = P² + Q² &nbsp;|&nbsp; facteur de puissance = P / S</div>
<ul><li><b>P active</b> : celle qui produit un travail utile (chaleur, mouvement).</li>
<li><b>Q réactive</b> : celle qu'échangent bobines et condensateurs, sans travail utile.</li>
<li><b>S apparente</b> : celle qui dimensionne câbles, transformateurs, abonnement (kVA).</li></ul>
<h3>Théorème de Boucherot</h3>
<p>Pour une installation : on additionne <b>les P entre elles</b> et <b>les Q entre elles</b>, puis S = √(P²+Q²). On n'additionne <b>jamais</b> directement les S.</p>
<div class="tip">💡 Un mauvais cos φ (trop de moteurs) augmente le courant pour la même puissance utile. On le relève avec une <b>batterie de condensateurs</b>.</div>`,
quiz: [
 Q('Période d\'une tension à 50 Hz :', ['50 ms', '20 ms', '2 ms', '0,5 s'], 1, 'T = 1/50 = 0,02 s = 20 ms.'),
 Q('Valeur crête du 230 V efficace :', ['≈ 163 V', '230 V', '≈ 325 V', '400 V'], 2, '230 × √2 ≈ 325 V.'),
 Q('Unité de la puissance apparente :', ['W', 'var', 'VA', 'Wh'], 2, 'S s\'exprime en voltampères (VA).'),
 Q('230 V, 5 A, cos φ = 0,8. Puissance active ?', ['1 150 W', '920 W', '690 W', '1 437 W'], 1, 'P = 230 × 5 × 0,8 = 920 W.'),
 Q('Dans un moteur (charge inductive), le courant est :', ['en avance sur la tension', 'en phase', 'en retard sur la tension', 'nul'], 2, 'Bobine = courant en retard.'),
 Q('Avec Boucherot, on additionne :', ['les S', 'les P et les Q séparément', 'les cos φ', 'les courants seulement'], 1, 'ΣP et ΣQ, puis S = √(P²+Q²).'),
]},

{ id: 'c3', pole: 'P1', title: 'Le triphasé', mins: 30, comp: 'C3 · C5 · C6',
html: `
<p>Le réseau triphasé distribue 3 phases (L1, L2, L3) décalées de <b>120°</b>, plus le neutre (N). En France, la basse tension est en <b>230/400 V</b>.</p>
<div class="formula">V = tension simple (phase–neutre) = 230 V<br>U = tension composée (phase–phase) = 400 V<br>U = V × √3</div>
<h3>Couplage étoile (Y) et triangle (Δ)</h3>
<table><tr><th></th><th>Étoile Y</th><th>Triangle Δ</th></tr>
<tr><td>Tension sur chaque élément</td><td>V (230 V)</td><td>U (400 V)</td></tr>
<tr><td>Courant en ligne</td><td>I = J</td><td>I = J × √3</td></tr></table>
<p><b>Règle du choix</b> : la plus petite tension de la plaque du moteur doit être égale à la tension que reçoit chaque enroulement.</p>
<ul><li>Moteur <b>230/400 V</b> sur réseau 400 V → <b>étoile</b>.</li>
<li>Moteur <b>400/690 V</b> sur réseau 400 V → <b>triangle</b> (compatible démarrage étoile-triangle).</li></ul>
<h3>Puissances en triphasé (équilibré)</h3>
<div class="formula">P = √3 · U · I · cos φ &nbsp;|&nbsp; Q = √3 · U · I · sin φ &nbsp;|&nbsp; S = √3 · U · I</div>
<p>Ces formules sont valables quel que soit le couplage. U = 400 V, I = courant en ligne.</p>
<div class="tip">💡 Si les 3 phases sont également chargées (équilibre), le courant dans le neutre est nul.</div>
<div class="warn">⚠️ L'ordre des phases détermine le sens de rotation d'un moteur : contrôle-le avec un <b>indicateur d'ordre des phases</b> à la mise en service.</div>`,
quiz: [
 Q('Sur le réseau 230/400 V, la tension entre deux phases vaut :', ['230 V', '400 V', '690 V', '127 V'], 1, 'C\'est la tension composée U = 400 V.'),
 Q('Moteur plaque 230/400 V, réseau 400 V. Couplage ?', ['Triangle', 'Étoile', 'Indifférent', 'Impossible'], 1, 'Chaque enroulement supporte 230 V : il faut le couplage étoile.'),
 Q('Formule de la puissance active en triphasé :', ['P = U·I', 'P = 3·U·I', 'P = √3·U·I·cos φ', 'P = U·I·cos φ'], 2, 'P = √3·U·I·cos φ.'),
 Q('Le décalage entre deux phases est de :', ['90°', '120°', '180°', '60°'], 1, '360° / 3 = 120°.'),
 Q('Pour inverser le sens d\'un moteur triphasé on :', ['inverse phase et neutre', 'permute deux phases', 'change le couplage', 'coupe le neutre'], 1, 'Permuter 2 phases inverse le champ tournant.'),
 Q('Dans un système triphasé équilibré, le courant de neutre est :', ['maximal', 'égal à I × √3', 'nul', 'égal à I'], 2, 'Les trois courants se compensent.'),
]},

{ id: 'c4', pole: 'P1', title: 'Mesures et appareils de contrôle', mins: 25, comp: 'C5 · C7',
html: `
<h3>Les appareils de base</h3>
<ul><li><b>Multimètre</b> : V (parallèle), A (série), Ω (hors tension). Choisis AC ou DC !</li>
<li><b>Pince ampèremétrique</b> : on enserre <b>un seul conducteur</b> (avec phase + neutre, les courants s'annulent → 0 A, sauf fuite).</li>
<li><b>VAT</b> (vérificateur d'absence de tension) : seul appareil autorisé pour la VAT lors d'une consignation. On le teste <b>avant et après</b> usage.</li>
<li><b>Contrôleur d'isolement</b> (mégohmmètre) : injecte une tension continue (500 V pour les circuits 230/400 V) <b>installation hors tension et récepteurs débranchés</b>. Une installation saine affiche plusieurs MΩ ; la valeur minimale réglementaire est fixée par la norme d'installation (vérifie l'édition utilisée en cours).</li>
<li><b>Contrôleur de continuité</b> : vérifie les conducteurs de protection (PE) avec un courant ≥ 200 mA.</li>
<li><b>Mesureur de terre</b> (telluromètre ou boucle) : mesure la résistance de la prise de terre R<sub>A</sub>.</li>
<li><b>Contrôleur multifonction</b> : isolement, continuité, terre, test des différentiels (temps et courant de déclenchement).</li>
<li><b>Caméra thermique</b> : repère les échauffements (connexions desserrées).</li></ul>
<h3>Catégories de mesure</h3>
<p>Chaque appareil a une catégorie : <b>CAT II</b> (prises), <b>CAT III</b> (tableau, installation fixe), <b>CAT IV</b> (origine de l'installation, branchement). Utilise toujours une catégorie au moins égale à l'endroit où tu mesures.</p>
<h3>Condition de sécurité en schéma TT</h3>
<div class="formula">R<sub>A</sub> × I<sub>Δn</sub> ≤ U<sub>L</sub> (50 V en local sec)<br>Avec un différentiel 500 mA : R<sub>A</sub> ≤ 50 / 0,5 = 100 Ω</div>
<div class="warn">⚠️ Une mesure d'isolement se fait <b>toujours hors tension</b> : la tension d'essai peut détruire l'électronique branchée.</div>`,
quiz: [
 Q('Quel appareil utilise-t-on pour la vérification d\'absence de tension ?', ['Multimètre', 'VAT', 'Pince', 'Tournevis testeur'], 1, 'Seul le VAT normalisé est autorisé.'),
 Q('Une pince qui enserre phase ET neutre d\'un circuit sain affiche :', ['le double du courant', '≈ 0 A', 'le courant normal', '230 A'], 1, 'Les deux courants sont égaux et opposés.'),
 Q('Tension d\'essai d\'isolement pour un circuit 230/400 V :', ['50 V AC', '230 V AC', '500 V DC', '1 000 V AC'], 2, 'On utilise 500 V continu.'),
 Q('Avec I∆n = 500 mA et UL = 50 V, la terre doit être inférieure à :', ['10 Ω', '50 Ω', '100 Ω', '500 Ω'], 2, '50 / 0,5 = 100 Ω.'),
 Q('Pour mesurer dans un tableau divisionnaire, catégorie minimale :', ['CAT I', 'CAT II', 'CAT III', 'Aucune'], 2, 'Installation fixe = CAT III.'),
]},

// ---------------------------------------------------------------- P2
{ id: 'c5', pole: 'P2', title: 'Du réseau au tableau : distribution et branchement', mins: 25, comp: 'C1 · C3',
html: `
<h3>Le trajet de l'électricité</h3>
<p>Production → <b>transport</b> en très haute tension (400 kV, 225 kV — RTE) → <b>distribution</b> en HTA (20 kV en général — Enedis ou régie locale) → <b>poste HTA/BT</b> → basse tension 230/400 V chez le client.</p>
<h3>Domaines de tension (courant alternatif)</h3>
<table><tr><th>Domaine</th><th>Valeurs</th></tr>
<tr><td>TBT</td><td>≤ 50 V</td></tr><tr><td>BTA</td><td>50 V à 500 V</td></tr>
<tr><td>BTB</td><td>500 V à 1 000 V</td></tr><tr><td>HTA</td><td>1 kV à 50 kV</td></tr><tr><td>HTB</td><td>&gt; 50 kV</td></tr></table>
<p>En continu, les seuils sont différents (TBT ≤ 120 V, BTA jusqu'à 750 V, BTB jusqu'à 1 500 V) — utile en photovoltaïque.</p>
<h3>Le branchement d'une maison</h3>
<ol><li><b>Coffret de coupure</b> en limite de propriété (réseau public).</li>
<li><b>Compteur communicant</b> (Linky) : mesure l'énergie, gère les plages heures creuses, permet la télérelève.</li>
<li><b>AGCP</b> — appareil général de commande et de protection (disjoncteur de branchement) : coupure générale, réglé selon la puissance souscrite, différentiel 500 mA (souvent type S, sélectif) en schéma TT.</li>
<li><b>Tableau de répartition</b> : interrupteurs différentiels 30 mA + disjoncteurs divisionnaires.</li></ol>
<p>La puissance souscrite s'exprime en <b>kVA</b> (3, 6, 9, 12…). Elle se choisit d'après le <b>bilan de puissance</b> (voir chapitre Préparation).</p>
<div class="tip">💡 La GTL (gaine technique logement) regroupe tableau électrique, tableau de communication et souvent le compteur.</div>`,
quiz: [
 Q('Tension habituelle du réseau de distribution HTA :', ['400 V', '20 kV', '225 kV', '400 kV'], 1, 'La HTA est en général à 20 kV.'),
 Q('Une installation en 400 V AC est dans le domaine :', ['TBT', 'BTA', 'BTB', 'HTA'], 1, 'BTA : de 50 V à 500 V en AC.'),
 Q('La puissance souscrite s\'exprime en :', ['kW', 'kWh', 'kVA', 'A'], 2, 'L\'abonnement est en kVA (puissance apparente).'),
 Q('Le différentiel de l\'AGCP en habitation (TT) est généralement de :', ['30 mA', '300 mA', '500 mA', '1 A'], 2, '500 mA, souvent type S (sélectif).'),
 Q('Que regroupe la GTL ?', ['Uniquement le compteur', 'Tableaux électrique et de communication', 'Les prises de la cuisine', 'Le chauffe-eau'], 1, 'Gaine technique logement.'),
]},

{ id: 'c6', pole: 'P2', title: 'Schémas de liaison à la terre (TT, TN, IT)', mins: 30, comp: 'C3 · C8',
html: `
<p>Le SLT (ou régime de neutre) décrit comment sont reliés à la terre <b>le neutre du transformateur</b> (1re lettre) et <b>les masses de l'installation</b> (2e lettre).</p>
<table><tr><th>Lettre</th><th>Signification</th></tr>
<tr><td>T</td><td>relié directement à la Terre</td></tr><tr><td>I</td><td>Isolé de la terre (ou via une impédance)</td></tr>
<tr><td>N</td><td>masses reliées au Neutre</td></tr></table>
<h3>TT — le schéma des logements</h3>
<p>Neutre à la terre, masses à la terre (prise de terre de l'installation). En cas de défaut, le courant retourne par la terre : il est faible, il faut un <b>dispositif différentiel</b> pour couper.</p>
<div class="formula">Condition : R<sub>A</sub> × I<sub>Δn</sub> ≤ U<sub>L</sub> (50 V local sec · 25 V local mouillé)</div>
<h3>TN — industrie avec transformateur privé</h3>
<p>Masses reliées au neutre. Un défaut d'isolement = <b>court-circuit</b> phase-neutre : ce sont les disjoncteurs/fusibles qui coupent. <b>TN-C</b> : neutre et PE confondus (PEN), interdit sur petites sections et avec des différentiels en aval. <b>TN-S</b> : N et PE séparés.</p>
<h3>IT — continuité de service</h3>
<p>Neutre isolé. Le <b>premier défaut</b> n'est pas dangereux : il est signalé par un <b>CPI</b> (contrôleur permanent d'isolement) et doit être recherché rapidement. Un <b>second défaut</b> sur une autre phase = court-circuit → coupure. Utilisé en hôpital (blocs opératoires), process industriels.</p>
<div class="tip">💡 Moyen mnémotechnique : TT = Toujours un différenTiel ; TN = court-circuit ; IT = l'Installation Tient au 1er défaut.</div>`,
quiz: [
 Q('Schéma utilisé dans les logements raccordés au réseau public :', ['TN-C', 'TT', 'IT', 'TN-S'], 1, 'En France, le réseau public BT impose le TT.'),
 Q('En IT, que se passe-t-il au premier défaut ?', ['Coupure immédiate', 'Signalisation par le CPI', 'Explosion du transformateur', 'Rien, jamais'], 1, 'Le CPI alarme, on recherche le défaut.'),
 Q('En TN, un défaut d\'isolement provoque :', ['un courant faible', 'un court-circuit', 'aucun courant', 'une surtension'], 1, 'La masse est reliée au neutre : défaut = court-circuit.'),
 Q('En TT local sec, UL vaut :', ['12 V', '25 V', '50 V', '230 V'], 2, '50 V en local sec, 25 V en local mouillé.'),
 Q('Le PEN se rencontre en :', ['TT', 'TN-C', 'TN-S', 'IT'], 1, 'TN-C : protection et neutre combinés.'),
]},

{ id: 'c7', pole: 'P2', title: 'Protections : disjoncteurs, fusibles, différentiels, parafoudres', mins: 35, comp: 'C3 · C9',
html: `
<h3>Contre quoi protège-t-on ?</h3>
<ul><li><b>Surcharge</b> : courant un peu trop fort, longtemps → échauffement des câbles.</li>
<li><b>Court-circuit</b> : courant énorme, instantané.</li>
<li><b>Contacts directs</b> (toucher une partie active) et <b>indirects</b> (toucher une masse mise sous tension par un défaut).</li>
<li><b>Surtensions</b> (foudre, manœuvres réseau).</li></ul>
<h3>Le disjoncteur magnéto-thermique</h3>
<p>Déclencheur <b>thermique</b> (bilame) = surcharges · déclencheur <b>magnétique</b> (bobine) = courts-circuits.</p>
<table><tr><th>Courbe</th><th>Déclenchement magnétique</th><th>Usage</th></tr>
<tr><td>B</td><td>3 à 5 In</td><td>grandes longueurs, générateurs</td></tr>
<tr><td>C</td><td>5 à 10 In</td><td>usage général (habitat, tertiaire)</td></tr>
<tr><td>D</td><td>10 à 20 In</td><td>forts appels de courant (transfos, moteurs)</td></tr></table>
<p><b>Pouvoir de coupure (PdC)</b> : il doit être ≥ au courant de court-circuit présumé à l'endroit où l'appareil est installé.</p>
<h3>Les fusibles</h3>
<p><b>gG</b> : usage général (surcharges + courts-circuits). <b>aM</b> : accompagnement moteur (courts-circuits seulement, associé à un relais thermique).</p>
<h3>Les dispositifs différentiels (DDR)</h3>
<p>Ils comparent le courant qui part et celui qui revient. Une différence = fuite à la terre → coupure. <b>30 mA</b> = haute sensibilité, protection des personnes.</p>
<ul><li><b>Interrupteur différentiel (ID)</b> : protège les personnes uniquement → toujours associé à des disjoncteurs en aval.</li>
<li><b>Disjoncteur différentiel</b> : différentiel + surintensités.</li></ul>
<table><tr><th>Type</th><th>Détecte</th><th>Exemples d'usage</th></tr>
<tr><td>AC</td><td>courants de fuite alternatifs</td><td>circuits classiques</td></tr>
<tr><td>A</td><td>+ composantes continues pulsées</td><td>plaque de cuisson, lave-linge</td></tr>
<tr><td>F</td><td>+ fréquences mixtes</td><td>appareils à variateur (PAC, congélateur, lave-linge à moteur variable)</td></tr>
<tr><td>B</td><td>+ courants continus lisses</td><td>bornes de recharge, variateurs triphasés</td></tr></table>
<h3>Parafoudre et détecteur d'arc</h3>
<p>Le <b>parafoudre</b> écoule les surtensions vers la terre. La NF C 15-100 de 2024 demande aussi un parafoudre sur le réseau de communication cuivre quand le circuit de puissance en possède un. Le <b>détecteur d'arc (DDA)</b> repère les arcs électriques (connexion desserrée, câble abîmé) avant l'incendie.</p>
<div class="warn">⚠️ La sélectivité : en cas de défaut, seul l'appareil situé juste en amont doit déclencher, pas le général.</div>`,
quiz: [
 Q('Le déclencheur thermique protège contre :', ['les courts-circuits', 'les surcharges', 'la foudre', 'les fuites à la terre'], 1, 'Le bilame chauffe lentement : surcharges.'),
 Q('Courbe de disjoncteur pour usage général en habitat :', ['B', 'C', 'D', 'Z'], 1, 'Courbe C : 5 à 10 In.'),
 Q('Un interrupteur différentiel protège :', ['contre les surcharges', 'contre les courts-circuits', 'les personnes contre les fuites', 'contre la foudre'], 2, 'Il ne coupe pas les surintensités.'),
 Q('Type de différentiel requis pour une plaque de cuisson :', ['AC', 'A', 'S', 'aucun'], 1, 'Type A (composantes continues).'),
 Q('Le pouvoir de coupure doit être :', ['≤ au courant nominal', '≥ au courant de court-circuit présumé', 'égal à 30 mA', 'égal à la puissance souscrite'], 1, 'Sinon l\'appareil peut exploser sans couper.'),
 Q('Fusible pour moteur, associé à un relais thermique :', ['gG', 'aM', 'gL', 'B'], 1, 'aM = accompagnement moteur.'),
]},

{ id: 'c8', pole: 'P2', title: 'Installation électrique du logement (NF C 15-100)', mins: 40, comp: 'C3 · C4',
html: `
<div class="tip">📘 La NF C 15-100 a été entièrement révisée en <b>août 2024</b> : c'est désormais une <b>série de normes</b> (NF C 15-100-1 pour les règles générales, NF C 15-100-10 pour les logements, etc.). Pour les nouveaux projets, c'est cette édition qui s'applique.</div>
<h3>Circuits à connaître (cuivre)</h3>
<table><tr><th>Circuit</th><th>Section</th><th>Disjoncteur</th><th>Limite</th></tr>
<tr><td>Éclairage</td><td>1,5 mm²</td><td>16 A (ou 10 A)</td><td>8 points max</td></tr>
<tr><td>Prises 16 A</td><td>1,5 mm²</td><td>16 A</td><td>8 prises max</td></tr>
<tr><td>Prises 16 A</td><td>2,5 mm²</td><td>20 A</td><td>12 prises max</td></tr>
<tr><td>Prises cuisine (circuit dédié)</td><td>2,5 mm²</td><td>20 A</td><td>6 prises max</td></tr>
<tr><td>Lave-linge, lave-vaisselle, four…</td><td>2,5 mm²</td><td>20 A</td><td>1 circuit par appareil</td></tr>
<tr><td>Chauffe-eau</td><td>2,5 mm²</td><td>20 A</td><td>circuit spécialisé</td></tr>
<tr><td>Plaque de cuisson (mono)</td><td>6 mm²</td><td>32 A</td><td>circuit spécialisé</td></tr>
<tr><td>Volets roulants</td><td>1,5 mm²</td><td>16 A</td><td>—</td></tr></table>
<h3>Protection différentielle</h3>
<p>Tous les circuits sont protégés par des <b>dispositifs différentiels 30 mA</b>. On répartit les circuits sur plusieurs interrupteurs différentiels (un type A pour cuisson et lave-linge, type F recommandé pour les appareils à variateur).</p>
<h3>Salle d'eau : les volumes</h3>
<ul><li><b>Volume 0</b> : intérieur de la baignoire/du receveur → uniquement TBTS 12 V, IPX7.</li>
<li><b>Volume 1</b> : au-dessus du volume 0, jusqu'à 2,25 m → TBTS 12 V, IPX4 (quelques appareils autorisés sous conditions).</li>
<li><b>Volume 2</b> : 0,60 m autour du volume 1 → matériel de classe II, IPX4.</li>
<li><b>Hors volume</b> : prises autorisées, protégées par différentiel 30 mA.</li></ul>
<p>Une <b>liaison équipotentielle supplémentaire (LES)</b> relie les éléments conducteurs (canalisations métalliques…) et le PE.</p>
<h3>Repérage des conducteurs</h3>
<p><span class="pill" style="background:#1f6f3f">vert-jaune</span> = PE (terre) uniquement · <span class="pill" style="background:#2456b3">bleu</span> = neutre · autres couleurs (marron, noir, rouge…) = phases.</p>
<div class="tip">💡 La norme 2024 intègre les prises USB et chargeurs : on peut les ajouter sur un circuit prises sans changer le décompte des prises.</div>`,
quiz: [
 Q('Section et calibre pour 10 prises 16 A :', ['1,5 mm² / 16 A', '2,5 mm² / 20 A', '6 mm² / 32 A', '1,5 mm² / 20 A'], 1, 'Au-delà de 8 prises, il faut du 2,5 mm² protégé en 20 A (12 max).'),
 Q('Plaque de cuisson monophasée :', ['2,5 mm² / 20 A', '4 mm² / 25 A', '6 mm² / 32 A', '10 mm² / 40 A'], 2, 'Circuit spécialisé 6 mm² / 32 A.'),
 Q('Nombre max de points d\'éclairage par circuit :', ['5', '8', '12', 'illimité'], 1, '8 points par circuit.'),
 Q('Une prise de courant peut être installée :', ['en volume 1', 'en volume 2', 'hors volume', 'en volume 0'], 2, 'Hors volume uniquement (sauf prise rasoir à transfo de séparation).'),
 Q('Couleur réservée exclusivement au conducteur de protection :', ['bleu', 'noir', 'vert-jaune', 'marron'], 2, 'Vert-jaune = PE.'),
 Q('Combien de prises max sur le circuit dédié de la cuisine ?', ['4', '6', '8', '12'], 1, '6 prises sur un circuit 2,5 mm² / 20 A dédié.'),
]},

{ id: 'c9', pole: 'P2', title: 'Commande : montages, contacteurs et schémas', mins: 35, comp: 'C3 · C4 · C11',
html: `
<h3>Les types de schéma</h3>
<ul><li><b>Architectural</b> : position des appareils sur le plan du bâtiment.</li>
<li><b>Unifilaire</b> : un seul trait par canalisation, nombre de conducteurs indiqué par des barres. Idéal pour un tableau.</li>
<li><b>Développé / multifilaire</b> : chaque conducteur dessiné, circuit de <b>puissance</b> séparé du circuit de <b>commande</b>.</li></ul>
<h3>Montages d'éclairage</h3>
<table><tr><th>Montage</th><th>Points de commande</th><th>Organe</th></tr>
<tr><td>Simple allumage</td><td>1</td><td>interrupteur</td></tr>
<tr><td>Double allumage</td><td>1 (2 circuits)</td><td>interrupteur double</td></tr>
<tr><td>Va-et-vient</td><td>2</td><td>2 interrupteurs va-et-vient</td></tr>
<tr><td>Télérupteur</td><td>3 et plus</td><td>boutons-poussoirs + bobine</td></tr>
<tr><td>Minuterie</td><td>plusieurs</td><td>BP + temporisation (parties communes)</td></tr></table>
<h3>Le contacteur (repère KM)</h3>
<ul><li>Bobine : bornes <b>A1–A2</b>.</li>
<li>Contacts de puissance : 1-2, 3-4, 5-6.</li>
<li>Contacts auxiliaires : <b>13-14 (NO)</b>, <b>21-22 (NF)</b>.</li></ul>
<p>L'<b>auto-maintien</b> : un contact NO du contacteur (13-14) est câblé en parallèle du bouton Marche. On relâche le BP, le contacteur reste alimenté.</p>
<h3>Le relais thermique (F)</h3>
<p>Placé après le contacteur, réglé sur le <b>courant nominal du moteur</b>. Son contact <b>95-96 (NF)</b> coupe la commande en cas de surcharge, <b>97-98 (NO)</b> peut allumer un voyant défaut.</p>
<h3>Repérage des appareils (NF EN 81346)</h3>
<p>Q = sectionneur/disjoncteur · KM = contacteur · F = protection · S = bouton/commande · H = voyant · M = moteur · T = transformateur.</p>
<div class="warn">⚠️ Le bouton <b>Arrêt</b> est toujours un contact <b>NF</b> (rouge) : si un fil se coupe, la machine s'arrête (sécurité positive).</div>`,
quiz: [
 Q('Pour commander une lampe depuis 4 endroits :', ['va-et-vient', 'télérupteur', 'double allumage', 'simple allumage'], 1, 'Au-delà de 2 points : télérupteur avec BP.'),
 Q('Bornes de la bobine d\'un contacteur :', ['13-14', '95-96', 'A1-A2', 'L1-L2'], 2, 'A1-A2.'),
 Q('Le contact d\'auto-maintien est :', ['un NF en série avec Arrêt', 'un NO en parallèle de Marche', 'le 95-96', 'un fusible'], 1, 'NO 13-14 en parallèle du BP Marche.'),
 Q('Le contact 95-96 du relais thermique est :', ['NO', 'NF', 'temporisé', 'de puissance'], 1, 'NF, il coupe la commande en cas de surcharge.'),
 Q('Pourquoi le BP arrêt est-il NF ?', ['moins cher', 'sécurité positive en cas de fil coupé', 'pour l\'esthétique', 'norme des couleurs'], 1, 'Une rupture de fil provoque l\'arrêt.'),
 Q('Quel schéma montre l\'emplacement des prises sur le plan ?', ['développé', 'unifilaire', 'architectural', 'synoptique'], 2, 'Le schéma architectural.'),
]},

{ id: 'c10', pole: 'P2', title: 'Moteurs asynchrones et démarrages', mins: 35, comp: 'C3 · C6 · C8',
html: `
<p>Le <b>moteur asynchrone triphasé</b> à cage est le moteur le plus répandu dans l'industrie : robuste, simple, peu d'entretien.</p>
<h3>Vitesse et glissement</h3>
<div class="formula">n<sub>s</sub> = 60 × f / p &nbsp;(tr/min, p = nombre de paires de pôles)<br>g = (n<sub>s</sub> − n) / n<sub>s</sub></div>
<p>À 50 Hz : p = 1 → 3 000 tr/min · p = 2 → 1 500 · p = 3 → 1 000. Le rotor tourne toujours un peu moins vite (glissement de 2 à 6 % en général).</p>
<h3>Lire la plaque signalétique</h3>
<ul><li><b>P</b> : puissance <b>utile</b> (mécanique, sur l'arbre).</li><li><b>U</b> : 230/400 V ou 400/690 V → couplage.</li>
<li><b>I</b>, cos φ, vitesse nominale n.</li></ul>
<div class="formula">P<sub>absorbée</sub> = √3 · U · I · cos φ &nbsp;|&nbsp; η = P<sub>u</sub> / P<sub>a</sub></div>
<h3>Les modes de démarrage</h3>
<table><tr><th>Démarrage</th><th>Avantage</th><th>Inconvénient</th></tr>
<tr><td>Direct</td><td>simple, couple élevé</td><td>appel 5 à 8 × In</td></tr>
<tr><td>Étoile-triangle</td><td>courant et couple ÷ 3</td><td>moteur couplé en Δ sur le réseau (400/690 V sur 400 V)</td></tr>
<tr><td>Démarreur progressif</td><td>rampe de tension, moins d'à-coups</td><td>vitesse non réglable</td></tr>
<tr><td>Variateur de fréquence</td><td>vitesse réglable, économies d'énergie</td><td>harmoniques, DDR type F ou B</td></tr></table>
<h3>Protection et inversion</h3>
<p>Protection par <b>disjoncteur-moteur</b> ou sectionneur-fusibles aM + relais thermique. Inversion du sens : deux contacteurs KM1/KM2 qui <b>permutent deux phases</b>, avec <b>verrouillage</b> électrique (contacts NF croisés) et mécanique pour éviter le court-circuit.</p>`,
quiz: [
 Q('Vitesse de synchronisme pour p = 2 à 50 Hz :', ['3 000 tr/min', '1 500 tr/min', '1 000 tr/min', '750 tr/min'], 1, '60 × 50 / 2 = 1 500 tr/min.'),
 Q('La puissance inscrite sur la plaque est :', ['la puissance absorbée', 'la puissance utile mécanique', 'la puissance apparente', 'la puissance réactive'], 1, 'C\'est la puissance utile sur l\'arbre.'),
 Q('Un démarrage étoile-triangle divise le courant de démarrage par :', ['√3', '2', '3', '10'], 2, 'Courant et couple divisés par 3.'),
 Q('Pourquoi un verrouillage entre KM1 et KM2 (inversion) ?', ['économie', 'éviter un court-circuit entre phases', 'augmenter la vitesse', 'obligatoire pour le thermique'], 1, 'Les deux fermés = court-circuit.'),
 Q('n = 1 440 tr/min, ns = 1 500. Glissement ?', ['4 %', '6 %', '2 %', '0,4 %'], 0, '(1500−1440)/1500 = 0,04 = 4 %.'),
 Q('Un variateur de fréquence permet :', ['seulement l\'arrêt', 'de régler la vitesse', 'de supprimer le relais thermique', 'de passer en TT'], 1, 'Il fait varier f donc la vitesse.'),
]},

{ id: 'c11', pole: 'P2', title: 'Énergies renouvelables, stockage et recharge des véhicules (IRVE)', mins: 30, comp: 'C1 · C3 · C4',
html: `
<h3>Le photovoltaïque</h3>
<p>Les cellules transforment la lumière en <b>courant continu</b>. Les modules sont associés en série (<b>string</b>) pour atteindre la tension d'entrée de l'<b>onduleur</b>, qui convertit le DC en AC synchronisé au réseau.</p>
<ul><li><b>kWc</b> (kilowatt-crête) : puissance dans les conditions standard (1 000 W/m², 25 °C).</li>
<li>Ordre de grandeur en France : ~1 000 à 1 400 kWh produits par kWc et par an selon la région, orientation sud, inclinaison ~30°.</li>
<li>Modes : <b>autoconsommation</b> (avec ou sans vente du surplus) ou <b>vente totale</b>.</li></ul>
<div class="warn">⚠️ Tant qu'il y a de la lumière, les modules produisent du continu : on ne peut pas « couper » côté panneaux. Les arcs en continu ne s'éteignent pas seuls. Habilitation spécifique (indice P) pour le photovoltaïque.</div>
<h3>Le stockage</h3>
<p>Batteries (souvent lithium) exprimées en <b>kWh</b>, pilotées par un <b>BMS</b> (système de gestion). Elles stockent le surplus de journée pour le soir.</p>
<h3>Recharge de véhicules électriques (IRVE)</h3>
<table><tr><th>Mode</th><th>Description</th></tr>
<tr><td>Mode 2</td><td>prise domestique renforcée + boîtier sur câble, puissance limitée</td></tr>
<tr><td>Mode 3</td><td>borne dédiée (wallbox), prise Type 2 : 7,4 kW en mono (32 A), 11 ou 22 kW en tri</td></tr>
<tr><td>Mode 4</td><td>charge rapide en courant continu (stations)</td></tr></table>
<ul><li>Circuit <b>dédié</b> depuis le tableau, protection différentielle adaptée (type B, ou type A associé à une détection du continu 6 mA intégrée à la borne).</li>
<li>Pour poser une borne de plus de 3,7 kW, l'installateur doit détenir une <b>qualification IRVE</b>.</li>
<li>Les bornes <b>bidirectionnelles</b> (le véhicule peut réinjecter) apparaissent : elles ont leur propre dossier de conformité.</li></ul>
<div class="tip">💡 Le <b>délestage</b> ou pilotage de la borne évite de dépasser la puissance souscrite quand le four et le chauffage tournent en même temps.</div>`,
quiz: [
 Q('Un module photovoltaïque produit du courant :', ['alternatif', 'continu', 'triphasé', 'à 50 Hz'], 1, 'Continu, converti par l\'onduleur.'),
 Q('Rôle de l\'onduleur :', ['stocker l\'énergie', 'convertir DC en AC', 'protéger contre la foudre', 'mesurer l\'énergie'], 1, 'DC → AC synchronisé au réseau.'),
 Q('Une wallbox monophasée 32 A délivre environ :', ['3,7 kW', '7,4 kW', '11 kW', '22 kW'], 1, '230 × 32 ≈ 7,4 kW.'),
 Q('Au-delà de quelle puissance une qualification IRVE est-elle exigée ?', ['1 kW', '3,7 kW', '22 kW', '50 kW'], 1, '> 3,7 kW.'),
 Q('kWc signifie :', ['kilowatt consommé', 'kilowatt-crête', 'kilowatt-heure continu', 'kilovolt'], 1, 'Puissance crête en conditions standard.'),
]},

// ---------------------------------------------------------------- P3
{ id: 'c12', pole: 'P3', title: 'Réseaux communicants : VDI, Ethernet, adressage IP', mins: 35, comp: 'C4 · C6 · C10',
html: `
<h3>Le VDI (voix, données, images)</h3>
<p>Dans un logement, le <b>tableau de communication</b> (dans la GTL) distribue téléphone, Internet et télévision vers des prises <b>RJ45</b> en topologie <b>étoile</b>.</p>
<ul><li>Câble à <b>paires torsadées</b> (catégorie 6 ou 6A courante), 4 paires, prise RJ45 à 8 contacts, câblage T568A ou T568B (le même aux deux bouts).</li>
<li>Longueur max d'un lien Ethernet cuivre : <b>100 m</b>.</li>
<li>Arrivée opérateur : fibre optique (FTTH) jusqu'à la prise terminale optique (PTO), puis box.</li>
<li>Recette : test de chaque lien avec un <b>testeur/certificateur</b> (continuité, croisement, longueur).</li></ul>
<h3>Matériel réseau</h3>
<p><b>Switch</b> (commutateur) : relie les appareils d'un même réseau local. <b>Routeur</b> (la box) : relie le réseau local à Internet. <b>Point d'accès Wi-Fi</b>. <b>PoE</b> : alimentation des caméras/bornes Wi-Fi par le câble réseau.</p>
<h3>Adressage IPv4</h3>
<p>Une adresse = 4 octets (ex. 192.168.1.25). Le <b>masque</b> sépare la partie réseau et la partie machine.</p>
<div class="formula">/24 = 255.255.255.0 → 2<sup>8</sup> − 2 = 254 machines<br>Nb d'hôtes = 2<sup>(32 − n)</sup> − 2</div>
<p>Deux appareils communiquent directement s'ils ont la <b>même partie réseau</b>. Ex. 192.168.1.10/24 et 192.168.1.200/24 → même réseau ; 192.168.2.5 → réseau différent, il faut passer par la <b>passerelle</b> (routeur). Le <b>DHCP</b> distribue les adresses automatiquement.</p>
<h3>Bus et protocoles du bâtiment</h3>
<table><tr><th>Protocole</th><th>Usage</th></tr>
<tr><td>KNX</td><td>domotique/GTB, bus filaire ou radio, standard ouvert</td></tr>
<tr><td>Modbus (RTU / TCP)</td><td>industrie, compteurs, variateurs</td></tr>
<tr><td>DALI</td><td>gestion de l'éclairage</td></tr>
<tr><td>Zigbee, Z-Wave, EnOcean</td><td>radio domotique</td></tr>
<tr><td>LoRa</td><td>capteurs longue portée, faible débit</td></tr></table>`,
quiz: [
 Q('Nombre de machines adressables en /24 :', ['256', '254', '255', '24'], 1, '2^8 − 2 = 254.'),
 Q('Longueur max d\'un lien Ethernet cuivre :', ['10 m', '50 m', '100 m', '500 m'], 2, '100 m.'),
 Q('Une prise RJ45 possède :', ['4 contacts', '6 contacts', '8 contacts', '2 contacts'], 2, '8 contacts (4 paires).'),
 Q('192.168.1.10/24 et 192.168.1.200/24 sont :', ['sur le même réseau', 'sur deux réseaux', 'invalides', 'en IPv6'], 0, 'Même partie réseau 192.168.1.'),
 Q('Quel appareil relie le réseau local à Internet ?', ['switch', 'routeur', 'RJ45', 'PoE'], 1, 'Le routeur (box).'),
 Q('Protocole dédié à la gestion d\'éclairage :', ['DALI', 'Modbus', 'LoRa', 'HTTP'], 0, 'DALI.'),
]},

{ id: 'c13', pole: 'P3', title: 'Capteurs, automates, domotique et GTB', mins: 30, comp: 'C3 · C6 · C7',
html: `
<h3>Chaîne d'information / chaîne d'énergie</h3>
<p><b>Information</b> : acquérir (capteurs) → traiter (automate, box domotique) → communiquer (IHM, réseau).<br>
<b>Énergie</b> : alimenter → distribuer (<b>pré-actionneur</b> : contacteur, relais, variateur) → convertir (<b>actionneur</b> : moteur, lampe, résistance) → transmettre.</p>
<h3>Les capteurs</h3>
<table><tr><th>Capteur</th><th>Détecte</th></tr>
<tr><td>Fin de course (mécanique)</td><td>contact physique</td></tr>
<tr><td>Inductif</td><td>objets <b>métalliques</b>, sans contact</td></tr>
<tr><td>Capacitif</td><td>tout matériau (liquide, bois, plastique)</td></tr>
<tr><td>Photoélectrique</td><td>coupure d'un faisceau lumineux</td></tr>
<tr><td>Infrarouge passif (PIR)</td><td>présence humaine (chaleur en mouvement)</td></tr>
<tr><td>Sonde de température (PT100…)</td><td>grandeur analogique</td></tr></table>
<p>Signal <b>TOR</b> (tout ou rien : 0/1) ou <b>analogique</b> (0–10 V, 4–20 mA). Le 4–20 mA détecte la rupture de fil (0 mA = défaut).</p>
<h3>L'automate programmable (API)</h3>
<p>Entrées (capteurs, BP) → unité centrale (programme) → sorties (pré-actionneurs, voyants). Langages normalisés : <b>Ladder</b> (contacts/bobines), <b>Grafcet/SFC</b>, blocs fonctionnels, texte structuré.</p>
<p>Logique : <b>ET</b> = contacts en série · <b>OU</b> = contacts en parallèle · <b>NON</b> = contact fermé au repos.</p>
<h3>Grafcet</h3>
<p>Une <b>étape</b> (carré, avec ses actions) → une <b>transition</b> avec sa <b>réceptivité</b> (condition) → étape suivante. L'étape initiale est un double carré.</p>
<h3>Domotique et GTB</h3>
<p>Domotique : scénarios (départ, nuit), volets, chauffage par zones, éclairage, alertes sur smartphone. <b>GTB</b> (gestion technique du bâtiment) : supervision du chauffage, de la ventilation, de la climatisation, de l'éclairage et des compteurs dans le tertiaire, pour réduire les consommations.</p>`,
quiz: [
 Q('Quel capteur détecte uniquement les métaux ?', ['capacitif', 'inductif', 'photoélectrique', 'PIR'], 1, 'Inductif.'),
 Q('Un contacteur est :', ['un actionneur', 'un pré-actionneur', 'un capteur', 'une IHM'], 1, 'Il distribue l\'énergie au moteur.'),
 Q('Dans un signal 4–20 mA, 0 mA indique :', ['valeur minimale', 'rupture de câble / défaut', 'valeur maximale', 'fonctionnement normal'], 1, 'Le zéro vrai est 4 mA.'),
 Q('En Ladder, deux contacts en série réalisent :', ['un OU', 'un ET', 'un NON', 'une temporisation'], 1, 'Les deux doivent être fermés.'),
 Q('Dans un Grafcet, la condition de passage s\'appelle :', ['action', 'étape', 'réceptivité', 'liaison'], 2, 'Réceptivité associée à la transition.'),
]},

// ---------------------------------------------------------------- P4
{ id: 'c14', pole: 'P4', title: 'Risque électrique et habilitation (NF C 18-510)', mins: 40, comp: 'C1 · C2',
html: `
<h3>Effets du courant (alternatif 50 Hz, ordres de grandeur)</h3>
<table><tr><th>Courant</th><th>Effet</th></tr>
<tr><td>0,5 mA</td><td>seuil de perception</td></tr><tr><td>10 mA</td><td>contraction, non-lâcher</td></tr>
<tr><td>30 mA</td><td>paralysie respiratoire possible</td></tr><tr><td>&gt; 75 mA</td><td>fibrillation cardiaque → mort</td></tr></table>
<p><b>Électrisation</b> = passage du courant dans le corps · <b>électrocution</b> = électrisation mortelle. D'où les différentiels <b>30 mA</b>.</p>
<h3>L'habilitation</h3>
<p>Elle est <b>délivrée par l'employeur</b> après formation (conforme à la NF C 18-510 et ses amendements) et une attestation d'absence de contre-indication médicale. Elle se recycle, en général tous les 3 ans.</p>
<table><tr><th>Caractère</th><th>Sens</th></tr>
<tr><td>B / H</td><td>basse tension et TBT / haute tension</td></tr>
<tr><td>0</td><td>travaux non électriques</td></tr><tr><td>1 / 2</td><td>exécutant / chargé de travaux électriques</td></tr>
<tr><td>C</td><td>chargé de consignation</td></tr><tr><td>R</td><td>chargé d'intervention BT générale (dépannage)</td></tr>
<tr><td>S</td><td>intervention BT élémentaire (remplacement simple)</td></tr><tr><td>E</td><td>opérations spécifiques : essai, mesurage, vérification, manœuvre</td></tr>
<tr><td>P</td><td>photovoltaïque</td></tr><tr><td>V</td><td>travail au voisinage</td></tr><tr><td>T</td><td>travail sous tension</td></tr></table>
<p>Ex. <b>B2V</b> = chargé de travaux BT pouvant travailler au voisinage. En formation MELEC, on vise selon les lycées des niveaux de type B1V, B2V, BR, BC, BE et H0V.</p>
<h3>La consignation — dans l'ordre</h3>
<ol><li><b>Séparation</b> de l'ouvrage de toute source (après pré-identification).</li>
<li><b>Condamnation</b> en position ouverte (cadenas + pancarte).</li>
<li><b>Identification</b> de l'ouvrage sur le lieu de travail.</li>
<li><b>Vérification d'absence de tension</b> (VAT testé avant/après).</li>
<li><b>Mise à la terre et en court-circuit</b> (en BT, si risque de réalimentation, de tension induite ou de condensateurs).</li></ol>
<h3>Les EPI</h3>
<p>Gants isolants (classe 00 jusqu'à 500 V, classe 0 jusqu'à 1 000 V), écran facial anti-UV, vêtement non propagateur de flamme, outils isolés 1 000 V, tapis/nappes isolantes, casque.</p>
<div class="warn">⚠️ Accident : <b>Protéger</b> (couper le courant sans toucher la victime) → <b>Alerter</b> (15, 18 ou 112) → <b>Secourir</b> (massage cardiaque + défibrillateur si besoin).</div>`,
quiz: [
 Q('Qui délivre l\'habilitation électrique ?', ['l\'organisme de formation', 'l\'employeur', 'le Consuel', 'Enedis'], 1, 'L\'employeur, après formation.'),
 Q('Première étape de la consignation :', ['VAT', 'condamnation', 'séparation', 'mise à la terre'], 2, 'Séparer puis condamner, identifier, VAT, MALT-CC.'),
 Q('Le symbole BR correspond à :', ['chargé de consignation', 'intervention BT générale', 'travaux non électriques', 'photovoltaïque'], 1, 'R = intervention générale (dépannage).'),
 Q('Courant pouvant provoquer la fibrillation :', ['0,5 mA', '10 mA', '> 75 mA', '1 µA'], 2, 'Au-delà de 75 mA environ.'),
 Q('Que signifie la lettre V dans B2V ?', ['vérification', 'voisinage', 'véhicule', 'ventilation'], 1, 'Travail au voisinage de pièces nues sous tension.'),
 Q('En cas d\'électrisation d\'un collègue, d\'abord :', ['le tirer par le bras', 'couper le courant', 'appeler sa famille', 'lui donner à boire'], 1, 'Protéger : couper sans toucher la victime.'),
]},

{ id: 'c15', pole: 'P4', title: 'Mise en service, maintenance et diagnostic', mins: 35, comp: 'C5 · C7 · C8 · C9',
html: `
<h3>Mise en service (E31)</h3>
<ol><li><b>Hors tension</b> : examen visuel, serrages, repérage, continuité des PE, isolement, conformité au schéma.</li>
<li><b>Sous tension</b> : tensions, ordre des phases, test des différentiels (bouton test + appareil), réglages et paramétrages (thermique, variateur, minuterie, adresse réseau).</li>
<li><b>Essais fonctionnels</b> avec le client si possible, puis <b>autocontrôle</b> et compte rendu.</li></ol>
<p>Pour un logement neuf ou une rénovation complète, l'installateur établit une <b>attestation de conformité</b> visée par le <b>Consuel</b> avant la mise sous tension définitive par le distributeur.</p>
<h3>Les formes de maintenance</h3>
<table><tr><th>Type</th><th>Principe</th></tr>
<tr><td>Corrective palliative</td><td>dépannage provisoire pour remettre en marche</td></tr>
<tr><td>Corrective curative</td><td>réparation définitive</td></tr>
<tr><td>Préventive systématique</td><td>selon un échéancier (tous les 6 mois…)</td></tr>
<tr><td>Préventive conditionnelle</td><td>quand une mesure dépasse un seuil (température, vibration)</td></tr>
<tr><td>Préventive prévisionnelle</td><td>selon l'évolution prévue d'une dégradation</td></tr></table>
<p>Elles sont suivies dans une <b>GMAO</b> (logiciel de gestion de maintenance).</p>
<h3>Méthode de diagnostic (E32)</h3>
<ol><li><b>Recueillir</b> les symptômes (questionner l'usager, constater).</li>
<li><b>Analyser</b> le schéma, formuler des hypothèses.</li>
<li><b>Tester</b> par des mesures — du plus probable au moins probable, ou par <b>dichotomie</b> (couper le circuit en deux).</li>
<li><b>Localiser</b> l'élément défaillant, <b>remplacer</b> (même référence ou caractéristiques équivalentes), sous consignation.</li>
<li><b>Vérifier</b> le bon fonctionnement, <b>rendre compte</b> (fiche d'intervention).</li></ol>
<h3>Pannes typiques</h3>
<ul><li>Le différentiel déclenche → <b>défaut d'isolement</b> : mesure circuit par circuit (humidité, câble pincé, appareil défectueux).</li>
<li>Le disjoncteur saute instantanément → <b>court-circuit</b>.</li>
<li>Le disjoncteur saute après un moment → <b>surcharge</b>.</li>
<li>Moteur qui chauffe/grogne → surcharge, <b>manque d'une phase</b>, mauvais couplage.</li>
<li>Lampe qui ne s'allume pas → lampe, interrupteur, télérupteur, connexion : mesure de tension point par point.</li></ul>`,
quiz: [
 Q('Un dépannage provisoire est une maintenance :', ['curative', 'palliative', 'systématique', 'conditionnelle'], 1, 'Palliative = provisoire.'),
 Q('Le différentiel 30 mA déclenche régulièrement : on suspecte :', ['une surcharge', 'un défaut d\'isolement', 'un court-circuit franc', 'une surtension'], 1, 'Fuite à la terre → isolement.'),
 Q('La mesure d\'isolement se fait :', ['sous tension', 'hors tension', 'en charge', 'au compteur'], 1, 'Toujours hors tension.'),
 Q('Maintenance déclenchée par un seuil de température :', ['systématique', 'conditionnelle', 'palliative', 'curative'], 1, 'Conditionnelle.'),
 Q('Après le remplacement d\'un composant, on doit :', ['partir', 'vérifier le fonctionnement et rendre compte', 'facturer d\'abord', 'changer le schéma'], 1, 'Vérifier + compte rendu.'),
 Q('Un moteur triphasé grogne et chauffe sans tourner. Hypothèse prioritaire :', ['manque d\'une phase', 'cos φ trop élevé', 'neutre coupé', 'sens inversé'], 0, 'Fonctionnement en monophasé sur 2 phases.'),
]},

{ id: 'c16', pole: 'P4', title: 'Préparer une opération et communiquer (E2)', mins: 35, comp: 'C1 · C2 · C10 · C11 · C12 · C13',
html: `
<p>L'épreuve <b>E2 – Préparation des opérations à réaliser</b> (coef. 3) évalue ta capacité à analyser un dossier, organiser le chantier et communiquer.</p>
<h3>Analyser le dossier</h3>
<p>CCTP (cahier des clauses techniques particulières), plans, schémas, nomenclatures, notices fabricants, normes. Repère : contraintes du site, coactivité, accès, risques (amiante, hauteur, réseaux enterrés → DICT/AIPR).</p>
<h3>Le bilan de puissance</h3>
<div class="formula">P<sub>utilisation</sub> = Σ (P<sub>installée</sub> × K<sub>u</sub>) × K<sub>s</sub></div>
<p><b>K<sub>u</sub></b> = facteur d'utilisation (un appareil ne fonctionne pas toujours à pleine puissance) · <b>K<sub>s</sub></b> = facteur de simultanéité (tout ne fonctionne pas en même temps). Le résultat sert à choisir l'abonnement, le transformateur, les sections.</p>
<h3>Chute de tension</h3>
<div class="formula">ΔU = b × ρ × L × I / S &nbsp;(b = 2 en mono, b = 1 en tri)<br>ΔU% = ΔU / U<sub>n</sub> × 100</div>
<p>Limites usuelles depuis le réseau public BT : <b>3 %</b> pour l'éclairage, <b>5 %</b> pour les autres usages.</p>
<h3>Organiser</h3>
<ul><li>Liste et commande du matériel, outillage, EPI, habilitations nécessaires.</li>
<li>Planning (diagramme de Gantt), répartition des tâches.</li>
<li>Devis : quantités × prix unitaires, main-d'œuvre, total HT, TVA, TTC.</li>
<li>Gestion des déchets (DEEE, tri, recyclage) et éco-responsabilité.</li></ul>
<h3>Communiquer</h3>
<ul><li><b>Avec le client</b> : vocabulaire simple, expliquer l'intervention, conseiller sur les économies d'énergie, faire signer le PV de réception.</li>
<li><b>Entre professionnels</b> : compte rendu, fiche d'intervention, mise à jour des plans et du dossier technique.</li>
<li>Outils numériques : tablette, logiciels de schéma et de chiffrage, maquette numérique (BIM).</li>
<li>Anglais technique (langue vivante E4) : lire une notice, comprendre un client.</li></ul>
<div class="tip">💡 Le jour de l'épreuve, justifie chaque choix (norme, calcul, document). Le correcteur note la démarche autant que le résultat.</div>`,
quiz: [
 Q('Ks est le facteur de :', ['sécurité', 'simultanéité', 'service', 'section'], 1, 'Simultanéité.'),
 Q('Limite usuelle de chute de tension pour l\'éclairage :', ['1 %', '3 %', '5 %', '10 %'], 1, '3 % éclairage, 5 % autres.'),
 Q('Avant de creuser près de réseaux enterrés, on fait :', ['un devis', 'une DICT', 'un Grafcet', 'un test différentiel'], 1, 'Déclaration d\'intention de commencement de travaux.'),
 Q('Dans ΔU = bρLI/S, b vaut 2 en :', ['triphasé', 'monophasé', 'continu seulement', 'jamais'], 1, 'Aller + retour en mono.'),
 Q('Coefficient de l\'épreuve E2 :', ['1', '2', '3', '7'], 2, 'E2 : coefficient 3.'),
]},
];

// ---- Épreuves (arrêté 2024, première session 2026) ----
const EXAMS = [
 ['E1', 'Épreuve scientifique et technique (E11 Maths · E12 Physique-chimie)', '3', 'CCF'],
 ['E2', 'Préparation des opérations à réaliser', '3', 'CCF'],
 ['E31', "Réalisation et mise en service d'une installation", '7', 'CCF'],
 ['E32', "Maintenance d'une installation", '2', 'CCF'],
 ['E33', 'Économie-gestion', '1', 'Écrit 2 h'],
 ['E34', 'Prévention santé environnement', '1', 'Écrit 2 h'],
 ['E4', 'Langue vivante', '2', 'CCF'],
 ['E51', 'Français', '2,5', 'Écrit 3 h'],
 ['E52', 'Histoire-géographie et EMC', '2,5', 'Écrit 2 h 30'],
 ['E6', 'Arts appliqués et cultures artistiques', '1', 'CCF'],
 ['E7', 'Éducation physique et sportive', '1', 'CCF'],
];
const COMPETENCES = [
 "C1 Analyser les conditions de l'opération et son contexte", "C2 Organiser l'opération dans son contexte",
 'C3 Définir une installation à l\'aide de solutions préétablies', 'C4 Réaliser une installation de manière éco-responsable',
 "C5 Contrôler les grandeurs caractéristiques de l'installation", "C6 Régler, paramétrer les matériels de l'installation",
 "C7 Valider le fonctionnement de l'installation", 'C8 Diagnostiquer un dysfonctionnement', 'C9 Remplacer un matériel électrique',
 'C10 Exploiter les outils numériques dans le contexte professionnel', 'C11 Compléter les documents liés aux opérations',
 "C12 Communiquer entre professionnels sur l'opération", "C13 Communiquer avec le client/usager sur l'opération",
];

// ---- Fiches mémo (flashcards) ----
const CARDS = [
 ['Loi d\'Ohm', 'U = R × I'], ['Puissance en continu', 'P = U × I = R·I² = U²/R'], ['Énergie', 'W = P × t (kWh si P en kW et t en h)'],
 ['Résistances en série', 'Réq = R1 + R2 + …'], ['2 résistances en parallèle', 'Réq = R1·R2 / (R1 + R2)'], ['Résistance d\'un câble', 'R = ρ·L / S'],
 ['Valeur crête du 230 V', 'Umax = 230 × √2 ≈ 325 V'], ['Période à 50 Hz', 'T = 20 ms'], ['Puissance active mono', 'P = U·I·cos φ (W)'],
 ['Puissance réactive mono', 'Q = U·I·sin φ (var)'], ['Puissance apparente', 'S = U·I (VA) — S² = P² + Q²'], ['Théorème de Boucherot', 'On additionne les P et les Q séparément, jamais les S'],
 ['Tension simple / composée', 'V = 230 V, U = 400 V, U = V·√3'], ['Puissance active tri', 'P = √3·U·I·cos φ'], ['Moteur 230/400 V sur 400 V', 'Couplage étoile'],
 ['Moteur 400/690 V sur 400 V', 'Couplage triangle (étoile-triangle possible)'], ['Vitesse de synchronisme', 'ns = 60·f / p'], ['Glissement', 'g = (ns − n) / ns'],
 ['Rendement', 'η = Pu / Pa'], ['Inverser un moteur tri', 'Permuter 2 phases'], ['Schéma TT', 'Neutre à la terre, masses à la terre → différentiel obligatoire'],
 ['Condition TT', 'RA × IΔn ≤ UL (50 V sec, 25 V mouillé)'], ['Schéma IT', '1er défaut signalé par CPI, 2e défaut = coupure'], ['Schéma TN', 'Masses au neutre, défaut = court-circuit'],
 ['Courbe C', 'Magnétique 5 à 10 In, usage général'], ['Différentiel type A', 'Plaque de cuisson, lave-linge'], ['Différentiel type B', 'Courants continus lisses : IRVE, variateurs tri'],
 ['Éclairage', '1,5 mm² — 16 A — 8 points max'], ['Prises 2,5 mm²', '20 A — 12 prises max'], ['Prises 1,5 mm²', '16 A — 8 prises max'],
 ['Plaque de cuisson', '6 mm² — 32 A'], ['Volume 0 salle d\'eau', 'TBTS 12 V, IPX7'], ['Volume 2', '0,60 m autour du volume 1, classe II, IPX4'],
 ['Consignation (ordre)', 'Séparer → Condamner → Identifier → VAT → MALT-CC'], ['Habilitation BR', 'Intervention BT générale (dépannage)'], ['Habilitation BC', 'Chargé de consignation'],
 ['Lettre V (habilitation)', 'Voisinage'], ['Seuil fibrillation', '≈ 75 mA'], ['Contacteur', 'Bobine A1-A2, NO 13-14, NF 21-22'], ['Relais thermique', '95-96 NF (coupe la commande), 97-98 NO'],
 ['Hôtes en /24', '254'], ['Lien Ethernet cuivre', '100 m max'], ['Capteur inductif', 'Détecte les métaux'], ['Chute de tension', 'ΔU = bρLI/S — 3 % éclairage, 5 % autres'],
 ['Bilan de puissance', 'Pu = Σ(Pi × Ku) × Ks'], ['Maintenance palliative', 'Dépannage provisoire'], ['Maintenance conditionnelle', 'Déclenchée par un seuil mesuré'],
 ['Wallbox mono 32 A', '≈ 7,4 kW'], ['Qualification IRVE', 'Obligatoire au-delà de 3,7 kW'], ['NF C 15-100', 'Nouvelle série publiée en août 2024'],
];
