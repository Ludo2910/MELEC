// ==== MINI-COURS AVANT CHAQUE NIVEAU DU MINI-JEU ====
// Fiche de chaque composant : à quoi il sert, ses bornes, une analogie si elle aide
const COMPDOC = {
 src1: { role: 'C\'est l\'arrivée du courant, comme la prise du mur : la <b>phase L</b> (le « +» qui pousse), le <b>neutre N</b> (le retour) et la <b>terre PE</b> (la sécurité).', b: 'L = phase · N = neutre · PE = terre (vert-jaune)', ana: 'L\'aller et le retour d\'un circuit d\'eau : L, c\'est le tuyau qui part de la pompe, N celui qui revient. PE, c\'est la soupape de sécurité.' },
 src3: { role: 'L\'arrivée en <b>triphasé</b> : 3 phases (L1, L2, L3), le neutre et la terre. Entre deux phases : 400 V. Entre une phase et le neutre : 230 V.', b: 'L1, L2, L3 = phases · N = neutre · PE = terre' },
 sw: { role: 'L\'interrupteur <b>ouvre ou ferme</b> le chemin de la phase. Fermé : le courant passe. Ouvert : il s\'arrête.', b: '1 = arrivée de la phase · 2 = départ vers la lampe (le « retour lampe »)', ana: 'Un pont-levis : baissé, les voitures passent ; levé, plus rien ne passe.' },
 sw2: { role: 'Deux interrupteurs dans un seul boîtier. Ils partagent la même arrivée de phase et ont chacun leur sortie.', b: 'L = commun (arrivée de la phase, partagée) · 1 = sortie vers la lampe 1 · 2 = sortie vers la lampe 2' },
 vv: { role: 'Un interrupteur qui ne coupe pas : il <b>aiguille</b> la phase soit vers la borne 1, soit vers la borne 2.', b: 'L = commun (le point qui bascule) · 1 et 2 = les deux sorties (les « navettes »)', ana: 'Un aiguillage de train : la voie d\'entrée (L) part soit à gauche (1), soit à droite (2).' },
 perm: { role: 'Il se place entre deux va-et-vient. À chaque appui, il <b>croise</b> ou décroise les deux navettes.', b: '1 et 2 = navettes qui arrivent · 3 et 4 = navettes qui repartent (droites ou croisées)', ana: 'Un échangeur de voies : les deux rails passent tout droit, ou se croisent.' },
 bp: { role: 'Un bouton-poussoir <b>à fermeture</b> : le contact se ferme tant qu\'on appuie, puis il revient tout seul.', b: '13 et 14 = le contact NO (ouvert au repos)', ana: 'La sonnette de la porte : ça sonne seulement pendant que tu appuies.' },
 bpnf: { role: 'Un bouton-poussoir <b>à ouverture</b> (arrêt, rouge) : le contact est fermé au repos et s\'ouvre quand on appuie.', b: '11 et 12 = le contact NF (fermé au repos)', ana: 'Comme tenir une porte ouverte : tant que personne n\'appuie, le passage est libre. Appuyer, c\'est fermer la porte.' },
 bp2: { role: 'Un bouton qui a <b>deux contacts</b> qui bougent ensemble : un NO et un NF. Quand on appuie, le NO se ferme et le NF s\'ouvre.', b: '13-14 = contact NO · 21-22 = contact NF' },
 au: { role: 'L\'<b>arrêt d\'urgence</b> (coup de poing rouge sur fond jaune). Il coupe tout et reste enfoncé (accroché) jusqu\'à ce qu\'on le déverrouille.', b: '11 et 12 = contact NF (fermé au repos), placé en tout premier dans la commande' },
 lamp: { role: 'Le point lumineux (la douille DCL au plafond). Il s\'allume quand il reçoit la phase sur L et le neutre sur N.', b: 'L = phase (le retour lampe venant de l\'interrupteur) · N = neutre · PE = terre' },
 socket: { role: 'Une prise de courant 2P+T : 2 pôles (phase et neutre) + la terre.', b: 'L = phase · N = neutre · PE = terre' },
 ce: { role: 'Le chauffe-eau : une grosse résistance qui chauffe l\'eau du ballon.', b: 'L = phase · N = neutre · PE = terre' },
 plaque: { role: 'La plaque de cuisson : un appareil puissant, sur son propre circuit (32 A).', b: 'L = phase · N = neutre · PE = terre' },
 evse: { role: 'La borne de recharge de voiture (wallbox). Appareil puissant sur circuit dédié.', b: 'L = phase · N = neutre · PE = terre' },
 voyant: { role: 'Une petite lampe de signalisation (repère H) : elle montre que quelque chose est en marche ou en défaut.', b: 'X1 et X2 = les deux bornes de la petite lampe' },
 sonn: { role: 'Le carillon de la sonnette, en <b>12 V</b> (très basse tension).', b: '1 et 2 = les deux bornes du carillon' },
 tr: { role: 'Le télérupteur : un interrupteur commandé par une bobine. À <b>chaque impulsion</b> sur la bobine, son contact change d\'état (allumé ↔ éteint).', b: 'A1 et A2 = la bobine (la commande) · 1 et 2 = le contact qui alimente la lampe', ana: 'Un stylo à bouton : clic = la pointe sort, clic = elle rentre.' },
 min: { role: 'La minuterie : une impulsion sur la bobine ferme le contact <b>pendant une durée réglée</b>, puis il se rouvre tout seul.', b: 'A1 et A2 = la bobine · 1 et 2 = le contact temporisé qui alimente la lampe', ana: 'Le bouton d\'un passage piéton : tu appuies une fois, le feu reste vert un moment, puis repasse au rouge.' },
 ct: { role: 'Le contacteur jour/nuit : un contacteur dont la bobine est commandée par le compteur. Ses deux pôles coupent phase et neutre de l\'appareil.', b: 'A1 et A2 = bobine · 1-2 = pôle de la phase · 3-4 = pôle du neutre' },
 ka: { role: 'Le relais temporisé : quand sa bobine est alimentée, il attend <b>3 secondes</b>, puis fait basculer ses contacts.', b: 'A1-A2 = bobine · 15 = commun · 16 = sortie fermée AVANT la fin du délai · 18 = sortie fermée APRÈS le délai', ana: 'Un minuteur de cuisine : tu le lances, il attend, puis « ding ! » il change d\'état.' },
 det: { role: 'Le détecteur de présence : il a besoin d\'être alimenté (L et N) pour « voir ». Quand il détecte quelqu\'un, il envoie la phase sur sa sortie L\'.', b: 'L et N = son alimentation · L\' = sortie (la phase envoyée à la lampe)' },
 crep: { role: 'L\'interrupteur crépusculaire : une cellule qui mesure la lumière. La nuit, il envoie la phase sur sa sortie L\'.', b: 'L et N = alimentation · L\' = sortie active la nuit' },
 horl: { role: 'L\'horloge programmable : elle est alimentée (L-N) et ferme son contact sec 1-2 pendant les plages horaires programmées.', b: 'L et N = alimentation de l\'horloge · 1 et 2 = contact sec (un simple interrupteur piloté par l\'heure)' },
 linky: { role: 'Le compteur communicant : son <b>contact heures creuses</b> se ferme pendant les heures creuses.', b: 'C1 et C2 = contact sec HC (fermé en heures creuses)' },
 trf: { role: 'Le transformateur de sécurité : il abaisse la tension (230 V → 12 V ou 24 V) et <b>sépare</b> complètement les deux circuits.', b: 'P1-P2 = primaire (côté 230 V) · S1-S2 = secondaire (côté très basse tension)', ana: 'Une écluse : les deux bassins ne se mélangent jamais, mais le bateau (l\'énergie) passe de l\'un à l\'autre.' },
 id: { role: 'L\'interrupteur différentiel 30 mA : il compare le courant qui part et celui qui revient. S\'il en manque, il coupe. Il protège les <b>personnes</b>.', b: '1 et N = entrée (phase et neutre du dessus) · 2 et N\' = sortie (vers les disjoncteurs)', ana: 'Le vigile qui compte les gens à l\'entrée et à la sortie.' },
 agcp: { role: 'L\'AGCP (disjoncteur de branchement) : la coupure générale de la maison, différentiel 500 mA.', b: '1 et N = arrivée du réseau · 2 et N\' = départ vers le tableau' },
 dj: { role: 'Le disjoncteur Ph+N : il protège <b>un circuit</b> contre les surcharges et les courts-circuits.', b: '1 et N = entrée (venant de l\'ID) · 2 et N\' = sortie (vers le circuit)', ana: 'Le fusible de ton corps : il « saute » quand l\'effort est trop grand, puis se réarme.' },
 fu: { role: 'Le fusible : il protège le petit circuit de commande contre les courts-circuits.', b: '1 = entrée · 2 = sortie' },
 q3: { role: 'Le sectionneur : il coupe et isole les 3 phases. On le cadenasse pour la consignation.', b: '1, 3, 5 = arrivée des phases L1, L2, L3 · 2, 4, 6 = départ' },
 km: { role: 'Le contacteur : un gros interrupteur commandé par une <b>bobine</b>. Bobine alimentée → tous ses contacts basculent en même temps.', b: 'A1-A2 = bobine · 1-2, 3-4, 5-6 = pôles de puissance (vers le moteur) · 13-14 et 33-34 = contacts auxiliaires NO · 21-22 = contact auxiliaire NF', ana: 'La pédale d\'accélérateur : ton petit pied (la bobine, petit courant) commande le gros moteur (les pôles, gros courant).' },
 rt: { role: 'Le relais thermique : il surveille le courant du moteur. En cas de surcharge, il ouvre son contact 95-96 et arrête tout.', b: '1-2, 3-4, 5-6 = passage des 3 phases vers le moteur · 95-96 = contact NF (dans la commande) · 97-98 = contact NO (voyant défaut)' },
 motor: { role: 'Le moteur asynchrone triphasé : il tourne quand il reçoit les 3 phases.', b: 'U1, V1, W1 = les 3 phases · PE = terre (carcasse)' },
 motor6: { role: 'Le moteur à 6 bornes (400/690 V) : on peut relier ses 3 bobinages en étoile ou en triangle depuis l\'extérieur.', b: 'U1, V1, W1 = débuts des bobinages · U2, V2, W2 = fins des bobinages · PE = terre' },
 volet: { role: 'Le moteur de volet roulant : une borne pour monter, une pour descendre. Il ne faut jamais alimenter les deux à la fois.', b: 'N = neutre · M = montée · D = descente · PE = terre' },
 invv: { role: 'L\'inverseur de volet : 3 positions (montée, arrêt, descente). Il envoie la phase soit vers 1, soit vers 2, jamais les deux.', b: 'L = arrivée de la phase · 1 = vers la montée · 2 = vers la descente' },
 fc: { role: 'Le fin de course : un contact actionné quand le chariot arrive au bout. Il a un contact NO et un NF.', b: '13-14 = contact NO · 21-22 = contact NF', ana: 'Le butoir au bout d\'une voie ferrée : quand le train arrive, il le sent.' },
 cart: { role: 'Le chariot, entraîné par le moteur. Il actionne les fins de course aux deux bouts de la piste.', b: 'Pas de borne : c\'est la partie mécanique.' },
};

// Mini-cours de chaque niveau
const LVDOC = {
 w1: { what: 'Allumer et éteindre une lampe avec un interrupteur. C\'est la base de toute l\'installation électrique.',
  read: 'Suis le trait de la <b>phase</b> : elle part de la source, passe par l\'interrupteur, puis va à la lampe. Le <b>neutre</b> va directement de la source à la lampe.',
  how: ['Interrupteur ouvert : la phase s\'arrête à l\'interrupteur. La lampe est éteinte.', 'Tu fermes l\'interrupteur : la phase passe et arrive sur la borne L de la lampe.', 'La lampe a la phase sur L et le neutre sur N : la boucle est fermée, elle s\'allume.'],
  tip: 'C\'est toujours la <b>phase</b> que l\'interrupteur coupe, jamais le neutre.' },
 w2: { what: 'Alimenter deux prises de courant sur le même circuit.',
  read: 'Les deux prises sont <b>en parallèle</b> : chacune reçoit la phase, le neutre et la terre.',
  how: ['La source alimente la 1re prise (L, N, PE).', 'On « repique » de la 1re prise vers la 2e : chaque fil continue vers la même borne de la prise suivante.', 'Résultat : les deux prises reçoivent 230 V, indépendamment l\'une de l\'autre.'],
  tip: 'Repiquer = relier L à L, N à N, PE à PE. Jamais de croisement !', ana: 'Comme des wagons attelés les uns aux autres : chacun reçoit le même courant venu de la locomotive.' },
 w3: { what: 'Commander deux lampes séparément depuis un seul boîtier (par exemple le plafonnier et l\'applique).',
  read: 'La phase arrive sur le <b>commun L</b> de l\'interrupteur double. La sortie 1 va à E1, la sortie 2 va à E2. Le neutre va aux deux lampes.',
  how: ['La phase arrive sur le commun L, partagé par les deux touches.', 'Touche 1 fermée : la phase sort par la borne 1 et allume E1.', 'Touche 2 fermée : la phase sort par la borne 2 et allume E2. Les deux sont indépendantes.'] },
 w4: { what: 'Commander une lampe depuis deux endroits : en haut et en bas d\'un escalier, aux deux bouts d\'un couloir.',
  read: 'Phase → commun du 1er va-et-vient. Les bornes 1 et 2 des deux interrupteurs sont reliées entre elles (les deux <b>navettes</b>). Commun du 2e → lampe.',
  how: ['Le 1er interrupteur envoie la phase sur la navette 1 ou sur la navette 2.', 'Le 2e interrupteur « écoute » la navette 1 ou la navette 2.', 'S\'ils sont sur la même navette, la phase passe : la lampe s\'allume. Sinon, elle s\'éteint. Changer n\'importe lequel des deux inverse l\'état.'],
  tip: 'Repère bien le <b>commun</b> (L) de chaque interrupteur : c\'est l\'erreur n° 1.' },
 w5: { what: 'Commander une lampe depuis 3 endroits ou plus, avec des boutons-poussoirs et un télérupteur.',
  read: 'Il y a <b>deux circuits</b> : la <b>commande</b> (les boutons en parallèle qui alimentent la bobine A1-A2) et la <b>puissance</b> (le contact 1-2 qui alimente la lampe).',
  how: ['Les 3 boutons sont en parallèle : n\'importe lequel envoie la phase sur A1.', 'La bobine reçoit une impulsion (A2 est relié au neutre) : le contact 1-2 change d\'état.', 'Le contact 1-2 laisse passer (ou coupe) la phase vers la lampe. Nouvel appui = nouvel état.'],
  tip: 'Boutons <b>en parallèle</b> : on relie toutes les bornes 13 ensemble et toutes les bornes 14 ensemble.' },
 w6: { what: 'Allumer un escalier pendant un temps limité : un appui, et la lumière s\'éteint seule après la durée réglée.',
  read: 'Même principe que le télérupteur : les boutons (en parallèle) commandent la bobine de la minuterie, et son contact 1-2 alimente la lampe.',
  how: ['Un appui sur un bouton envoie une impulsion sur la bobine A1-A2.', 'La minuterie ferme son contact 1-2 : la lampe s\'allume.', 'Après la durée réglée, le contact se rouvre tout seul : la lampe s\'éteint.'] },
 w7: { what: 'Câbler un mini-tableau : un interrupteur différentiel 30 mA qui alimente deux disjoncteurs (éclairage 16 A et prise 20 A).',
  read: 'De haut en bas : <b>source → ID → disjoncteurs → circuits</b>. Chaque appareil a une entrée en haut (1, N) et une sortie en bas (2, N\').',
  how: ['La phase et le neutre entrent dans l\'ID par le haut (1 et N).', 'De la sortie de l\'ID (2 et N\'), on alimente les deux disjoncteurs par le haut.', 'Chaque disjoncteur alimente son circuit : Q1 → interrupteur et lampe, Q2 → prise. La terre va directement aux récepteurs.'],
  tip: 'Toujours <b>entrée en haut, sortie en bas</b>. Et le neutre suit le même chemin que la phase dans l\'ID et les disjoncteurs.' },
 w8: { what: 'Ton premier circuit de commande industriel : un contacteur avec Marche et Arrêt, qui reste enclenché tout seul (auto-maintien). Le voyant H1 montre qu\'il est enclenché.',
  read: 'Suis la phase : fusible FU → arrêt S1 (NF) → marche S2 (NO) → bobine A1-A2 → neutre. Le contact <b>13-14 de KM</b> est câblé en parallèle de S2. Le voyant est alimenté par un pôle du contacteur.',
  how: ['Au repos, S1 (NF) laisse passer, S2 (NO) bloque : la bobine n\'est pas alimentée.', 'Tu appuies sur S2 : la bobine KM est alimentée, le contacteur colle. Son contact 13-14 se ferme.', 'Tu relâches S2 : le courant passe par 13-14 au lieu de S2. KM reste enclenché : c\'est l\'auto-maintien.', 'Tu appuies sur S1 : la chaîne est coupée, la bobine lâche, 13-14 se rouvre. Tout s\'arrête.'],
  ana: 'Une porte qui se cale toute seule une fois ouverte : S2 l\'ouvre, le contact 13-14 la cale, S1 retire la cale.' },
 w9: { what: 'Démarrer un vrai moteur triphasé : la partie <b>puissance</b> (les 3 phases vers le moteur) et la partie <b>commande</b> (marche/arrêt avec auto-maintien).',
  read: '<b>Puissance</b> : L1-L2-L3 → sectionneur Q → contacteur KM (1-3-5 → 2-4-6) → relais thermique F → moteur. <b>Commande</b> : FU → contact 95-96 du relais thermique → S1 → S2 + auto-maintien → bobine KM.',
  how: ['Tu fermes Q : les 3 phases arrivent en haut du contacteur, qui est encore ouvert.', 'Appui sur Marche : la bobine KM est alimentée, ses 3 pôles se ferment : le moteur tourne. L\'auto-maintien le garde enclenché.', 'Si le moteur force trop, le relais thermique ouvre 95-96 : la bobine lâche et le moteur s\'arrête.'],
  tip: 'Câble d\'abord toute la puissance (phase par phase, sans croiser), puis la commande. Le fusible de commande prend sa phase après le sectionneur.' },
 w10: { what: 'Reprendre le démarrage direct et ajouter deux voyants : H1 vert (en marche) et H2 rouge (défaut thermique).',
  read: 'H1 est alimenté à travers un contact <b>NO</b> du contacteur (33-34) : il s\'allume quand KM est enclenché. H2 est alimenté par le contact <b>97-98</b> du relais thermique : il s\'allume en cas de surcharge.',
  how: ['KM enclenché : son contact 33-34 se ferme, H1 s\'allume.', 'Surcharge : le relais thermique ouvre 95-96 (le moteur s\'arrête) et ferme 97-98 : H2 s\'allume.'] },
 w11: { what: 'Faire tourner un moteur dans les deux sens, avec deux contacteurs qui ne doivent JAMAIS être enclenchés ensemble.',
  read: '<b>Puissance</b> : KM1 transmet les phases dans l\'ordre, KM2 <b>croise L1 et L3</b>. <b>Commande</b> : deux lignes de marche (S2 avant, S3 arrière), chacune avec son auto-maintien et un contact <b>NF de l\'autre contacteur</b> (le verrouillage).',
  how: ['Appui sur S2 : KM1 colle. Son contact NF 21-22 (placé dans la ligne de KM2) s\'ouvre.', 'Tant que KM1 est enclenché, appuyer sur S3 ne fait rien : la ligne de KM2 est coupée par ce NF.', 'Appui sur S1 : tout s\'arrête. Maintenant S3 peut lancer KM2 : le moteur tourne dans l\'autre sens.'],
  ana: 'Les feux d\'un carrefour : jamais vert dans les deux sens en même temps.', tip: 'Dans la puissance, ne croise que <b>deux</b> phases sur KM2. Si tu croises les trois, le sens ne change pas !' },
 w12: { what: 'Commander une lampe depuis 3 endroits : deux va-et-vient aux extrémités et un permutateur au milieu.',
  read: 'Phase → commun de S1 → navettes → permutateur S2 (entrée 1-2, sortie 3-4) → navettes → S3 → commun de S3 → lampe.',
  how: ['Les deux va-et-vient fonctionnent comme d\'habitude.', 'Le permutateur, au milieu, laisse les navettes passer tout droit ou les croise.', 'Chaque changement, sur n\'importe lequel des 3, inverse l\'état de la lampe.'] },
 w13: { what: 'Allumer un couloir automatiquement quand quelqu\'un passe, avec un interrupteur de « marche forcée » pour le garder allumé.',
  read: 'Le détecteur est <b>alimenté</b> (L et N). Sa sortie L\' va à la lampe. L\'interrupteur S1 est câblé <b>en parallèle</b> de la sortie du détecteur.',
  how: ['Personne : le détecteur n\'envoie rien sur L\', la lampe est éteinte.', 'Quelqu\'un passe : le détecteur envoie la phase sur L\' : la lampe s\'allume.', 'S1 fermé : la phase arrive à la lampe par un autre chemin. Elle reste allumée, détection ou pas.'] },
 w14: { what: 'Monter et descendre un volet roulant avec un inverseur à 3 positions.',
  read: 'Phase → commun L de l\'inverseur. Sortie 1 → borne M (montée) du moteur. Sortie 2 → borne D (descente). Le neutre et la terre vont directement au moteur.',
  how: ['Position montée : la phase va sur M, le volet monte.', 'Position arrêt : la phase ne va nulle part.', 'Position descente : la phase va sur D, le volet descend. L\'inverseur empêche d\'alimenter M et D en même temps.'] },
 w15: { what: 'Une sonnette dont le bouton est dehors (sous la pluie) : tout le circuit du bouton doit être en <b>12 V</b> (TBTS).',
  read: 'Le 230 V s\'arrête au <b>primaire</b> du transformateur (P1-P2). Le bouton et le carillon sont uniquement sur le <b>secondaire</b> 12 V (S1-S2).',
  how: ['Le transformateur reçoit 230 V sur son primaire.', 'Il donne 12 V sur son secondaire, sans aucun lien électrique avec le 230 V.', 'Le bouton ferme la boucle du secondaire : le carillon sonne, en toute sécurité.'],
  tip: 'Jamais de fil du 230 V côté secondaire : c\'est ce qui rend le circuit sûr.' },
 w16: { what: 'Le chauffe-eau ne chauffe qu\'en heures creuses, grâce au compteur qui pilote un contacteur jour/nuit.',
  read: '<b>Puissance</b> : Q1 → pôles 1-2 et 3-4 du contacteur K1 → chauffe-eau. <b>Commande</b> : phase après Q1 → contact HC du compteur (C1-C2) → bobine A1-A2 de K1 → neutre.',
  how: ['Heures pleines : le contact HC est ouvert, la bobine K1 n\'est pas alimentée, le chauffe-eau est coupé.', 'Heures creuses : le compteur ferme C1-C2, la bobine K1 est alimentée, ses pôles se ferment.', 'Le chauffe-eau reçoit phase et neutre : il chauffe.'] },
 w17: { what: 'Câbler le tableau complet d\'un logement : AGCP, deux interrupteurs différentiels, quatre disjoncteurs et leurs circuits.',
  read: 'Comme un arbre : <b>AGCP</b> (le tronc) → <b>deux ID</b> (les branches) → <b>deux disjoncteurs sous chaque ID</b> → les récepteurs. La plaque et le lave-linge doivent être sous l\'ID de <b>type A</b>.',
  how: ['L\'AGCP alimente les deux ID par le haut.', 'L\'ID type AC alimente l\'éclairage (16 A) et les prises (20 A).', 'L\'ID type A alimente la plaque (32 A) et le lave-linge (20 A).', 'La terre va à tous les récepteurs.'] },
 w18: { what: 'Alimenter une borne de recharge par un circuit dédié, avec le bon différentiel, et la faire charger en heures creuses.',
  read: 'Comme le chauffe-eau en heures creuses, avec en plus le choix du différentiel : la borne doit être sous l\'<b>ID de type B</b>, pas sous l\'AC.',
  how: ['L\'ID type B → disjoncteur 40 A → pôles du contacteur K1 → borne.', 'Le contact HC du compteur pilote la bobine de K1.', 'En heures creuses, K1 se ferme : la voiture charge.'] },
 w19: { what: 'Allumer l\'éclairage d\'un parking uniquement la nuit ET pendant la plage horaire programmée.',
  read: 'Les deux conditions sont <b>en série</b> : la sortie L\' du crépusculaire (la nuit) passe par le contact 1-2 de l\'horloge (l\'heure) avant d\'arriver sur la bobine du contacteur. Le contacteur alimente les lampes.',
  how: ['Il fait jour : le crépusculaire n\'envoie rien. Lampes éteintes.', 'Il fait nuit mais hors plage horaire : le contact de l\'horloge est ouvert. Lampes éteintes.', 'Nuit ET plage horaire : la phase traverse les deux, la bobine K1 est alimentée, les lampes s\'allument.'],
  ana: 'Deux portes l\'une derrière l\'autre : il faut que les deux soient ouvertes pour passer. C\'est un « ET ».' },
 w20: { what: 'Commander un même contacteur depuis deux postes (chacun a sa Marche et son Arrêt), avec un arrêt d\'urgence.',
  read: 'Règle d\'or : les <b>arrêts en série</b> (AU, S1, S3, l\'un après l\'autre) et les <b>marches en parallèle</b> (S2 et S4 côte à côte, avec l\'auto-maintien).',
  how: ['N\'importe quel arrêt ouvert coupe toute la chaîne : il suffit d\'un seul pour arrêter.', 'N\'importe quelle marche suffit pour lancer le contacteur.', 'L\'arrêt d\'urgence est en tout premier : il coupe tout, et reste enfoncé.'],
  ana: 'Une file de portes (les arrêts) : une seule fermée bloque tout le monde. Plusieurs entrées (les marches) : une seule ouverte suffit pour entrer.' },
 w21: { what: 'Deux façons de faire tourner : S2 lance la marche normale (avec maintien), S3 fait tourner seulement tant qu\'on appuie (pour les réglages).',
  read: 'S3 a deux contacts : son <b>NO</b> alimente directement la bobine, et son <b>NF</b> est placé en série avec l\'auto-maintien. Appuyer sur S3 coupe donc le maintien.',
  how: ['S2 : marche normale, l\'auto-maintien garde KM enclenché.', 'S3 appuyé : son NO alimente la bobine, mais son NF coupe la branche d\'auto-maintien.', 'Tu relâches S3 : plus rien n\'alimente la bobine, le moteur s\'arrête.'] },
 w22: { what: 'Le démarrage direct, mais avec le circuit de commande (boutons, bobine) en <b>24 V</b> grâce à un transformateur. Plus sûr pour l\'opérateur.',
  read: 'La puissance ne change pas. Dans la commande, le fusible alimente le <b>primaire</b> du transformateur, et toute la chaîne (95-96, S1, S2, bobine) est sur le <b>secondaire</b> 24 V.',
  how: ['Le transformateur abaisse le 230 V en 24 V.', 'Les boutons et la bobine du contacteur (24 V) fonctionnent comme d\'habitude, mais en très basse tension.', 'L\'opérateur ne touche que des boutons en 24 V.'] },
 w23: { what: 'Démarrer un gros moteur en douceur : d\'abord en <b>étoile</b> (courant faible), puis en <b>triangle</b> après la temporisation.',
  read: 'KM1 = ligne (les phases arrivent sur U1-V1-W1). KM2 = étoile (il relie U2-V2-W2 ensemble). KM3 = triangle (il relie U2-V2-W2 aux phases). Le relais KA bascule de KM2 vers KM3 après le délai.',
  how: ['Marche : KM1 et KM2 se ferment, le moteur démarre en étoile. KA commence à compter.', 'Après 3 s, KA ouvre 15-16 (KM2 lâche) et ferme 15-18 (KM3 colle).', 'KM1 + KM3 : le moteur tourne en triangle, à pleine puissance. KM2 et KM3 sont verrouillés entre eux.'],
  ana: 'Démarrer en 1re, puis passer la 2e : on part en douceur, puis on roule normalement.' },
 w24: { what: 'Un chariot qui fait des allers-retours tout seul : il part, s\'inverse à chaque bout de piste, et recommence jusqu\'à l\'arrêt.',
  read: 'C\'est l\'inverseur (KM1 droite, KM2 gauche), mais ce sont les <b>fins de course</b> qui donnent les ordres : à chaque bout, le NF coupe un sens et le NO lance l\'autre.',
  how: ['S2 lance KM1 : le chariot part vers la droite.', 'Il arrive sur S3 : le NF de S3 coupe KM1, le NO de S3 lance KM2. Le chariot repart à gauche.', 'Il arrive sur S4 : même chose dans l\'autre sens. Et ainsi de suite jusqu\'à S1.'] },
};

// ---- construction du mini-cours d'un niveau ----
S.brief = S.brief || {};
UNITS._brief = [];
function compSVG(type, lab) { const T = WTYPES[type]; if (!T || !T.t || !T.t.length) return '';
  const old = WB; try { if (!WB) WB = { selC: null, desig: false, mode: 'play' };
    const c = { id: lab || '', type, x: 10, y: 14, label: lab || '' }; let g = wComp(c, wInit(c), null);
    T.t.forEach(([n, x, y]) => { g += `<circle cx="${10 + x}" cy="${14 + y}" r="6.5" class="term"/>`; });
    return `<div class="compill"><svg viewBox="0 0 ${T.w + 20} ${T.h + 28}" style="max-width:${Math.min(320, (T.w + 20) * 2)}px">${g}</svg></div>`; } catch (e) { return ''; } finally { WB = old; } }
function nodeTxt(lv, node) { const [id, n] = node.split('.'); const c = lv.comps.find(x => x.id === id); const T = WTYPES[c.type];
  if (c.type.startsWith('src')) return `Source <b>${n}</b>`; return `${T.name.split(' (')[0]} <b>${id}</b>, borne <b>${n}</b>`; }
function wirePlan(lv) { const pw = n => { const [id, t] = n.split('.'); const c = lv.comps.find(x => x.id === id); return c.type === 'src3' ? /^L[123]$|^PE$/.test(t) : ['q3', 'motor', 'motor6'].includes(c.type) || (['km', 'rt'].includes(c.type) && /^[1-6]$/.test(t)); };
  const fmtW = w => `<span class="wdot" style="background:${w[2] === 'vj' ? 'repeating-linear-gradient(45deg,#2e9e3e 0 4px,#f2d21b 4px 8px)' : (WCOL[w[2]] || '#888')}"></span>${nodeTxt(lv, w[0])} → ${nodeTxt(lv, w[1])}`;
  const tri = lv.comps.some(c => c.type === 'src3'); if (!tri) return [{ h: 'Le plan de câblage, fil par fil', st: lv.sol.map(fmtW) }];
  const P = lv.sol.filter(w => pw(w[0]) && pw(w[1])), C = lv.sol.filter(w => !(pw(w[0]) && pw(w[1])));
  return [{ h: 'Plan 1 : le circuit de puissance', st: P.map(fmtW) }, { h: 'Plan 2 : le circuit de commande', st: C.map(fmtW) }]; }
function buildBrief(id) {
  const lv = WLEVELS.find(l => l.id === id), D = LVDOC[id] || {}; const s = [];
  s.push({ k: 'idea', e: '🎯', h: 'Ce que fait ce montage', p: D.what || lv.goal, ana: D.ana });
  const known = new Set(Object.keys(S.brief).filter(k => S.brief[k]).flatMap(k => (WLEVELS.find(l => l.id === k) || { comps: [] }).comps.map(c => c.type)));
  const types = [...new Set(lv.comps.map(c => c.type))]; const fresh = types.filter(t => !known.has(t)), old = types.filter(t => known.has(t));
  fresh.forEach(t => { const d = COMPDOC[t] || {}; const ids = lv.comps.filter(c => c.type === t).map(c => c.id).join(', ');
    s.push({ k: 'comp', type: t, h: WTYPES[t].name, ids, p: d.role || '', b: d.b || '', ana: d.ana }); });
  if (old.length) s.push({ k: 'idea', e: '🧰', h: 'Tu connais déjà', p: old.map(t => `• <b>${WTYPES[t].name}</b> (${lv.comps.filter(c => c.type === t).map(c => c.id).join(', ')})`).join('<br>') + '<br><span class="small">Tu peux revoir leurs fiches dans les mini-cours précédents.</span>' });
  s.push({ k: 'sch', lv: id, h: 'Lire le schéma', p: D.read || 'Suis le chemin de la phase depuis la source.' });
  if (D.how) s.push({ k: 'ex', h: 'Comment ça marche', d: 'Ce qui se passe, étape par étape :', st: D.how });
  if (D.tip) s.push({ k: 'trap', h: 'Le piège à éviter', p: D.tip });
  wirePlan(lv).forEach(pl => s.push({ k: 'ex', h: pl.h, d: 'Essaie d\'abord de câbler avec le schéma. Si tu bloques, révèle les fils un par un.<br><span class="small">Code couleurs : <b>bleu</b> = neutre · <b>vert-jaune</b> = terre · marron, noir, gris = phases · les autres couleurs = retours de lampe, navettes et fils de commande.</span>', st: pl.st, plan: true }));
  const L0 = { id: 'b_' + id, title: 'Mini-cours : ' + lv.title, s, lv: id };
  UNITS._brief = UNITS._brief.filter(x => x.id !== L0.id).concat(L0); return L0;
}
