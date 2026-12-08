// ==== LEXIQUE COMPLET : tous les termes techniques expliqués ====
// {t: terme, s: explication courte (affichée dans la phrase la 1re fois), d: définition, a: comparaison, th: thème, svg: dessin, b: mot de base (souligné 1 fois par leçon)}
const THEMES = ['Les bases', 'Protections et tableau', 'Câbles et matériel', 'Commande et moteurs', 'Repères sur les schémas', 'Mesures', 'Énergies et confort', 'Réseaux et communication', 'Sécurité et habilitation', 'Normes, chantier et entreprise', 'Matières générales'];
const LX = (t, s, d, th, o = {}) => Object.assign({ t, s, d, th }, o);
const LEX2 = [
 // --- les bases ---
 LX('tension', 'la « poussée » de l\'électricité, en volts', 'La tension (U) est ce qui pousse le courant dans un circuit. Elle se mesure en volts (V). Une prise : 230 V.', 'Les bases', { b: 1, a: 'La pression de l\'eau dans un tuyau.' }),
 LX('courant', 'la quantité d\'électricité qui circule, en ampères', 'Le courant (ou intensité, I) est la quantité d\'électricité qui passe chaque seconde. Il se mesure en ampères (A).', 'Les bases', { b: 1, a: 'Le débit d\'eau dans un tuyau.' }),
 LX('intensité', 'autre nom du courant, en ampères', 'Synonyme de courant électrique : I, en ampères (A).', 'Les bases', { b: 1 }),
 LX('résistance', 'ce qui freine le courant, en ohms', 'La résistance (R) freine le passage du courant. Elle se mesure en ohms (Ω). C\'est aussi le nom d\'un composant qui chauffe (radiateur).', 'Les bases', { b: 1, a: 'Un tuyau étroit qui freine l\'eau.' }),
 LX('puissance', 'ce que fait l\'appareil à chaque instant, en watts', 'La puissance (P) dit à quel rythme un appareil consomme ou fournit de l\'énergie. En watts (W).', 'Les bases', { b: 1, a: 'La vitesse d\'une voiture.' }),
 LX('énergie', 'puissance × temps, en kWh', 'L\'énergie (W ou E) est la puissance utilisée pendant un certain temps : W = P × t, souvent en kilowattheures (kWh).', 'Les bases', { b: 1, a: 'La distance parcourue par une voiture.' }),
 LX('phase', 'le fil qui amène la tension (souvent marron)', 'Le conducteur de phase (L) est porté à la tension du réseau (230 V par rapport au neutre). C\'est le fil dangereux. Couleurs : marron, noir, gris, rouge…', 'Les bases', { b: 1, svg: 'socket' }),
 LX('neutre', 'le fil de retour du courant (bleu)', 'Le conducteur neutre (N) ramène le courant vers le transformateur. Il est toujours bleu.', 'Les bases', { b: 1 }),
 LX('conducteur', 'un fil (ou une matière) qui laisse passer le courant', 'Un conducteur est un matériau (cuivre, aluminium) ou un fil qui laisse passer le courant. Contraire : isolant.', 'Les bases', { b: 1 }),
 LX('isolant', 'matière qui bloque le courant (plastique, caoutchouc)', 'Un isolant ne laisse pas passer le courant : plastique (PVC), caoutchouc, verre. Il entoure les fils pour qu\'on ne touche pas le cuivre.', 'Les bases', { b: 1 }),
 LX('circuit', 'un chemin fermé pour le courant', 'Un circuit est une boucle : source → fils → récepteur → retour. Dans une maison, chaque ligne protégée par un disjoncteur est aussi appelée « un circuit ».', 'Les bases', { b: 1, a: 'Un circuit de petit train : s\'il manque un rail, rien ne passe.' }),
 LX('récepteur', 'l\'appareil qui utilise l\'électricité', 'Lampe, moteur, radiateur, four : tout appareil qui transforme l\'électricité en lumière, mouvement, chaleur…', 'Les bases', { b: 1 }),
 LX('alternatif', 'courant qui change de sens 50 fois par seconde', 'Le courant alternatif (AC, symbole ~) change de sens en permanence : 50 fois par seconde en France. C\'est celui des prises.', 'Les bases', { b: 1 }),
 LX('continu', 'courant qui va toujours dans le même sens', 'Le courant continu (DC, symbole ⎓) va toujours dans le même sens : piles, batteries, panneaux solaires.', 'Les bases', { b: 1 }),
 LX('fréquence', 'nombre d\'allers-retours par seconde, en hertz', 'La fréquence (f) compte les cycles par seconde, en hertz (Hz). Le réseau français : 50 Hz.', 'Les bases', { b: 1 }),
 LX('période', 'durée d\'un aller-retour', 'La période (T) est la durée d\'un cycle complet : T = 1 ÷ f. À 50 Hz : 20 ms.', 'Les bases', { b: 1 }),
 LX('volt', 'unité de tension (V)', 'Unité de la tension électrique, symbole V.', 'Les bases', { b: 1 }),
 LX('ampère', 'unité de courant (A)', 'Unité du courant électrique, symbole A.', 'Les bases', { b: 1 }),
 LX('watt', 'unité de puissance (W)', 'Unité de la puissance, symbole W. 1 kW = 1 000 W.', 'Les bases', { b: 1 }),
 LX('ohm', 'unité de résistance (Ω)', 'Unité de la résistance électrique, symbole Ω (oméga).', 'Les bases', { b: 1 }),
 LX('hertz', 'unité de fréquence (Hz)', 'Unité de fréquence : nombre de cycles par seconde.', 'Les bases', { b: 1 }),
 LX('kWh', 'kilowattheure : l\'unité d\'énergie de la facture', '1 kWh = l\'énergie consommée par un appareil de 1 000 W pendant 1 heure.', 'Les bases'),
 LX('RMS', 'valeur efficace (en anglais)', 'Root Mean Square : la valeur efficace d\'une tension alternative. Un multimètre « True RMS » mesure correctement même les signaux déformés.', 'Mesures'),
 LX('UL', 'tension limite qu\'on peut toucher sans danger (50 V)', 'Tension limite conventionnelle de contact : 50 V en local sec, 25 V en local mouillé.', 'Sécurité et habilitation'),
 // --- protections et tableau ---
 LX('calibre', 'le courant maximum prévu pour l\'appareil', 'Le calibre (In) d\'un disjoncteur ou d\'un fusible est le courant qu\'il laisse passer en permanence. Au-delà, il finit par couper. Exemple : C16 = calibre 16 A.', 'Protections et tableau', { b: 1, svg: 'dj' }),
 LX('bilame', 'deux métaux collés qui se courbent en chauffant', 'Lame faite de deux métaux qui ne se dilatent pas pareil : en chauffant, elle se courbe et fait déclencher le disjoncteur (protection contre les surcharges).', 'Protections et tableau', { a: 'Comme une feuille de papier collée sur du plastique fin : quand ça chauffe, ça se tord.' }),
 LX('pôle', 'un des conducteurs coupés par l\'appareil', 'Un pôle est un chemin coupé par l\'appareil. Un disjoncteur « Ph+N » coupe 2 pôles (phase et neutre), un tétrapolaire en coupe 4.', 'Protections et tableau', { b: 1 }),
 LX('disjoncteur divisionnaire', 'le disjoncteur d\'un seul circuit', 'Disjoncteur du tableau qui protège un seul circuit (éclairage, prises…), par opposition au disjoncteur général (AGCP).', 'Protections et tableau', { svg: 'dj' }),
 LX('BT', 'basse tension (jusqu\'à 1 000 V en alternatif)', 'Basse tension : de 50 à 1 000 V en alternatif (BTA + BTB).', 'Protections et tableau'),
 LX('BTB', 'basse tension B : de 500 à 1 000 V', 'Domaine de tension de 500 à 1 000 V en alternatif.', 'Protections et tableau'),
 LX('HTB', 'haute tension B : plus de 50 kV', 'Domaine de tension au-dessus de 50 000 V : le grand transport d\'électricité.', 'Protections et tableau'),
 LX('IT', 'schéma où le neutre est isolé de la terre', 'Schéma de liaison à la terre où le neutre est Isolé : l\'installation continue de fonctionner au premier défaut (hôpitaux, process).', 'Protections et tableau'),
 LX('TN', 'schéma où les masses sont reliées au neutre', 'Schéma de liaison à la terre où les masses sont reliées au Neutre : un défaut devient un court-circuit, coupé par les disjoncteurs.', 'Protections et tableau'),
 LX('PEN', 'un seul fil qui fait neutre ET terre', 'Conducteur qui sert à la fois de neutre (N) et de protection (PE), en schéma TN-C.', 'Protections et tableau'),
 LX('DDA', 'détecteur d\'arc électrique', 'Dispositif de détection de défaut d\'arc : il coupe quand il repère les petits arcs d\'une connexion desserrée, avant l\'incendie.', 'Protections et tableau'),
 LX('RCD', 'différentiel (en anglais)', 'Residual Current Device : le dispositif différentiel en anglais.', 'Protections et tableau'),
 LX('LES', 'liaison qui met au même potentiel les métaux de la salle de bain', 'Liaison équipotentielle supplémentaire : relie à la terre les éléments métalliques de la salle de bain.', 'Protections et tableau'),
 // --- câbles et matériel ---
 LX('section', 'la grosseur du fil de cuivre, en mm²', 'La section est la surface du cuivre d\'un fil, en mm² (1,5 – 2,5 – 6…). Plus le courant est fort, plus il faut une grosse section.', 'Câbles et matériel', { b: 1, svg: 'cable', a: 'La largeur d\'une route : plus il y a de voitures, plus elle doit être large.' }),
 LX('âme', 'le cuivre au centre du fil', 'La partie conductrice (cuivre) d\'un fil ou d\'un câble, à l\'intérieur de l\'isolant.', 'Câbles et matériel', { svg: 'cable' }),
 LX('borne', 'l\'endroit où on serre un fil', 'Point de raccordement d\'un appareil, où l\'on visse ou enfiche un fil. Chaque borne a un repère (L, N, A1, 13…).', 'Câbles et matériel', { b: 1 }),
 LX('gaine', 'enveloppe extérieure d\'un câble (ou tube souple)', 'Enveloppe qui protège un câble, ou conduit souple dans lequel on passe les fils.', 'Câbles et matériel', { b: 1 }),
 LX('goulotte', 'boîtier long au mur qui cache les fils', 'Profilé fixé au mur, avec un couvercle, dans lequel on range les fils et câbles.', 'Câbles et matériel'),
 LX('H07V-U', 'fil rigide 450/750 V isolé PVC', 'Fil à âme rigide massive, isolant PVC, 450/750 V : le fil des tableaux et des conduits.', 'Câbles et matériel', { svg: 'cable' }),
 LX('H07V-K', 'fil souple 450/750 V isolé PVC', 'Fil à âme souple (multibrins), isolant PVC.', 'Câbles et matériel'),
 LX('H07RN-F', 'câble souple caoutchouc (chantier, rallonges)', 'Câble souple à isolant et gaine caoutchouc, résistant : rallonges, appareils mobiles, chantier.', 'Câbles et matériel'),
 LX('U1000 R2V', 'câble rigide 1 000 V pour installation fixe', 'Câble de norme française, 0,6/1 kV, isolant en polyéthylène réticulé, gaine PVC : très utilisé en installation fixe.', 'Câbles et matériel', { svg: 'cable' }),
 LX('PVC', 'plastique isolant très courant', 'Polychlorure de vinyle : plastique utilisé comme isolant et gaine de nombreux câbles, et pour les tubes.', 'Câbles et matériel'),
 LX('SC/APC', 'connecteur de fibre optique vert', 'Connecteur de fibre optique à embout poli en angle, de couleur verte, utilisé sur les prises de fibre.', 'Réseaux et communication', { svg: 'fibre' }),
 // --- commande et moteurs ---
 LX('bobine', 'fil enroulé qui crée un aimant quand le courant passe', 'Enroulement de fil qui devient un électroaimant quand il est alimenté : il fait coller un contacteur ou un relais.', 'Commande et moteurs', { b: 1 }),
 LX('spire', 'un tour de fil d\'une bobine', 'Un tour de fil enroulé. Une bobine de 500 spires = 500 tours.', 'Commande et moteurs', { svg: 'transfo' }),
 LX('contact', 'pièce qui s\'ouvre ou se ferme pour couper ou laisser passer', 'Partie d\'un appareil qui ferme ou ouvre un circuit. NO : ouvert au repos. NF : fermé au repos.', 'Commande et moteurs', { b: 1 }),
 LX('actionneur', 'ce qui agit : moteur, lampe, vérin', 'Élément qui transforme l\'énergie en action (mouvement, lumière, chaleur).', 'Commande et moteurs'),
 LX('pré-actionneur', 'ce qui distribue l\'énergie à l\'actionneur (contacteur…)', 'Élément commandé par l\'automate ou les boutons, qui distribue l\'énergie : contacteur, relais, variateur.', 'Commande et moteurs'),
 LX('capteur', 'l\'œil de la machine', 'Il détecte une information (présence, position, température) et l\'envoie à la commande.', 'Commande et moteurs', { b: 1 }),
 LX('automate', 'ordinateur industriel qui commande une machine', 'Automate programmable (API) : lit les capteurs, exécute un programme, commande les sorties.', 'Commande et moteurs', { svg: 'plc' }),
 LX('API', 'automate programmable industriel', 'Automate programmable industriel : l\'ordinateur robuste qui commande une machine.', 'Commande et moteurs', { svg: 'plc' }),
 LX('TOR', 'tout ou rien : 0 ou 1', 'Signal Tout Ou Rien : seulement deux états, comme un interrupteur.', 'Commande et moteurs'),
 LX('IHM', 'écran pour piloter une machine', 'Interface homme-machine : écran, boutons ou voyants qui permettent à l\'opérateur de dialoguer avec la machine.', 'Commande et moteurs'),
 LX('PT100', 'sonde de température', 'Sonde de température dont la résistance varie avec la chaleur (100 Ω à 0 °C).', 'Commande et moteurs'),
 LX('couple', 'la force de rotation d\'un moteur', 'Le couple est la « force qui fait tourner » l\'arbre d\'un moteur, en newton-mètres (N·m).', 'Commande et moteurs', { a: 'La force que tu mets sur une clé pour dévisser un écrou.' }),
 LX('rendement', 'part de l\'énergie vraiment utile', 'η = puissance utile ÷ puissance absorbée. Toujours inférieur à 1 (100 %) : une partie se perd en chaleur.', 'Commande et moteurs'),
 // --- énergies et confort ---
 LX('PAC', 'pompe à chaleur', 'Pompe à chaleur : appareil qui prend la chaleur dehors pour chauffer la maison.', 'Énergies et confort', { svg: 'pac' }),
 LX('VMC', 'ventilation mécanique contrôlée', 'Ventilation mécanique contrôlée : renouvelle l\'air en aspirant dans les pièces humides.', 'Énergies et confort', { svg: 'vmc' }),
 LX('BMS', 'électronique qui surveille une batterie', 'Battery Management System : système qui surveille et protège une batterie (charge, température).', 'Énergies et confort'),
 LX('IRC', 'qualité du rendu des couleurs d\'une lampe', 'Indice de rendu des couleurs : plus il est proche de 100, plus les couleurs paraissent naturelles.', 'Énergies et confort'),
 LX('GTB', 'gestion technique du bâtiment', 'Système qui supervise chauffage, ventilation, éclairage et compteurs d\'un bâtiment pour économiser l\'énergie.', 'Énergies et confort'),
 LX('KNX', 'protocole de domotique et GTB', 'Standard de communication pour la domotique et la gestion de bâtiment, filaire ou radio.', 'Réseaux et communication'),
 LX('DALI', 'protocole de commande de l\'éclairage', 'Protocole numérique dédié au pilotage des luminaires (variation, scénarios).', 'Réseaux et communication'),
 LX('FTTH', 'la fibre jusqu\'au logement', 'Fiber To The Home : la fibre optique arrive jusqu\'à l\'intérieur du logement.', 'Réseaux et communication', { svg: 'fibre' }),
 LX('routeur', 'la box qui relie la maison à Internet', 'Appareil qui relie le réseau local à Internet et oriente les données.', 'Réseaux et communication'),
 LX('switch', 'relie les appareils d\'un réseau local', 'Commutateur : appareil à plusieurs prises RJ45 qui relie les appareils d\'un même réseau local.', 'Réseaux et communication'),
 LX('protocole', 'une « langue » commune entre appareils', 'Ensemble de règles qui permet à des appareils de se comprendre (KNX, Modbus, Wi-Fi…).', 'Réseaux et communication'),
 LX('RGPD', 'loi européenne qui protège les données personnelles', 'Règlement général sur la protection des données : encadre la collecte et l\'usage des données personnelles (images, horaires…).', 'Réseaux et communication'),
 // --- sécurité et habilitation ---
 LX('EPI', 'équipement de protection individuelle (gants, casque…)', 'Équipement de protection individuelle : gants isolants, écran facial, casque, chaussures de sécurité…', 'Sécurité et habilitation', { svg: 'epi' }),
 LX('B0', 'habilitation pour travaux NON électriques près des installations', 'Exécutant de travaux d\'ordre non électrique en basse tension (peintre, maçon dans un local électrique).', 'Sécurité et habilitation'),
 LX('B1', 'habilitation : exécutant de travaux électriques BT', 'Exécutant de travaux d\'ordre électrique en basse tension, sous la direction d\'un chargé de travaux.', 'Sécurité et habilitation'),
 LX('B1V', 'B1 + voisinage de pièces sous tension', 'Exécutant de travaux électriques BT, autorisé au voisinage de pièces nues sous tension.', 'Sécurité et habilitation'),
 LX('B2', 'habilitation : chargé de travaux électriques BT', 'Chargé de travaux d\'ordre électrique en basse tension : il dirige les travaux.', 'Sécurité et habilitation'),
 LX('B2V', 'chargé de travaux BT + voisinage', 'Chargé de travaux électriques BT, autorisé au voisinage de pièces sous tension.', 'Sécurité et habilitation'),
 LX('BR', 'habilitation : dépannage en basse tension', 'Chargé d\'intervention BT générale : dépannage, raccordement, mesures, essais.', 'Sécurité et habilitation'),
 LX('BC', 'habilitation : consignation en basse tension', 'Chargé de consignation en basse tension.', 'Sécurité et habilitation'),
 LX('H0V', 'travaux non électriques au voisinage de la haute tension', 'Exécutant de travaux non électriques au voisinage d\'installations haute tension.', 'Sécurité et habilitation'),
 LX('AIPR', 'autorisation pour travailler près des réseaux enterrés', 'Autorisation d\'intervention à proximité des réseaux (gaz, électricité enterrés).', 'Sécurité et habilitation'),
 LX('PIR', 'détecteur infrarouge de présence (ou plateforme roulante)', 'Deux sens : détecteur Infrarouge Passif (présence humaine), ou Plateforme Individuelle Roulante (travail en hauteur).', 'Sécurité et habilitation'),
 LX('TMS', 'troubles des muscles et articulations dus au travail', 'Troubles musculo-squelettiques : douleurs du dos, des épaules, des poignets causées par les postures et gestes répétés.', 'Matières générales'),
 LX('CPI', 'contrôleur permanent d\'isolement (schéma IT)', 'Appareil qui surveille en continu l\'isolement en schéma IT et sonne au premier défaut.', 'Protections et tableau'),
 // --- normes, chantier, entreprise ---
 LX('CCTP', 'document qui décrit techniquement ce que veut le client', 'Cahier des clauses techniques particulières : décrit le matériel et les prestations attendus sur un chantier.', 'Normes, chantier et entreprise'),
 LX('NF C 15-100', 'la norme des installations électriques basse tension', 'Norme française des installations électriques basse tension, révisée en 2024 (série de normes, partie 10 pour le logement).', 'Normes, chantier et entreprise'),
 LX('NF C 18-510', 'la norme de la sécurité électrique et de l\'habilitation', 'Norme qui fixe les règles de prévention du risque électrique et l\'habilitation.', 'Normes, chantier et entreprise'),
 LX('RGE', 'label « reconnu garant de l\'environnement »', 'Qualification d\'une entreprise pour les travaux d\'économie d\'énergie, qui permet au client d\'avoir des aides.', 'Normes, chantier et entreprise'),
 LX('RSE', 'responsabilité sociale et environnementale de l\'entreprise', 'Responsabilité sociétale des entreprises : prendre en compte l\'environnement et les personnes, pas seulement le profit.', 'Normes, chantier et entreprise'),
 LX('TVA', 'taxe ajoutée au prix de vente', 'Taxe sur la valeur ajoutée : payée par le client, reversée à l\'État. Prix TTC = HT × (1 + taux).', 'Normes, chantier et entreprise'),
 LX('HT', 'hors taxes', 'Prix hors taxes, avant d\'ajouter la TVA.', 'Normes, chantier et entreprise'),
 LX('TTC', 'toutes taxes comprises', 'Prix final payé par le client, TVA incluse.', 'Normes, chantier et entreprise'),
 LX('CDI', 'contrat de travail sans date de fin', 'Contrat à durée indéterminée.', 'Normes, chantier et entreprise'),
 LX('CDD', 'contrat de travail avec date de fin', 'Contrat à durée déterminée.', 'Normes, chantier et entreprise'),
 LX('CPF', 'compte pour payer ses formations', 'Compte personnel de formation : des droits en euros pour se former tout au long de sa vie.', 'Normes, chantier et entreprise'),
 LX('VAE', 'diplôme obtenu grâce à son expérience', 'Validation des acquis de l\'expérience : obtenir un diplôme en faisant reconnaître son expérience.', 'Normes, chantier et entreprise'),
 LX('CSE', 'représentants des salariés dans l\'entreprise', 'Comité social et économique : les représentants élus du personnel.', 'Normes, chantier et entreprise'),
 LX('CPAM', 'caisse de l\'Assurance maladie', 'Caisse primaire d\'assurance maladie : rembourse les soins et gère les accidents du travail.', 'Normes, chantier et entreprise'),
 LX('SARL', 'forme de société', 'Société à responsabilité limitée.', 'Normes, chantier et entreprise'),
 LX('SAS', 'forme de société', 'Société par actions simplifiée.', 'Normes, chantier et entreprise'),
 LX('CCF', 'évaluation faite en cours d\'année', 'Contrôle en cours de formation : une partie des épreuves est évaluée au lycée pendant l\'année.', 'Matières générales'),
 LX('E2', 'épreuve écrite E2 (ou lampe n°2 sur un schéma)', 'À l\'examen : l\'épreuve E2, analyse et préparation d\'une opération (dossier écrit). Sur un schéma : le point lumineux n°2.', 'Normes, chantier et entreprise'),
 LX('E31', 'épreuve pratique : réaliser et livrer une installation', 'Épreuve de réalisation, mise en service et livraison d\'une installation.', 'Normes, chantier et entreprise'),
 LX('E32', 'épreuve pratique : dépanner et maintenir', 'Épreuve de dépannage et de maintenance d\'une installation.', 'Normes, chantier et entreprise'),
 LX('MELEC', 'Métiers de l\'électricité et de ses environnements connectés', 'Le nom de ton bac pro.', 'Normes, chantier et entreprise'),
 LX('PPR', 'plan qui limite les constructions dans les zones à risque', 'Plan de prévention des risques : il interdit ou encadre les constructions dans les zones inondables, etc.', 'Matières générales'),
 LX('ISO', 'organisation qui publie des normes internationales', 'Organisation internationale de normalisation.', 'Normes, chantier et entreprise'),
 // --- matières générales ---
 LX('EMC', 'enseignement moral et civique', 'Enseignement moral et civique : la citoyenneté, le débat, les institutions.', 'Matières générales'),
 LX('OTAN', 'alliance militaire autour des États-Unis', 'Organisation du traité de l\'Atlantique Nord, créée en 1949.', 'Matières générales'),
 LX('BRICS', 'groupe de grands pays émergents', 'Brésil, Russie, Inde, Chine, Afrique du Sud (et d\'autres depuis) : des puissances émergentes qui se coordonnent.', 'Matières générales'),
 LX('AZF', 'usine chimique de Toulouse, explosion en 2001', 'Explosion de l\'usine AZF à Toulouse le 21 septembre 2001, exemple de risque industriel.', 'Matières générales'),
 LX('COD', 'complément d\'objet direct', 'Mot qui complète le verbe sans préposition : « J\'installe <b>les prises</b>. »', 'Matières générales'),
 LX('DLC', 'date limite à ne pas dépasser', 'Date limite de consommation : au-delà, l\'aliment peut être dangereux.', 'Matières générales'),
 LX('DDM', 'date de durabilité minimale', 'Au-delà, l\'aliment peut perdre en goût mais reste consommable.', 'Matières générales'),
 LX('RVB', 'couleurs des écrans (rouge, vert, bleu)', 'Mode de couleurs des écrans : rouge, vert, bleu.', 'Matières générales'),
 LX('CMJ', 'couleurs de l\'impression', 'Mode de couleurs de l\'imprimerie : cyan, magenta, jaune (+ noir).', 'Matières générales'),
 LX('borne de recharge', 'appareil qui recharge une voiture électrique', 'Borne (wallbox) qui alimente une voiture électrique, sur un circuit dédié. Au-delà de 3,7 kW : installateur qualifié IRVE.', 'Énergies et confort', { svg: 'evse' }),
 LX('gaine technique logement', 'l\'endroit qui regroupe tableau, box et compteur', 'La GTL regroupe le tableau électrique, le tableau de communication et souvent le compteur.', 'Protections et tableau'),
 LX('NF EN 14604', 'la norme des détecteurs de fumée', 'Norme européenne des détecteurs avertisseurs autonomes de fumée (DAAF).', 'Normes, chantier et entreprise'),
 LX('NF EN 12464-1', 'la norme de l\'éclairage des lieux de travail', 'Norme qui fixe les niveaux d\'éclairement des lieux de travail intérieurs (ex. 500 lux pour un bureau).', 'Normes, chantier et entreprise'),
 LX('A1-A2', 'les deux bornes de la bobine', 'Bornes de la bobine d\'un contacteur, d\'un relais ou d\'un télérupteur : on l\'alimente entre A1 et A2.', 'Repères sur les schémas'),
 LX('13-14', 'contact NO (ouvert au repos)', 'Bornes d\'un contact auxiliaire à fermeture (NO). Les numéros finissant par 3-4 sont toujours des NO.', 'Repères sur les schémas'),
 LX('21-22', 'contact NF (fermé au repos)', 'Bornes d\'un contact auxiliaire à ouverture (NF). Les numéros finissant par 1-2 sont toujours des NF.', 'Repères sur les schémas'),
 LX('11-12', 'contact NF d\'un bouton (arrêt)', 'Contact à ouverture d\'un bouton-poussoir, typiquement le bouton Arrêt.', 'Repères sur les schémas'),
 LX('95-96', 'contact NF du relais thermique', 'Contact à ouverture du relais thermique : il s\'ouvre en cas de surcharge et coupe la commande.', 'Repères sur les schémas'),
 LX('97-98', 'contact NO du relais thermique (voyant défaut)', 'Contact à fermeture du relais thermique : il se ferme en cas de surcharge (voyant de défaut).', 'Repères sur les schémas'),
 LX('Modbus', 'protocole de communication industriel', 'Protocole très utilisé dans l\'industrie pour faire dialoguer automates, compteurs et variateurs.', 'Réseaux et communication'),
];
// Repères de schéma : expliqués par règle (KM1, L2, S3, H1…)
const LEXRULES = [
 [/^KM(\d)$/, n => `Le contacteur n°${n} (KM = contacteur).`],
 [/^KA(\d)$/, n => `Le relais auxiliaire (ou temporisé) n°${n}.`],
 [/^L([123])$/, n => `La phase n°${n} d'un réseau triphasé (L1, L2, L3).`],
 [/^S(\d)$/, n => `Sur un schéma : le bouton ou l'interrupteur n°${n} (S = commande manuelle). Sur un transformateur : borne du secondaire.`],
 [/^H(\d)$/, n => `Sur un schéma : le voyant n°${n} (H = signalisation). En habilitation, H${n} = ${n === '1' ? 'exécutant' : 'chargé de travaux'} en haute tension.`],
 [/^Q(\d)$/, n => `L'appareil de coupure n°${n} : sectionneur ou disjoncteur (Q).`],
 [/^F(\d)$/, n => `La protection n°${n} : fusible ou relais thermique (F).`],
 [/^E(\d)$/, n => `Le point lumineux n°${n} (E = éclairage).`],
 [/^K(\d)$/, n => `Le contacteur ou relais n°${n}.`],
 [/^([UVW])([12])$/, (l, n) => `Borne ${n === '1' ? 'de début' : 'de fin'} du bobinage ${l} d'un moteur triphasé.`],
 [/^N([12])$/, n => `Nombre de spires de la bobine ${n === '1' ? 'primaire' : 'secondaire'} d'un transformateur.`],
 [/^I([12])$/, n => `Courant ${n === '1' ? 'au primaire' : 'au secondaire'} d'un transformateur (ou entrée n°${n} d'un automate).`],
 [/^R(\d)$/, n => `La résistance n°${n}.`],
 [/^T568[AB]$/, () => 'Une des deux normes d\'ordre des 8 fils dans une prise RJ45. On met la même aux deux bouts.'],
 [/^IP(\d|X)(\d)$/, (a, b) => `Indice de protection : ${a === 'X' ? 'solides non testés' : 'protection ' + a + '/6 contre les solides'}, ${b}/8 contre l'eau.`],
];
// petites infos pour les termes du premier lexique (explication courte + thème + dessin)
const LEXMETA = { AGCP: ['disjoncteur général de la maison', 'Protections et tableau'], ID: ['interrupteur différentiel', 'Protections et tableau', 'idiff'], DDR: ['dispositif différentiel', 'Protections et tableau'], PdC: ['pouvoir de coupure', 'Protections et tableau'], 'IΔn': ['sensibilité du différentiel', 'Protections et tableau'],
 SLT: ['schéma de liaison à la terre', 'Protections et tableau'], TT: ['neutre et masses reliés à la terre', 'Protections et tableau'], TBTS: ['très basse tension de sécurité', 'Sécurité et habilitation', 'transfo'], TBT: ['très basse tension (≤ 50 V)', 'Protections et tableau'], BTA: ['basse tension A (50 à 500 V)', 'Protections et tableau'], HTA: ['haute tension A (1 à 50 kV)', 'Protections et tableau'],
 NO: ['contact ouvert au repos', 'Commande et moteurs'], NF: ['contact fermé au repos', 'Commande et moteurs'], PE: ['fil de terre vert-jaune', 'Les bases'], DCL: ['douille normalisée du plafond', 'Câbles et matériel'], GTL: ['gaine qui regroupe tableau et box', 'Protections et tableau'], VAT: ['vérification d\'absence de tension', 'Mesures', 'vat'],
 VDI: ['voix, données, images', 'Réseaux et communication'], RJ45: ['prise réseau 8 contacts', 'Réseaux et communication', 'rj45'], IRVE: ['borne de recharge de voiture', 'Énergies et confort', 'evse'], KM: ['contacteur', 'Repères sur les schémas'], contacteur: ['interrupteur commandé par une bobine', 'Commande et moteurs'], télérupteur: ['interrupteur à impulsions', 'Commande et moteurs'],
 'relais thermique': ['protège le moteur des surcharges', 'Commande et moteurs'], sectionneur: ['appareil qui isole un circuit', 'Commande et moteurs'], 'auto-maintien': ['le contacteur s\'alimente lui-même', 'Commande et moteurs'], navettes: ['fils entre deux va-et-vient', 'Commande et moteurs'], consignation: ['mise en sécurité en 5 étapes', 'Sécurité et habilitation', 'lock'], habilitation: ['autorisation de travailler sur l\'électricité', 'Sécurité et habilitation'],
 différentiel: ['coupe en cas de fuite de courant', 'Protections et tableau', 'idiff'], disjoncteur: ['protège contre surcharges et courts-circuits', 'Protections et tableau', 'dj'], 'court-circuit': ['phase qui touche le neutre directement', 'Protections et tableau'], surcharge: ['courant un peu trop fort, longtemps', 'Protections et tableau'], déphasage: ['décalage entre tension et courant', 'Les bases'], 'cos φ': ['mesure du décalage tension/courant', 'Les bases'],
 'valeur efficace': ['valeur « utile » d\'une tension alternative', 'Les bases'], 'puissance active': ['puissance utile, en W', 'Les bases'], 'puissance réactive': ['puissance « inutile » des bobines, en var', 'Les bases'], 'puissance apparente': ['puissance fournie par le réseau, en VA', 'Les bases'], 'effet Joule': ['échauffement dû au courant', 'Les bases'], résistivité: ['capacité d\'un métal à freiner le courant', 'Les bases'],
 glissement: ['petit retard du rotor', 'Commande et moteurs'], onduleur: ['transforme le continu en alternatif', 'Énergies et confort', 'pv'], variateur: ['change la vitesse d\'un moteur', 'Commande et moteurs'], parafoudre: ['protège de la foudre', 'Protections et tableau'], sélectivité: ['seul l\'appareil juste au-dessus coupe', 'Protections et tableau'], masse: ['carcasse métallique d\'un appareil', 'Protections et tableau'],
 Consuel: ['organisme qui vérifie l\'installation neuve', 'Normes, chantier et entreprise'], dichotomie: ['couper en deux pour trouver la panne', 'Mesures'], Grafcet: ['description en étapes d\'un automatisme', 'Commande et moteurs'], Ladder: ['langage d\'automate en forme de schéma', 'Commande et moteurs'], DHCP: ['distribue les adresses IP', 'Réseaux et communication'], passerelle: ['le routeur pour sortir du réseau', 'Réseaux et communication'],
 kWc: ['puissance d\'un panneau solaire', 'Énergies et confort', 'pv'], DICT: ['déclaration avant travaux près des réseaux', 'Normes, chantier et entreprise'], IP: ['indice de protection eau/poussière', 'Câbles et matériel', 'ip'], IK: ['résistance aux chocs', 'Câbles et matériel'], ICTA: ['gaine annelée encastrée', 'Câbles et matériel', 'conduit'], IRL: ['tube rigide apparent', 'Câbles et matériel', 'conduit'],
 PTO: ['prise de la fibre optique', 'Réseaux et communication', 'fibre'], DAAF: ['détecteur de fumée', 'Sécurité et habilitation', 'daaf'], BAES: ['bloc d\'éclairage de sécurité', 'Énergies et confort'], COP: ['performance d\'une pompe à chaleur', 'Énergies et confort', 'pac'], 'fil pilote': ['fil qui commande les radiateurs', 'Énergies et confort', 'heat'], PIRL: ['petite plateforme roulante avec garde-corps', 'Sécurité et habilitation', 'pirl'],
 DEEE: ['déchets électriques à recycler', 'Normes, chantier et entreprise'], PoE: ['alimentation par le câble réseau', 'Réseaux et communication', 'cam'], lux: ['lumière reçue par m²', 'Énergies et confort', 'lux'], lumen: ['lumière produite par la lampe', 'Énergies et confort', 'led'], transformateur: ['change la valeur d\'une tension', 'Câbles et matériel', 'transfo'] };
LEX.forEach(e => { const m = LEXMETA[e[0]] || []; const x = LEXM.get(e[0]); if (x) Object.assign(x, { s: m[0], th: m[1] || 'Les bases', svg: m[2] }); });
LEX2.forEach(e => { if (!LEXM.has(e.t)) LEXM.set(e.t, e); });
function lexGet(t) { const x = LEXM.get(t); if (x) return x; for (const [re, f] of LEXRULES) { const m = t.match(re); if (m) return { t, d: f(...m.slice(1)), th: 'Repères sur les schémas', rule: 1 }; } return null; }

// ---------- soulignage dans les textes ----------
S.lexIntro = S.lexIntro || {};
let LEXRE = null;
function lexRegex() { if (LEXRE) return LEXRE; const terms = [...LEXM.keys()].sort((a, b) => b.length - a.length).map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const rules = ['KM\\d', 'KA\\d', 'L[123]', 'S\\d', 'H\\d', 'Q\\d', 'F\\d', 'E\\d', 'K\\d', '[UVW][12]', 'N[12]', 'I[12]', 'R\\d', 'T568[AB]', 'IP[\\dX]\\d'];
  return (LEXRE = new RegExp('(^|[^\\wÀ-ÿ\\-])(' + terms.concat(rules).join('|') + ')(?![\\wÀ-ÿ])', 'i')); }
function lexLink(root, seen) { if (!root) return; const done = new Set(); seen = seen || new Set(); const re = lexRegex();
  const walk = n => { if (n.nodeType === 3) { const m = n.nodeValue.match(re); if (!m) return; let t = m[2]; const key = LEXM.has(t) ? t : [...LEXM.keys()].find(k => k.toLowerCase() === t.toLowerCase()) || t; const e = lexGet(key);
      const i = m.index + m[1].length; const after = n.splitText(i); after.nodeValue = after.nodeValue.slice(t.length);
      const acro = /[A-Z]{2}|[A-Z]\d/.test(key) && key === key.toUpperCase();
      const skip = !e || done.has(key.toLowerCase()) || (e.b && seen.has(key.toLowerCase())) || (acro && t !== key) || (!LEXM.has(key) && t !== t.toUpperCase());
      if (skip) { n.parentNode.insertBefore(document.createTextNode(t), after); walk(after); return; }
      done.add(key.toLowerCase()); seen.add(key.toLowerCase());
      const span = document.createElement('span'); span.className = 'lex'; span.textContent = t; span.onclick = ev => { ev.stopPropagation(); lexPop(key); }; n.parentNode.insertBefore(span, after);
      if (e.s && !S.lexIntro[key.toLowerCase()] && !(n.parentNode.closest && n.parentNode.closest('.mlkey, .mlh, .mlq, .mltag'))) { S.lexIntro[key.toLowerCase()] = today(); const sm = document.createElement('span'); sm.className = 'lexs'; sm.textContent = ' (= ' + e.s + ')'; n.parentNode.insertBefore(sm, after); }
      walk(after); return; }
    if (n.nodeType === 1 && !['BUTTON', 'svg', 'SVG', 'INPUT', 'TEXTAREA', 'CODE'].includes(n.tagName) && !n.classList.contains('lex') && !n.classList.contains('lexs') && !n.closest('svg')) [...n.childNodes].forEach(walk); };
  root.querySelectorAll('.mlp, .mlh, .mlq, .mlkey, .bornes, .mlsteps li.on, .ana, .fb p, .roomr').forEach(walk); }
function lexPop(t) { const x = lexGet(t); if (!x) return; const where = lexWhere(t);
  sheet(`<div class="tuthead">📖 <b>${esc(x.t)}</b> <span class="small">· ${x.th || ''}</span></div>${x.svg && SV[x.svg] ? `<div class="illw">${SV[x.svg]}</div>` : ''}<p class="mlp">${x.d}</p>${x.a ? `<div class="ana"><div class="anat">🔍 Pour comprendre</div>${x.a}</div>` : ''}
   ${where ? `<p class="small">📚 Expliqué dans la leçon : <button class="link" onclick="document.querySelector('.sheetbg').remove();nav('ml','${where.id}')">${where.title} ›</button></p>` : ''}<button class="link" onclick="document.querySelector('.sheetbg').remove();nav('lex')">Voir tout le lexique ›</button>`); }
const LEXWHERE = {};
function lexWhere(t) { const k = t.toLowerCase(); if (k in LEXWHERE) return LEXWHERE[k]; const re = new RegExp('(^|[^\\wÀ-ÿ])' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\wÀ-ÿ])', 'i');
  for (const c of CHAPTERS) for (const l of UNITS[c.id] || []) if (l.s.some(s => re.test([s.h, s.p, s.f].join(' ').replace(/<[^>]+>/g, ' ')))) return (LEXWHERE[k] = l); return (LEXWHERE[k] = null); }
viewLex = function (m) { const all = [...LEXM.values()]; const n = all.length;
  m.innerHTML = `<button class="back" onclick="nav('plus')">‹ Plus</button><h1>📖 Lexique</h1><p class="small">${n} mots du métier, classés par thème. Dans les leçons, les mots <span class="lex">soulignés</span> s'ouvrent d'une touche, et la première fois une petite explication <span class="lexs">(= comme ceci)</span> s'affiche dans la phrase.</p><input id="lq" placeholder="Chercher un mot…"><div id="ll"></div>`;
  const card = x => `<div class="card lexcard">${x.svg && SV[x.svg] ? `<div class="lexill">${SV[x.svg]}</div>` : ''}<b>${esc(x.t)}</b>${x.s ? ` <span class="small">— ${x.s}</span>` : ''}<p>${x.d}</p>${x.a ? `<p class="small">🔍 ${x.a}</p>` : ''}<button class="link" data-w="${esc(x.t)}">📚 Où c'est expliqué ?</button></div>`;
  const draw = q => { const f = all.filter(x => !q || (x.t + ' ' + x.d + ' ' + (x.s || '')).toLowerCase().includes(q.toLowerCase()));
    $('#ll').innerHTML = q ? (f.map(card).join('') || '<p class="small">Aucun mot trouvé.</p>') : THEMES.map(th => { const g = f.filter(x => (x.th || 'Les bases') === th).sort((a, b) => a.t.localeCompare(b.t, 'fr')); return g.length ? `<details class="card lexth"><summary><b>${th}</b> <span class="small">(${g.length})</span></summary>${g.map(card).join('')}</details>` : ''; }).join('') +
      `<details class="card lexth"><summary><b>Repères sur les schémas</b></summary><p class="small">KM1, KM2… = contacteurs · S1, S2… = boutons et interrupteurs · H1… = voyants · Q1… = sectionneur ou disjoncteur · F1… = protections · E1… = lampes · L1, L2, L3 = phases · U1-V1-W1 = bornes du moteur · K1… = relais. Touche un repère dans une leçon pour l'explication.</p></details>`;
    $('#ll').querySelectorAll('[data-w]').forEach(b => b.onclick = () => { const w = lexWhere(b.dataset.w); if (w) nav('ml', w.id); else toast('Ce mot n\'est pas encore dans une leçon'); }); };
  draw(''); $('#lq').oninput = e => draw(e.target.value); };
LV.lex = viewLex;
