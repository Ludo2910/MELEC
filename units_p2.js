// ==== MICRO-LEÇONS : pôle 2 « Chaîne d'énergie » — avec schémas et mini-jeu de câblage intégrés ====
// Écrans en plus : sch (schéma normalisé d'un montage), demo (voir le montage fonctionner), wire (le câbler soi-même), diag (le dépanner)
SV.chain = `<svg viewBox="0 0 320 110" class="ill"><g class="t"><text x="30" y="30" text-anchor="middle">🏭</text><text x="100" y="30" text-anchor="middle">🗼</text><text x="170" y="30" text-anchor="middle">⚡</text><text x="240" y="30" text-anchor="middle">🏘️</text><text x="300" y="30" text-anchor="middle">🏠</text></g>
 <path d="M45 50 H85 M115 50 H155 M185 50 H225 M255 50 H290" class="st"/><text x="30" y="72" text-anchor="middle" class="s">centrale</text><text x="100" y="72" text-anchor="middle" class="s">400 kV</text><text x="100" y="86" text-anchor="middle" class="s">transport</text><text x="170" y="72" text-anchor="middle" class="s">20 kV</text><text x="170" y="86" text-anchor="middle" class="s">distribution</text><text x="240" y="72" text-anchor="middle" class="s">poste</text><text x="240" y="86" text-anchor="middle" class="s">HTA/BT</text><text x="300" y="72" text-anchor="middle" class="s">230/400 V</text></svg>`;
SV.board = `<svg viewBox="0 0 320 150" class="ill"><rect x="10" y="10" width="300" height="130" rx="10" class="f3 st"/><rect x="22" y="30" width="40" height="70" rx="5" class="f2 st"/><text x="42" y="62" text-anchor="middle" class="t">AGCP</text><text x="42" y="76" text-anchor="middle" class="s">500 mA</text>
 <rect x="78" y="30" width="34" height="70" rx="5" class="st" style="fill:#5aa9ff33"/><text x="95" y="62" text-anchor="middle" class="t">ID</text><text x="95" y="76" text-anchor="middle" class="s">30 mA</text>
 ${[0, 1, 2, 3].map(k => `<rect x="${120 + k * 22}" y="30" width="18" height="70" rx="4" class="st f2"/>`).join('')}<text x="163" y="118" text-anchor="middle" class="s">disjoncteurs (1 par circuit)</text>
 <rect x="215" y="30" width="34" height="70" rx="5" class="st" style="fill:#5aa9ff33"/><text x="232" y="62" text-anchor="middle" class="t">ID</text><text x="232" y="76" text-anchor="middle" class="s">30 mA</text>${[0, 1].map(k => `<rect x="${257 + k * 22}" y="30" width="18" height="70" rx="4" class="st f2"/>`).join('')}</svg>`;
SV.slt = `<svg viewBox="0 0 320 120" class="ill"><text x="160" y="20" text-anchor="middle" class="t">T T</text><text x="120" y="45" text-anchor="middle" class="s">1re lettre :</text><text x="120" y="60" text-anchor="middle" class="s">le NEUTRE du transfo</text><text x="210" y="45" text-anchor="middle" class="s">2e lettre :</text><text x="210" y="60" text-anchor="middle" class="s">les MASSES</text><path d="M152 26 L125 36 M168 26 L205 36" class="st"/><text x="160" y="92" text-anchor="middle" class="s">T = Terre · N = Neutre · I = Isolé</text></svg>`;
SV.dd = `<svg viewBox="0 0 320 130" class="ill"><path d="M20 40 H300 M20 90 H300" class="w"/><text x="12" y="44" text-anchor="end" class="s">L</text><text x="12" y="94" text-anchor="end" class="s">N</text><rect x="120" y="25" width="80" height="80" rx="10" class="f2 st"/><text x="160" y="62" text-anchor="middle" class="t">compare</text><text x="160" y="78" text-anchor="middle" class="t">aller ⇄ retour</text><text x="60" y="30" text-anchor="middle" class="s">10 A →</text><text x="60" y="84" text-anchor="middle" class="s">← 10 A</text><text x="160" y="124" text-anchor="middle" class="s">différence = fuite → il coupe</text></svg>`;
SV.vol = `<svg viewBox="0 0 320 140" class="ill"><rect x="20" y="70" width="80" height="50" rx="6" class="f2 st"/><text x="60" y="100" text-anchor="middle" class="t">vol. 0</text><rect x="20" y="20" width="80" height="50" class="st" style="fill:#5aa9ff22"/><text x="60" y="48" text-anchor="middle" class="t">vol. 1</text><text x="60" y="62" text-anchor="middle" class="s">jusqu'à 2,25 m</text>
 <rect x="100" y="20" width="60" height="100" class="st" style="fill:#3ccf8e22"/><text x="130" y="68" text-anchor="middle" class="t">vol. 2</text><text x="130" y="84" text-anchor="middle" class="s">60 cm</text><text x="235" y="68" text-anchor="middle" class="t">hors volume</text><text x="235" y="84" text-anchor="middle" class="s">prises OK (30 mA)</text><path d="M20 120 H300" class="st"/></svg>`;
SV.km = `<svg viewBox="0 0 320 150" class="ill"><rect x="90" y="15" width="140" height="120" rx="12" class="f3 st"/><text x="160" y="35" text-anchor="middle" class="t">KM</text>
 <rect x="105" y="55" width="22" height="34" class="f2 st"/><text x="116" y="104" text-anchor="middle" class="s">A1-A2</text><text x="116" y="118" text-anchor="middle" class="s">bobine</text>
 <g class="st">${[0, 1, 2].map(k => `<path d="M${145 + k * 14} 50 V62 L${152 + k * 14} 76 M${145 + k * 14} 80 V92"/>`).join('')}</g><text x="166" y="112" text-anchor="middle" class="s">1-2 · 3-4 · 5-6</text><text x="166" y="126" text-anchor="middle" class="s">puissance</text>
 <path d="M205 50 V62 L212 76 M205 80 V92" class="st"/><text x="210" y="108" text-anchor="middle" class="s">13-14</text><text x="40" y="70" text-anchor="middle" class="s">commande</text><text x="40" y="84" text-anchor="middle" class="s">(petit courant)</text><text x="280" y="70" text-anchor="middle" class="s">moteur</text><text x="280" y="84" text-anchor="middle" class="s">(gros courant)</text></svg>`;
SV.am = `<svg viewBox="0 0 320 150" class="ill"><path d="M40 20 V45 M40 75 V95 M40 125 V140 M40 95 H110 V75 M110 45 V20 H40" class="w"/><path d="M40 45 L52 62 M40 62 V75" class="st"/><text x="20" y="64" class="s">S1</text><text x="60" y="58" class="s">arrêt (NF)</text>
 <path d="M40 95 V105 L52 112 M40 118 V125" class="st"/><text x="20" y="116" class="s">S2</text><text x="58" y="122" class="s">marche</text><path d="M110 45 V55 L122 62 M110 68 V75" class="st"/><text x="128" y="64" class="s act">KM 13-14 : l'auto-maintien</text><text x="150" y="100" class="s">en parallèle de la marche :</text><text x="150" y="114" class="s">quand on relâche S2,</text><text x="150" y="128" class="s">KM reste alimenté par lui-même</text></svg>`;

UNITS.c5 = [
 L('c5a', 'Le voyage de l\'électricité', [
  { k: 'idea', e: '🏭', h: 'De la centrale à la prise', p: 'L\'électricité est produite dans une centrale, puis transportée très loin. Pour perdre le moins d\'énergie en route, on la transporte en <b>très haute tension</b>, puis on baisse la tension par étapes jusqu\'à la maison.', svg: 'chain' },
  { k: 'idea', e: '🧑‍🔧', h: 'Qui s\'occupe de quoi ?', p: '<b>RTE</b> gère le transport (400 000 V, 225 000 V).<br><b>Enedis</b> (ou une régie locale) gère la distribution (souvent 20 000 V), jusqu\'aux postes de quartier.<br>Le <b>poste HTA/BT</b> sort enfin du <b>230/400 V</b>.' },
  { k: 'q', q: 'Pourquoi transporte-t-on l\'électricité en très haute tension ?', o: ['Pour limiter les pertes en ligne', 'Pour qu\'elle aille plus vite', 'Parce que c\'est moins dangereux', 'Pour changer la fréquence'], a: 0, e: 'À puissance égale, plus la tension est haute, plus le courant est faible : les câbles chauffent moins (effet Joule).' },
 ]),
 L('c5b', 'Les domaines de tension', [
  { k: 'idea', e: '📊', h: 'Des noms pour chaque niveau', p: 'Selon la tension, on parle de TBT, BT ou HT. Ces noms sont importants : ils décident des règles de sécurité et de l\'habilitation.' },
  { k: 'key', h: 'En alternatif', f: 'TBT ≤ 50 V · BTA 50 à 500 V · BTB 500 à 1 000 V · HTA 1 à 50 kV · HTB > 50 kV', p: 'Une maison en 230/400 V est donc en <b>BTA</b>. Une sonnette en 12 V est en <b>TBT</b>.' },
  { k: 'trap', h: 'En continu, c\'est différent', p: 'En courant continu, la TBT va jusqu\'à <b>120 V</b>, la BTA jusqu\'à <b>750 V</b>. Utile pour le photovoltaïque, où les panneaux produisent du continu.' },
  { k: 'q', q: 'Une installation 230/400 V est dans le domaine :', o: ['BTA', 'TBT', 'BTB', 'HTA'], a: 0, e: 'BTA = de 50 à 500 V en alternatif.' },
  { k: 'q', q: 'Le réseau de distribution à 20 kV, c\'est :', o: ['HTA', 'HTB', 'BTB', 'TBT'], a: 0, e: 'HTA = de 1 à 50 kV.' },
 ]),
 L('c5c', 'Le branchement d\'une maison', [
  { k: 'idea', e: '📦', h: 'Le coffret et le compteur', p: 'En limite de propriété, un <b>coffret de coupure</b> fait la frontière avec le réseau public. Puis vient le <b>compteur communicant (Linky)</b> : il mesure l\'énergie et gère les heures creuses.' },
  { k: 'idea', e: '🔴', h: 'L\'AGCP : l\'interrupteur général', p: 'L\'<b>AGCP</b> (disjoncteur de branchement) coupe toute la maison. Il est réglé selon la <b>puissance souscrite</b> (6, 9, 12 kVA…) et il est différentiel <b>500 mA</b>.' },
  { k: 'idea', e: '🗄️', h: 'La GTL', p: 'La <b>gaine technique logement</b> regroupe au même endroit le tableau électrique, le tableau de communication (box, réseau) et souvent le compteur.' },
  { k: 'q', q: 'L\'AGCP d\'une maison est un différentiel de :', o: ['500 mA', '30 mA', '10 mA', '1 A'], a: 0, e: '500 mA en tête d\'installation. Les 30 mA sont dans le tableau, pour protéger les personnes.' },
 ]),
 L('c5d', 'Le tableau de répartition', [
  { k: 'idea', e: '🗂️', h: 'Comment est rangé un tableau', p: 'Après l\'AGCP viennent des <b>interrupteurs différentiels 30 mA</b> (ID). Chaque ID alimente une rangée de <b>disjoncteurs</b> : un disjoncteur par circuit (éclairage, prises, four…).', svg: 'board' },
  { k: 'key', h: 'Les règles de base', f: 'Au moins 2 ID 30 mA · 1 disjoncteur par circuit', p: 'Avec deux ID, si un circuit fuit, seule une partie de la maison est coupée.' },
  { k: 'sch', lv: 'w7', h: 'Le schéma d\'un mini-tableau', p: 'Voici le schéma normalisé : un ID 30 mA qui alimente un disjoncteur 16 A (éclairage) et un disjoncteur 20 A (prise). Repère l\'ordre : <b>source → ID → disjoncteurs → circuits</b>.' },
  { k: 'demo', lv: 'w7', h: 'Regarde-le fonctionner', p: 'Le montage est déjà câblé. Mets sous tension et observe : le courant passe d\'abord par l\'ID, puis se répartit vers les disjoncteurs.' },
  { k: 'wire', lv: 'w7', h: 'À toi de câbler ce tableau !', p: 'Dans le mini-jeu, relie la source à l\'ID, puis l\'ID aux deux disjoncteurs, puis chaque disjoncteur à son circuit. N\'oublie pas le vert-jaune.' },
  { k: 'q', q: 'Sous un interrupteur différentiel, on trouve :', o: ['des disjoncteurs divisionnaires', 'le compteur', 'l\'AGCP', 'rien'], a: 0, e: 'L\'ID ne protège pas des surintensités : il faut des disjoncteurs derrière lui.' },
 ]),
];

UNITS.c6 = [
 L('c6a', 'Deux lettres pour un schéma', [
  { k: 'idea', e: '🔤', h: 'Le schéma de liaison à la terre (SLT)', p: 'Il dit comment sont reliés à la terre deux choses : le <b>neutre du transformateur</b> (1re lettre) et les <b>masses</b> de l\'installation (2e lettre). Une masse, c\'est une partie métallique qu\'on peut toucher : la carcasse d\'un four, d\'un lave-linge…', svg: 'slt' },
  { k: 'key', h: 'Les lettres', f: 'T = Terre · I = Isolé · N = Neutre', p: 'Trois schémas existent : <b>TT</b>, <b>TN</b> et <b>IT</b>.' },
  { k: 'q', q: 'Dans « TN », la 2e lettre N veut dire :', o: ['les masses sont reliées au neutre', 'le neutre est isolé', 'il n\'y a pas de terre', 'le neutre est coupé'], a: 0, e: '2e lettre = les masses. N = reliées au neutre.' },
 ]),
 L('c6b', 'Le TT : celui des maisons', [
  { k: 'idea', e: '🏠', h: 'Neutre à la terre, masses à la terre', p: 'En TT, le neutre est relié à la terre au transformateur, et les masses de la maison à <b>sa propre prise de terre</b> (le piquet).' },
  { k: 'idea', e: '🐢', h: 'Le problème : un courant de défaut faible', p: 'Si un fil touche une carcasse, le courant de fuite passe par la terre. Il est <b>trop faible</b> pour faire sauter un disjoncteur. C\'est donc le <b>différentiel</b> qui doit couper.' },
  { k: 'key', h: 'La condition à retenir', f: 'R A × I Δn ≤ 50 V', p: '50 V en local sec, <b>25 V</b> en local mouillé. Moyen mnémo : <b>TT = Toujours un différenTiel</b>.' },
  { k: 'q', q: 'En TT, qui coupe en cas de défaut d\'isolement ?', o: ['le dispositif différentiel', 'le fusible', 'le compteur', 'personne'], a: 0, e: 'Le courant de défaut est trop faible pour les disjoncteurs : le différentiel le détecte.' },
 ]),
 L('c6c', 'TN et IT : l\'industrie et les hôpitaux', [
  { k: 'idea', e: '🏭', h: 'Le TN', p: 'Les masses sont reliées au <b>neutre</b>. Un défaut devient un vrai <b>court-circuit</b> : ce sont les disjoncteurs ou les fusibles qui coupent. On le trouve dans l\'industrie qui a son propre transformateur.' },
  { k: 'idea', e: '🔀', h: 'TN-C et TN-S', p: '<b>TN-C</b> : neutre et terre dans le même fil (PEN). <b>TN-S</b> : neutre et terre séparés. Pas de différentiel possible en aval d\'un TN-C.' },
  { k: 'idea', e: '🏥', h: 'L\'IT : ne jamais couper', p: 'Neutre <b>isolé</b>. Au <b>premier défaut</b>, rien ne coupe : un contrôleur (CPI) sonne l\'alarme et on cherche la panne. Utilisé là où une coupure serait grave : bloc opératoire, process industriel.' },
  { k: 'q', q: 'Quel schéma permet de continuer à fonctionner au premier défaut ?', o: ['IT', 'TT', 'TN-C', 'TN-S'], a: 0, e: 'IT = l\'Installation Tient au 1er défaut.' },
  { k: 'q', q: 'En TN, un défaut d\'isolement provoque :', o: ['un court-circuit qui fait couper la protection', 'rien du tout', 'une alarme seulement', 'une baisse de tension'], a: 0, e: 'Masse reliée au neutre → défaut = court-circuit phase-neutre.' },
 ]),
];

UNITS.c7 = [
 L('c7a', 'Contre quoi on protège', [
  { k: 'idea', e: '🌡️', h: 'La surcharge', p: 'Un courant <b>un peu trop fort, pendant longtemps</b> : trop d\'appareils sur une multiprise. Le câble chauffe doucement… jusqu\'à l\'incendie.' },
  { k: 'idea', e: '💥', h: 'Le court-circuit', p: 'La phase touche directement le neutre : le courant devient <b>énorme d\'un coup</b>. Il faut couper en quelques millisecondes.' },
  { k: 'idea', e: '✋', h: 'Les contacts', p: '<b>Contact direct</b> : toucher un fil sous tension. <b>Contact indirect</b> : toucher une carcasse métallique mise sous tension par un défaut. Les deux peuvent électrocuter.' },
  { k: 'q', q: 'Toucher la carcasse d\'un lave-linge en défaut, c\'est un :', o: ['contact indirect', 'contact direct', 'court-circuit', 'surcharge'], a: 0, e: 'La carcasse n\'est pas normalement sous tension : c\'est un contact indirect.' },
 ]),
 L('c7b', 'Le disjoncteur', [
  { k: 'idea', e: '🔘', h: 'Deux protections dans un seul appareil', p: 'Le disjoncteur « magnéto-thermique » contient :<br>• un <b>bilame</b> (partie thermique) qui chauffe et coupe en cas de <b>surcharge</b> ;<br>• une <b>bobine</b> (partie magnétique) qui coupe instantanément en cas de <b>court-circuit</b>.' },
  { k: 'key', h: 'Les courbes', f: 'B : 3 à 5 In · C : 5 à 10 In · D : 10 à 20 In', p: 'La courbe dit à partir de quel courant la partie magnétique coupe. <b>C</b> = usage normal (maison). <b>D</b> = gros appels de courant (moteurs, transformateurs).' },
  { k: 'idea', e: '🛡️', h: 'Le pouvoir de coupure', p: 'Le <b>PdC</b> est le plus gros courant que le disjoncteur peut couper sans exploser. Il doit être <b>supérieur</b> au courant de court-circuit possible à cet endroit.' },
  { k: 'q', q: 'Pour protéger un circuit de moteur avec un fort courant de démarrage, on choisit plutôt une courbe :', o: ['D', 'B', 'C', 'A'], a: 0, e: 'Courbe D : le magnétique ne coupe qu\'à 10-20 In, le démarrage ne le fait pas sauter.' },
 ]),
 L('c7c', 'Les fusibles', [
  { k: 'idea', e: '🧯', h: 'Un fil qui fond exprès', p: 'Le fusible contient un fil calibré qui <b>fond</b> si le courant est trop fort. Simple et fiable, mais il faut le <b>remplacer</b> après.' },
  { k: 'key', h: 'Les deux types', f: 'gG = usage général · aM = accompagnement moteur', p: '<b>gG</b> : protège contre surcharges et courts-circuits.<br><b>aM</b> : seulement les courts-circuits. Il laisse passer le démarrage du moteur, et c\'est le <b>relais thermique</b> qui gère la surcharge.' },
  { k: 'q', q: 'Un fusible aM est toujours associé à :', o: ['un relais thermique', 'un différentiel 30 mA', 'un parafoudre', 'un télérupteur'], a: 0, e: 'aM ne protège pas des surcharges : le relais thermique s\'en charge.' },
 ]),
 L('c7d', 'Le différentiel', [
  { k: 'idea', e: '⚖️', h: 'Il compare l\'aller et le retour', p: 'Normalement, tout le courant qui part par la phase revient par le neutre. Si une partie manque, c\'est qu\'elle <b>fuit</b> (par la terre… ou par une personne). Le différentiel coupe.', svg: 'dd' },
  { k: 'key', h: 'À retenir', f: '30 mA = protection des personnes', p: 'Au-delà de 30 mA, un courant qui traverse le corps devient dangereux. C\'est pour ça que tous les circuits d\'une maison sont sous 30 mA.' },
  { k: 'idea', e: '🔀', h: 'ID ou disjoncteur différentiel ?', p: '<b>Interrupteur différentiel (ID)</b> : protège les personnes, <b>pas les câbles</b>. Il faut des disjoncteurs après lui.<br><b>Disjoncteur différentiel</b> : fait les deux en un.' },
  { k: 'diag', d: 'd5', h: 'Dépannage : plus d\'éclairage', p: 'Dans une maison, l\'éclairage ne marche plus. Avec le multimètre, trouve ce qui ne va pas dans le tableau.' },
  { k: 'q', q: 'Un interrupteur différentiel protège :', o: ['les personnes contre les fuites', 'les câbles contre les surcharges', 'contre la foudre', 'contre les courts-circuits'], a: 0, e: 'Il ne détecte que les fuites : les surintensités, c\'est le rôle des disjoncteurs.' },
 ]),
 L('c7e', 'Les types de différentiels et le parafoudre', [
  { k: 'key', h: 'Les types', f: 'AC · A · F · B', p: '<b>AC</b> : circuits classiques. <b>A</b> : plaque de cuisson, lave-linge. <b>F</b> : appareils à variateur (pompe à chaleur…). <b>B</b> : bornes de recharge, variateurs triphasés.<br>Chaque type détecte plus de formes de fuites que le précédent.' },
  { k: 'idea', e: '🌩️', h: 'Le parafoudre', p: 'Il envoie à la terre les <b>surtensions</b> (foudre, manœuvres sur le réseau) avant qu\'elles n\'abîment les appareils.' },
  { k: 'idea', e: '🔥', h: 'Le détecteur d\'arc (DDA)', p: 'Il repère les petits arcs électriques d\'une connexion desserrée ou d\'un câble abîmé, <b>avant</b> l\'incendie.' },
  { k: 'trap', h: 'La sélectivité', p: 'En cas de défaut, seul l\'appareil <b>juste au-dessus</b> doit couper, pas le général. Sinon toute la maison est dans le noir pour une seule prise.' },
  { k: 'q', q: 'Pour une borne de recharge de voiture, il faut un différentiel de type :', o: ['B (ou A + détection du continu dans la borne)', 'AC', 'aucun', 'D'], a: 0, e: 'Les bornes peuvent créer des fuites en courant continu : type B, ou type A si la borne intègre la détection 6 mA DC.' },
 ]),
];

UNITS.c8 = [
 L('c8a', 'La norme et les couleurs des fils', [
  { k: 'idea', e: '📘', h: 'La NF C 15-100', p: 'C\'est la norme des installations électriques en France. Elle a été entièrement révisée en <b>août 2024</b> : elle est devenue une série de normes (la partie 10 concerne les logements). Elle s\'applique obligatoirement aux installations neuves depuis le <b>1er septembre 2025</b>.' },
  { k: 'key', h: 'Les couleurs', f: 'vert-jaune = terre (PE) · bleu = neutre · autres = phase', p: 'La phase peut être marron, noire, rouge… Mais le vert-jaune est <b>réservé</b> à la terre et le bleu au neutre.' },
  { k: 'trap', h: 'Jamais d\'exception', p: 'On n\'utilise <b>jamais</b> un fil vert-jaune pour autre chose que la terre, même pour dépanner.' },
  { k: 'q', q: 'Le fil bleu est :', o: ['le neutre', 'la phase', 'la terre', 'un retour de lampe'], a: 0, e: 'Bleu = neutre.' },
 ]),
 L('c8b', 'Le circuit d\'éclairage', [
  { k: 'key', h: 'Les règles', f: '1,5 mm² · disjoncteur 16 A (ou 10 A) · 8 points lumineux maxi', p: 'Au moins 2 circuits d\'éclairage dans un logement de plus de 35 m².' },
  { k: 'idea', e: '💡', h: 'Le simple allumage', p: 'Le montage le plus simple : la <b>phase</b> passe par l\'interrupteur avant d\'aller à la lampe. Le <b>neutre</b> va directement à la lampe.' },
  { k: 'trap', h: 'Pourquoi couper la phase ?', p: 'Si on coupait le neutre, la douille resterait sous tension lampe éteinte : danger pour celui qui change l\'ampoule.' },
  { k: 'sch', lv: 'w1', h: 'Le schéma du simple allumage', p: 'Suis le trait de la phase : source → interrupteur S1 → lampe. Le neutre revient directement.' },
  { k: 'demo', lv: 'w1', h: 'Regarde-le fonctionner', p: 'Mets sous tension, puis appuie sur l\'interrupteur : observe les fils qui s\'allument.' },
  { k: 'wire', lv: 'w1', h: 'À toi de câbler !', p: 'Ton premier montage dans le mini-jeu. Phase vers l\'interrupteur, retour vers la lampe, neutre direct, et la terre.' },
 ]),
 L('c8c', 'Les circuits de prises', [
  { k: 'key', h: 'Combien de prises par circuit ?', f: '1,5 mm² + 16 A → 8 prises · 2,5 mm² + 20 A → 12 prises', p: 'Dans la cuisine : un circuit dédié en 2,5 mm² / 20 A, <b>6 prises</b> maximum.' },
  { k: 'idea', e: '🔗', h: 'Le repiquage', p: 'Les prises d\'un même circuit sont en <b>parallèle</b> : on « repique » de la première prise vers la deuxième (phase, neutre et terre).' },
  { k: 'sch', lv: 'w2', h: 'Le schéma de deux prises', p: 'Les deux prises sont côte à côte sur les mêmes fils : chacune reçoit 230 V.' },
  { k: 'wire', lv: 'w2', h: 'À toi de câbler !', p: 'Câble la première prise depuis la source, puis repique vers la deuxième. La terre va à chaque prise.' },
  { k: 'q', q: 'Un circuit de 10 prises dans le salon doit être en :', o: ['2,5 mm² protégé par 20 A', '1,5 mm² protégé par 16 A', '1,5 mm² protégé par 20 A', '6 mm² protégé par 32 A'], a: 0, e: 'Plus de 8 prises → 2,5 mm² / 20 A (jusqu\'à 12).' },
 ]),
 L('c8d', 'Les circuits spécialisés', [
  { k: 'idea', e: '🍳', h: 'Un circuit rien que pour lui', p: 'Les gros appareils ont <b>leur propre circuit</b> : lave-linge, lave-vaisselle, four, chauffe-eau… en <b>2,5 mm² / 20 A</b>. La plaque de cuisson : <b>6 mm² / 32 A</b>.' },
  { k: 'key', h: 'Différentiel adapté', f: 'Plaque + lave-linge → sous un ID de type A', p: 'Les appareils à variateur (pompe à chaleur…) : type F recommandé.' },
  { k: 'sch', lv: 'w17', h: 'Le tableau complet d\'un logement', p: 'AGCP, puis deux ID 30 mA, puis les disjoncteurs. Repère la plaque de cuisson et le lave-linge : ils sont sous l\'ID de type A.' },
  { k: 'wire', lv: 'w17', h: 'Défi : le tableau complet', p: 'Un niveau difficile, mais tu as toutes les clés. Prends ton temps.' },
  { k: 'q', q: 'Une plaque de cuisson monophasée se câble en :', o: ['6 mm², disjoncteur 32 A', '2,5 mm², disjoncteur 20 A', '1,5 mm², disjoncteur 16 A', '10 mm², disjoncteur 50 A'], a: 0, e: 'Plaque de cuisson mono = 6 mm² / 32 A.' },
 ]),
 L('c8e', 'La salle de bain', [
  { k: 'idea', e: '🛁', h: 'Eau + électricité = danger', p: 'Le corps mouillé conduit beaucoup mieux le courant. La norme découpe donc la salle de bain en <b>volumes</b>, avec des règles de plus en plus strictes près de l\'eau.', svg: 'vol' },
  { k: 'key', h: 'Les volumes', f: 'Vol. 0 : dans la baignoire · Vol. 1 : au-dessus, jusqu\'à 2,25 m · Vol. 2 : 60 cm autour', p: 'Volumes 0 et 1 : seulement du <b>12 V TBTS</b> (sauf quelques appareils sous conditions). Hors volume : prises autorisées, sous 30 mA.' },
  { k: 'idea', e: '🔗', h: 'La liaison équipotentielle', p: 'La <b>LES</b> relie les tuyaux métalliques et les éléments conducteurs à la terre : tout reste au même potentiel, pas de différence de tension dangereuse.' },
  { k: 'q', q: 'Une prise de courant classique est interdite :', o: ['dans les volumes 0 et 1', 'hors volume', 'dans toute la salle de bain', 'nulle part'], a: 0, e: 'Volumes 0 et 1 : interdit. Hors volume : autorisé avec 30 mA.' },
 ]),
];

UNITS.c9 = [
 L('c9a', 'Lire un schéma', [
  { k: 'idea', e: '🗺️', h: 'Trois types de schéma', p: '<b>Architectural</b> : où sont les appareils sur le plan de la maison.<br><b>Unifilaire</b> : un seul trait par câble, avec des petites barres pour le nombre de fils. Parfait pour un tableau.<br><b>Développé</b> : chaque fil est dessiné. On sépare la <b>puissance</b> et la <b>commande</b>.' },
  { k: 'key', h: 'Les lettres des appareils', f: 'Q sectionneur · KM contacteur · F protection · S bouton · H voyant · M moteur', p: 'Ce sont les repères normalisés que tu retrouves dans tous les schémas du mini-jeu.' },
  { k: 'q', q: 'Sur un schéma, « KM1 » désigne :', o: ['un contacteur', 'un moteur', 'un bouton', 'un fusible'], a: 0, e: 'KM = contacteur.' },
  { k: 'q', q: 'Sur un schéma, « H2 » désigne :', o: ['un voyant', 'un sectionneur', 'un relais thermique', 'une prise'], a: 0, e: 'H = signalisation (voyant, sirène).' },
 ]),
 L('c9b', 'Double allumage et va-et-vient', [
  { k: 'idea', e: '💡💡', h: 'Le double allumage', p: 'Un interrupteur <b>double</b> commande <b>deux lampes séparément</b> (par exemple le plafonnier et l\'applique).' },
  { k: 'idea', e: '↔️', h: 'Le va-et-vient', p: 'Une lampe commandée depuis <b>deux endroits</b> : en haut et en bas de l\'escalier. On utilise deux interrupteurs « va-et-vient », reliés par deux fils appelés <b>navettes</b>.' },
  { k: 'sch', lv: 'w4', h: 'Le schéma du va-et-vient', p: 'La phase arrive sur le commun du 1er interrupteur. Les deux navettes relient les deux interrupteurs. Le commun du 2e part vers la lampe.' },
  { k: 'demo', lv: 'w4', h: 'Regarde-le fonctionner', p: 'Bascule un interrupteur, puis l\'autre : la lampe change d\'état à chaque fois, quel que soit l\'interrupteur.' },
  { k: 'wire', lv: 'w4', h: 'À toi de câbler le va-et-vient !', p: 'Le grand classique de l\'examen. Attention à bien repérer le commun de chaque interrupteur.' },
  { k: 'q', q: 'Les deux fils entre deux va-et-vient s\'appellent :', o: ['les navettes', 'les retours', 'les communs', 'les shunts'], a: 0, e: 'Navettes = les deux fils qui relient les deux interrupteurs va-et-vient.' },
 ]),
 L('c9c', 'Télérupteur et minuterie', [
  { k: 'idea', e: '🔘', h: 'Le télérupteur', p: 'Pour <b>3 points de commande ou plus</b>, on utilise des <b>boutons-poussoirs</b> et un télérupteur. Chaque appui change l\'état : allumé → éteint → allumé…' },
  { k: 'idea', e: '⏲️', h: 'La minuterie', p: 'Dans un escalier ou des parties communes : un appui allume pour une <b>durée réglée</b>, puis tout s\'éteint seul.' },
  { k: 'sch', lv: 'w5', h: 'Le schéma du télérupteur', p: 'Les boutons sont en <b>parallèle</b> et commandent la bobine du télérupteur. Le contact du télérupteur commande la lampe.' },
  { k: 'demo', lv: 'w5', h: 'Regarde-le fonctionner', p: 'Appuie sur un bouton : la lampe s\'allume. Appuie sur un autre : elle s\'éteint.' },
  { k: 'wire', lv: 'w5', h: 'À toi de câbler le télérupteur !', p: 'Trois boutons en parallèle vers la bobine, puis le contact vers la lampe.' },
  { k: 'q', q: 'Pour commander une lampe depuis 4 endroits, le plus simple est :', o: ['un télérupteur avec 4 boutons-poussoirs', '4 interrupteurs simples', '2 va-et-vient', 'un interrupteur double'], a: 0, e: 'À partir de 3 points de commande, on passe au télérupteur.' },
 ]),
 L('c9d', 'Le contacteur', [
  { k: 'idea', e: '🧲', h: 'Un interrupteur commandé par un électroaimant', p: 'Le <b>contacteur</b> (KM) a une <b>bobine</b>. Quand on l\'alimente, elle attire des contacts qui se ferment. Un <b>petit courant</b> de commande pilote ainsi un <b>gros courant</b> de puissance.', svg: 'km' },
  { k: 'key', h: 'Les bornes', f: 'Bobine A1-A2 · Puissance 1-2, 3-4, 5-6 · Auxiliaires 13-14 (NO), 21-22 (NF)', p: 'NO = ouvert au repos. NF = fermé au repos.' },
  { k: 'q', q: 'La bobine d\'un contacteur se raccorde sur les bornes :', o: ['A1-A2', '1-2', '13-14', '95-96'], a: 0, e: 'A1-A2 = bobine.' },
  { k: 'q', q: 'Le contact auxiliaire 21-22 est :', o: ['fermé au repos (NF)', 'ouvert au repos (NO)', 'un contact de puissance', 'la bobine'], a: 0, e: 'Les numéros se terminant par 1-2 sont NF, ceux en 3-4 sont NO.' },
 ]),
 L('c9e', 'L\'auto-maintien', [
  { k: 'idea', e: '🤚', h: 'Le problème', p: 'Avec un simple bouton-poussoir, le contacteur ne reste enclenché <b>que tant qu\'on appuie</b>. Pas pratique pour une machine !' },
  { k: 'idea', e: '🔁', h: 'La solution : s\'alimenter soi-même', p: 'On câble le contact <b>13-14</b> du contacteur <b>en parallèle</b> du bouton Marche. Dès que KM colle, ce contact se ferme et garde la bobine alimentée, même quand on relâche.', svg: 'am' },
  { k: 'trap', h: 'L\'arrêt est toujours NF', p: 'Le bouton Arrêt (rouge) est un contact <b>fermé au repos</b>, placé en série. Si un fil se coupe, la machine s\'arrête toute seule : c\'est la <b>sécurité positive</b>.' },
  { k: 'sch', lv: 'w8', h: 'Le schéma de l\'auto-maintien', p: 'Repère S1 (arrêt, NF) en série, puis S2 (marche) avec le contact KM 13-14 en parallèle, puis la bobine A1-A2.' },
  { k: 'demo', lv: 'w8', h: 'Regarde-le fonctionner', p: 'Appuie sur Marche puis relâche : KM reste enclenché et le voyant reste allumé. Appuie sur Arrêt : tout se coupe.' },
  { k: 'wire', lv: 'w8', h: 'À toi de câbler l\'auto-maintien !', p: 'C\'est LA base de toute la commande industrielle. Une fois réussi, tous les montages moteurs deviennent faciles.' },
 ]),
 L('c9f', 'Le relais thermique', [
  { k: 'idea', e: '🌡️', h: 'Protéger le moteur des surcharges', p: 'Le <b>relais thermique</b> (F) se place après le contacteur. On le règle sur le <b>courant nominal</b> du moteur (écrit sur sa plaque).' },
  { k: 'key', h: 'Ses contacts', f: '95-96 (NF) coupe la commande · 97-98 (NO) allume un voyant défaut', p: 'En cas de surcharge, il ouvre 95-96 : la bobine du contacteur n\'est plus alimentée, le moteur s\'arrête.' },
  { k: 'sch', lv: 'w10', h: 'Avec les voyants', p: 'H1 (vert) s\'allume en marche grâce à un contact du contacteur. H2 (rouge) s\'allume en défaut grâce au 97-98 du relais thermique.' },
  { k: 'wire', lv: 'w10', h: 'À toi de câbler les voyants !', p: 'Reprends le démarrage direct et ajoute les deux voyants.' },
  { k: 'q', q: 'Le relais thermique se règle sur :', o: ['le courant nominal du moteur', 'la tension du réseau', 'la puissance du transformateur', '30 mA'], a: 0, e: 'On lit le courant nominal sur la plaque du moteur et on règle le relais dessus.' },
 ]),
];

UNITS.c10 = [
 L('c10a', 'Le moteur asynchrone', [
  { k: 'idea', e: '⚙️', h: 'Le moteur de l\'industrie', p: 'Le <b>moteur asynchrone triphasé</b> est partout : pompes, ventilateurs, convoyeurs, machines. Il est robuste et demande peu d\'entretien.' },
  { k: 'key', h: 'Sa vitesse', f: 'n s = 60 × f ÷ p', p: 'f = 50 Hz, p = nombre de <b>paires</b> de pôles.<br>p = 1 → 3 000 tr/min · p = 2 → 1 500 · p = 3 → 1 000.' },
  { k: 'idea', e: '🐌', h: 'Le glissement', p: 'Le rotor tourne toujours <b>un peu moins vite</b> que n s : c\'est le glissement, souvent 2 à 6 %. Un moteur « 1 500 tr/min » tourne en vrai vers 1 440 tr/min.' },
  { k: 'n', q: 'Un moteur à <b>2 paires de pôles</b> sur réseau 50 Hz. Vitesse de synchronisme ?', a: 1500, u: 'tr/min', e: 'n s = 60 × 50 ÷ 2 = <b>1 500 tr/min</b>.' },
 ]),
 L('c10b', 'La plaque signalétique', [
  { k: 'idea', e: '🏷️', h: 'La carte d\'identité du moteur', p: 'Sur la plaque, on lit : la <b>puissance utile</b> P (sur l\'arbre), les <b>tensions</b> (230/400 V ou 400/690 V → le couplage), le <b>courant</b>, le <b>cos φ</b> et la <b>vitesse</b>.' },
  { k: 'key', h: 'Le rendement', f: 'η = P utile ÷ P absorbée', p: 'P absorbée = √3 × U × I × cos φ (ce que le moteur prend au réseau). Le rendement est toujours inférieur à 1.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Un moteur absorbe <b>5 000 W</b> et fournit <b>4 250 W</b> sur l\'arbre. Rendement ?', st: ['η = P utile ÷ P absorbée', 'η = 4 250 ÷ 5 000', '<b>η = 0,85</b>, soit 85 %'] },
  { k: 'q', q: 'La puissance écrite sur la plaque d\'un moteur est :', o: ['la puissance utile (sur l\'arbre)', 'la puissance absorbée', 'la puissance réactive', 'la puissance apparente'], a: 0, e: 'La plaque indique ce que le moteur fournit mécaniquement.' },
 ]),
 L('c10c', 'Le démarrage direct', [
  { k: 'idea', e: '🔌', h: 'Le plus simple', p: 'On branche le moteur directement sur le réseau via un <b>sectionneur</b>, un <b>contacteur</b> et un <b>relais thermique</b>. Simple et puissant, mais le courant de démarrage vaut <b>5 à 8 fois</b> le courant normal.' },
  { k: 'sch', lv: 'w9', h: 'Le schéma complet', p: 'À gauche, la <b>puissance</b> : Q1 → KM1 → F1 → moteur. À droite, la <b>commande</b> : arrêt, marche + auto-maintien, bobine. Tu reconnais l\'auto-maintien ?' },
  { k: 'demo', lv: 'w9', h: 'Regarde-le fonctionner', p: 'Appuie sur Marche : le contacteur colle et le moteur démarre. Observe les 3 phases qui s\'allument vers le moteur.' },
  { k: 'wire', lv: 'w9', h: 'À toi de câbler le démarrage direct !', p: 'Commence par la puissance (les 3 phases), puis la commande. C\'est le montage type de l\'épreuve E31.' },
  { k: 'diag', d: 'd6', h: 'Dépannage : le moteur ne démarre plus', p: 'Maintenant que tu connais le montage, trouve la panne avec le multimètre. N\'oublie pas la consignation !' },
 ]),
 L('c10d', 'Inverser le sens de rotation', [
  { k: 'idea', e: '🔄', h: 'Deux contacteurs', p: 'Pour faire tourner un moteur dans les deux sens, on utilise <b>KM1</b> (avant) et <b>KM2</b> (arrière). KM2 <b>croise deux phases</b>.' },
  { k: 'trap', h: 'Le danger : les deux en même temps', p: 'Si KM1 et KM2 se fermaient ensemble, ce serait un <b>court-circuit</b> entre phases. On ajoute un <b>verrouillage</b> : un contact NF de KM1 dans la commande de KM2, et inversement (plus un verrouillage mécanique).' },
  { k: 'sch', lv: 'w11', h: 'Le schéma de l\'inverseur', p: 'Dans la puissance : regarde comment KM2 croise L1 et L3. Dans la commande : repère les contacts NF croisés.' },
  { k: 'demo', lv: 'w11', h: 'Regarde-le fonctionner', p: 'Lance la marche avant, puis essaie la marche arrière sans arrêter : rien ne se passe, c\'est le verrouillage qui protège.' },
  { k: 'wire', lv: 'w11', h: 'À toi de câbler l\'inverseur !', p: 'Un vrai niveau d\'examen. Le correcteur vérifie que KM1 et KM2 ne peuvent jamais coller ensemble.' },
 ]),
 L('c10e', 'Étoile-triangle et variateur', [
  { k: 'idea', e: '⭐', h: 'Démarrer en douceur', p: 'Le démarrage <b>étoile-triangle</b> démarre le moteur en étoile (courant <b>divisé par 3</b>), puis passe en triangle. Il faut un moteur prévu pour être en triangle sur le réseau (400/690 V sur 400 V).' },
  { k: 'sch', lv: 'w23', h: 'Le schéma étoile-triangle', p: 'KM1 = ligne, KM2 = étoile, KM3 = triangle. Une temporisation fait passer d\'étoile à triangle. KM2 et KM3 ne doivent <b>jamais</b> être fermés ensemble.' },
  { k: 'demo', lv: 'w23', h: 'Regarde-le fonctionner', p: 'Appuie sur Marche : le moteur démarre en étoile (Y), puis passe tout seul en triangle (Δ) après quelques secondes.' },
  { k: 'idea', e: '🎛️', h: 'Les autres solutions', p: '<b>Démarreur progressif</b> : monte la tension doucement. <b>Variateur de fréquence</b> : règle la vitesse et fait des économies d\'énergie (il demande un différentiel type F ou B).' },
  { k: 'q', q: 'En démarrage étoile-triangle, le courant de démarrage est :', o: ['divisé par 3', 'multiplié par 3', 'divisé par 2', 'identique'], a: 0, e: 'En étoile, chaque enroulement reçoit √3 fois moins de tension : courant et couple divisés par 3.' },
 ]),
];

UNITS.c11 = [
 L('c11a', 'Le photovoltaïque', [
  { k: 'idea', e: '☀️', h: 'De la lumière au courant', p: 'Les cellules des panneaux transforment la lumière en courant <b>continu</b>. On relie les panneaux <b>en série</b> (une « string ») pour avoir assez de tension.' },
  { k: 'idea', e: '🔁', h: 'L\'onduleur', p: 'La maison et le réseau sont en alternatif. L\'<b>onduleur</b> transforme le continu des panneaux en alternatif 230 V, synchronisé avec le réseau.' },
  { k: 'key', h: 'Le kWc', f: 'kWc = puissance « crête »', p: 'C\'est la puissance d\'un panneau dans des conditions de test standard (plein soleil, 25 °C). En France, 1 kWc produit en gros 1 000 à 1 400 kWh par an selon la région.' },
  { k: 'q', q: 'Le rôle de l\'onduleur est de :', o: ['transformer le continu en alternatif', 'stocker l\'énergie', 'mesurer la production', 'protéger contre la foudre'], a: 0, e: 'DC des panneaux → AC du réseau.' },
 ]),
 L('c11b', 'Sécurité et modes de vente', [
  { k: 'trap', h: 'On ne peut pas « couper » les panneaux', p: 'Tant qu\'il y a de la lumière, les panneaux produisent. Et un arc électrique en continu <b>ne s\'éteint pas tout seul</b>. Il faut une habilitation spécifique pour le photovoltaïque.' },
  { k: 'idea', e: '💶', h: 'Que faire de l\'énergie ?', p: '<b>Autoconsommation</b> : on consomme sa production (et on peut vendre le surplus).<br><b>Vente totale</b> : on vend tout au réseau.' },
  { k: 'idea', e: '🔋', h: 'Le stockage', p: 'Une batterie (souvent lithium, en <b>kWh</b>) stocke le surplus de la journée pour le soir. Elle est pilotée par un <b>BMS</b> (système de gestion de batterie).' },
  { k: 'q', q: 'Pourquoi un arc en continu est-il dangereux ?', o: ['Il ne s\'éteint pas tout seul', 'Il fait sauter le compteur', 'Il produit de l\'alternatif', 'Il est invisible'], a: 0, e: 'En alternatif, le courant passe par zéro 100 fois par seconde, ce qui aide l\'arc à s\'éteindre. En continu, jamais.' },
 ]),
 L('c11c', 'La recharge des voitures (IRVE)', [
  { k: 'key', h: 'Les modes de recharge', f: 'Mode 2 : prise renforcée · Mode 3 : borne (wallbox) · Mode 4 : charge rapide en continu', p: 'Une wallbox en mode 3 : <b>7,4 kW</b> en monophasé (32 A), 11 ou 22 kW en triphasé.' },
  { k: 'idea', e: '🎓', h: 'La qualification IRVE', p: 'Pour poser une borne de <b>plus de 3,7 kW</b>, l\'installateur doit avoir la <b>qualification IRVE</b>.' },
  { k: 'idea', e: '⚖️', h: 'Le pilotage', p: 'Le <b>délestage</b> baisse la puissance de la borne quand le four et le chauffage tournent, pour ne pas dépasser la puissance souscrite.' },
  { k: 'sch', lv: 'w18', h: 'Le schéma d\'une borne en heures creuses', p: 'Un circuit dédié, un différentiel de type B, et un contacteur piloté par le contact heures creuses du compteur.' },
  { k: 'wire', lv: 'w18', h: 'À toi de câbler la borne !', p: 'Circuit dédié, bon différentiel, et la borne ne doit charger qu\'en heures creuses.' },
  { k: 'q', q: 'Pour installer une wallbox de 7,4 kW, l\'installateur doit avoir :', o: ['la qualification IRVE', 'rien de spécial', 'un permis poids lourd', 'une habilitation H2'], a: 0, e: 'Au-delà de 3,7 kW : qualification IRVE obligatoire.' },
 ]),
];

// ---- les leçons de Grandeurs reliées au mini-jeu ----
(() => { const add = (lid, after, scr) => { const l = UNITS.c1.concat(UNITS.c4).find(x => x.id === lid); if (!l) return; const k = l.s.findIndex(s => s.h === after); l.s.splice(k + 1, 0, ...scr); };
  add('c1e', 'Dans une maison : tout en parallèle', [{ k: 'demo', lv: 'w2', h: 'Vois-le dans le mini-jeu', p: 'Deux prises câblées en parallèle : mets sous tension et mesure, chacune reçoit 230 V.' }]);
  add('c4a', 'Piège dangereux', [{ k: 'diag', d: 'd1', h: 'Entraîne-toi au multimètre', p: 'Dans le mini-jeu de dépannage, la lampe d\'une chambre ne s\'allume plus. Utilise le multimètre au bon endroit, dans le bon mode, pour trouver la panne.' }]);
})();
