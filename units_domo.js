// ==== 4 · LEÇONS DOMOTIQUE : protocoles, énergie, maintien à domicile, calculs ====
addChap('n9', { id: 'd1', pole: 'P3', title: 'Domotique : quelle technologie choisir ?' }, [
 L('d1a', 'Filaire ou sans fil ?', [
  { k: 'idea', e: '🧵', h: 'Deux grandes familles', p: 'En <b>filaire</b> (comme KNX), les appareils communiquent par un câble bus posé dans les murs. En <b>sans fil</b> (Zigbee, Z-Wave, EnOcean, Wi-Fi…), ils communiquent par ondes radio.', svg: 'plc', ana: 'Le filaire, c\'est le téléphone fixe : très fiable, mais il faut tirer un fil. Le sans fil, c\'est le portable : pratique partout, mais il faut du réseau et de la batterie.' },
  { k: 'key', h: 'Comment choisir', f: 'Construction neuve ou gros travaux → filaire (KNX) · Rénovation sans casser les murs → sans fil', p: 'Beaucoup d\'installations mélangent les deux, reliées par une passerelle.' },
  { k: 'trap', h: 'Le sans fil n\'est pas magique', p: 'Les ondes traversent mal le béton, le métal et l\'eau. Il faut souvent ajouter des relais.' },
  { k: 'q', q: 'Pour une maison neuve où l\'on peut passer des câbles partout, on privilégie souvent :', o: ['un bus filaire comme KNX', 'uniquement des prises Wi-Fi', 'des télécommandes infrarouges', 'aucune domotique'], a: 0, e: 'En neuf, le filaire est fiable et durable : on profite des murs ouverts.' },
  { k: 'tf', q: 'Une installation peut mélanger du KNX et du sans fil.', a: true, e: 'Vrai : une passerelle les relie.' },
  { k: 'match', q: 'Associe chaque situation à la solution', p: [['Maison neuve', 'bus filaire KNX'], ['Appartement rénové sans travaux', 'objets sans fil'], ['Mélange des deux', 'passerelle']], e: 'On choisit selon le chantier.' },
 ]),
 L('d1b', 'Les protocoles sans fil', [
  { k: 'idea', e: '📡', h: 'Des langues différentes', p: 'Chaque protocole est une « langue » radio. Deux appareils doivent parler la même langue pour se comprendre, ou passer par une box qui traduit.', svg: 'wifi' },
  { k: 'key', h: 'Les principaux', f: 'Zigbee : 2,4 GHz, maillé · Z-Wave : 868 MHz en Europe, maillé · EnOcean : sans pile (récupère l\'énergie d\'un appui) · Wi-Fi : sans box spéciale, mais consomme plus · Thread + Matter : le standard récent commun', p: 'Le 868 MHz porte plus loin et traverse mieux les murs ; le 2,4 GHz est plus encombré (Wi-Fi, Bluetooth…).' },
  { k: 'idea', e: '🕸️', h: 'Le réseau maillé', p: 'Dans un réseau maillé, les appareils branchés sur secteur <b>relaient</b> les messages des autres. Plus il y en a, plus le réseau est solide. Les capteurs sur pile, eux, ne relaient pas.', ana: 'Comme une chaîne de pompiers qui se passent des seaux : chacun relaie au suivant, et le seau arrive loin.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Un capteur de porte de garage, au fond du jardin, derrière deux murs en béton. Quel protocole ?', st: ['Distance + béton : le 2,4 GHz risque de ne pas passer.', 'Un protocole en 868 MHz (Z-Wave ou EnOcean selon la box) traverse mieux.', 'Si on reste en Zigbee : ajouter un appareil sur secteur à mi-chemin pour relayer.'] },
  { k: 'q', q: 'Quel protocole fonctionne autour de 868 MHz en Europe ?', o: ['Z-Wave', 'Zigbee (le plus souvent)', 'Wi-Fi', 'Bluetooth'], a: 0, e: 'Z-Wave utilise le 868 MHz en Europe. Zigbee est le plus souvent en 2,4 GHz.' },
  { k: 'tf', q: 'Un interrupteur EnOcean peut fonctionner sans pile.', a: true, e: 'Vrai : il récupère l\'énergie de l\'appui sur la touche.' },
  { k: 'tf', q: 'Dans un réseau Zigbee, un capteur sur pile relaie les messages des autres.', a: false, e: 'Faux : ce sont les appareils sur secteur (prises, modules) qui relaient.' },
 ]),
 L('d1c', 'KNX : le principe', [
  { k: 'idea', e: '🎛️', h: 'Un bus, des messages', p: 'En KNX, tous les appareils sont reliés par un câble bus en très basse tension (environ 30 V continu). Un bouton n\'est relié à aucune lampe : il envoie un <b>message</b> (télégramme) sur le bus, et l\'actionneur qui l\'attend réagit.', svg: 'plc', ana: 'Comme un groupe de messagerie : le bouton écrit « allume » dans le groupe « Lumière entrée », et seule la sortie abonnée à ce groupe s\'exécute.' },
  { k: 'key', h: 'Deux adresses à connaître', f: 'Adresse physique : zone.ligne.appareil (ex. 1.1.5) · Adresse de groupe : principal/intermédiaire/sous-groupe (ex. 0/0/1)', p: 'L\'adresse physique identifie l\'appareil (unique). L\'adresse de groupe relie des fonctions (un bouton et une lampe).' },
  { k: 'key', h: 'Les limites', f: '64 appareils par ligne · une alimentation par ligne · logiciel de programmation : ETS', p: 'On programme chaque appareil en appuyant sur son bouton de programmation, puis en chargeant la configuration depuis ETS.' },
  { k: 'trap', h: 'Câble bus et 230 V', p: 'Le bus est en très basse tension de sécurité : on respecte l\'isolement et la séparation avec les câbles 230 V.' },
  { k: 'q', q: '« 1.1.5 » est :', o: ['une adresse physique', 'une adresse de groupe', 'une tension', 'un calibre'], a: 0, e: 'Avec des points : adresse physique (zone.ligne.appareil).' },
  { k: 'q', q: '« 0/0/1 » est :', o: ['une adresse de groupe', 'une adresse physique', 'une adresse IP', 'un code couleur'], a: 0, e: 'Avec des barres obliques : adresse de groupe.' },
  { k: 'tf', q: 'Pour commander une lampe de deux endroits en KNX, il faut un va-et-vient.', a: false, e: 'Faux : il suffit de relier les deux boutons à la même adresse de groupe.' },
  { k: 'idea', e: '🎮', h: 'Pour t\'entraîner', p: 'Le <b>simulateur KNX</b> (menu « Le métier en vrai ») te fait donner les adresses, créer les liaisons, programmer et dépanner, comme avec ETS.' },
 ]),
]);
addChap('d1', { id: 'd2', pole: 'P3', title: 'Domotique et énergie' }, [
 L('d2a', 'Le délestage', [
  { k: 'idea', e: '⚖️', h: 'Éviter que tout saute', p: 'Si on dépasse la puissance de l\'abonnement (par exemple 9 kVA), le disjoncteur de branchement coupe toute la maison. Le <b>délesteur</b> surveille la consommation et coupe brièvement les appareils <b>non prioritaires</b> (souvent le chauffage) pendant les pics.', svg: 'linky', ana: 'Comme un videur de boîte de nuit : quand la salle est pleine, il fait patienter certains dehors un moment, pour que personne ne soit écrasé.' },
  { k: 'key', h: 'Ce qu\'on déleste', f: 'Non prioritaire : chauffage, chauffe-eau, recharge de voiture · Prioritaire : éclairage, réfrigérateur, informatique', p: 'Le délestage dure souvent quelques minutes : on ne sent presque pas la différence de température.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Abonnement 9 kVA. On allume le four (3 kW) et le lave-linge (2 kW) alors que le chauffage tire 6 kW.', st: ['Total : 3 + 2 + 6 = 11 kW, plus que 9 kVA.', 'Sans délesteur : le disjoncteur de branchement coupe tout.', 'Avec délesteur : il coupe une partie du chauffage le temps du pic, la maison reste alimentée.'] },
  { k: 'q', q: 'Le délesteur coupe en priorité :', o: ['le chauffage', 'le réfrigérateur', 'l\'éclairage', 'la box Internet'], a: 0, e: 'Le chauffage supporte une courte coupure sans gêne.' },
  { k: 'tf', q: 'Le délestage permet parfois de garder un abonnement moins puissant.', a: true, e: 'Vrai : on évite d\'augmenter la puissance souscrite (et le coût de l\'abonnement).' },
  { k: 'tf', q: 'Le délesteur coupe toute la maison quand on dépasse l\'abonnement.', a: false, e: 'Faux : c\'est justement ce qu\'il évite, en ne coupant que le non prioritaire.' },
 ]),
 L('d2b', 'Piloter selon les heures et le soleil', [
  { k: 'idea', e: '🕐', h: 'Heures creuses', p: 'Avec une option heures creuses, l\'électricité est moins chère à certaines heures. Un <b>contacteur heures creuses</b> lance le chauffe-eau à ces moments-là.', svg: 'heat' },
  { k: 'idea', e: '☀️', h: 'Et avec des panneaux solaires', p: 'Si on produit plus qu\'on ne consomme, le surplus part sur le réseau. Un <b>routeur solaire</b> ou un gestionnaire d\'énergie l\'envoie plutôt vers le chauffe-eau, la recharge de la voiture ou la pompe à chaleur.', svg: 'pv', ana: 'Plutôt que de donner ton surplus de légumes du jardin, tu le mets en bocaux : rien n\'est perdu.' },
  { k: 'key', h: 'À retenir', f: 'Heures creuses → contacteur ou programmation · Surplus solaire → routeur / gestionnaire d\'énergie · Toujours garder une relance de secours', p: 'S\'il n\'y a pas de soleil plusieurs jours, la relance en heures creuses garantit l\'eau chaude.' },
  { k: 'q', q: 'Un routeur solaire sert à :', o: ['envoyer le surplus de production vers un appareil (chauffe-eau…)', 'augmenter l\'abonnement', 'couper les panneaux', 'mesurer la température'], a: 0, e: 'Il valorise le surplus au lieu de le renvoyer sur le réseau.' },
  { k: 'tf', q: 'Avec un routeur solaire, on supprime toute relance du chauffe-eau.', a: false, e: 'Faux : on garde une relance pour les jours sans soleil.' },
  { k: 'match', q: 'Associe', p: [['Heures creuses', 'contacteur jour/nuit'], ['Surplus solaire', 'routeur solaire'], ['Dépassement d\'abonnement', 'délesteur']], e: 'Chaque besoin a son appareil.' },
 ]),
 L('d2c', 'Le Linky et sa sortie TIC', [
  { k: 'idea', e: '📟', h: 'Le compteur parle', p: 'Le compteur Linky a une sortie <b>TIC</b> (télé-information client), sur les bornes <b>I1 et I2</b>, sous le capot. Elle envoie en continu les informations de consommation, environ toutes les 2 secondes.', svg: 'linky' },
  { k: 'key', h: 'Deux modes', f: 'Mode historique : 1 200 bauds (par défaut) · Mode standard : 9 600 bauds, plus d\'informations', p: 'Un gestionnaire d\'énergie ou un délesteur se branche sur I1-I2 pour connaître la consommation en temps réel.' },
  { k: 'trap', h: 'Pas la partie plombée', p: 'On se raccorde seulement sur les bornes client (I1-I2), jamais sur la partie scellée du compteur.' },
  { k: 'q', q: 'La sortie TIC du Linky se trouve sur les bornes :', o: ['I1 et I2', 'L et N', 'A1 et A2', '13 et 14'], a: 0, e: 'I1 et I2, sous le capot client.' },
  { k: 'tf', q: 'La TIC permet à un gestionnaire d\'énergie de connaître la consommation en temps réel.', a: true, e: 'Vrai : c\'est son rôle.' },
  { k: 'tf', q: 'Le mode standard est plus rapide que le mode historique.', a: true, e: 'Vrai : 9 600 bauds contre 1 200.' },
 ]),
]);
addChap('d2', { id: 'd3', pole: 'P3', title: 'Domotique, autonomie et accessibilité' }, [
 L('d3a', 'Rester chez soi plus longtemps', [
  { k: 'idea', e: '👵', h: 'La domotique au service des personnes', p: 'Pour une personne âgée ou en situation de handicap, la domotique aide à rester chez soi en sécurité : lumière automatique la nuit, volets à la voix ou au bouton, alerte en cas de chute ou de fuite.', ana: 'Comme une canne ou des lunettes : un outil discret qui compense une difficulté, sans retirer l\'autonomie.' },
  { k: 'key', h: 'Les équipements utiles', f: 'Chemin lumineux (détecteurs + balisage) · bouton d\'appel ou médaillon de téléassistance · détecteur de fuite · volets et éclairage centralisés · détecteur de fumée', p: 'On part des besoins réels de la personne, pas de la technologie.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Mme Robin se lève la nuit pour aller aux WC et a peur de tomber.', st: ['Besoin : voir clair sans chercher l\'interrupteur.', 'Solution : détecteurs de présence + balisage lumineux doux de la chambre aux WC.', 'Réglage : seulement la nuit, lumière faible pour ne pas éblouir.'] },
  { k: 'q', q: 'Le « chemin lumineux » sert à :', o: ['éclairer automatiquement le trajet de nuit pour éviter les chutes', 'décorer le jardin', 'remplacer le détecteur de fumée', 'économiser le chauffage'], a: 0, e: 'Il éclaire le trajet sans chercher d\'interrupteur.' },
  { k: 'tf', q: 'On installe une caméra dans la chambre d\'une personne âgée sans lui demander.', a: false, e: 'Faux : la vie privée et le consentement de la personne priment.' },
  { k: 'match', q: 'Associe le besoin à l\'équipement', p: [['Peur de tomber la nuit', 'chemin lumineux'], ['Besoin d\'aide rapide', 'bouton d\'appel'], ['Oubli d\'un robinet', 'détecteur de fuite']], e: 'On part toujours du besoin.' },
 ]),
 L('d3b', 'Commandes accessibles', [
  { k: 'idea', e: '♿', h: 'Rendre les commandes faciles', p: 'Boutons larges et contrastés, voyants lumineux, commandes à bonne hauteur, commande vocale ou par tablette simplifiée : la même installation devient utilisable par tous.' },
  { k: 'key', h: 'Bonnes pratiques', f: 'Simple · visible · à portée de main · une fonction par bouton · aide-mémoire écrit', p: 'Toujours faire essayer la personne avant de partir.' },
  { k: 'trap', h: 'Trop de technologie tue l\'usage', p: 'Une appli compliquée ne sera pas utilisée. Mieux vaut 3 fonctions utiles qu\'un tableau de bord rempli.' },
  { k: 'q', q: 'Pour une personne malvoyante, un bon interrupteur est :', o: ['large, contrasté, avec voyant', 'petit et discret', 'caché derrière un meuble', 'tactile sans repère'], a: 0, e: 'On le trouve et on le voit facilement.' },
  { k: 'tf', q: 'Il est utile de laisser un aide-mémoire écrit au client.', a: true, e: 'Vrai : en gros caractères, avec les fonctions principales.' },
  { k: 'tf', q: 'Plus une appli a de fonctions, plus elle sera utilisée.', a: false, e: 'Faux : la simplicité est la clé.' },
 ]),
]);
addChap('d3', { id: 'd4', pole: 'P3', title: 'Les calculs de la domotique' }, [
 L('d4a', 'Dimensionner l\'alimentation du bus', [
  { k: 'idea', e: '🔋', h: 'Chaque appareil consomme un peu', p: 'Les appareils KNX prennent leur énergie sur le bus. On additionne leurs consommations (indiquées par le fabricant) pour choisir l\'alimentation.', svg: 'battery' },
  { k: 'key', h: 'La méthode', f: 'Total = Σ consommations · on ajoute une réserve (souvent 20 %) · on choisit l\'alimentation au-dessus', p: 'Exemple de calibres courants : 160 mA, 320 mA, 640 mA.' },
  { k: 'ex', h: 'Exemple guidé', d: '20 appareils à 10 mA et 4 appareils à 12 mA.', st: ['20 × 10 = 200 mA ; 4 × 12 = 48 mA.', 'Total : 248 mA.', 'Avec 20 % de réserve : 248 × 1,2 ≈ 298 mA.', 'On choisit <b>320 mA</b>.'] },
  { k: 'n', q: '30 appareils à 10 mA chacun. Consommation totale (mA) ?', a: 300, u: 'mA', e: '30 × 10 = <b>300 mA</b>.' },
  { k: 'q', q: 'Avec 300 mA et 20 % de réserve, quelle alimentation ?', o: ['640 mA', '320 mA', '160 mA', '30 mA'], a: 0, e: '300 × 1,2 = 360 mA : 320 mA est trop juste.' },
  { k: 'tf', q: 'On choisit toujours l\'alimentation juste en dessous du besoin.', a: false, e: 'Faux : toujours au-dessus, avec une réserve.' },
 ]),
 L('d4b', 'Éclairage LED en 24 V', [
  { k: 'idea', e: '💡', h: 'Les rubans LED', p: 'Les rubans LED fonctionnent souvent en 24 V continu, avec une alimentation (transformateur électronique). Leur puissance est donnée <b>par mètre</b>.', svg: 'led' },
  { k: 'key', h: 'Les formules', f: 'P = puissance par mètre × longueur · I = P ÷ U · alimentation ≥ P + 20 %', p: 'En très basse tension, le courant est fort : attention à la section des fils et à la longueur.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Ruban de 9,6 W/m sur 4 m, en 24 V.', st: ['P = 9,6 × 4 = 38,4 W.', 'I = 38,4 ÷ 24 = 1,6 A.', 'Alimentation : 38,4 × 1,2 ≈ 46 W → on prend une <b>60 W</b>.'] },
  { k: 'n', q: 'Ruban de 12 W/m sur 5 m. Puissance (W) ?', a: 60, u: 'W', e: '12 × 5 = <b>60 W</b>.' },
  { k: 'n', q: 'Ce ruban de 60 W est en 24 V. Courant (A) ?', a: 2.5, u: 'A', e: '60 ÷ 24 = <b>2,5 A</b>.' },
  { k: 'tf', q: 'À puissance égale, un éclairage en 24 V demande plus de courant qu\'en 230 V.', a: true, e: 'Vrai : I = P ÷ U. Plus la tension est basse, plus le courant est fort.' },
 ]),
 L('d4c', 'L\'autonomie d\'un capteur sur pile', [
  { k: 'idea', e: '🔋', h: 'Combien de temps tient la pile ?', p: 'La capacité d\'une pile est donnée en <b>mAh</b>. En la divisant par la consommation moyenne du capteur (en mA), on obtient l\'autonomie en heures.', ana: 'Comme un réservoir d\'essence : contenance ÷ consommation = temps avant la panne sèche.' },
  { k: 'key', h: 'La formule', f: 'Autonomie (h) = capacité (mAh) ÷ consommation moyenne (mA) · jours = heures ÷ 24', p: 'En vrai, le froid et l\'âge de la pile réduisent l\'autonomie : on reste prudent.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Pile de 1 000 mAh, capteur à 0,05 mA en moyenne.', st: ['1 000 ÷ 0,05 = 20 000 h.', '20 000 ÷ 24 ≈ 833 jours.', 'Soit un peu plus de 2 ans.'] },
  { k: 'n', q: 'Pile 2 400 mAh, consommation 0,1 mA. Autonomie en heures ?', a: 24000, u: 'h', e: '2 400 ÷ 0,1 = <b>24 000 h</b>.' },
  { k: 'n', q: 'Et en jours ?', a: 1000, u: 'jours', e: '24 000 ÷ 24 = <b>1 000 jours</b>.' },
  { k: 'tf', q: 'Si le capteur envoie des messages plus souvent, la pile dure moins longtemps.', a: true, e: 'Vrai : chaque émission radio consomme de l\'énergie.' },
 ]),
]);
