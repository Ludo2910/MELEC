// ==== MICRO-LEÇONS : pôle 3 « Chaîne d'information » et pôle 4 « Sécurité, maintenance, communication » ====
// Écran en plus : lab (ouvre un labo métier, avec retour à la leçon)
SV.star = `<svg viewBox="0 0 320 140" class="ill"><rect x="135" y="55" width="50" height="30" rx="6" class="f2 st"/><text x="160" y="74" text-anchor="middle" class="t">switch</text>${[[40, 20, 'PC'], [40, 120, 'TV'], [280, 20, 'box'], [280, 120, 'caméra'], [160, 130, 'imprim.']].map(([x, y, n]) => `<path d="M160 70 L${x} ${y}" class="st"/><rect x="${x - 26}" y="${y - 11}" width="52" height="22" rx="5" class="f3 st"/><text x="${x}" y="${y + 4}" text-anchor="middle" class="s">${n}</text>`).join('')}</svg>`;
SV.ip = `<svg viewBox="0 0 320 90" class="ill"><text x="160" y="30" text-anchor="middle" class="big2">192.168.1.25</text><rect x="58" y="40" width="152" height="8" rx="3" style="fill:#5aa9ff"/><rect x="214" y="40" width="48" height="8" rx="3" style="fill:#3ccf8e"/><text x="134" y="68" text-anchor="middle" class="s">partie RÉSEAU (la rue)</text><text x="238" y="68" text-anchor="middle" class="s">MACHINE (le n°)</text><text x="160" y="86" text-anchor="middle" class="s">masque /24 = 255.255.255.0</text></svg>`;
SV.chains = `<svg viewBox="0 0 320 130" class="ill"><text x="10" y="18" class="s act">CHAÎNE D'INFORMATION</text>${['Acquérir', 'Traiter', 'Communiquer'].map((t, k) => `<rect x="${10 + k * 105}" y="26" width="95" height="28" rx="6" class="f3 st"/><text x="${57 + k * 105}" y="45" text-anchor="middle" class="t">${t}</text>`).join('')}<text x="10" y="80" class="s act">CHAÎNE D'ÉNERGIE</text>${['Alimenter', 'Distribuer', 'Convertir'].map((t, k) => `<rect x="${10 + k * 105}" y="88" width="95" height="28" rx="6" class="f2 st"/><text x="${57 + k * 105}" y="107" text-anchor="middle" class="t">${t}</text>`).join('')}<path d="M140 54 V88" class="st"/><text x="146" y="74" class="s">ordres</text></svg>`;
SV.grafcet = `<svg viewBox="0 0 220 180" class="ill"><rect x="80" y="8" width="40" height="34" class="st f3"/><rect x="84" y="12" width="32" height="26" class="st"/><text x="100" y="30" text-anchor="middle" class="t">0</text><path d="M100 42 V70 M88 56 H112 M100 104 V132 M88 118 H112" class="st"/><text x="120" y="60" class="s">marche</text><rect x="80" y="70" width="40" height="34" class="st f3"/><text x="100" y="92" text-anchor="middle" class="t">1</text><rect x="130" y="76" width="80" height="22" class="st f2"/><text x="170" y="91" text-anchor="middle" class="s">moteur ON</text><text x="120" y="122" class="s">fin de course</text><text x="100" y="150" text-anchor="middle" class="s">↑ retour à l'étape 0</text></svg>`;
SV.body = `<svg viewBox="0 0 320 130" class="ill">${[['0,5 mA', 'je le sens', 30, '#3ccf8e'], ['10 mA', 'je ne peux plus lâcher', 70, '#ffc93c'], ['30 mA', 'je ne respire plus', 110, '#ff8a3d'], ['75 mA +', 'le cœur s\'emballe', 150, '#ff3b3b']].map(([a, b, h, c], k) => `<rect x="${20 + k * 75}" y="${120 - h * 0.7}" width="55" height="${h * 0.7}" rx="5" style="fill:${c}"/><text x="${47 + k * 75}" y="${112 - h * 0.7}" text-anchor="middle" class="t">${a}</text><text x="${47 + k * 75}" y="128" text-anchor="middle" class="s">${b.split(' ').slice(0, 2).join(' ')}</text>`).join('')}</svg>`;

UNITS.c12 = [
 L('c12a', 'Le réseau de la maison (VDI)', [
  { k: 'idea', e: '📡', h: 'Voix, données, images', p: 'Le <b>VDI</b>, c\'est tout ce qui passe par le réseau de communication : Internet, télé, téléphone. Il part du <b>tableau de communication</b>, dans la GTL, vers des prises <b>RJ45</b>.' },
  { k: 'idea', e: '⭐', h: 'Un câblage en étoile', p: 'Chaque prise RJ45 a <b>son propre câble</b> qui revient au tableau. On ne « repique » pas comme pour les prises de courant.', svg: 'star', ana: 'Comme les rayons d\'une roue de vélo : tout part du moyeu (le tableau), chaque rayon va à un seul endroit.' },
  { k: 'key', h: 'À retenir', f: 'Câble catégorie 6 · 4 paires torsadées · 100 m maxi', p: 'L\'arrivée de l\'opérateur se fait souvent en <b>fibre optique</b> jusqu\'à la prise terminale optique (PTO), puis la box.' },
  { k: 'q', q: 'Dans un logement, les prises RJ45 sont câblées :', o: ['en étoile depuis le tableau de communication', 'en série, de prise en prise', 'en boucle', 'sur le circuit des prises de courant'], a: 0, e: 'Topologie étoile : un câble par prise.' },
 ]),
 L('c12b', 'La prise RJ45', [
  { k: 'idea', e: '🔌', h: '8 fils, 4 paires', p: 'Un câble réseau contient <b>4 paires</b> de fils torsadés, soit 8 fils. Chaque fil va sur un des 8 contacts de la prise RJ45, dans un ordre précis.' },
  { k: 'key', h: 'Les deux normes', f: 'T568A ou T568B : la même aux deux bouts', p: 'Ce qui compte, c\'est d\'utiliser <b>la même norme aux deux extrémités</b> du câble. En France, on rencontre souvent le T568B.' },
  { k: 'idea', e: '🧪', h: 'La recette', p: 'À la fin, chaque lien est testé avec un <b>testeur</b> : continuité, fils croisés, longueur.' },
  { k: 'lab', lab: 'net', h: 'Sertis une prise dans le labo', p: 'Dans le labo réseau, tu sertis une RJ45 fil par fil, puis tu adresses des appareils et tu diagnostiques une panne.' },
 ]),
 L('c12c', 'Switch, box et Wi-Fi', [
  { k: 'idea', e: '🔀', h: 'Le switch', p: 'Le <b>switch</b> (commutateur) relie les appareils d\'un même réseau local entre eux.', ana: 'Le standard téléphonique d\'une entreprise : il met en relation les bureaux d\'un même bâtiment.' },
  { k: 'idea', e: '🌐', h: 'Le routeur (la box)', p: 'Le <b>routeur</b> relie le réseau de la maison à <b>Internet</b>. C\'est la « porte de sortie ».', ana: 'La poste : elle fait sortir ton courrier de la ville et ramène celui qui vient d\'ailleurs.' },
  { k: 'idea', e: '📶', h: 'Wi-Fi et PoE', p: 'Le <b>point d\'accès Wi-Fi</b> donne le réseau sans fil. Le <b>PoE</b> alimente une caméra ou une borne Wi-Fi <b>par le câble réseau</b> lui-même : pas besoin de prise de courant à côté.' },
  { k: 'q', q: 'Quel appareil relie le réseau local à Internet ?', o: ['le routeur (la box)', 'le switch', 'la prise RJ45', 'le testeur'], a: 0, e: 'Le routeur fait le lien entre le réseau local et Internet.' },
 ]),
 L('c12d', 'L\'adresse IP', [
  { k: 'idea', e: '🏠', h: 'Une adresse pour chaque appareil', p: 'Chaque appareil du réseau a une <b>adresse IP</b>, par exemple <b>192.168.1.25</b> : 4 nombres de 0 à 255.', svg: 'ip', ana: 'Une adresse postale : la partie réseau, c\'est le nom de la rue ; la partie machine, c\'est le numéro de la maison.' },
  { k: 'key', h: 'Le masque', f: '/24 = 255.255.255.0', p: 'Avec un masque /24, les <b>3 premiers nombres</b> sont la partie réseau, le dernier est le numéro de l\'appareil.' },
  { k: 'idea', e: '🤝', h: 'Qui peut se parler ?', p: 'Deux appareils se parlent directement s\'ils ont <b>la même partie réseau</b>.<br>192.168.1.10 et 192.168.1.200 → même rue ✅<br>192.168.1.10 et 192.168.<b>2</b>.5 → rues différentes : il faut passer par le routeur (la <b>passerelle</b>).' },
  { k: 'idea', e: '🎟️', h: 'Le DHCP', p: 'Souvent, c\'est la box qui distribue les adresses automatiquement : c\'est le <b>DHCP</b>.', ana: 'Comme le ticket numéroté à la boulangerie : chaque arrivant reçoit son numéro.' },
  { k: 'q', q: 'En /24, 192.168.1.40 peut parler directement avec :', o: ['192.168.1.7', '192.168.2.40', '10.0.1.40', '192.169.1.40'], a: 0, e: 'Même partie réseau 192.168.1 → même réseau.' },
  { k: 'lab', lab: 'net', h: 'Entraîne-toi à adresser', p: 'La 2e étape du labo réseau : donne des adresses aux appareils et fais un ping pour vérifier qu\'ils se parlent.' },
 ]),
 L('c12e', 'Les bus du bâtiment', [
  { k: 'idea', e: '🚌', h: 'Des « langues » pour les appareils', p: 'Dans un bâtiment, les appareils (capteurs, éclairage, compteurs) dialoguent grâce à des <b>protocoles</b>, comme des langues communes.' },
  { k: 'key', h: 'Les principaux', f: 'KNX · Modbus · DALI · Zigbee / Z-Wave / EnOcean · LoRa', p: '<b>KNX</b> : domotique et GTB (filaire ou radio). <b>Modbus</b> : industrie, compteurs, variateurs. <b>DALI</b> : éclairage. <b>Zigbee, Z-Wave, EnOcean</b> : radio domotique. <b>LoRa</b> : capteurs à longue portée.' },
  { k: 'q', q: 'Pour piloter l\'éclairage d\'un bureau (variation, scénarios), on utilise souvent :', o: ['DALI', 'LoRa', 'RJ45', 'PoE'], a: 0, e: 'DALI est le protocole dédié à la gestion d\'éclairage.' },
 ]),
];

UNITS.c13 = [
 L('c13a', 'Les deux chaînes', [
  { k: 'idea', e: '🧠', h: 'Information et énergie', p: 'Tout système automatisé a deux chaînes :<br>• la chaîne d\'<b>information</b> : elle <b>décide</b> (capteurs → automate → écran) ;<br>• la chaîne d\'<b>énergie</b> : elle <b>agit</b> (alimentation → contacteur → moteur).', svg: 'chains', ana: 'Ton corps : les yeux et le cerveau (information) décident, les muscles (énergie) agissent.' },
  { k: 'key', h: 'Deux mots à retenir', f: 'Pré-actionneur = contacteur, relais, variateur · Actionneur = moteur, lampe, vérin', p: 'Le pré-actionneur <b>distribue</b> l\'énergie, l\'actionneur la <b>transforme</b> en action.' },
  { k: 'q', q: 'Un contacteur est :', o: ['un pré-actionneur', 'un actionneur', 'un capteur', 'une IHM'], a: 0, e: 'Il distribue l\'énergie au moteur (l\'actionneur).' },
 ]),
 L('c13b', 'Les capteurs', [
  { k: 'idea', e: '👁️', h: 'Les yeux de la machine', p: 'Un capteur transforme une information (présence, position, température) en signal électrique.' },
  { k: 'key', h: 'Lequel choisir ?', f: 'Inductif → métal · Capacitif → tout matériau · Photoélectrique → faisceau coupé · PIR → présence humaine', p: 'Le <b>fin de course</b> détecte par contact physique. La <b>sonde PT100</b> mesure une température.' },
  { k: 'idea', e: '📶', h: 'TOR ou analogique', p: '<b>TOR</b> (tout ou rien) : 0 ou 1, comme un interrupteur.<br><b>Analogique</b> : une valeur qui varie (0-10 V, 4-20 mA), comme un variateur.<br>Astuce du 4-20 mA : 0 mA = fil coupé, on détecte la panne.', ana: 'TOR, c\'est une lampe allumée ou éteinte. Analogique, c\'est un variateur de lumière.' },
  { k: 'q', q: 'Pour détecter une bouteille en plastique sur un tapis :', o: ['un capteur capacitif ou photoélectrique', 'un capteur inductif', 'un relais thermique', 'un PIR'], a: 0, e: 'L\'inductif ne voit que le métal.' },
 ]),
 L('c13c', 'L\'automate programmable', [
  { k: 'idea', e: '🤖', h: 'Le cerveau de la machine', p: 'L\'<b>automate</b> (API) lit ses <b>entrées</b> (boutons, capteurs), exécute son <b>programme</b>, puis commande ses <b>sorties</b> (contacteurs, voyants). Et il recommence en boucle, très vite.' },
  { k: 'key', h: 'La logique', f: 'ET = en série · OU = en parallèle · NON = contact fermé au repos', p: 'Exactement comme dans les schémas électriques que tu connais : deux contacts en série, il faut les deux ; en parallèle, un seul suffit.' },
  { k: 'idea', e: '🪜', h: 'Le langage Ladder', p: 'Le <b>Ladder</b> ressemble à un schéma de commande couché : des contacts à gauche, une bobine à droite. Si tu sais lire un auto-maintien, tu sais lire du Ladder !' },
  { k: 'lab', lab: 'plc', h: 'Programme ton premier automate', p: 'Dans le labo automate, écris en Ladder un marche/arrêt avec auto-maintien, puis teste-le sur la machine simulée.' },
 ]),
 L('c13d', 'Le Grafcet', [
  { k: 'idea', e: '🪜', h: 'Décrire étape par étape', p: 'Le <b>Grafcet</b> décrit un fonctionnement en <b>étapes</b> (des carrés, avec leurs actions) reliées par des <b>transitions</b> (des conditions). L\'étape de départ est un <b>double carré</b>.', svg: 'grafcet', ana: 'Une recette de cuisine : étape 1 « faire chauffer l\'eau », condition « l\'eau bout », étape 2 « mettre les pâtes ».' },
  { k: 'q', q: 'Dans un Grafcet, l\'étape initiale se dessine :', o: ['avec un double carré', 'avec un rond', 'en rouge', 'avec une flèche'], a: 0, e: 'Double carré = étape initiale.' },
 ]),
 L('c13e', 'Domotique et GTB', [
  { k: 'idea', e: '🏡', h: 'La domotique', p: 'Elle automatise la maison : <b>scénarios</b> (« je pars » éteint tout et ferme les volets), chauffage par zones, alertes sur le téléphone.' },
  { k: 'idea', e: '🏢', h: 'La GTB', p: 'La <b>gestion technique du bâtiment</b> fait la même chose en grand, dans les bureaux, écoles, hôpitaux : elle supervise chauffage, ventilation, éclairage et compteurs pour <b>réduire les consommations</b>.' },
  { k: 'q', q: 'Le but principal d\'une GTB est :', o: ['superviser et réduire les consommations', 'remplacer le tableau électrique', 'protéger contre la foudre', 'couper le courant la nuit'], a: 0, e: 'Supervision et efficacité énergétique.' },
 ]),
];

UNITS.c14 = [
 L('c14a', 'Le courant dans le corps', [
  { k: 'idea', e: '⚡', h: 'Ce que fait le courant', p: 'Le danger ne vient pas de la tension seule, mais du <b>courant qui traverse le corps</b>. Et il faut très peu de courant !', svg: 'body' },
  { k: 'key', h: 'Les seuils (alternatif 50 Hz)', f: '0,5 mA : je le sens · 10 mA : je ne peux plus lâcher · 30 mA : la respiration peut s\'arrêter · au-delà de 75 mA : le cœur peut s\'emballer', p: 'C\'est pour ça que les différentiels de protection des personnes sont réglés à <b>30 mA</b>.' },
  { k: 'idea', e: '📖', h: 'Deux mots', p: '<b>Électrisation</b> : le courant traverse le corps. <b>Électrocution</b> : électrisation <b>mortelle</b>.' },
  { k: 'q', q: 'À partir d\'environ 10 mA :', o: ['on ne peut plus lâcher', 'on ne sent rien', 'le cœur s\'arrête toujours', 'le différentiel 500 mA coupe'], a: 0, e: 'Contraction des muscles : la main se crispe sur le conducteur.' },
 ]),
 L('c14b', 'L\'habilitation', [
  { k: 'idea', e: '🪪', h: 'Un « permis » électrique', p: 'L\'<b>habilitation</b> est délivrée par l\'<b>employeur</b> après une formation (norme NF C 18-510). Elle dit ce que tu as le droit de faire. Elle se recycle en général tous les <b>3 ans</b>.', ana: 'Comme le permis de conduire : B pour la voiture, C pour le camion… Chaque symbole autorise des opérations précises.' },
  { k: 'key', h: 'Lire un symbole', f: 'B = basse tension · 1 = exécutant · 2 = chargé de travaux · C = consignation · R = dépannage · V = voisinage', p: 'Autres : <b>0</b> = travaux non électriques, <b>S</b> = remplacement simple, <b>E</b> = essais/mesures, <b>P</b> = photovoltaïque, <b>T</b> = sous tension, <b>H</b> = haute tension.' },
  { k: 'ex', h: 'Décode un symbole', d: 'Que veut dire <b>B2V</b> ?', st: ['<b>B</b> : en basse tension.', '<b>2</b> : chargé de travaux (il dirige les travaux).', '<b>V</b> : il peut travailler au voisinage de pièces sous tension.'] },
  { k: 'q', q: 'Un électricien qui fait du dépannage en BT a besoin de :', o: ['BR', 'B0', 'H0V', 'BP'], a: 0, e: 'R = chargé d\'intervention BT générale (dépannage).' },
 ]),
 L('c14c', 'La consignation', [
  { k: 'idea', e: '🔒', h: 'Rendre une installation sûre', p: 'Avant de travailler, on <b>consigne</b> : on met l\'installation dans un état où elle ne peut <b>pas</b> être remise sous tension par erreur.', ana: 'Comme cadenasser son vélo : tu le sécurises, et toi seul as la clé.' },
  { k: 'key', h: 'Les 5 étapes, dans l\'ordre', f: '1. Séparer · 2. Condamner · 3. Identifier · 4. Vérifier l\'absence de tension · 5. Mettre à la terre (si besoin)', p: '<b>Condamner</b> = cadenas + pancarte. <b>VAT</b> avec un VAT testé avant et après.' },
  { k: 'trap', h: 'L\'ordre compte', p: 'On ne vérifie jamais l\'absence de tension <b>avant</b> d\'avoir séparé et condamné : sinon quelqu\'un pourrait remettre le courant pendant que tu travailles.' },
  { k: 'diag', d: 'd6', h: 'Consigne en situation', p: 'Dans ce dépannage, il faudra mesurer sous tension, puis consigner dans le bon ordre avant d\'intervenir. Le jeu note ta méthode.' },
 ]),
 L('c14d', 'Les EPI et l\'accident', [
  { k: 'key', h: 'Les équipements de protection', f: 'Gants isolants · écran facial · vêtement non propagateur de flamme · outils isolés 1 000 V · tapis isolant · casque', p: 'Gants <b>classe 00</b> : jusqu\'à 500 V. <b>Classe 0</b> : jusqu\'à 1 000 V.' },
  { k: 'key', h: 'En cas d\'accident', f: 'Protéger → Alerter → Secourir', p: '<b>Protéger</b> : couper le courant <b>sans toucher la victime</b>. <b>Alerter</b> : 15, 18 ou 112. <b>Secourir</b> : massage cardiaque et défibrillateur si besoin.' },
  { k: 'trap', h: 'Le réflexe qui tue', p: 'Ne touche <b>jamais</b> une victime encore en contact avec le courant : tu serais électrisé à ton tour.' },
  { k: 'lab', lab: 'hab', h: 'Habilitation en situation', p: 'Dans le labo, réponds à 18 situations réelles : quel EPI, quel ordre, ai-je le droit ?' },
 ]),
];

UNITS.c15 = [
 L('c15a', 'La mise en service', [
  { k: 'idea', e: '✅', h: 'Avant de mettre sous tension', p: '<b>Hors tension</b> : examen visuel, serrage des bornes, repérage, continuité des terres, mesure d\'isolement, conformité au schéma.' },
  { k: 'idea', e: '⚡', h: 'Sous tension', p: 'On vérifie les tensions, l\'ordre des phases, on teste les différentiels, on fait les réglages (relais thermique, minuterie…), puis les <b>essais</b> avec le client.', ana: 'Comme le contrôle technique d\'une voiture : on vérifie tout avant de la rendre au client.' },
  { k: 'idea', e: '📄', h: 'Le Consuel', p: 'Pour un logement neuf ou une rénovation complète, l\'installateur fait une <b>attestation de conformité</b> visée par le <b>Consuel</b> avant la mise en service définitive.' },
  { k: 'lab', lab: 'mes', h: 'Fais une mise en service', p: 'Dans le labo, réalise les mesures dans le bon ordre et remplis le procès-verbal. Attention : jamais de mesure d\'isolement sous tension !' },
 ]),
 L('c15b', 'Les types de maintenance', [
  { k: 'key', h: 'Corrective : quand c\'est en panne', f: 'Palliative = provisoire · Curative = définitive', p: 'Palliatif : on remet en marche pour dépanner. Curatif : on répare pour de bon.' },
  { k: 'key', h: 'Préventive : avant la panne', f: 'Systématique · Conditionnelle · Prévisionnelle', p: '<b>Systématique</b> : selon un calendrier. <b>Conditionnelle</b> : quand une mesure dépasse un seuil. <b>Prévisionnelle</b> : selon l\'usure prévue.', ana: 'La voiture : vidange tous les 15 000 km (systématique), changer les plaquettes quand le voyant s\'allume (conditionnelle), réparer après la crevaison (corrective).' },
  { k: 'q', q: 'Changer un roulement parce que les vibrations dépassent un seuil, c\'est :', o: ['préventif conditionnel', 'correctif palliatif', 'préventif systématique', 'correctif curatif'], a: 0, e: 'Déclenché par une mesure → conditionnel.' },
 ]),
 L('c15c', 'La méthode de dépannage', [
  { k: 'key', h: 'Les étapes', f: 'Symptômes → hypothèses → mesures → localiser → réparer → vérifier', p: 'On commence par <b>questionner</b> l\'usager et constater, puis on suit le schéma.', ana: 'Comme un médecin : il écoute les symptômes, examine, fait des analyses, puis soigne.' },
  { k: 'idea', e: '✂️', h: 'La dichotomie', p: 'Pour trouver vite, on <b>coupe le circuit en deux</b> : on mesure au milieu. Si c\'est bon là, la panne est après ; sinon, avant. Et on recommence.', ana: 'Le jeu « plus ou moins » : tu devines un nombre entre 1 et 100 en coupant toujours en deux.' },
  { k: 'key', h: 'Pannes typiques', f: 'Différentiel → fuite · Disjoncteur instantané → court-circuit · Disjoncteur après un moment → surcharge', p: 'Moteur qui grogne : souvent <b>une phase manquante</b>.' },
  { k: 'diag', d: 'd8', h: 'Le moteur grogne', p: 'Applique la méthode : symptômes, mesures, consignation, diagnostic.' },
 ]),
];

UNITS.c16 = [
 L('c16a', 'Analyser le dossier', [
  { k: 'idea', e: '📂', h: 'Les documents du chantier', p: '<b>CCTP</b> (ce que veut le client, techniquement), plans, schémas, nomenclatures, notices, normes.' },
  { k: 'idea', e: '⚠️', h: 'Repérer les risques', p: 'Amiante, travail en hauteur, coactivité avec d\'autres métiers, réseaux enterrés (déclaration <b>DICT</b> et autorisation <b>AIPR</b>).' },
  { k: 'q', q: 'Avant de creuser près de réseaux enterrés, il faut :', o: ['une DICT et du personnel AIPR', 'un Consuel', 'un différentiel type B', 'rien de spécial'], a: 0, e: 'DICT = déclaration d\'intention de commencement de travaux ; AIPR = autorisation d\'intervention à proximité des réseaux.' },
 ]),
 L('c16b', 'Le bilan de puissance', [
  { k: 'idea', e: '🧮', h: 'Tout ne marche pas à fond en même temps', p: 'On n\'additionne pas simplement toutes les puissances : un appareil ne tourne pas toujours à fond (<b>Ku</b>), et tout ne fonctionne pas en même temps (<b>Ks</b>).', ana: 'Une soirée : tu invites 20 personnes, mais elles ne sont jamais toutes dans la cuisine en même temps. Pas besoin d\'une cuisine pour 20.' },
  { k: 'key', h: 'La formule', f: 'P = Σ (P installée × Ku) × Ks', p: 'Le résultat sert à choisir l\'abonnement, le transformateur, les sections de câble.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Atelier : 3 machines de <b>4 kW</b>, Ku = <b>0,75</b>, Ks = <b>0,8</b>.', st: ['Puissance utilisée par machine : 4 × 0,75 = 3 kW', 'Pour les 3 : 3 × 3 = 9 kW', 'Avec la simultanéité : 9 × 0,8 = <b>7,2 kW</b>'] },
  { k: 'n', q: '2 radiateurs de <b>2 kW</b>, Ku = 1, Ks = <b>0,5</b>. Puissance d\'utilisation ?', a: 2, u: 'kW', e: '(2 + 2) × 1 × 0,5 = <b>2 kW</b>.' },
 ]),
 L('c16c', 'La chute de tension', [
  { k: 'idea', e: '📉', h: 'La tension baisse le long du câble', p: 'Un câble long a une résistance : une partie de la tension se perd en route. L\'appareil au bout reçoit un peu moins de 230 V.', ana: 'Comme un tuyau d\'arrosage très long : la pression au bout est plus faible qu\'au robinet.' },
  { k: 'key', h: 'La formule', f: 'ΔU = b × ρ × L × I ÷ S', p: 'b = 2 en monophasé (aller + retour), b = 1 en triphasé. Puis ΔU% = ΔU ÷ U × 100.<br>Limites : <b>3 %</b> pour l\'éclairage, <b>5 %</b> pour les autres usages (depuis le réseau public BT).' },
  { k: 'ex', h: 'Exemple guidé', d: 'Mono 230 V, <b>L = 30 m</b>, <b>I = 16 A</b>, <b>S = 2,5 mm²</b>, ρ = 0,023.', st: ['ΔU = 2 × 0,023 × 30 × 16 ÷ 2,5', 'ΔU = 22,08 ÷ 2,5 ≈ <b>8,8 V</b>', 'ΔU% = 8,8 ÷ 230 × 100 ≈ <b>3,8 %</b> : OK pour des prises (< 5 %), trop pour de l\'éclairage (> 3 %).'] },
  { k: 'q', q: 'Si la chute de tension est trop forte, on :', o: ['augmente la section du câble', 'diminue la section', 'change de différentiel', 'rallonge le câble'], a: 0, e: 'S plus grande → résistance plus faible → moins de chute.' },
 ]),
 L('c16d', 'Organiser et communiquer', [
  { k: 'idea', e: '🗓️', h: 'Organiser le chantier', p: 'Liste du matériel, outillage, EPI, habilitations, <b>planning</b> (diagramme de Gantt), <b>devis</b> (quantités × prix, main-d\'œuvre, HT, TVA, TTC), tri des déchets (DEEE).' },
  { k: 'idea', e: '🗣️', h: 'Communiquer', p: 'Avec le <b>client</b> : des mots simples, expliquer, conseiller, faire signer le PV de réception. Entre <b>pros</b> : compte rendu, fiche d\'intervention, plans à jour.' },
  { k: 'trap', h: 'Le jour de l\'E2', p: '<b>Justifie chaque choix</b> (norme, calcul, document). Le correcteur note la démarche autant que le résultat.' },
  { k: 'q', q: 'Un diagramme de Gantt sert à :', o: ['planifier les tâches dans le temps', 'calculer une section', 'dessiner un schéma', 'mesurer la terre'], a: 0, e: 'C\'est l\'outil de planning.' },
 ]),
];
