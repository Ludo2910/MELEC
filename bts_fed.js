// ==== MODE BTS : BTS FED option C « Domotique et bâtiments communicants » ====
bPole('fed', { id: 'BF1', name: 'Physique et énergétique du bâtiment', icon: '🌡️', ep: 'E4 · U42 · coef. 2 · écrit 2 h' });
bPole('fed', { id: 'BF2', name: 'Analyse et définition d’un système', icon: '🧭', ep: 'E4 · U41 · coef. 4 · écrit 4 h' });
bPole('fed', { id: 'BF3', name: 'Réseaux et protocoles du bâtiment', icon: '🔗', ep: 'E4 · U41 · E5' });
bPole('fed', { id: 'BF4', name: 'Intervention sur les systèmes', icon: '🛠️', ep: 'E5 · U5 · coef. 5 · CCF' });
bPole('fed', { id: 'BF5', name: 'Projet et épreuve de synthèse', icon: '📁', ep: 'E6 · coef. 8' });

// ---------- BF1 : physique et énergétique ----------
bChap('fed', { id: 'BFc1', pole: 'BF1', title: 'Thermique du bâtiment' }, [
 LB('BFc1a', 'Conduction, résistance thermique et U', [
  ['i', '🧱', 'La chaleur traverse les parois', 'La chaleur va toujours du chaud vers le froid. Une paroi la freine plus ou moins : c’est sa <b>résistance thermique R</b>.', 'Comme une résistance électrique freine le courant : l’écart de température joue le rôle de la tension, le flux de chaleur celui du courant.'],
  ['k', 'Les formules', 'R = e / λ (m²·K/W) · R<sub>totale</sub> = R<sub>si</sub> + ΣR + R<sub>se</sub><br>U = 1 / R<sub>totale</sub> (W/m²·K) · Φ = U × S × ΔT (W)', 'λ (lambda) : conductivité du matériau en W/(m·K). Plus λ est petit, plus le matériau isole.'],
  ['x', 'Exemple guidé', 'Mur de 20 m², laine de 0,12 m (λ = 0,04), R<sub>si</sub> + R<sub>se</sub> = 0,17. Intérieur 19 °C, extérieur −5 °C.', ['R laine = 0,12 / 0,04 = 3 m²·K/W', 'R totale = 3 + 0,17 = 3,17', 'U = 1 / 3,17 ≈ 0,32 W/m²·K', 'Φ = 0,32 × 20 × 24 ≈ 151 W']],
  ['n', 'Paroi U = 0,5 W/m²·K, S = 10 m², ΔT = 20 K. Flux en W ?', 100, 'W', 'Φ = 0,5 × 10 × 20 = 100 W.'],
  ['q', 'Un bon isolant a :', ['un λ faible', 'un λ élevé', 'un U élevé', 'une R faible'], 0, 'λ faible → R élevée → U faible.'],
  ['t', 'Plus le coefficient U d’une paroi est petit, moins elle laisse passer la chaleur.', true, 'U est l’inverse de la résistance totale.'],
 ]),
 LB('BFc1b', 'Puissance d’un émetteur et d’un réseau d’eau', [
  ['k', 'Chaleur transportée par un fluide', 'P = q<sub>m</sub> × c × ΔT<br>Eau : P (W) ≈ 1,16 × q<sub>v</sub> (L/h) × ΔT<br>Air : P (W) ≈ 0,34 × q<sub>v</sub> (m³/h) × ΔT', 'c eau ≈ 4 180 J/(kg·K) ; 1,16 Wh pour chauffer 1 L d’eau de 1 K.'],
  ['x', 'Exemple guidé', 'Un radiateur reçoit 100 L/h d’eau, départ 70 °C, retour 55 °C.', ['ΔT = 70 − 55 = 15 K', 'P = 1,16 × 100 × 15', 'P ≈ 1 740 W']],
  ['i', '🔁', 'Le COP d’une pompe à chaleur', 'COP = chaleur fournie / électricité consommée. Un COP de 3 donne 3 kWh de chaleur pour 1 kWh d’électricité : le reste est puisé dans l’air, l’eau ou le sol.'],
  ['n', 'PAC : 9 kW de chaleur pour 3 kW électriques. COP ?', 3, '', 'COP = 9 / 3 = 3.'],
  ['n', 'Ventilation : 340 m³/h d’air, ΔT = 10 K. Puissance en W ?', 1156, 'W', 'P ≈ 0,34 × 340 × 10 = 1 156 W.'],
  ['q', 'Si on double le débit d’eau à ΔT constant, la puissance :', ['double', 'est divisée par 2', 'ne change pas', 'est multipliée par 4'], 0, 'P est proportionnelle au débit.'],
 ]),
 LB('BFc1c', 'Air humide et condensation', [
  ['i', '💧', 'L’air transporte de l’eau', 'L’air contient de la vapeur d’eau. L’<b>humidité relative (HR)</b> compare cette vapeur au maximum possible à cette température.', 'Une éponge : l’air chaud est une grosse éponge, l’air froid une petite. Refroidi, l’air « déborde » : il condense.'],
  ['k', 'À retenir', 'HR = p<sub>v</sub> / p<sub>vs</sub> × 100 %<br>Point de rosée : température où l’air atteint 100 % HR → condensation', 'Le diagramme de l’air humide (de Mollier ou Carrier) relie température, HR, humidité absolue et enthalpie.'],
  ['w', 'Croire qu’un air chauffé devient plus sec en eau. Chauffé, il garde la même quantité d’eau : seule sa <b>HR</b> baisse.'],
  ['q', 'Pourquoi des gouttes apparaissent sur une vitre froide ?', ['L’air atteint son point de rosée au contact de la vitre', 'La vitre fuit', 'L’air chaud contient moins d’eau', 'La HR baisse'], 0, 'Refroidi sous son point de rosée, l’air condense.'],
  ['t', 'Si on chauffe un air sans ajouter d’eau, son humidité relative baisse.', true, 'La capacité d’accueil augmente, la quantité d’eau reste la même.'],
  ['q', 'Quel outil relie température, HR et enthalpie de l’air ?', ['Le diagramme de l’air humide', 'Le diagramme de Bode', 'Le Grafcet', 'L’abaque de Moody'], 0, 'C’est l’outil du traitement d’air (CTA).'],
 ]),
]);
bChap('fed', { id: 'BFc2', pole: 'BF1', title: 'Fluides, électricité et énergies' }, [
 LB('BFc2a', 'Débit, pression et pompes', [
  ['k', 'Les bases', 'q<sub>v</sub> = S × v (m³/s) · P<sub>hydraulique</sub> = ρ × g × q<sub>v</sub> × H<br>Pertes de charge : elles augmentent avec la vitesse (à peu près avec v²)', 'H : hauteur manométrique totale en mètres de colonne d’eau.'],
  ['x', 'Exemple guidé', 'Tube de section 0,0005 m² où l’eau circule à 1 m/s.', ['q<sub>v</sub> = 0,0005 × 1 = 0,0005 m³/s', 'soit 0,5 L/s', 'soit 1 800 L/h']],
  ['i', '⚙️', 'Point de fonctionnement', 'Une pompe fonctionne là où sa <b>courbe</b> croise la courbe du réseau. Fermer une vanne fait monter la pression et baisser le débit.'],
  ['n', 'S = 0,002 m², v = 1,5 m/s. Débit en L/s ?', 3, 'L/s', '0,002 × 1,5 = 0,003 m³/s = 3 L/s.'],
  ['q', 'Si la vitesse double dans un tuyau, les pertes de charge :', ['sont environ multipliées par 4', 'doublent exactement', 'baissent', 'ne changent pas'], 0, 'Elles varient à peu près comme v².'],
  ['t', 'Le point de fonctionnement d’une pompe est l’intersection de sa courbe et de celle du réseau.', true, 'C’est là que débit et pression s’équilibrent.'],
 ]),
 LB('BFc2b', 'Électricité appliquée au bâtiment', [
  ['k', 'Puissances en alternatif', 'Mono : P = U I cos φ · Tri : P = √3 U I cos φ<br>Q = √3 U I sin φ · S = √3 U I', 'U = 400 V entre phases, 230 V entre phase et neutre.'],
  ['x', 'Exemple guidé', 'CTA triphasée 400 V, 8 A, cos φ = 0,85.', ['P = √3 × 400 × 8 × 0,85', 'P ≈ 1,732 × 2 720', 'P ≈ 4,7 kW']],
  ['i', '☀️', 'Production locale', 'Panneaux photovoltaïques et autoconsommation : le bâtiment consomme d’abord ce qu’il produit. La GTB peut décaler les usages (eau chaude, recharge) vers les heures de production.'],
  ['n', 'Moteur mono 230 V, 5 A, cos φ = 0,8. P en W ?', 920, 'W', '230 × 5 × 0,8 = 920 W.'],
  ['q', 'En triphasé 400 V, la tension entre une phase et le neutre vaut :', ['230 V', '400 V', '690 V', '127 V'], 0, '400 / √3 ≈ 230 V.'],
  ['t', 'Un mauvais cos φ augmente le courant pour une même puissance utile.', true, 'I = P / (√3 U cos φ).'],
 ]),
]);

// ---------- BF2 : analyse et définition ----------
bChap('fed', { id: 'BFc3', pole: 'BF2', title: 'Réglementation énergétique' }, [
 LB('BFc3a', 'RE2020 et décret tertiaire', [
  ['i', '🏗️', 'Deux textes à connaître', 'La <b>RE2020</b> fixe les exigences pour les bâtiments <b>neufs</b>. Le dispositif <b>Éco Énergie Tertiaire</b> (« décret tertiaire ») oblige les bâtiments tertiaires <b>existants</b> à réduire leur consommation.'],
  ['k', 'RE2020 : les indicateurs', 'Bbio (besoin bioclimatique) · Cep et Cep,nr (consommation d’énergie primaire) · Ic énergie et Ic construction (carbone) · DH (confort d’été, degrés-heures)'],
  ['k', 'Décret tertiaire', 'Bâtiments ≥ 1 000 m² de tertiaire<br>−40 % en 2030 · −50 % en 2040 · −60 % en 2050 (énergie finale, par rapport à une année de référence entre 2010 et 2019)<br>Déclaration annuelle sur la plateforme OPERAT', 'On peut aussi viser un objectif en valeur absolue (kWh/m²/an) fixé par type d’activité.'],
  ['q', 'Quel seuil de surface déclenche le décret tertiaire ?', ['1 000 m²', '100 m²', '5 000 m²', '290 m²'], 0, 'Au moins 1 000 m² dédiés au tertiaire, sur un bâtiment ou un site.'],
  ['q', 'Objectif de réduction pour 2030 ?', ['−40 %', '−60 %', '−20 %', '−50 %'], 0, '−40 % en 2030, −50 % en 2040, −60 % en 2050.'],
  ['t', 'Les consommations du décret tertiaire se déclarent sur la plateforme OPERAT.', true, 'Chaque année, gérée par l’ADEME.'],
 ]),
 LB('BFc3b', 'Le décret BACS et les classes de GTB', [
  ['i', '🏢', 'BACS = automatisation obligatoire', 'Le décret BACS impose un <b>système d’automatisation et de contrôle</b> (une GTB) dans les bâtiments tertiaires dont le chauffage ou la climatisation dépasse un seuil de puissance.'],
  ['k', 'Le calendrier', 'Existants > 290 kW : depuis le 1er janvier 2025<br>Existants entre 70 et 290 kW : reporté au 1er janvier 2030 (décret du 26 décembre 2025)<br>Neufs > 70 kW : depuis le 8 avril 2024'],
  ['k', 'Classes NF EN ISO 52120-1', 'A : haute performance · B : avancée · C : standard (référence) · D : non économe', 'En pratique, une GTB de classe D ne répond pas aux objectifs. Les classes A et B ouvrent droit aux CEE (fiche BAT-TH-116).'],
  ['q', 'Depuis quand les bâtiments existants de plus de 290 kW doivent-ils être équipés ?', ['1er janvier 2025', '1er janvier 2030', '8 avril 2024', '1er janvier 2027'], 0, 'Le seuil de 70 kW pour l’existant a été repoussé à 2030.'],
  ['t', 'La norme NF EN ISO 52120-1 classe les GTB de A à D.', true, 'A est la plus performante, D la moins.'],
  ['q', 'Quelle classe de GTB ne permet pas d’atteindre les objectifs ?', ['D', 'A', 'B', 'C'], 0, 'La classe D est non économe en énergie.'],
 ]),
 LB('BFc3c', 'Eau chaude sanitaire et légionelles', [
  ['i', '🦠', 'Un risque sanitaire', 'Les légionelles se développent dans l’eau tiède, autour de 25 à 45 °C. Elles sont dangereuses quand on les respire (douches).'],
  ['k', 'Les températures réglementaires', 'Sortie de production : ≥ 55 °C (stockages de plus de 400 L)<br>Réseau et retour de boucle : ≥ 50 °C<br>Points de puisage de toilette : ≤ 50 °C (contre les brûlures)', 'Arrêté du 30 novembre 2005. L’eau froide doit rester sous 20 °C.'],
  ['w', 'Baisser la consigne du ballon sous 55 °C pour « économiser » : c’est réduire la sécurité sanitaire. On économise plutôt en isolant et en équilibrant la boucle.'],
  ['q', 'Température minimale en sortie de production d’ECS ?', ['55 °C', '40 °C', '70 °C', '45 °C'], 0, 'Ou une montée en température suffisante au moins une fois par 24 h.'],
  ['q', 'Pourquoi limite-t-on à 50 °C aux points de toilette ?', ['Pour éviter les brûlures', 'Pour économiser l’eau', 'Pour tuer les légionelles', 'Pour la pression'], 0, 'On mitige au plus près du point d’usage.'],
  ['t', 'Le retour de boucle d’ECS doit rester au moins à 50 °C.', true, 'Une GTB surveille souvent cette température.'],
 ]),
]);
bChap('fed', { id: 'BFc4', pole: 'BF2', title: 'Analyser un besoin et un système' }, [
 LB('BFc4a', 'Du besoin client au cahier des charges', [
  ['i', '🗣️', 'Écouter avant de proposer', 'C1 du référentiel : analyser les besoins du client. On transforme des envies (« je veux du confort ») en <b>exigences mesurables</b> (« 19 °C en occupation, 16 °C la nuit »).'],
  ['k', 'Les outils', 'Bête à cornes : à qui rend-il service ? sur quoi agit-il ? dans quel but ?<br>Diagramme des exigences (SysML) · cahier des charges fonctionnel'],
  ['x', 'Exemple guidé', 'Une école veut « réduire sa facture de chauffage ».', ['Exigence 1 : programmation horaire par zone.', 'Exigence 2 : réduit à 16 °C hors occupation.', 'Exigence 3 : suivi des consommations mensuelles.', 'Critère : −15 % de kWh sur un an.']],
  ['q', 'Une exigence bien écrite est :', ['mesurable', 'vague', 'esthétique seulement', 'secrète'], 0, 'Sinon impossible de vérifier à la réception.'],
  ['t', 'La bête à cornes répond aux questions « à qui, sur quoi, dans quel but ».', true, 'C’est l’outil d’expression du besoin.'],
  ['q', 'Quel diagramme SysML liste les exigences ?', ['Le diagramme des exigences', 'Le diagramme de séquence', 'Le Grafcet', 'Le diagramme de Gantt'], 0, 'Requirement diagram.'],
 ]),
 LB('BFc4b', 'Architecture d’une GTB', [
  ['i', '🏛️', 'Trois étages', 'Une GTB s’organise en <b>niveaux</b> : le terrain (capteurs, actionneurs), l’automatisme (automates, régulateurs) et la supervision (poste de gestion).', 'Comme une entreprise : les ouvriers sur le terrain, les chefs d’équipe qui décident vite, la direction qui voit tout.'],
  ['k', 'GTB ou GTC ?', 'GTC : gère un lot technique (par ex. le chauffage)<br>GTB : centralise tous les lots (CVC, éclairage, accès, comptage)'],
  ['k', 'La liste des points', 'Chaque information a un type : entrée TOR, entrée analogique, sortie TOR, sortie analogique, compteur', 'Elle sert à chiffrer, programmer et réceptionner.'],
  ['q', 'Où se trouvent les sondes et les vannes ?', ['Au niveau terrain', 'Au niveau supervision', 'Dans le cloud uniquement', 'Au niveau direction'], 0, 'Le terrain mesure et agit.'],
  ['t', 'Une GTC centralise tous les lots techniques d’un bâtiment.', false, 'C’est la GTB. La GTC gère un seul lot.'],
  ['q', 'Une sonde de température 0-10 V est une :', ['entrée analogique', 'sortie TOR', 'entrée TOR', 'sortie analogique'], 0, 'Elle envoie une valeur continue à l’automate.'],
 ]),
]);

// ---------- BF3 : réseaux et protocoles ----------
bChap('fed', { id: 'BFc5', pole: 'BF3', title: 'Bus et protocoles du bâtiment' }, [
 LB('BFc5a', 'KNX, le bus du bâtiment', [
  ['k', 'KNX TP en bref', 'Bus 2 fils en très basse tension (environ 30 V) · 9 600 bit/s<br>Adresse physique zone.ligne.participant (ex. 1.1.5)<br>Adresse de groupe : relie émetteurs et récepteurs (ex. 1/0/1)', 'Programmation avec le logiciel ETS.'],
  ['i', '🧩', 'Topologie', 'Les participants sont sur des <b>lignes</b> (64 par segment), regroupées en <b>zones</b> par des coupleurs. Chaque ligne a son alimentation de bus.'],
  ['x', 'Exemple guidé', 'Un bouton doit allumer 3 luminaires.', ['Créer l’adresse de groupe 1/1/1 « Salle 1 éclairage ».', 'Lier l’objet « commutation » du bouton à 1/1/1.', 'Lier l’objet « commutation » des 3 actionneurs à 1/1/1.', 'Télécharger avec ETS.']],
  ['q', 'Que représente l’adresse 1.2.7 ?', ['Zone 1, ligne 2, participant 7', 'Groupe 1, fonction 2', 'Une adresse IP', 'Le 7e bouton du groupe 1'], 0, 'C’est une adresse physique, unique par appareil.'],
  ['t', 'Plusieurs appareils peuvent partager la même adresse de groupe.', true, 'C’est tout l’intérêt : un ordre, plusieurs récepteurs.'],
  ['q', 'Quel logiciel sert à programmer une installation KNX ?', ['ETS', 'TIA Portal', 'AutoCAD', 'Excel'], 0, 'ETS est l’outil officiel de l’association KNX.'],
 ]),
 LB('BFc5b', 'DALI, Modbus, BACnet, M-Bus', [
  ['m', 'Associe chaque protocole à son usage', [['DALI', 'éclairage'], ['M-Bus', 'relevé de compteurs'], ['BACnet', 'GTB multi-marques'], ['Modbus', 'dialogue maître-esclave simple']], 'Chaque protocole a son terrain de jeu.'],
  ['k', 'DALI', '2 fils sans polarité · 64 adresses par ligne · 16 groupes · 16 scènes'],
  ['k', 'Modbus et BACnet', 'Modbus RTU sur RS-485 (jusqu’à 247 esclaves) · Modbus TCP sur port 502<br>BACnet (ISO 16484-5) : objets normalisés (Analog Input, Binary Output…), sur IP ou MS/TP', 'Une passerelle traduit d’un protocole à l’autre.'],
  ['q', 'Combien d’adresses courtes sur une ligne DALI ?', ['64', '16', '247', '255'], 0, '64 ballasts ou drivers par ligne.'],
  ['q', 'Port TCP par défaut de Modbus TCP ?', ['502', '80', '47808', '443'], 0, '47808 (0xBAC0) est le port de BACnet/IP.'],
  ['t', 'Une passerelle permet de faire dialoguer deux protocoles différents.', true, 'Par exemple KNX vers BACnet pour remonter en supervision.'],
 ]),
 LB('BFc5c', 'Le réseau IP du bâtiment', [
  ['k', 'Adressage', 'Adresse IP + masque (ex. 192.168.10.20 /24) · passerelle · DNS<br>Hôtes en /24 : 2⁸ − 2 = 254'],
  ['i', '🛡️', 'Séparer les réseaux', 'Le réseau technique (GTB, caméras) doit être <b>séparé</b> du réseau bureautique : VLAN, pare-feu, mots de passe changés, mises à jour.', 'Comme ne pas donner les clés de la chaufferie à tous les visiteurs.'],
  ['n', 'Combien d’hôtes dans un réseau /26 ?', 62, '', '2^(32−26) − 2 = 64 − 2 = 62.'],
  ['q', 'À quoi sert un VLAN ?', ['Séparer logiquement des réseaux sur un même switch', 'Augmenter le débit Wi-Fi', 'Alimenter les caméras', 'Remplacer le routeur'], 0, 'Chaque VLAN est un réseau isolé.'],
  ['t', 'Laisser les mots de passe par défaut d’un automate GTB est une faille de sécurité.', true, 'C’est l’une des premières attaques tentées.'],
 ]),
]);

// ---------- BF4 : intervention ----------
bChap('fed', { id: 'BFc6', pole: 'BF4', title: 'Régulation' }, [
 LB('BFc6a', 'Boucle de régulation et PID', [
  ['i', '🔄', 'Mesurer, comparer, corriger', 'Une boucle fermée compare la <b>mesure</b> à la <b>consigne</b> et agit pour réduire l’écart.', 'Comme toi sous la douche : trop froid, tu tournes vers le chaud ; trop chaud, tu reviens.'],
  ['k', 'Les trois actions', 'P (proportionnelle) : réagit à l’écart, laisse un écart statique<br>I (intégrale) : annule l’écart statique, trop forte → oscillations<br>D (dérivée) : anticipe, freine les variations rapides'],
  ['k', 'Loi d’eau', 'La température de départ chauffage dépend de la température extérieure : plus il fait froid, plus l’eau part chaude.'],
  ['q', 'Quelle action supprime l’écart statique ?', ['L’intégrale', 'La proportionnelle seule', 'La dérivée', 'Aucune'], 0, 'L’intégrale cumule l’écart dans le temps.'],
  ['t', 'Une action intégrale trop forte peut faire osciller la régulation.', true, 'Elle « en fait trop » et dépasse la consigne.'],
  ['q', 'Dans une loi d’eau, si la température extérieure baisse, le départ :', ['monte', 'baisse', 'reste fixe', 's’arrête'], 0, 'On compense des déperditions plus fortes.'],
 ]),
]);
bChap('fed', { id: 'BFc7', pole: 'BF4', title: 'Mise en service, maintenance et sécurité' }, [
 LB('BFc7a', 'Mettre en service une installation communicante', [
  ['k', 'Les étapes', '1. Contrôles hors tension (câblage, repérage, isolement)<br>2. Mise sous tension et paramétrage<br>3. Essais point à point (chaque entrée, chaque sortie)<br>4. Essais fonctionnels (scénarios)<br>5. Procès-verbal et formation de l’exploitant'],
  ['x', 'Essai point à point', 'Vérifier la sonde de température de la salle 12', ['Lire la valeur en supervision : 20,8 °C.', 'Comparer avec un thermomètre étalonné : 21,0 °C.', 'Écart acceptable : point validé dans la liste des points.']],
  ['w', 'Passer directement aux scénarios sans essais point à point : au premier défaut, impossible de savoir si c’est le câblage, l’adresse ou la programmation.'],
  ['q', 'Pourquoi faire des essais point à point ?', ['Valider chaque entrée et sortie séparément', 'Gagner du temps sur les PV', 'Remplacer la formation', 'Tester le Wi-Fi'], 0, 'On isole les défauts un par un.'],
  ['t', 'La mise en service se termine par un procès-verbal et la formation de l’exploitant.', true, 'L’exploitant doit savoir utiliser ce qu’on lui livre.'],
  ['q', 'Quel document sert de check-list pendant les essais ?', ['La liste des points', 'Le PPSPS', 'La facture', 'Le permis de construire'], 0, 'Chaque point y est coché.'],
 ]),
 LB('BFc7b', 'Maintenance et diagnostic', [
  ['k', 'Les types de maintenance', 'Corrective : après la panne (palliative = provisoire, curative = définitive)<br>Préventive systématique : selon un calendrier<br>Préventive conditionnelle : selon une mesure (encrassement d’un filtre)<br>Prévisionnelle : selon une tendance analysée'],
  ['i', '📉', 'La GTB aide à prévoir', 'Une pression différentielle qui monte sur un filtre de CTA annonce son encrassement : on le change avant la perte de débit.'],
  ['q', 'Changer un filtre quand sa perte de charge dépasse un seuil, c’est de la maintenance :', ['préventive conditionnelle', 'corrective curative', 'systématique', 'palliative'], 0, 'Elle est déclenchée par une mesure.'],
  ['t', 'Une réparation provisoire pour redémarrer vite est une maintenance palliative.', true, 'La curative viendra ensuite.'],
  ['q', 'Un diagnostic commence par :', ['recueillir les symptômes et l’historique', 'remplacer la carte', 'tout redémarrer', 'appeler le fabricant'], 0, 'Comprendre avant d’agir.'],
 ]),
 LB('BFc7c', 'Habilitations et fluides', [
  ['k', 'Habilitation électrique (NF C 18-510)', 'B1V/B2V : exécutant / chargé de travaux au voisinage · BR : chargé d’intervention générale<br>BC : chargé de consignation · BE essai, mesurage, vérification, manœuvre', 'Le technicien de maintenance GTB a souvent besoin de BR et BE.'],
  ['i', '❄️', 'Fluides frigorigènes', 'Manipuler un fluide frigorigène (climatisation, PAC) exige une <b>attestation d’aptitude</b> et une entreprise qui détient une attestation de capacité.'],
  ['q', 'Quelle habilitation pour dépanner une armoire de GTB sous tension en BT ?', ['BR', 'B0', 'H2', 'BS seulement'], 0, 'BR : intervention générale en basse tension.'],
  ['t', 'On peut récupérer un fluide frigorigène sans attestation si on fait attention.', false, 'L’attestation d’aptitude est obligatoire.'],
  ['q', 'BC désigne :', ['le chargé de consignation', 'le chargé de chantier', 'le bureau de contrôle', 'un exécutant'], 0, 'C pour consignation.'],
 ]),
]);

// ---------- BF5 : projet ----------
bChap('fed', { id: 'BFc8', pole: 'BF5', title: 'Conduire un projet de bâtiment' }, [
 LB('BFc8a', 'Le dossier de consultation (DCE)', [
  ['k', 'Les pièces du DCE', 'CCAP : clauses administratives (délais, pénalités)<br>CCTP : clauses techniques (matériels, performances)<br>DPGF ou BPU : décomposition du prix · plans', 'Le CCTP est la bible technique : en cas de doute, on s’y réfère.'],
  ['x', 'Exemple guidé', 'Chiffrer un lot « commande d’éclairage DALI ».', ['Lire le CCTP : nombre de luminaires, scénarios demandés.', 'Faire les quantités à partir des plans.', 'Ajouter matériel + main-d’œuvre + mise en service.', 'Remplir la DPGF ligne par ligne.']],
  ['q', 'Quelle pièce décrit les performances techniques attendues ?', ['Le CCTP', 'Le CCAP', 'La DPGF', 'Le permis'], 0, 'T comme technique.'],
  ['t', 'Le CCAP fixe les délais et les pénalités de retard.', true, 'A comme administratif.'],
  ['q', 'La DPGF sert à :', ['décomposer le prix global', 'décrire les plans', 'planifier le chantier', 'habiliter le personnel'], 0, 'Décomposition du prix global et forfaitaire.'],
 ]),
 LB('BFc8b', 'Planning, réception et garanties', [
  ['k', 'Planifier', 'Gantt : barres dans le temps · PERT : chemin critique (les tâches qui ne peuvent pas prendre de retard)'],
  ['k', 'Après les travaux', 'OPR → réception (avec ou sans réserves) → levée des réserves → DOE remis<br>Garanties : parfait achèvement 1 an · bon fonctionnement 2 ans · décennale 10 ans', 'DOE : dossier des ouvrages exécutés (plans à jour, notices, liste des points).'],
  ['q', 'Le chemin critique regroupe :', ['les tâches sans marge', 'les tâches les moins chères', 'les tâches faites la nuit', 'toutes les tâches'], 0, 'Un retard sur l’une retarde tout le projet.'],
  ['q', 'Durée de la garantie de bon fonctionnement (biennale) ?', ['2 ans', '1 an', '10 ans', '5 ans'], 0, 'Elle couvre les équipements dissociables.'],
  ['t', 'Le DOE contient les plans conformes à ce qui a réellement été installé.', true, 'Indispensable pour la maintenance future.'],
 ]),
]);
