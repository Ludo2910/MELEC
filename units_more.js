// ==== NOUVEAUX CHAPITRES : ce qui manquait pour couvrir tout le métier ====
function addChap(after, ch, lessons) {
  const c = Object.assign({ mins: lessons.length * 3, comp: '', quiz: [] }, ch);
  c.html = lessons.map(l => `<h3>${l.title}</h3>` + l.s.filter(s => s.k === 'key' || s.k === 'idea').map(s => s.k === 'key' ? `<div class="formula">${s.f}</div>${s.p ? `<p>${s.p}</p>` : ''}` : `<p><b>${s.h}</b> : ${s.p}</p>`).join('')).join('');
  const i = CHAPTERS.findIndex(x => x.id === after); CHAPTERS.splice(i < 0 ? CHAPTERS.length : i + 1, 0, c); UNITS[c.id] = lessons; }

// ---------- Le métier et l'examen ----------
addChap('c13', { id: 'n12', pole: 'P4', title: 'Ton métier et ton examen en un coup d\'œil' }, [
 L('n12a', 'Les 4 activités de l\'électricien', [
  { k: 'idea', e: '🧭', h: 'Ce que fait un titulaire du bac pro MELEC', p: 'Le référentiel décrit ton métier en <b>4 grandes activités</b> : <b>préparer</b> une opération, <b>réaliser</b> une installation, la <b>livrer</b> (mise en service) et <b>dépanner</b>.', svg: 'job', ana: 'Comme un cuisinier : il prépare (liste de courses, organisation), il cuisine (réalise), il sert (livre et explique au client), et il rattrape un plat raté (dépanne).' },
  { k: 'key', h: 'À retenir', f: '13 compétences · plusieurs secteurs (bâtiment, industrie…)', p: 'Les compétences vont de C1 (analyser les conditions de l\'opération) à la communication avec le client. Elles sont travaillées dans le bâtiment, l\'industrie et d\'autres secteurs.' },
  { k: 'idea', e: '🎓', h: 'Le lien avec les épreuves', p: '<b>E2</b> : préparer (dossier écrit). <b>E31</b> : réaliser et livrer une installation. <b>E32</b> : dépanner et maintenir. Chaque partie de cette appli te prépare à l\'une d\'elles.' },
  { k: 'q', q: 'Les 4 activités du métier sont :', o: ['préparer, réaliser, livrer, dépanner', 'acheter, vendre, livrer, facturer', 'dessiner, calculer, mesurer, écrire', 'câbler, tester, ranger, nettoyer'], a: 0, e: 'Préparer (E2), réaliser et livrer (E31), dépanner (E32).' },
 ]),
]);

// ---------- Câbles, conduits et indices de protection ----------
addChap('c7', { id: 'n1', pole: 'P2', title: 'Câbles, conduits et indices de protection' }, [
 L('n1a', 'Lire le nom d\'un câble', [
  { k: 'idea', e: '🧵', h: 'Ce qu\'il y a dans un câble', p: 'Au centre, l\'<b>âme</b> en cuivre (rigide ou souple). Autour, l\'<b>isolant</b> de couleur. Et pour un câble, une <b>gaine</b> extérieure qui protège le tout.', svg: 'cable', ana: 'Comme une saucisse : la viande (l\'âme), la peau (l\'isolant), et parfois un emballage autour (la gaine).' },
  { k: 'key', h: 'Les plus courants', f: 'H07V-U · H07V-R · H07V-K · U1000 R2V · H07RN-F', p: '<b>H07V-U</b> : fil 450/750 V, isolant PVC, âme <b>rigide massive</b> (le fil des tableaux et des conduits). <b>-R</b> : rigide câblée. <b>-K</b> : souple. <b>U1000 R2V</b> : câble 1 000 V, rigide, pour l\'installation fixe. <b>H07RN-F</b> : câble souple caoutchouc (rallonges, chantier).' },
  { k: 'key', h: 'Le nombre et la section', f: '3G2,5 = 3 conducteurs dont le vert-jaune, 2,5 mm²', p: '<b>G</b> = avec vert-jaune. <b>X</b> = sans vert-jaune. Exemple : U1000 R2V 5G6 = 5 conducteurs dont la terre, 6 mm² chacun.' },
  { k: 'q', q: '« U1000 R2V 3G1,5 » contient :', o: ['3 conducteurs dont le vert-jaune, de 1,5 mm²', '3 câbles de 1 000 V', '1,5 conducteur de 3 mm²', '3 conducteurs sans terre'], a: 0, e: 'G = avec vert-jaune ; 1,5 = section en mm².' },
  { k: 'q', q: 'Le « U » à la fin de H07V-U veut dire :', o: ['âme rigide massive', 'usage extérieur', 'unipolaire souple', 'ultra-résistant'], a: 0, e: 'U = rigide massive, R = rigide câblée, K = souple.' },
 ]),
 L('n1b', 'Tubes, gaines et goulottes', [
  { k: 'idea', e: '🚇', h: 'Protéger les fils sur leur chemin', p: 'Les fils ne se posent jamais « nus » dans un mur : ils passent dans des <b>conduits</b>. Un câble (avec gaine) peut se poser en apparent, sur chemin de câbles ou en goulotte.', svg: 'conduit', ana: 'Comme le métro : les rames (les fils) circulent dans un tunnel (le conduit) qui les protège.' },
  { k: 'key', h: 'Les deux conduits à connaître', f: 'IRL = rigide lisse (apparent) · ICTA = gaine annelée (encastrée, noyée)', p: 'La <b>goulotte</b> se pose au mur et s\'ouvre pour ajouter des fils. Le <b>chemin de câbles</b> porte de nombreux câbles en industrie ou en tertiaire.' },
  { k: 'q', q: 'Pour passer des fils dans une cloison ou une dalle, on utilise :', o: ['une gaine ICTA', 'un tube IRL', 'une goulotte', 'rien'], a: 0, e: 'L\'ICTA, annelée et souple, se met en encastré ou noyée dans le béton.' },
 ]),
 L('n1c', 'Les indices IP et IK', [
  { k: 'idea', e: '💧', h: 'Résister à l\'eau et à la poussière', p: 'L\'indice <b>IP</b> dit si un appareil résiste aux corps solides (premier chiffre, de 0 à 6) et à l\'eau (deuxième chiffre, de 0 à 8). Plus le chiffre est grand, plus il est protégé.', svg: 'ip', ana: 'Comme une montre : une montre « étanche 30 m » ne craint pas la pluie, une montre de plongée va sous l\'eau.' },
  { k: 'key', h: 'Exemples', f: 'IP44 : objets > 1 mm + projections d\'eau · IPX4 : X = solides non testés', p: 'Dans le volume 2 d\'une salle de bain, on demande au moins IPX4. Dehors, on choisit souvent IP55 ou plus.' },
  { k: 'idea', e: '🔨', h: 'L\'indice IK : les chocs', p: 'L\'indice <b>IK</b> (de 00 à 10) dit quel choc l\'appareil supporte. Utile dans un garage, un gymnase, un parking.' },
  { k: 'q', q: 'Dans IP65, le « 6 » concerne :', o: ['les poussières (étanche)', 'l\'eau', 'les chocs', 'la tension'], a: 0, e: '1er chiffre = solides/poussières, 6 = étanche à la poussière.' },
 ]),
]);

// ---------- Choisir la section ----------
addChap('n1', { id: 'n2', pole: 'P2', title: 'Choisir la section et la protection d\'un circuit' }, [
 L('n2a', 'La règle d\'or : Ib ≤ In ≤ Iz', [
  { k: 'idea', e: '⚖️', h: 'Trois courants à comparer', p: '<b>Ib</b> : le courant dont l\'appareil a besoin. <b>In</b> : le calibre du disjoncteur. <b>Iz</b> : le courant que le câble supporte sans chauffer trop.', ana: 'Comme un pont : le camion (Ib) doit être plus léger que la limite affichée (In), et la limite affichée doit être plus faible que ce que le pont supporte vraiment (Iz).' },
  { k: 'key', h: 'La règle', f: 'Ib ≤ In ≤ Iz', p: 'Le disjoncteur doit laisser passer le courant normal, mais couper <b>avant</b> que le câble ne soit en danger.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Un chauffe-eau de <b>3 000 W</b> en 230 V. Quel disjoncteur et quelle section ?', st: ['Ib = P ÷ U = 3 000 ÷ 230 ≈ 13 A', 'On choisit In juste au-dessus : la norme prévoit un circuit 20 A pour le chauffe-eau.', 'Avec 20 A, il faut du <b>2,5 mm²</b> : Ib (13 A) ≤ In (20 A) ≤ Iz du 2,5 mm².'] },
  { k: 'q', q: 'Que se passe-t-il si In est plus grand que Iz ?', o: ['le câble peut chauffer sans que le disjoncteur coupe', 'rien, c\'est mieux', 'le disjoncteur coupe trop souvent', 'la tension baisse'], a: 0, e: 'Le disjoncteur doit toujours protéger le câble : In ≤ Iz.' },
 ]),
 L('n2b', 'Les facteurs qui changent tout', [
  { k: 'idea', e: '🌡️', h: 'Un câble chauffe plus ou moins selon où il est', p: 'Le courant admissible Iz dépend du <b>mode de pose</b> (encastré, en conduit, à l\'air libre), de la <b>température ambiante</b> et du nombre de circuits <b>groupés</b> ensemble.', ana: 'Comme toi sous une couette : seul dans un lit, ça va ; à cinq sous la même couette en plein été, tu étouffes.' },
  { k: 'key', h: 'Et la longueur ?', f: 'Câble long → vérifier la chute de tension', p: 'Même si le câble supporte le courant, s\'il est très long, la tension au bout peut être trop faible : on augmente alors la section (voir le chapitre « Préparer une opération »).' },
  { k: 'q', q: 'Plusieurs câbles serrés dans le même conduit :', o: ['chauffent plus, Iz diminue', 'chauffent moins', 'ne changent rien', 'augmentent la tension'], a: 0, e: 'Le groupement réduit le courant admissible.' },
 ]),
]);

// ---------- La terre du bâtiment ----------
addChap('c6', { id: 'n3', pole: 'P2', title: 'La prise de terre du bâtiment' }, [
 L('n3a', 'Du sol au tableau', [
  { k: 'idea', e: '🌍', h: 'Le chemin de la terre', p: 'La <b>prise de terre</b> est dans le sol. Un <b>conducteur de terre</b> la relie à la <b>barrette</b> de mesure. Puis le <b>conducteur principal de protection</b> va au bornier de terre du tableau, d\'où partent tous les fils vert-jaune.', svg: 'earth', ana: 'Comme les égouts d\'une ville : chaque maison a sa petite évacuation (le vert-jaune), qui rejoint un gros collecteur (le conducteur principal), qui se déverse dans le sol.' },
  { k: 'key', h: 'Les sections', f: 'Boucle à fond de fouille : cuivre nu ≥ 25 mm² · Conducteur de terre : 25 mm² nu ou 16 mm² isolé', p: 'En construction neuve, la <b>boucle à fond de fouille</b> est la solution de référence : on la pose avant de couler les fondations. Sur un bâtiment existant, on utilise souvent des piquets.' },
  { k: 'idea', e: '🔩', h: 'La barrette', p: 'Elle permet de <b>déconnecter</b> la prise de terre pour la mesurer avec un mesureur de terre.' },
  { k: 'q', q: 'La boucle à fond de fouille est en :', o: ['cuivre nu d\'au moins 25 mm²', 'fil H07V-U 1,5 mm²', 'câble RJ45', 'aluminium 2,5 mm²'], a: 0, e: 'Cuivre nu, au moins 25 mm², en contact avec le sol.' },
 ]),
 L('n3b', 'Les liaisons équipotentielles', [
  { k: 'idea', e: '🔗', h: 'Tout au même niveau', p: 'Les canalisations métalliques (eau, gaz, chauffage) et les structures métalliques sont reliées à la terre : c\'est la <b>liaison équipotentielle</b>. Dans la salle de bain, on ajoute une liaison <b>supplémentaire</b> (LES).', ana: 'Comme des bateaux amarrés au même ponton : ils montent et descendent ensemble, il n\'y a pas de marche entre eux. Pas de différence de tension = pas de courant dans le corps.' },
  { k: 'n', q: 'Différentiel de tête 500 mA. Résistance de terre maximale (UL = 50 V) ?', a: 100, u: 'Ω', e: 'R ≤ 50 ÷ 0,5 = <b>100 Ω</b>.' },
 ]),
]);

// ---------- Le transformateur ----------
addChap('c3', { id: 'n6', pole: 'P1', title: 'Le transformateur' }, [
 L('n6a', 'Changer la tension', [
  { k: 'idea', e: '🔁', h: 'Deux bobines, un noyau', p: 'Un transformateur a deux bobines enroulées sur un noyau de fer : le <b>primaire</b> (côté réseau) et le <b>secondaire</b> (côté utilisation). Il ne marche qu\'en <b>alternatif</b>.', svg: 'transfo', ana: 'Comme les vitesses d\'un vélo : en changeant de pignon, tu échanges de la force contre de la vitesse. Le transformateur échange de la tension contre du courant.' },
  { k: 'key', h: 'Le rapport de transformation', f: 'm = U2 ÷ U1 = N2 ÷ N1', p: 'N = nombre de spires. Moins de spires au secondaire → tension plus faible. La puissance reste (presque) la même des deux côtés : si la tension baisse, le courant augmente.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Transformateur <b>230 V / 12 V</b>. Le secondaire alimente une lampe de <b>12 V – 24 W</b>.', st: ['m = 12 ÷ 230 ≈ 0,052', 'Courant au secondaire : I2 = 24 ÷ 12 = 2 A', 'Courant au primaire (transfo parfait) : I1 = 24 ÷ 230 ≈ 0,1 A'] },
  { k: 'n', q: 'Un transfo a 1 000 spires au primaire (230 V) et 100 au secondaire. U2 ?', a: 23, u: 'V', e: 'U2 = 230 × 100 ÷ 1 000 = <b>23 V</b>.' },
 ]),
 L('n6b', 'Le transformateur de sécurité', [
  { k: 'idea', e: '🛡️', h: 'La TBTS', p: 'Un transformateur <b>de sécurité</b> sépare complètement le 230 V du circuit très basse tension (12 V, 24 V). C\'est ce qui permet la sonnette dehors, les lampes du volume 0, ou une commande en 24 V.' },
  { k: 'demo', lv: 'w15', h: 'Regarde une sonnette en TBTS', p: 'Le 230 V s\'arrête au primaire. Le bouton et le carillon sont seulement sur le secondaire en 12 V.' },
  { k: 'wire', lv: 'w22', h: 'À toi : une commande moteur en 24 V', p: 'Le moteur reste en 400 V, mais tous les boutons et la bobine passent en 24 V grâce au transformateur.' },
 ]),
]);

// ---------- L'éclairage ----------
addChap('c8', { id: 'n4', pole: 'P2', title: 'L\'éclairage' }, [
 L('n4a', 'Lumens, lux et watts', [
  { k: 'idea', e: '💡', h: 'Ne pas confondre', p: 'Le <b>watt</b> (W) : l\'électricité consommée. Le <b>lumen</b> (lm) : la lumière produite par la lampe. Le <b>lux</b> (lx) : la lumière qui arrive sur une surface (1 lux = 1 lumen par m²).', svg: 'led', ana: 'Un arrosoir : l\'eau que tu verses, ce sont les lumens ; l\'eau qui tombe sur chaque mètre carré du jardin, ce sont les lux.' },
  { k: 'key', h: 'L\'efficacité lumineuse', f: 'efficacité = lumens ÷ watts (lm/W)', p: 'Plus elle est grande, plus la lampe éclaire en consommant peu. Les LED font bien mieux que les anciennes ampoules.' },
  { k: 'n', q: 'Une LED donne <b>1 000 lm</b> pour <b>10 W</b>. Efficacité ?', a: 100, u: 'lm/W', e: '1 000 ÷ 10 = <b>100 lm/W</b>.' },
 ]),
 L('n4b', 'Bien éclairer un local', [
  { k: 'idea', e: '📐', h: 'Combien de lux ?', p: 'La norme des lieux de travail (NF EN 12464-1) fixe des niveaux à maintenir. Exemple : <b>500 lux</b> pour un poste de bureau, environ <b>300 lux</b> pour une salle de classe, moins pour une circulation.', svg: 'lux' },
  { k: 'key', h: 'La couleur de la lumière', f: 'Température de couleur en kelvins (K) : 2 700 K chaud · 4 000 K neutre · 6 500 K froid', p: 'L\'<b>IRC</b> (indice de rendu des couleurs) dit si les couleurs paraissent naturelles : plus il est proche de 100, mieux c\'est.' },
  { k: 'q', q: 'Une lumière à 2 700 K est :', o: ['chaude (jaune-orangé)', 'froide (bleutée)', 'très puissante', 'interdite'], a: 0, e: 'Petit nombre de kelvins = lumière chaude, ambiance salon.' },
 ]),
 L('n4c', 'Commander et sécuriser l\'éclairage', [
  { k: 'idea', e: '🚶', h: 'Allumer au bon moment', p: 'Détecteur de présence (couloir, sanitaires), interrupteur crépusculaire (extérieur la nuit), horloge (plages horaires) : on économise en n\'éclairant que quand c\'est utile.' },
  { k: 'demo', lv: 'w13', h: 'Le détecteur de présence', p: 'Observe : la lampe s\'allume au passage, et l\'interrupteur force l\'éclairage.' },
  { k: 'idea', e: '🚪', h: 'L\'éclairage de sécurité', p: 'Dans les lieux recevant du public et les lieux de travail, des <b>BAES</b> (blocs autonomes d\'éclairage de sécurité) s\'allument en cas de coupure pour montrer la sortie.', ana: 'Comme les petites lumières au sol d\'un avion : elles te guident vers la sortie si tout s\'éteint.' },
  { k: 'wire', lv: 'w19', h: 'À toi : éclairage extérieur nuit + horloge', p: 'Les lampes ne s\'allument que la nuit ET pendant la plage horaire.' },
 ]),
]);

// ---------- Chauffage, ventilation, eau chaude ----------
addChap('n4', { id: 'n5', pole: 'P2', title: 'Chauffage, ventilation et eau chaude' }, [
 L('n5a', 'Les radiateurs et le fil pilote', [
  { k: 'idea', e: '♨️', h: 'Le fil pilote', p: 'Un fil supplémentaire relie les radiateurs à un <b>programmateur</b>. Selon le signal envoyé (mesuré par rapport au neutre), le radiateur change de mode.', svg: 'heat', ana: 'Comme un chef d\'orchestre : il ne joue d\'aucun instrument, il donne juste le signal à chaque musicien.' },
  { k: 'key', h: 'Les 6 ordres', f: 'Confort · Confort −1 °C · Confort −2 °C · Éco · Hors-gel · Arrêt', p: '<b>Confort</b> : aucun signal. <b>Éco</b> : 230 V complet. <b>Hors-gel</b> : demi-alternance négative. <b>Arrêt</b> : demi-alternance positive. <b>Confort −1 / −2</b> : 230 V pendant 3 s ou 7 s toutes les 5 minutes.' },
  { k: 'trap', h: 'Attention', p: 'Le fil pilote est <b>sous tension</b> (jusqu\'à 230 V) : on le traite comme une phase, jamais comme un fil de commande basse tension.' },
  { k: 'q', q: 'Sur un fil pilote, l\'absence de signal donne l\'ordre :', o: ['Confort', 'Arrêt', 'Hors-gel', 'Éco'], a: 0, e: 'Pas de signal = Confort. Couper le fil ne coupe donc pas le chauffage !' },
 ]),
 L('n5b', 'La pompe à chaleur', [
  { k: 'idea', e: '🌬️', h: 'Prendre la chaleur dehors', p: 'Une pompe à chaleur (PAC) capte la chaleur de l\'air extérieur (même froid) et la ramène dans la maison. Elle consomme de l\'électricité, mais restitue plus de chaleur qu\'elle n\'en consomme.', svg: 'pac', ana: 'Comme un frigo à l\'envers : le frigo sort la chaleur de l\'intérieur pour la rejeter dans la cuisine ; la PAC prend la chaleur dehors pour la mettre dans la maison.' },
  { k: 'key', h: 'Le COP', f: 'COP = chaleur produite ÷ électricité consommée', p: 'Avec un COP de 3, 1 kWh d\'électricité donne 3 kWh de chaleur. Les PAC à variateur se mettent sous un différentiel adapté (type F recommandé).' },
  { k: 'n', q: 'Une PAC consomme <b>2 kWh</b> et produit <b>7 kWh</b> de chaleur. COP ?', a: 3.5, u: '', e: '7 ÷ 2 = <b>3,5</b>.' },
 ]),
 L('n5c', 'Ventilation et eau chaude', [
  { k: 'idea', e: '🌀', h: 'La VMC', p: 'La ventilation mécanique contrôlée aspire l\'air humide dans les <b>pièces humides</b> (cuisine, salle de bain, WC). L\'air neuf entre par les <b>pièces sèches</b> (chambres, séjour). En <b>double flux</b>, un échangeur récupère la chaleur de l\'air sortant.', svg: 'vmc', ana: 'Comme la respiration : on inspire par le nez (pièces sèches), on expire par la bouche (pièces humides).' },
  { k: 'idea', e: '🚿', h: 'L\'eau chaude', p: 'Le chauffe-eau électrique chauffe souvent la nuit, en heures creuses, grâce au contact du compteur et à un contacteur jour/nuit.' },
  { k: 'wire', lv: 'w16', h: 'À toi : le chauffe-eau en heures creuses', p: 'Le compteur commande la bobine du contacteur, qui alimente le chauffe-eau seulement en heures creuses.' },
 ]),
]);

// ---------- Fibre, TV, Wi-Fi ----------
addChap('c12', { id: 'n8', pole: 'P3', title: 'Fibre optique, télévision et Wi-Fi' }, [
 L('n8a', 'La fibre jusqu\'à la maison', [
  { k: 'idea', e: '✨', h: 'De la lumière dans un fil de verre', p: 'La fibre transporte l\'information sous forme de <b>lumière</b>. En <b>FTTH</b> (« la fibre jusqu\'à l\'abonné »), elle arrive dans le logement jusqu\'à une prise optique.', svg: 'fibre' },
  { k: 'key', h: 'À retenir', f: 'PTO / DTIo dans la GTL · connecteur SC/APC vert', p: 'La <b>PTO</b> (prise terminale optique) porte un numéro unique qui identifie le logement. La box s\'y branche avec un cordon optique.' },
  { k: 'trap', h: 'Deux règles de sécurité', p: 'Ne <b>jamais regarder</b> dans une fibre ou un connecteur : le laser est invisible et peut abîmer l\'œil. Et ne pas plier la fibre trop fort : elle casse ou perd du signal.' },
  { k: 'q', q: 'Le connecteur optique d\'une PTO est en général :', o: ['SC/APC vert', 'RJ45', 'coaxial', 'USB-C'], a: 0, e: 'SC/APC, reconnaissable à sa couleur verte.' },
 ]),
 L('n8b', 'Télé et Wi-Fi', [
  { k: 'idea', e: '📺', h: 'La télévision', p: 'La télé par l\'antenne arrive par un câble <b>coaxial</b> et une prise TV. Avec la fibre, elle passe souvent par la box et le réseau RJ45.' },
  { k: 'idea', e: '📶', h: 'Le Wi-Fi', p: 'Le Wi-Fi utilise des ondes radio. La bande <b>2,4 GHz</b> porte plus loin et traverse mieux les murs. Les bandes <b>5 GHz</b> et <b>6 GHz</b> sont plus rapides mais portent moins loin.', svg: 'wifi', ana: 'Comme le son : une basse (fréquence basse) traverse les murs de la voisine ; les aigus s\'arrêtent vite.' },
  { k: 'q', q: 'Pour atteindre une chambre éloignée à travers plusieurs murs, la bande la plus adaptée :', o: ['2,4 GHz', '5 GHz', '6 GHz', 'aucune'], a: 0, e: 'Les basses fréquences portent plus loin.' },
 ]),
]);

// ---------- Sûreté et sécurité des personnes ----------
addChap('c13', { id: 'n7', pole: 'P3', title: 'Alarme, détection incendie, accès et vidéo' }, [
 L('n7a', 'Le détecteur de fumée', [
  { k: 'idea', e: '🔥', h: 'Obligatoire dans tous les logements', p: 'Depuis le <b>8 mars 2015</b>, chaque logement doit avoir au moins un <b>DAAF</b> (détecteur autonome avertisseur de fumée), conforme à la norme <b>NF EN 14604</b> et marqué CE.', svg: 'daaf', ana: 'Comme un chien de garde qui ne dort jamais : il sent la fumée avant toi et aboie pour te réveiller.' },
  { k: 'key', h: 'Où le poser ?', f: 'Au plafond, dans le dégagement qui dessert les chambres', p: 'La fumée monte : le détecteur se met en hauteur, loin de la cuisine et de la salle de bain (fausses alarmes).' },
  { k: 'q', q: 'Le DAAF doit être conforme à la norme :', o: ['NF EN 14604', 'NF C 15-100', 'NF C 18-510', 'ISO 9001'], a: 0, e: 'NF EN 14604 + marquage CE.' },
 ]),
 L('n7b', 'L\'alarme intrusion', [
  { k: 'idea', e: '🚨', h: 'Les éléments d\'une alarme', p: 'Une <b>centrale</b> (le cerveau) reçoit les informations des <b>détecteurs</b> : infrarouges (mouvement), contacts d\'ouverture (portes, fenêtres). En cas d\'intrusion, elle déclenche la <b>sirène</b> et le <b>transmetteur</b> qui prévient sur le téléphone.', svg: 'alarm', ana: 'Comme un corps : les détecteurs sont les yeux et les oreilles, la centrale le cerveau, la sirène la voix.' },
  { k: 'q', q: 'Un contact posé sur une fenêtre détecte :', o: ['son ouverture', 'la fumée', 'la température', 'le courant'], a: 0, e: 'C\'est un contact d\'ouverture (souvent magnétique).' },
 ]),
 L('n7c', 'Contrôle d\'accès et vidéo', [
  { k: 'idea', e: '🔑', h: 'Le contrôle d\'accès', p: 'Badge, digicode, visiophone : ils commandent une <b>gâche</b> ou une ventouse électrique qui libère la porte pour les personnes autorisées.' },
  { k: 'idea', e: '📹', h: 'La vidéoprotection', p: 'Les caméras <b>IP</b> se branchent sur le réseau en RJ45 et sont souvent alimentées par le câble lui-même (<b>PoE</b>). Les images sont enregistrées sur un enregistreur.', svg: 'cam' },
  { k: 'trap', h: 'La vie privée', p: 'On ne filme pas la voie publique ni chez les voisins, et les données personnelles sont protégées par la loi (RGPD).' },
  { k: 'q', q: 'Une caméra « PoE » est alimentée par :', o: ['le câble réseau RJ45', 'une pile', 'le Wi-Fi', 'le soleil'], a: 0, e: 'PoE = Power over Ethernet.' },
 ]),
]);

// ---------- Objets connectés et cybersécurité ----------
addChap('n7', { id: 'n9', pole: 'P3', title: 'Objets connectés et cybersécurité' }, [
 L('n9a', 'Comment marche un objet connecté', [
  { k: 'idea', e: '📲', h: 'Du capteur à l\'appli', p: 'Un objet connecté (thermostat, prise, volet) envoie ses données par radio (Wi-Fi, Zigbee…) à une <b>passerelle</b> ou à la box, puis vers un serveur sur Internet (le « cloud »), et enfin vers l\'<b>appli</b> du téléphone.', ana: 'Comme une lettre : l\'objet l\'écrit, la box est le bureau de poste, le cloud le centre de tri, et ton téléphone la boîte aux lettres.' },
  { k: 'q', q: 'Le rôle de la passerelle ou de la box est de :', o: ['relier les objets à Internet', 'alimenter les objets', 'protéger contre la foudre', 'remplacer le tableau'], a: 0, e: 'Elle fait le lien entre les objets et le réseau.' },
 ]),
 L('n9b', 'Sécuriser une installation connectée', [
  { k: 'key', h: 'Les bons réflexes de l\'installateur', f: 'Changer les mots de passe par défaut · faire les mises à jour · séparer le réseau des objets', p: 'Mettre les objets sur un réseau <b>invité</b> ou séparé, activer la double authentification sur les comptes, et expliquer tout ça au client.', ana: 'Laisser le mot de passe d\'usine, c\'est comme laisser la clé sur la porte avec une étiquette « clé de la maison ».' },
  { k: 'trap', h: 'Les données personnelles', p: 'Caméras, horaires de présence, consommation : ce sont des données personnelles. Elles sont protégées par le <b>RGPD</b>.' },
  { k: 'q', q: 'Première chose à faire en installant une caméra connectée :', o: ['changer le mot de passe par défaut', 'la laisser telle quelle', 'désactiver les mises à jour', 'publier son adresse'], a: 0, e: 'Les mots de passe d\'usine sont connus de tous.' },
 ]),
]);

// ---------- Sécurité du chantier ----------
addChap('c14', { id: 'n10', pole: 'P4', title: 'Sécurité sur le chantier : hauteur, amiante, déchets' }, [
 L('n10a', 'Travailler en hauteur', [
  { k: 'idea', e: '🪜', h: 'L\'échelle n\'est pas un poste de travail', p: 'Le Code du travail <b>interdit</b> d\'utiliser une échelle, un escabeau ou un marchepied comme poste de travail. Ils servent à monter et descendre.', svg: 'pirl' },
  { k: 'key', h: 'Ce qu\'on utilise à la place', f: 'PIRL (plateforme individuelle roulante légère) · échafaudage roulant · nacelle', p: 'Ces équipements ont un plancher stable et des <b>garde-corps</b>. La nacelle demande une autorisation de conduite.', ana: 'Travailler sur une échelle, c\'est comme cuisiner debout sur une chaise : tu peux le faire une fois, mais un jour tu tombes.' },
  { k: 'q', q: 'Pour changer 10 luminaires au plafond d\'un couloir, on utilise :', o: ['une PIRL avec garde-corps', 'un escabeau', 'une chaise', 'une échelle contre le mur'], a: 0, e: 'Plateforme stable avec protection collective.' },
 ]),
 L('n10b', 'L\'amiante', [
  { k: 'idea', e: '☠️', h: 'Un danger invisible', p: 'L\'amiante, utilisé autrefois dans le bâtiment, libère des fibres qui provoquent des maladies graves des poumons. Percer ou démonter un matériau amianté peut les libérer.' },
  { k: 'key', h: 'Ce qu\'il faut savoir', f: 'Bâtiment ancien → repérage amiante avant travaux fourni par le donneur d\'ordre', p: 'L\'électricien qui intervient sur des matériaux pouvant contenir de l\'amiante relève de la <b>« sous-section 4 »</b> : une <b>formation</b> au risque amiante est obligatoire avant.' },
  { k: 'trap', h: 'Le réflexe', p: 'Pas de repérage ? Doute sur un matériau ? On <b>s\'arrête</b> et on prévient son responsable avant de percer.' },
  { k: 'q', q: 'Avant de percer dans un bâtiment ancien, l\'entreprise doit disposer :', o: ['du repérage amiante avant travaux', 'du Consuel', 'du plan de la box', 'de rien'], a: 0, e: 'Le donneur d\'ordre doit le fournir.' },
 ]),
 L('n10c', 'Les déchets et la coactivité', [
  { k: 'idea', e: '♻️', h: 'Trier les déchets', p: 'Les <b>DEEE</b> (déchets d\'équipements électriques : luminaires, appareils), les chutes de câbles (cuivre recyclable), les emballages : tout se trie et part dans la bonne filière.' },
  { k: 'idea', e: '👷', h: 'Travailler avec les autres métiers', p: 'Sur un chantier, plusieurs entreprises travaillent ensemble (coactivité) : on suit le <b>plan de prévention</b> ou les règles de coordination, et on prévient avant de couper le courant.' },
  { k: 'q', q: 'Un vieux luminaire démonté est :', o: ['un DEEE à trier', 'un déchet ménager', 'à jeter dans la benne à gravats', 'à laisser sur place'], a: 0, e: 'Déchet d\'équipement électrique et électronique.' },
 ]),
]);

// ---------- Lire les plans ----------
addChap('c16', { id: 'n11', pole: 'P4', title: 'Lire un plan de bâtiment' }, [
 L('n11a', 'Les symboles du plan', [
  { k: 'idea', e: '🗺️', h: 'Le plan architectural', p: 'Sur le plan de la maison, chaque appareil électrique est dessiné par un <b>symbole</b> à l\'endroit où il sera posé : prises, interrupteurs, points lumineux, tableau…', svg: 'plan', ana: 'Comme une carte au trésor : chaque petit dessin indique ce qu\'on va trouver, et où.' },
  { k: 'key', h: 'L\'échelle', f: '1/50 : 1 cm sur le plan = 50 cm en vrai', p: 'Avec l\'échelle, on mesure les longueurs de câble à prévoir.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Sur un plan au <b>1/50</b>, une goulotte mesure <b>8 cm</b>. Longueur réelle ?', st: ['1 cm = 50 cm en vrai', '8 × 50 = 400 cm', '= <b>4 m</b>'] },
  { k: 'n', q: 'Plan au 1/100 : un câble mesure 12 cm. Longueur réelle en mètres ?', a: 12, u: 'm', e: '12 × 100 = 1 200 cm = <b>12 m</b>.' },
 ]),
 L('n11b', 'Du plan au devis', [
  { k: 'idea', e: '🧾', h: 'Compter le matériel', p: 'On compte les symboles pièce par pièce (le <b>quantitatif</b>), on mesure les longueurs, puis on prépare la liste de matériel et le <b>devis</b>.' },
  { k: 'q', q: 'Le « quantitatif » d\'un chantier, c\'est :', o: ['la liste des quantités de matériel', 'le planning', 'le schéma développé', 'la facture finale'], a: 0, e: 'Il sert à commander le matériel et à chiffrer le devis.' },
 ]),
]);
