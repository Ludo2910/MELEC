// ==== MODE BTS : BTS Électrotechnique (référentiel 2020, 1re session 2022) ====
bPole('elt', { id: 'BE1', name: 'Distribution électrique', icon: '⚡', ep: 'E4 · U4 · coef. 5 · écrit 4 h' });
bPole('elt', { id: 'BE2', name: 'Machines et électronique de puissance', icon: '🌀', ep: 'U4 · U61 · U62' });
bPole('elt', { id: 'BE3', name: 'Automatismes et réseaux industriels', icon: '🤖', ep: 'U61 · U62' });
bPole('elt', { id: 'BE4', name: 'Énergie, qualité et renouvelables', icon: '☀️', ep: 'U4 · U51' });
bPole('elt', { id: 'BE5', name: 'Maintenance et conduite de chantier', icon: '🦺', ep: 'U51 · U52 · coef. 3 chacune · CCF' });

// ---------- BE1 : distribution ----------
bChap('elt', { id: 'BEc1', pole: 'BE1', title: 'Schémas de liaison à la terre' }, [
 LB('BEc1a', 'TT, TN et IT', [
  ['i', '🌍', 'Deux lettres, deux questions', '1re lettre : comment est relié le <b>neutre</b> du transformateur (T = à la terre, I = isolé ou impédant). 2e lettre : comment sont reliées les <b>masses</b> (T = à la terre, N = au neutre).'],
  ['k', 'Comportement au 1er défaut', 'TT : courant de défaut faible → coupure par DDR · condition R<sub>A</sub> × I<sub>Δn</sub> ≤ 50 V<br>TN : défaut = court-circuit → coupure par disjoncteur ou fusible<br>IT : défaut signalé par le CPI, pas de coupure · coupure au 2e défaut', 'TN-C (PEN commun) interdit en dessous de 10 mm² en cuivre.'],
  ['x', 'Exemple guidé', 'En TT, prise de terre R<sub>A</sub> = 100 Ω. Quel DDR maximum ?', ['Condition : R<sub>A</sub> × I<sub>Δn</sub> ≤ 50 V', 'I<sub>Δn</sub> ≤ 50 / 100 = 0,5 A', 'Un DDR 500 mA (ou plus sensible) convient']],
  ['q', 'Quel schéma assure la continuité de service au 1er défaut ?', ['IT', 'TT', 'TN-S', 'TN-C'], 0, 'Idéal pour les blocs opératoires ou les process continus.'],
  ['q', 'Dans le schéma TN, les masses sont reliées :', ['au neutre', 'à une terre séparée', 'à rien', 'à la phase'], 0, 'N comme neutre.'],
  ['n', 'TT : R<sub>A</sub> = 20 Ω. I<sub>Δn</sub> maximum en A ?', 2.5, 'A', '50 / 20 = 2,5 A.'],
 ]),
]);
bChap('elt', { id: 'BEc2', pole: 'BE1', title: 'Dimensionner les canalisations et les protections' }, [
 LB('BEc2a', 'Section et chute de tension', [
  ['k', 'La démarche', '1. Courant d’emploi I<sub>B</sub><br>2. Calibre de la protection I<sub>n</sub> ≥ I<sub>B</sub><br>3. Section dont le courant admissible I<sub>z</sub> ≥ I<sub>n</sub> (avec facteurs de correction)<br>4. Vérifier la chute de tension et les courts-circuits'],
  ['k', 'Chute de tension maximale (NF C 15-100)', 'Alimentation par le réseau public BT : 3 % éclairage · 5 % autres usages<br>Poste privé HTA/BT : 6 % éclairage · 8 % autres usages', 'ΔU en tri ≈ √3 × I × (R cos φ + X sin φ).'],
  ['x', 'Exemple guidé', 'Moteur tri 400 V, P = 15 kW, cos φ = 0,85, η = 0,9.', ['Puissance absorbée = 15 / 0,9 ≈ 16,7 kW', 'I<sub>B</sub> = 16 700 / (√3 × 400 × 0,85)', 'I<sub>B</sub> ≈ 28 A → disjoncteur 32 A']],
  ['q', 'Chute de tension max pour l’éclairage alimenté par le réseau public BT ?', ['3 %', '5 %', '8 %', '10 %'], 0, '5 % pour les autres usages.'],
  ['t', 'Le courant admissible du câble doit être au moins égal au calibre de la protection.', true, 'I<sub>B</sub> ≤ I<sub>n</sub> ≤ I<sub>z</sub>.'],
  ['n', 'Charge tri 400 V, P = 6,9 kW, cos φ = 1. I<sub>B</sub> en A (arrondi) ?', 10, 'A', '6 900 / (1,732 × 400) ≈ 10 A.'],
 ]),
 LB('BEc2b', 'Courts-circuits et sélectivité', [
  ['k', 'Le courant de court-circuit', 'I<sub>cc</sub> tri ≈ U / (√3 × Z) · Z = impédance de la source jusqu’au défaut<br>Le pouvoir de coupure de l’appareil doit être ≥ I<sub>cc</sub> à l’endroit où il est installé'],
  ['i', '🎯', 'La sélectivité', 'En cas de défaut, seul le disjoncteur <b>juste en amont</b> doit déclencher. Les autres restent fermés : le reste du site continue de fonctionner.', 'Comme couper l’eau d’une seule pièce plutôt que de tout l’immeuble.'],
  ['k', 'Les types', 'Ampèremétrique (seuils différents) · chronométrique (retard de l’amont) · logique (les disjoncteurs dialoguent)'],
  ['q', 'Le pouvoir de coupure d’un disjoncteur doit être :', ['supérieur ou égal à l’I<sub>cc</sub> présumé', 'inférieur à I<sub>B</sub>', 'égal à I<sub>n</sub>', 'sans importance'], 0, 'Sinon il ne coupe pas le défaut en sécurité.'],
  ['t', 'Avec une bonne sélectivité, un défaut sur un départ ne coupe que ce départ.', true, 'C’est le but.'],
  ['q', 'Retarder volontairement le disjoncteur amont, c’est une sélectivité :', ['chronométrique', 'ampèremétrique', 'logique', 'thermique'], 0, 'On joue sur le temps.'],
 ]),
 LB('BEc2c', 'Compensation de l’énergie réactive', [
  ['i', '🔋', 'Pourquoi compenser', 'Moteurs et transformateurs consomment de l’énergie <b>réactive</b>. Elle fait circuler du courant inutile : pertes, câbles plus gros, pénalités du distributeur.'],
  ['k', 'La formule', 'Q<sub>c</sub> = P × (tan φ<sub>1</sub> − tan φ<sub>2</sub>)<br>φ<sub>1</sub> : avant compensation · φ<sub>2</sub> : objectif', 'On installe des batteries de condensateurs, fixes ou à gradins automatiques.'],
  ['x', 'Exemple guidé', 'P = 100 kW, cos φ = 0,75 → objectif 0,95.', ['tan φ<sub>1</sub> = 0,88 ; tan φ<sub>2</sub> = 0,33', 'Q<sub>c</sub> = 100 × (0,88 − 0,33)', 'Q<sub>c</sub> ≈ 55 kvar']],
  ['n', 'P = 50 kW, tan φ<sub>1</sub> = 1, tan φ<sub>2</sub> = 0,4. Q<sub>c</sub> en kvar ?', 30, 'kvar', '50 × (1 − 0,4) = 30 kvar.'],
  ['q', 'Compenser l’énergie réactive permet de :', ['réduire le courant appelé', 'augmenter la puissance active consommée', 'supprimer les harmoniques', 'changer la fréquence'], 0, 'Moins de courant pour la même puissance utile.'],
  ['t', 'On compense avec des condensateurs.', true, 'Ils fournissent du réactif que les moteurs consomment.'],
 ]),
]);
bChap('elt', { id: 'BEc3', pole: 'BE1', title: 'Postes HTA/BT et normes' }, [
 LB('BEc3a', 'Le poste de livraison et les normes', [
  ['m', 'Associe chaque norme à son domaine', [['NF C 15-100', 'installations BT'], ['NF C 13-100', 'poste de livraison HTA'], ['NF C 13-200', 'installations HTA privées'], ['NF C 18-510', 'prévention du risque électrique']], 'Un technicien supérieur doit savoir laquelle consulter.'],
  ['k', 'Les domaines de tension', 'BTA : 50 V à 500 V alternatif · BTB : 500 V à 1 000 V<br>HTA : 1 kV à 50 kV · HTB : au-delà de 50 kV', 'Le réseau de distribution HTA est souvent en 20 kV.'],
  ['i', '🏭', 'Le transformateur du site', 'Un client raccordé en HTA possède son poste : protection générale, comptage, transformateur, TGBT. Il choisit alors son schéma de liaison à la terre côté BT.'],
  ['q', 'Quelle norme traite du poste de livraison HTA ?', ['NF C 13-100', 'NF C 15-100', 'NF C 18-510', 'EN 50160'], 0, 'La NF C 13-200 couvre les installations HTA en aval.'],
  ['q', 'Une tension de 20 kV appartient au domaine :', ['HTA', 'BTB', 'HTB', 'TBT'], 0, 'HTA : de 1 à 50 kV.'],
  ['t', 'Un site alimenté par son propre poste HTA/BT peut choisir son schéma de liaison à la terre.', true, 'Contrairement à un abonné BT, raccordé en TT.'],
 ]),
]);

// ---------- BE2 : machines ----------
bChap('elt', { id: 'BEc4', pole: 'BE2', title: 'Transformateur et moteur asynchrone' }, [
 LB('BEc4a', 'Le transformateur', [
  ['k', 'Rapport de transformation', 'm = U<sub>2</sub> / U<sub>1</sub> = N<sub>2</sub> / N<sub>1</sub> ≈ I<sub>1</sub> / I<sub>2</sub><br>Rendement η = P<sub>2</sub> / P<sub>1</sub> · pertes fer (à vide) + pertes Joule (en charge)', 'Il ne fonctionne qu’en alternatif.'],
  ['x', 'Exemple guidé', 'Transformateur 20 kV / 410 V à vide.', ['m = 410 / 20 000', 'm ≈ 0,0205', 'Le courant au secondaire est environ 49 fois plus grand qu’au primaire']],
  ['i', '🔬', 'Les essais', 'Essai à vide : on mesure les <b>pertes fer</b>. Essai en court-circuit (sous tension réduite) : on mesure les <b>pertes Joule</b> nominales.'],
  ['n', 'Transfo 230 V / 12 V. Rapport m (2 décimales) ?', 0.05, '', '12 / 230 ≈ 0,052.'],
  ['q', 'L’essai à vide permet de mesurer :', ['les pertes fer', 'les pertes Joule', 'la résistance de terre', 'le cos φ du moteur'], 0, 'À vide, le courant est faible : les pertes Joule sont négligeables.'],
  ['t', 'Un transformateur abaisseur augmente le courant au secondaire.', true, 'La puissance se conserve (aux pertes près).'],
 ]),
 LB('BEc4b', 'Le moteur asynchrone triphasé', [
  ['k', 'Vitesse et glissement', 'n<sub>s</sub> = 60 × f / p (tr/min) · p = nombre de paires de pôles<br>g = (n<sub>s</sub> − n) / n<sub>s</sub>', 'À 50 Hz : 2 pôles → 3 000 tr/min · 4 pôles → 1 500 tr/min.'],
  ['x', 'Exemple guidé', 'Moteur 4 pôles, 50 Hz, tourne à 1 450 tr/min.', ['p = 2 → n<sub>s</sub> = 60 × 50 / 2 = 1 500 tr/min', 'g = (1 500 − 1 450) / 1 500', 'g ≈ 3,3 %']],
  ['k', 'Couplage', 'Plaque 230/400 V sur réseau 400 V → étoile (Y)<br>Plaque 400/690 V sur réseau 400 V → triangle (Δ)'],
  ['n', 'Moteur 6 pôles (p = 3) à 50 Hz. n<sub>s</sub> en tr/min ?', 1000, 'tr/min', '60 × 50 / 3 = 1 000.'],
  ['q', 'Plaque 230/400 V, réseau 400 V : couplage ?', ['Étoile', 'Triangle', 'Indifférent', 'Impossible'], 0, 'Chaque enroulement supporte 230 V.'],
  ['t', 'Un moteur asynchrone tourne toujours un peu moins vite que le champ tournant.', true, 'C’est le glissement qui crée le couple.'],
 ]),
]);
bChap('elt', { id: 'BEc5', pole: 'BE2', title: 'Variateurs et convertisseurs' }, [
 LB('BEc5a', 'Le variateur de fréquence', [
  ['i', '🎚️', 'Changer la vitesse', 'Pour changer la vitesse d’un moteur asynchrone, on change la <b>fréquence</b>. Le variateur redresse le réseau, puis recrée un alternatif à la fréquence voulue (onduleur MLI).'],
  ['k', 'Loi U/f constant', 'Pour garder le couple, la tension évolue avec la fréquence : 400 V à 50 Hz → 200 V à 25 Hz', 'Gros intérêt énergétique sur les pompes et ventilateurs : la puissance varie à peu près avec le cube de la vitesse.'],
  ['k', 'Chaîne interne', 'Redresseur (AC → DC) → bus continu filtré → onduleur (DC → AC variable)'],
  ['q', 'Pour réduire la vitesse d’un moteur asynchrone, le variateur :', ['baisse la fréquence', 'augmente la fréquence', 'inverse deux phases', 'coupe le neutre'], 0, 'n<sub>s</sub> = 60 f / p.'],
  ['q', 'Avec U/f constant, à 25 Hz la tension vaut environ :', ['200 V', '400 V', '100 V', '50 V'], 0, '400 × 25/50 = 200 V.'],
  ['t', 'Un ventilateur à mi-vitesse consomme environ la moitié de sa puissance nominale.', false, 'Plutôt 1/8 : la puissance varie à peu près avec le cube de la vitesse.'],
 ]),
 LB('BEc5b', 'Redresseurs et harmoniques', [
  ['k', 'Pont de diodes monophasé (PD2)', 'Tension moyenne en sortie : U<sub>moy</sub> = 2 Û / π ≈ 0,9 × U<sub>eff</sub>'],
  ['i', '〰️', 'Les harmoniques', 'Les convertisseurs absorbent un courant <b>non sinusoïdal</b>. Il se décompose en un fondamental (50 Hz) et des harmoniques (150 Hz, 250 Hz…).'],
  ['k', 'Taux de distorsion', 'THD = √(Σ I<sub>h</sub>²) / I<sub>1</sub>', 'En triphasé, les harmoniques de rang 3 s’additionnent dans le <b>neutre</b> : il peut chauffer plus que les phases.'],
  ['n', 'PD2 sur 230 V efficaces. U<sub>moy</sub> ≈ 0,9 × U. Résultat en V ?', 207, 'V', '0,9 × 230 = 207 V.'],
  ['q', 'L’harmonique de rang 3 a une fréquence de :', ['150 Hz', '50 Hz', '100 Hz', '300 Hz'], 0, '3 × 50 Hz.'],
  ['t', 'Les harmoniques de rang 3 peuvent surcharger le conducteur neutre.', true, 'Ils sont en phase sur les 3 phases et s’additionnent.'],
 ]),
]);

// ---------- BE3 : automatismes ----------
bChap('elt', { id: 'BEc6', pole: 'BE3', title: 'Grafcet et automates' }, [
 LB('BEc6a', 'Lire et écrire un Grafcet', [
  ['k', 'Les éléments', 'Étape (carré) · étape initiale (double carré) · transition et réceptivité (condition)<br>Action associée à l’étape (rectangle à droite)'],
  ['k', 'Les règles', 'Une transition est franchie si l’étape d’avant est active ET la réceptivité vraie<br>Le franchissement active l’étape suivante et désactive la précédente'],
  ['x', 'Exemple guidé', 'Remplissage d’une cuve.', ['Étape 0 : attente. Réceptivité : dcy (départ cycle).', 'Étape 1 : action « ouvrir V1 ». Réceptivité : niveau haut.', 'Étape 2 : action « moteur agitateur ». Réceptivité : t/2/30 s.', 'Retour à l’étape 0.']],
  ['q', 'Comment représente-t-on l’étape initiale ?', ['Un double carré', 'Un rond', 'Un trait épais', 'Un losange'], 0, 'Elle est active à la mise en route.'],
  ['t', 'Une transition se franchit dès que la réceptivité est vraie, même si l’étape précédente est inactive.', false, 'Il faut les deux conditions.'],
  ['q', 'La réceptivité est :', ['la condition pour passer à l’étape suivante', 'l’action réalisée', 'le nom de l’automate', 'une sortie'], 0, 'Elle est écrite à côté de la transition.'],
 ]),
 LB('BEc6b', 'Entrées, sorties et signaux', [
  ['k', 'Types de signaux', 'TOR (tout ou rien) : capteur fin de course, bouton<br>Analogique : 4-20 mA ou 0-10 V (pression, température)', 'Le 4-20 mA détecte une coupure de fil : 0 mA = défaut, 4 mA = zéro de mesure.'],
  ['x', 'Exemple guidé', 'Capteur 4-20 mA pour 0 à 10 bar. Il envoie 12 mA.', ['Plage utile : 20 − 4 = 16 mA', '12 − 4 = 8 mA, soit la moitié', 'Pression = 5 bar']],
  ['n', 'Capteur 4-20 mA pour 0 à 100 °C. Il envoie 8 mA. Température en °C ?', 25, '°C', '(8 − 4) / 16 × 100 = 25 °C.'],
  ['q', 'Pourquoi le 4-20 mA est-il apprécié ?', ['Il détecte la rupture du câble', 'Il ne consomme rien', 'Il remplace le réseau', 'Il est plus rapide qu’Ethernet'], 0, 'Un courant nul signale un défaut.'],
  ['t', 'Un fin de course mécanique est une entrée TOR.', true, 'Il est soit ouvert, soit fermé.'],
 ]),
]);
bChap('elt', { id: 'BEc7', pole: 'BE3', title: 'Réseaux industriels et supervision' }, [
 LB('BEc7a', 'Les réseaux de terrain', [
  ['m', 'Associe chaque réseau à sa description', [['Modbus RTU', 'maître-esclave sur RS-485'], ['Modbus TCP', 'Modbus sur Ethernet, port 502'], ['Profinet', 'Ethernet industriel temps réel'], ['IO-Link', 'liaison point à point avec un capteur']], 'Un même site en utilise souvent plusieurs.'],
  ['i', '🖥️', 'La supervision', 'Le superviseur (SCADA) affiche les synoptiques, les alarmes et les courbes. Il ne doit pas remplacer les sécurités câblées, qui restent indépendantes du réseau.'],
  ['k', 'Cybersécurité industrielle', 'Segmenter les réseaux · changer les mots de passe par défaut · limiter les accès à distance · tracer les connexions'],
  ['q', 'Un arrêt d’urgence doit :', ['rester câblé, indépendant du réseau', 'passer uniquement par le Wi-Fi', 'dépendre du superviseur', 'être logiciel uniquement'], 0, 'La sécurité ne doit pas dépendre d’une communication.'],
  ['t', 'Modbus RTU fonctionne en maître-esclave.', true, 'Le maître interroge, l’esclave répond.'],
  ['q', 'Que fait un SCADA ?', ['Superviser : synoptiques, alarmes, historiques', 'Couper les courts-circuits', 'Mesurer la terre', 'Remplacer l’automate'], 0, 'Supervisory Control And Data Acquisition.'],
 ]),
]);

// ---------- BE4 : énergie ----------
bChap('elt', { id: 'BEc8', pole: 'BE4', title: 'Qualité de l’énergie' }, [
 LB('BEc8a', 'La norme EN 50160', [
  ['i', '📏', 'Ce que le réseau doit fournir', 'La norme EN 50160 décrit les caractéristiques de la tension fournie par les réseaux publics : niveau, fréquence, creux, déséquilibre, harmoniques.'],
  ['k', 'Les valeurs clés en BT', 'Tension : U<sub>n</sub> ± 10 % pour 95 % des valeurs moyennes sur 10 min, chaque semaine<br>Fréquence : 50 Hz ± 1 % (49,5 à 50,5 Hz) en temps normal, toujours entre 47 et 52 Hz'],
  ['i', '🔍', 'Diagnostiquer', 'Un analyseur de réseau enregistre pendant une semaine. On compare les résultats aux limites pour savoir si le problème vient du réseau ou de l’installation.'],
  ['q', 'Tolérance de la tension BT selon EN 50160 ?', ['± 10 %', '± 1 %', '± 25 %', '± 3 %'], 0, 'Sur 95 % des moyennes 10 minutes d’une semaine.'],
  ['n', 'Tension minimale tolérée en temps normal sur un réseau 230 V à −10 % ?', 207, 'V', '230 × 0,9 = 207 V.'],
  ['t', 'Une campagne de mesure EN 50160 dure en général une semaine.', true, 'Les limites sont exprimées sur une semaine.'],
 ]),
 LB('BEc8b', 'Efficacité énergétique industrielle', [
  ['k', 'Les leviers', 'Variateurs sur pompes et ventilateurs · moteurs à haut rendement (classes IE) · compensation du réactif · chasse aux fuites d’air comprimé · comptage par usage'],
  ['x', 'Exemple guidé', 'Ventilateur de 11 kW ramené à 80 % de sa vitesse.', ['Puissance ≈ 11 × 0,8³', '0,8³ = 0,512', 'Puissance ≈ 5,6 kW : presque moitié moins']],
  ['i', '📊', 'Mesurer avant d’agir', 'On ne gère bien que ce qu’on mesure : des compteurs par départ permettent de trouver les gros consommateurs et de vérifier les gains.'],
  ['q', 'Quel levier est le plus efficace sur un ventilateur surdimensionné ?', ['Un variateur de vitesse', 'Un registre fermé à moitié', 'Un plus gros moteur', 'Un contacteur'], 0, 'Freiner l’air avec un registre gaspille l’énergie.'],
  ['t', 'Les fuites d’air comprimé représentent une perte d’énergie électrique.', true, 'Le compresseur tourne pour rien.'],
  ['n', 'Pompe de 10 kW à 50 % de sa vitesse. Puissance approximative en kW ?', 1.25, 'kW', '10 × 0,5³ = 1,25 kW.'],
 ]),
]);
bChap('elt', { id: 'BEc9', pole: 'BE4', title: 'Photovoltaïque et recharge de véhicules' }, [
 LB('BEc9a', 'Installation photovoltaïque', [
  ['k', 'De la cellule au réseau', 'Modules en série (chaîne ou string) → boîte de jonction → onduleur → réseau ou autoconsommation<br>P crête (Wc) : puissance dans les conditions standard de test', 'Guide de référence : UTE C 15-712-1.'],
  ['w', 'Oublier que la partie courant continu reste sous tension tant qu’il y a de la lumière : on ne peut pas « couper » des modules éclairés. Le continu entretient aussi les arcs électriques.'],
  ['x', 'Exemple guidé', 'Chaîne de 12 modules de 41 V (tension de fonctionnement).', ['Tension de la chaîne = 12 × 41', '= 492 V en courant continu', 'L’onduleur doit accepter cette tension (et la tension à vide, plus haute par temps froid)']],
  ['n', '20 modules de 400 Wc. Puissance crête en kWc ?', 8, 'kWc', '20 × 400 = 8 000 Wc = 8 kWc.'],
  ['q', 'Quel appareil transforme le continu des modules en alternatif ?', ['L’onduleur', 'Le redresseur', 'Le transformateur', 'Le parafoudre'], 0, 'Il synchronise aussi la production sur le réseau.'],
  ['t', 'Des modules photovoltaïques éclairés restent sous tension même si l’onduleur est arrêté.', true, 'D’où les précautions côté continu.'],
 ]),
 LB('BEc9b', 'IRVE : bornes de recharge', [
  ['k', 'La réglementation', 'Au-delà de 3,7 kW : installation par un professionnel qualifié IRVE (décret du 12 janvier 2017)<br>Chaque point de recharge : protection différentielle 30 mA dédiée', 'Recharge normale : de 3,7 à 22 kW · rapide : au-delà de 22 kW.'],
  ['x', 'Exemple guidé', 'Borne monophasée 32 A sous 230 V.', ['P = 230 × 32', 'P ≈ 7,4 kW', 'Plus de 3,7 kW → qualification IRVE obligatoire']],
  ['i', '🔌', 'Pilotage', 'La gestion d’énergie peut moduler la puissance de charge pour ne pas dépasser l’abonnement ou pour charger avec la production solaire.'],
  ['q', 'À partir de quelle puissance la qualification IRVE est-elle obligatoire ?', ['Au-delà de 3,7 kW', 'Au-delà de 22 kW', 'Toujours', 'Au-delà de 50 kW'], 0, 'Sauf petites prises domestiques ≤ 3,7 kW non ouvertes au public.'],
  ['n', 'Borne triphasée 400 V, 16 A, cos φ = 1. Puissance en kW (1 décimale) ?', 11.1, 'kW', '√3 × 400 × 16 ≈ 11 085 W ≈ 11,1 kW.'],
  ['t', 'Chaque point de recharge doit avoir son différentiel 30 mA.', true, 'Exigence du décret de 2017.'],
 ]),
]);

// ---------- BE5 : maintenance et chantier ----------
bChap('elt', { id: 'BEc10', pole: 'BE5', title: 'Consignation et maintenance' }, [
 LB('BEc10a', 'Les étapes de la consignation', [
  ['k', 'Les 5 étapes (NF C 18-510)', '1. Séparation de toutes les sources<br>2. Condamnation en position ouverte (cadenas + pancarte)<br>3. Identification de l’ouvrage sur le lieu de travail<br>4. Vérification d’absence de tension (VAT)<br>5. Mise à la terre et en court-circuit (MALT-CC)', 'En HTA, la MALT-CC est toujours obligatoire. En BT, elle l’est s’il y a un risque de tension induite ou de réalimentation.'],
  ['w', 'Faire la VAT avec un multimètre non adapté ou sans tester le VAT avant et après sur une source connue.'],
  ['q', 'Quelle étape vient juste après la condamnation ?', ['L’identification', 'La VAT', 'La MALT-CC', 'La séparation'], 0, 'On s’assure de travailler sur le bon ouvrage.'],
  ['t', 'La mise à la terre et en court-circuit est toujours obligatoire en HTA.', true, 'Elle protège contre une remise sous tension accidentelle.'],
  ['q', 'Qui réalise la consignation ?', ['Un chargé de consignation (BC ou HC)', 'N’importe quel exécutant', 'Le client', 'Le fournisseur d’énergie'], 0, 'Habilitation spécifique.'],
 ]),
 LB('BEc10b', 'Fiabilité et AMDEC', [
  ['k', 'Les indicateurs', 'MTBF : temps moyen entre pannes · MTTR : temps moyen de réparation<br>Disponibilité D = MTBF / (MTBF + MTTR)'],
  ['k', 'AMDEC', 'Pour chaque mode de défaillance : Criticité C = F × G × D<br>F : fréquence · G : gravité · D : probabilité de non-détection', 'On traite d’abord les criticités les plus élevées.'],
  ['x', 'Exemple guidé', 'MTBF = 950 h, MTTR = 50 h.', ['D = 950 / (950 + 50)', 'D = 950 / 1 000', 'D = 95 %']],
  ['n', 'F = 3, G = 4, D = 2. Criticité ?', 24, '', '3 × 4 × 2 = 24.'],
  ['q', 'Pour améliorer la disponibilité, on peut :', ['réduire le MTTR', 'augmenter le MTTR', 'réduire le MTBF', 'supprimer la maintenance'], 0, 'Des réparations plus rapides : pièces en stock, procédures.'],
  ['t', 'Dans l’AMDEC, la criticité est le produit de la fréquence, de la gravité et de la non-détection.', true, 'C = F × G × D.'],
 ]),
]);
bChap('elt', { id: 'BEc11', pole: 'BE5', title: 'Conduire un chantier électrique' }, [
 LB('BEc11a', 'Organiser et suivre un chantier', [
  ['k', 'Les documents', 'PPSPS : plan particulier de sécurité et de protection de la santé<br>Planning (Gantt) · compte rendu de réunion de chantier · DOE en fin de chantier'],
  ['i', '👷', 'Le rôle du technicien supérieur', 'Il prépare, répartit le travail, commande le matériel, suit l’avancement et le budget, et fait le lien avec le client et les autres corps d’état.', 'Un chef d’orchestre : il ne joue pas tous les instruments, mais il garde le tempo.'],
  ['x', 'Exemple guidé', 'Le matériel du TGBT arrivera avec une semaine de retard.', ['Identifier les tâches qui en dépendent.', 'Vérifier si elles sont sur le chemin critique.', 'Avancer d’autres tâches (tirage de câbles).', 'Informer le client et noter la décision au compte rendu.']],
  ['q', 'Quel document traite de la sécurité propre à l’entreprise sur un chantier ?', ['Le PPSPS', 'Le CCTP', 'La DPGF', 'Le DOE'], 0, 'Chaque entreprise rédige le sien.'],
  ['t', 'Un retard sur une tâche du chemin critique retarde la fin du chantier.', true, 'Ces tâches n’ont aucune marge.'],
  ['q', 'Le DOE est remis :', ['à la fin du chantier', 'avant la commande', 'au démarrage', 'jamais'], 0, 'Il décrit ce qui a réellement été installé.'],
 ]),
]);
