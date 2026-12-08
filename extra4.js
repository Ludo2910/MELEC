// ==== C · partie 4 : une question de plus pour chaque leçon ====
const xAdd = (id, ...s) => { XQ[id] = (XQ[id] || []).concat(s); };
xAdd('c2e', xT('On peut additionner directement les puissances actives P de plusieurs appareils.', true, 'Vrai : les P s\'additionnent, les Q aussi. Seules les S ne s\'additionnent pas directement.'));
xAdd('c3c', xT('En triangle, chaque bobinage reçoit la tension entre deux phases.', true, 'Vrai : en triangle, chaque bobinage est branché entre deux phases (400 V sur un réseau 400 V).'));
xAdd('c3d', xT('Un appareil triphasé consomme moins de courant par fil qu\'un appareil monophasé de même puissance.', true, 'Vrai : la puissance est répartie sur 3 phases, donc le courant dans chaque fil est plus faible.'));
xAdd('c3e', xT('En triphasé équilibré, le courant dans le neutre est presque nul.', true, 'Vrai : les 3 courants décalés s\'annulent. C\'est pour ça qu\'un moteur triphasé n\'a pas besoin de neutre.'));
xAdd('c4b', xT('Si on pince la phase et le neutre ensemble, la pince affiche à peu près 0 A.', true, 'Vrai : le courant qui va et celui qui revient s\'annulent. On ne pince qu\'un seul conducteur.'));
xAdd('c4e', xT('Une bonne prise de terre a une faible résistance.', true, 'Vrai : moins de résistance = le courant de défaut s\'écoule mieux et le différentiel déclenche bien.'));
xAdd('c5a', xT('On élève la tension pour transporter l\'électricité car cela réduit les pertes dans les lignes.', true, 'Vrai : à puissance égale, une tension plus haute = un courant plus faible = moins de chaleur perdue dans les câbles.'));
xAdd('c5d', xT('Le tableau électrique doit avoir au moins 2 interrupteurs différentiels 30 mA.', true, 'Vrai : comme ça, un défaut ne coupe pas toute la maison.'));
xAdd('c6a', xT('Dans « TT », la 1re lettre parle du neutre du transformateur, la 2e des masses de l\'installation.', true, 'Vrai : 1re lettre = neutre côté réseau ; 2e lettre = carcasses (masses) côté client.'));
xAdd('c6b', xT('En TT, la maison a sa propre prise de terre.', true, 'Vrai : le neutre est relié à la terre chez Enedis, et les masses à la prise de terre de la maison.'));
xAdd('c7b', xT('La partie thermique d\'un disjoncteur réagit aux surcharges.', true, 'Vrai : un bilame chauffe et se courbe quand le courant reste trop fort trop longtemps.'));
xAdd('c7c', xT('Un fusible gG protège contre les surcharges et les courts-circuits.', true, 'Vrai : gG = usage général. Le aM ne protège que contre les courts-circuits.'));
xAdd('c7d', xT('Le différentiel compare le courant qui part par la phase et celui qui revient par le neutre.', true, 'Vrai : s\'il manque du courant au retour, c\'est qu\'il fuit quelque part, peut-être dans quelqu\'un.'));
xAdd('c7e', xT('Un parafoudre protège contre les surtensions dues à la foudre.', true, 'Vrai : il évacue la surtension vers la terre pour protéger les appareils.'));
xAdd('c8a', xT('Le fil vert-jaune peut servir de neutre en cas de besoin.', false, 'Faux : jamais. Le vert-jaune est réservé à la terre (PE).'));
xAdd('c8b', xT('Un circuit d\'éclairage peut être protégé par un disjoncteur 16 A.', true, 'Vrai, avec du 1,5 mm² (ou 10 A).'));
xAdd('c8d', xT('Le four a son propre circuit spécialisé.', true, 'Vrai : four, lave-linge, lave-vaisselle, sèche-linge, chauffe-eau, plaque ont chacun leur circuit.'));
xAdd('c8e', xT('Dans le volume 2, une prise protégée par un transformateur de séparation (rasoir) est autorisée.', true, 'Vrai : la prise rasoir avec transformateur de séparation est admise dans le volume 2.'));
xAdd('c9c', xT('Un télérupteur se commande avec des boutons poussoirs.', true, 'Vrai : chaque impulsion sur un poussoir change l\'état de la lampe.'));
xAdd('c9e', xT('Sans auto-maintien, le moteur s\'arrête dès qu\'on lâche le bouton Marche.', true, 'Vrai : c\'est le contact 13-14 qui garde la bobine alimentée.'));
xAdd('c9f', xT('Le contact 95-96 du relais thermique est NF et coupe la bobine en cas de surcharge.', true, 'Vrai : il est placé en série dans le circuit de commande.'));
xAdd('c10a', xT('Plus un moteur a de paires de pôles, plus il tourne lentement.', true, 'Vrai : n s = 60 × f ÷ p. Si p augmente, n s diminue.'));
xAdd('c10b', xT('Sur la plaque d\'un moteur, on lit la tension, le courant, la puissance et la vitesse.', true, 'Vrai : plus le cos φ et le rendement.'));
xAdd('c10c', xT('Le démarrage direct convient aux petits moteurs.', true, 'Vrai : simple et peu cher, mais il appelle un fort courant. Pour les gros moteurs, on utilise étoile-triangle ou un variateur.'),
 xQ('En démarrage direct, quel appareil protège le moteur contre les surcharges ?', ['le relais thermique', 'le bouton d\'arrêt', 'le contacteur', 'le voyant'], 0, 'Le relais thermique (F2), réglé sur le courant nominal.', [null, 'Il permet d\'arrêter, mais ne détecte rien.', 'Le contacteur commande, il ne protège pas.', 'Le voyant signale, il ne protège pas.']));
xAdd('c10d', xT('Pour changer de sens, il faut d\'abord passer par l\'arrêt.', true, 'Vrai, dans un montage classique : on arrête, puis on relance dans l\'autre sens.'),
 xQ('Le verrouillage électrique d\'un inverseur utilise :', ['un contact NF de chaque contacteur dans la bobine de l\'autre', 'deux boutons Marche', 'un fusible de plus', 'un voyant'], 0, 'Le 21-22 de KM1 est en série avec la bobine de KM2, et inversement.'));
xAdd('c10e', xT('Un variateur de vitesse permet de régler la vitesse d\'un moteur asynchrone.', true, 'Vrai : il change la fréquence envoyée au moteur.'));
xAdd('c11a', xT('L\'onduleur transforme le continu des panneaux en alternatif 230 V.', true, 'Vrai : c\'est le cœur de l\'installation.'));
xAdd('c11b', xT('En autoconsommation, on utilise soi-même l\'électricité produite.', true, 'Vrai. Le surplus peut être revendu.'));
xAdd('c11c', xT('Une wallbox de plus de 3,7 kW doit être installée par un électricien qualifié IRVE.', true, 'Vrai : c\'est obligatoire pour bénéficier des aides et pour la sécurité.'));
xAdd('c12a', xT('Un câble réseau cuivre ne doit pas dépasser 100 m.', true, 'Vrai : au-delà, le signal s\'affaiblit trop.'));
xAdd('c12b', xT('Une prise RJ45 a 8 contacts.', true, 'Vrai : 4 paires de fils torsadés = 8 fils.'),
 xQ('Pourquoi les fils d\'un câble réseau sont-ils torsadés par paires ?', ['pour réduire les perturbations', 'pour faire joli', 'pour économiser du cuivre', 'pour qu\'il soit plus rigide'], 0, 'La torsade limite les parasites électromagnétiques.'));
xAdd('c12c', xT('Un switch permet de brancher plusieurs appareils en câble sur le réseau.', true, 'Vrai : c\'est une sorte de multiprise intelligente pour le réseau.'));
xAdd('c12d', xT('Le masque /24 s\'écrit aussi 255.255.255.0.', true, 'Vrai : ce sont deux façons d\'écrire la même chose.'));
xAdd('c12e', xT('Zigbee et Z-Wave sont des protocoles sans fil.', true, 'Vrai : très utilisés pour les objets connectés de la maison.'));
xAdd('c13a', xT('Un vérin est un actionneur.', true, 'Vrai : il agit sur la matière (pousse, tire).'));
xAdd('c13b', xT('Un détecteur capacitif peut détecter du plastique, du bois ou un liquide.', true, 'Vrai : il détecte presque tous les matériaux.'));
xAdd('c13c', xT('Un automate reçoit des informations sur ses entrées et commande ses sorties.', true, 'Vrai : entrées = capteurs, boutons ; sorties = contacteurs, voyants.'),
 xQ('Deux contacts en parallèle dans un programme réalisent la fonction :', ['OU', 'ET', 'NON', 'MÉMOIRE'], 0, 'En parallèle : il suffit que l\'un des deux soit fermé.', [null, 'ET, c\'est en série.', 'NON, c\'est un contact fermé au repos.', 'La mémoire utilise un auto-maintien ou une bascule.']));
xAdd('c13d', xT('Dans un Grafcet, une étape active est marquée d\'un point (jeton).', true, 'Vrai : le jeton montre où en est le cycle.'));
xAdd('c13e', xT('La domotique concerne la maison, la GTB les grands bâtiments.', true, 'Vrai : même idée, à des échelles différentes.'));
xAdd('c14a', xT('Le danger du courant dépend aussi du temps de passage dans le corps.', true, 'Vrai : plus le courant passe longtemps, plus c\'est grave. D\'où l\'intérêt d\'un différentiel qui coupe vite.'));
xAdd('c14c', xT('Après la consignation, on peut travailler sans vérifier l\'absence de tension.', false, 'Faux : la vérification d\'absence de tension (VAT) fait partie de la consignation, elle est obligatoire.'));
xAdd('c14d', xT('Un vêtement en coton ou non propagateur de flamme est conseillé pour l\'électricien.', true, 'Vrai : un vêtement synthétique peut fondre sur la peau en cas d\'arc électrique.'));
xAdd('c15a', xT('La mise en service se termine par des essais de fonctionnement avec le client.', true, 'Vrai : on montre que tout marche et on explique l\'utilisation.'),
 xQ('Quel document remet-on au client à la fin ?', ['le dossier de l\'installation (schémas, notices)', 'le bon de commande du fournisseur', 'rien', 'le planning'], 0, 'Le client doit pouvoir faire entretenir son installation : on lui laisse schémas et notices.'));
xAdd('c15b', xT('Une réparation provisoire pour remettre vite en marche, c\'est de la maintenance palliative.', true, 'Vrai : on « dépanne » vite, puis on reviendra réparer pour de bon (curatif).'));
xAdd('c15c', xT('En dépannage, on commence par écouter le client et observer les symptômes.', true, 'Vrai : ça donne souvent la piste principale.'),
 xQ('Le différentiel saute dès qu\'on branche le lave-linge. Hypothèse la plus probable ?', ['un défaut d\'isolement (fuite) dans le lave-linge', 'un court-circuit dans l\'éclairage', 'une surcharge du circuit de prises', 'une coupure Enedis'], 0, 'Différentiel = fuite. Et c\'est lié au lave-linge.'));
xAdd('c16a', xT('Il faut faire une DICT avant de travailler près de réseaux enterrés.', true, 'Vrai : la déclaration d\'intention de commencement de travaux permet de connaître les réseaux présents.'));
xAdd('c16b', xT('Le coefficient d\'utilisation Ku tient compte du fait qu\'un appareil ne fonctionne pas toujours à pleine puissance.', true, 'Vrai : un moteur peut tourner à 80 % de sa puissance, Ku = 0,8.'));
xAdd('c16c', xT('Pour réduire une chute de tension, on peut augmenter la section du câble.', true, 'Vrai : S est au dénominateur dans la formule.'));
xAdd('c16d', xT('Au chantier, on note les réserves et les problèmes dans un compte rendu.', true, 'Vrai : ça garde une trace et ça prévient toute l\'équipe.'));
xAdd('m3a', xT('Une fonction exponentielle x ↦ qˣ avec q > 0 ne prend jamais de valeur négative.', true, 'Vrai : qˣ est toujours strictement positif.'));
xAdd('m3b', xT('log(2 × 5) = log 2 + log 5.', true, 'Vrai : le log transforme une multiplication en addition. Et log 10 = 1.'));
xAdd('m4a', xT('180° = π radians.', true, 'Vrai : un demi-tour.'));
xAdd('m4b', xT('Sur le diagramme de Fresnel, la longueur du vecteur représente la valeur efficace (ou maximale) de la grandeur.', true, 'Vrai, et son angle représente le déphasage.'));
xAdd('m5b', xT('20 % de 50, c\'est 10.', true, 'Vrai : 50 × 0,2 = 10.'));
xAdd('pc1a', xT('Un chargeur de téléphone transforme le 230 V alternatif en 5 V continu.', true, 'Vrai : il contient un transformateur (ou une alimentation à découpage) et un redresseur.'));
xAdd('pc1b', xT('Un alternateur transforme l\'énergie mécanique en énergie électrique.', true, 'Vrai : c\'est l\'inverse d\'un moteur.'));
xAdd('pc2a', xT('Une batterie peut se recharger, une pile classique non.', true, 'Vrai : la réaction chimique d\'une batterie est réversible.'));
xAdd('pc2b', xT('Le magnésium s\'oxyde à la place de l\'acier du chauffe-eau.', true, 'Vrai : c\'est une « anode sacrificielle », elle se sacrifie pour protéger la cuve.'));
xAdd('pc3a', xT('Plus la fréquence d\'un son est grande, plus il est aigu.', true, 'Vrai : les graves ont une petite fréquence, les aigus une grande.'));
xAdd('pc3b', xT('La fibre optique transporte l\'information par la lumière.', true, 'Vrai : la lumière rebondit à l\'intérieur du verre (réflexion totale).'));
xAdd('pc4a', xT('Un mur bien isolé laisse moins passer la chaleur.', true, 'Vrai : l\'isolant freine le transfert de chaleur, comme une couverture.'));
xAdd('pc4b', xT('Au labo, on lit l\'étiquette et les pictogrammes avant d\'utiliser un produit.', true, 'Vrai : ils indiquent les dangers (corrosif, inflammable…) et les protections à prendre.'),
 xQ('Une mesure de 230 V avec une incertitude de ± 2 V s\'écrit :', ['U = (230 ± 2) V', 'U = 232 V', 'U = 228 V', 'U = 230,000 V'], 0, 'On donne la valeur et son incertitude.'));
xAdd('f1a', xT('Le programme limitatif de français peut servir de sujet à l\'écrit du bac.', true, 'Vrai : le sujet d\'écriture s\'appuie sur ce thème.'));
xAdd('f1b', xT('Pour ce thème, on peut parler du temps passé sur les écrans.', true, 'Vrai : c\'est une question très actuelle sur notre rapport au temps.'));
xAdd('f2b', xT('Un argument doit toujours être appuyé par un exemple.', true, 'Vrai : l\'exemple rend l\'argument concret et convaincant.'));
xAdd('f2c', xT('« Ces outils » s\'écrit avec « ces » car on peut dire « ces outils-là ».', true, 'Vrai : « ces » = démonstratif ; « ses » = les siens.'));
xAdd('h1b', xT('Le « hard power » repose sur la force militaire et économique.', true, 'Vrai : c\'est l\'opposé du soft power, qui repose sur l\'influence et l\'attractivité.'));
xAdd('h2a', xT('Depuis 1974, on peut voter à 18 ans en France.', true, 'Vrai : la majorité est passée de 21 à 18 ans.'));
xAdd('h2b', xT('Pendant les Trente Glorieuses, beaucoup de Français s\'équipent en électroménager.', true, 'Vrai : réfrigérateur, machine à laver, télévision entrent dans les foyers.'));
xAdd('h3a', xT('Les ressources énergétiques fossiles (pétrole, gaz, charbon) sont limitées.', true, 'Vrai : elles se sont formées en millions d\'années, on les épuise bien plus vite.'));
xAdd('h3b', xT('L\'aléa, c\'est le phénomène naturel ou technologique lui-même (inondation, séisme…).', true, 'Vrai : le risque, c\'est l\'aléa qui menace des personnes et des biens.'));
xAdd('h4a', xT('Une fausse information partagée sur les réseaux sociaux peut tromper beaucoup de monde très vite.', true, 'Vrai : il faut vérifier la source avant de partager.'),
 xQ('Pour vérifier une information trouvée en ligne :', ['comparer plusieurs sources fiables', 'regarder le nombre de « j\'aime »', 'croire la première vidéo', 'demander à un seul ami'], 0, 'On croise les sources (presse reconnue, sites officiels).'));
xAdd('h4b', xT('Les lois sont votées par le Parlement.', true, 'Vrai : l\'Assemblée nationale et le Sénat.'));
xAdd('l1a', xT('À l\'épreuve d\'anglais, on évalue aussi ta compréhension de l\'oral.', true, 'Vrai : tu écoutes un document puis tu en rends compte.'));
xAdd('l1b', xT('Prendre des notes avec les questions Qui ? Quoi ? Où ? Quand ? aide à comprendre un document audio.', true, 'Vrai : c\'est une grille simple et efficace.'));
xAdd('e1a', xT('Une PME compte moins de 250 salariés.', true, 'Vrai : PME = petites et moyennes entreprises, moins de 250 salariés.'));
xAdd('e1b', xT('Le travail et le capital sont les deux facteurs de production.', true, 'Vrai : les salariés et les machines.'),
 xQ('L\'apprenti électricien qui câble un tableau apporte :', ['du travail', 'du capital', 'des consommations intermédiaires', 'du chiffre d\'affaires'], 0, 'Le travail, ce sont les personnes et leurs compétences.'));
xAdd('e2a', xT('La TVA est reversée à l\'État.', true, 'Vrai : l\'entreprise la collecte auprès du client et la reverse à l\'État.'));
xAdd('e2b', xT('Le CDI est un contrat sans date de fin.', true, 'Vrai : CDI = contrat à durée indéterminée.'));
xAdd('p1a', xT('Le port des EPI est la première mesure de prévention à mettre en place.', false, 'Faux : on cherche d\'abord à supprimer le danger, puis la protection collective. Les EPI viennent ensuite.'));
xAdd('p1b', xT('Un petit-déjeuner complet aide à rester concentré le matin.', true, 'Vrai : sans énergie, on fatigue vite et on fait plus d\'erreurs.'));
xAdd('p2a', xT('La victime d\'un accident du travail doit prévenir son employeur dans les 24 h.', true, 'Vrai.'));
xAdd('p2b', xT('Le médecin du travail suit la santé des salariés.', true, 'Vrai : il peut conseiller des aménagements de poste.'),
 xQ('Qui contrôle le respect du Code du travail dans les entreprises ?', ['l\'inspection du travail', 'le maire', 'la CPAM', 'le client'], 0, 'L\'inspecteur du travail peut visiter les entreprises et les chantiers.'));
xAdd('a1a', xT('Un moodboard (planche d\'ambiance) sert à rassembler des idées visuelles.', true, 'Vrai : couleurs, matières, images qui inspirent le projet.'),
 xQ('En arts appliqués, la première étape d\'un projet est :', ['rechercher et analyser', 'réaliser directement', 'présenter au jury', 'acheter le matériel'], 0, 'On cherche et on analyse avant de dessiner.'));
xAdd('a1b', xT('À l\'oral de projet, on parle aussi des difficultés rencontrées.', true, 'Vrai : ce qui a posé problème et comment tu l\'as résolu montre ce que tu as appris.'));
xAdd('n12a', xT('L\'électricien installe, met en service et maintient les installations.', true, 'Vrai, en plus de la préparation du chantier.'));
xAdd('n1b', xT('Une goulotte sert à faire passer des câbles en apparent, sur un mur.', true, 'Vrai : on l\'utilise quand on ne peut pas encastrer.'));
xAdd('n2b', xT('Un câble enterré ou dans un isolant thermique supporte moins de courant.', true, 'Vrai : il évacue mal sa chaleur.'));
xAdd('n3a', xT('La barrette de terre permet de déconnecter la terre pour la mesurer.', true, 'Vrai : on l\'ouvre pour mesurer la prise de terre.'));
xAdd('n3b', xT('Dans la salle de bain, la liaison équipotentielle supplémentaire relie les éléments métalliques.', true, 'Vrai : baignoire métallique, tuyaux… pour éviter tout écart de tension.'));
xAdd('n6a', xT('Un transformateur fonctionne aussi en courant continu.', false, 'Faux : il ne fonctionne qu\'en alternatif. Le continu ne crée pas de champ magnétique variable.'));
xAdd('n6b', xT('La TBTS (très basse tension de sécurité) est au maximum de 50 V en alternatif.', true, 'Vrai : on l\'utilise par exemple dans les volumes des salles de bain (12 V).'),
 xQ('Pourquoi utiliser un transformateur de sécurité pour une lampe de piscine ?', ['pour alimenter en très basse tension sans danger dans l\'eau', 'pour augmenter la luminosité', 'pour économiser de l\'énergie', 'pour faire du triphasé'], 0, 'Dans l\'eau, la tension doit être très basse (12 V).'));
xAdd('n4a', xT('Une LED consomme moins qu\'une ampoule à incandescence pour la même lumière.', true, 'Vrai : environ 8 à 10 fois moins.'));
xAdd('n4b', xT('Une lumière à 6 500 K est froide (bleutée).', true, 'Vrai : plus le chiffre est grand, plus la lumière est froide.'));
xAdd('n4c', xT('Les blocs d\'éclairage de sécurité (BAES) s\'allument en cas de coupure de courant.', true, 'Vrai : ils indiquent les sorties de secours.'),
 xQ('Pour un couloir de bureau où les gens passent peu, la meilleure commande est :', ['un détecteur de présence', 'un interrupteur toujours allumé', 'une minuterie de 2 heures', 'aucune commande'], 0, 'La lumière s\'allume seulement quand quelqu\'un passe.'));
xAdd('n5b', xT('La PAC air-eau prend des calories dans l\'air extérieur, même en hiver.', true, 'Vrai : même à 0 °C, l\'air contient de la chaleur récupérable.'));
xAdd('n5c', xT('La VMC simple flux extrait l\'air des pièces humides (cuisine, salle de bain, WC).', true, 'Vrai : l\'air neuf entre par les pièces sèches (chambres, séjour).'),
 xQ('Un chauffe-eau électrique s\'allume la nuit grâce :', ['au contact heures creuses', 'au différentiel', 'au parafoudre', 'au fil pilote'], 0, 'Le contacteur heures creuses le met en marche quand l\'électricité est moins chère.'));
xAdd('n8a', xT('La PTO est la prise terminale optique installée dans le logement.', true, 'Vrai : c\'est là qu\'arrive la fibre, souvent dans la GTL.'));
xAdd('n8b', xT('Une prise TV (coaxiale) se câble avec un câble coaxial.', true, 'Vrai : le coaxial a une âme centrale et une tresse de blindage.'));
xAdd('n7b', xT('Une alarme doit pouvoir continuer à fonctionner en cas de coupure de courant.', true, 'Vrai : elle a une batterie de secours.'));
xAdd('n7c', xT('Un contrôle d\'accès peut fonctionner avec un badge.', true, 'Vrai : badge, code, biométrie…'));
xAdd('n9a', xT('Un thermostat connecté peut être piloté depuis un téléphone.', true, 'Vrai : via la box et une application.'));
xAdd('n9b', xT('Faire les mises à jour d\'un objet connecté corrige des failles de sécurité.', true, 'Vrai : c\'est essentiel.'));
xAdd('n10a', xT('Une nacelle demande une formation et une autorisation de conduite.', true, 'Vrai : le CACES et l\'autorisation de l\'employeur.'));
xAdd('n10b', xT('L\'amiante est surtout présente dans les bâtiments construits avant 1997.', true, 'Vrai : elle est interdite en France depuis le 1er janvier 1997.'));
xAdd('n10c', xT('La coactivité, c\'est plusieurs entreprises qui travaillent en même temps sur le même chantier.', true, 'Vrai : il faut se coordonner pour ne pas se mettre en danger.'));
xAdd('n11a', xT('Sur un plan, l\'échelle 1/20 montre plus de détails que 1/100.', true, 'Vrai : 1 cm = 20 cm, le dessin est plus grand.'));
xAdd('n11b', xT('Le devis indique le prix des fournitures et de la main-d\'œuvre.', true, 'Vrai : matériel + heures de travail, en HT et TTC.'));
