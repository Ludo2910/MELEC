// ==== E · MÉTHODES D'ÉPREUVES + LEÇONS D'APPROFONDISSEMENT ====
addChap('n12', { id: 'n13', pole: 'P4', title: 'Réussir les épreuves pro, pas à pas (E2, E31, E32)' }, [
 L('n13a', 'E2 : préparer un chantier sur dossier', [
  { k: 'idea', e: '📂', h: 'Ce qu\'on attend de toi', p: 'À l\'E2, on te donne un <b>dossier</b> (plans, schémas, CCTP, documentations). Tu dois <b>préparer</b> le chantier : comprendre ce qu\'il faut faire, choisir le matériel, organiser et communiquer.', svg: 'plan', ana: 'Comme un chef cuisinier avant le service : il lit les commandes, sort les ingrédients, prépare son plan de travail. Le jour J, tout roule.' },
  { k: 'key', h: 'La méthode en 5 étapes', f: '1. Lire toute la consigne · 2. Surligner les données · 3. Repérer les documents utiles · 4. Calculer / choisir · 5. Justifier et vérifier les unités', p: 'Toujours <b>justifier</b> : un bon choix sans explication ne rapporte qu\'une partie des points.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Consigne : « Choisir la protection du circuit du four (3 600 W, 230 V). »', st: ['Je repère les données : P = 3 600 W, U = 230 V.', 'Je calcule : Ib = 3 600 ÷ 230 ≈ 15,7 A.', 'Je choisis dans la documentation : un disjoncteur <b>20 A</b>, avec du 2,5 mm².', 'Je justifie : « Ib ≤ In ≤ Iz : 15,7 A ≤ 20 A, et le 2,5 mm² supporte ce calibre. »'] },
  { k: 'trap', h: 'Le piège du temps', p: 'Ne reste pas bloqué sur une question. Passe à la suite et reviens-y : les questions sont souvent indépendantes.' },
  { k: 'q', q: 'À l\'E2, un choix de matériel sans justification :', o: ['rapporte moins de points', 'rapporte tous les points', 'est interdit', 'n\'a aucune importance'], a: 0, e: 'La justification fait partie de la réponse attendue.' },
  { k: 'tf', q: 'À l\'E2, il faut lire toute la consigne avant de commencer à répondre.', a: true, e: 'Vrai : on évite de répondre à côté ou d\'oublier une donnée.' },
  { k: 'match', q: 'Associe chaque document à ce qu\'on y trouve', p: [['CCTP', 'ce qu\'il faut installer'], ['Plan', 'où le placer'], ['Documentation constructeur', 'les caractéristiques du matériel']], e: 'Chaque document répond à une question différente.' },
 ]),
 L('n13b', 'E31 : réaliser et mettre en service', [
  { k: 'idea', e: '🛠️', h: 'Le cœur du diplôme', p: 'L\'E31 a le plus gros coefficient (7). Tu réalises une installation et tu la <b>mets en service</b>, en respectant la sécurité et les règles de l\'art.', svg: 'board' },
  { k: 'key', h: 'Le déroulé', f: 'Préparer le poste → câbler proprement → contrôler hors tension → mettre sous tension (avec l\'accord) → essais → rendre compte', p: 'Le jury regarde autant <b>comment</b> tu travailles (sécurité, propreté, méthode) que le résultat.' },
  { k: 'ex', h: 'Exemple guidé : avant la mise sous tension', d: 'Ton tableau est câblé. Que fais-tu avant de le mettre sous tension ?', st: ['Je vérifie visuellement : serrages, repérage des fils, couleurs.', 'Je teste la <b>continuité</b> des conducteurs de protection.', 'Je mesure l\'<b>isolement</b> entre conducteurs.', 'Je demande l\'autorisation, puis je mets sous tension et je fais les essais (test du différentiel, fonctionnement).'] },
  { k: 'trap', h: 'La sécurité d\'abord', p: 'Une faute de sécurité (travail sous tension sans raison, VAT oublié) peut coûter très cher, même si l\'installation fonctionne.' },
  { k: 'q', q: 'Avant la mise sous tension, on fait :', o: ['les essais hors tension (continuité, isolement)', 'directement les essais de fonctionnement', 'le rangement du poste', 'rien de particulier'], a: 0, e: 'On vérifie d\'abord sans danger.' },
  { k: 'tf', q: 'À l\'E31, seul le fait que l\'installation fonctionne est noté.', a: false, e: 'Faux : la méthode, la sécurité, la qualité du câblage et la communication comptent aussi.' },
  { k: 'tf', q: 'Il faut rendre compte de son travail (oralement ou par écrit) à la fin.', a: true, e: 'Vrai : la communication (A5) fait partie des compétences évaluées.' },
 ]),
 L('n13c', 'E32 : dépanner avec méthode', [
  { k: 'idea', e: '🔧', h: 'Une installation en panne', p: 'À l\'E32, une installation présente un défaut. Tu dois trouver la panne, la réparer en sécurité et remettre en service.', svg: 'multi', ana: 'Comme un médecin : il écoute le patient, l\'examine, fait des analyses, puis seulement il soigne.' },
  { k: 'key', h: 'La méthode', f: 'Écouter le client → constater le symptôme → hypothèses → mesures en sécurité → localiser → réparer → essayer → rendre compte', p: 'Tu peux t\'entraîner avec les <b>missions de dépannage</b> du mini-jeu.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Le client : « Le moteur ne démarre plus, le voyant défaut est allumé. »', st: ['Symptôme : voyant défaut → le relais thermique a déclenché.', 'Hypothèses : moteur trop chargé, relais mal réglé, moteur bloqué.', 'Mesures : je vérifie le réglage du relais par rapport à la plaque du moteur, et que l\'arbre tourne librement (hors tension).', 'Je corrige, je réarme, j\'essaie, et j\'explique au client ce qui s\'est passé.'] },
  { k: 'q', q: 'Première étape d\'un dépannage :', o: ['écouter le client et constater le symptôme', 'changer le moteur', 'démonter le tableau', 'mettre sous tension'], a: 0, e: 'On commence toujours par comprendre la panne.' },
  { k: 'tf', q: 'Pour localiser une panne sous tension, il faut l\'habilitation et les EPI adaptés.', a: true, e: 'Vrai : les mesures sous tension demandent l\'habilitation adaptée (BR pour le dépannage) et les EPI.' },
  { k: 'tf', q: 'Après la réparation, on peut partir sans faire d\'essai.', a: false, e: 'Faux : on vérifie que tout fonctionne et on rend compte au client.' },
 ]),
]);
UNITS.l1 && UNITS.l1.push(L('l1c', 'La situation A, pas à pas', [
 { k: 'idea', e: '🎧', h: 'Trois parties en 1 heure', p: 'La situation A est un écrit d\'<b>1 heure</b> en trois parties : compréhension de l\'oral, compréhension de l\'écrit, expression écrite.' },
 { k: 'key', h: 'La compréhension de l\'oral', f: 'Document court (1 min 30 max) · 3 écoutes · compte rendu en français', p: 'À la 1re écoute, le thème général. À la 2e, les détails. À la 3e, tu vérifies et complètes.', ana: 'Comme regarder un plan de maison : d\'abord la forme générale, puis les pièces, puis les détails.' },
 { k: 'key', h: 'La compréhension de l\'écrit', f: 'Texte court · compte rendu en français', p: 'Repère le titre, la source, les noms propres et les chiffres : ils donnent déjà beaucoup d\'informations.' },
 { k: 'key', h: 'L\'expression écrite', f: '1 sujet au choix parmi 2 · en anglais', p: 'Phrases simples mais correctes, connecteurs (first, then, because, finally), vocabulaire du métier.' },
 { k: 'q', q: 'Le compte rendu de la compréhension de l\'oral se rédige en :', o: ['français', 'anglais', 'au choix', 'en schéma'], a: 0, e: 'En français : on vérifie que tu as compris, pas ton niveau d\'écriture en anglais.' },
 { k: 'tf', q: 'On entend le document audio une seule fois.', a: false, e: 'Faux : il y a 3 écoutes.' },
 { k: 'tf', q: 'L\'expression écrite se fait en anglais.', a: true, e: 'Vrai : tu choisis 1 sujet sur 2 et tu écris en anglais.' },
]));
UNITS.p2 && UNITS.p2.push(L('p2c', 'L\'épreuve de PSE : méthode', [
 { k: 'idea', e: '📝', h: 'Un écrit de 2 heures', p: 'La PSE est une épreuve <b>écrite de 2 h</b>, coefficient 1. Tu réponds à des questions à partir de <b>situations</b> et de <b>documents</b>.', svg: 'accident' },
 { k: 'key', h: 'Les verbes de consigne', f: 'Identifier = nommer · Justifier = expliquer pourquoi · Proposer = donner une solution · Indiquer = donner une info du document', p: 'Lis bien le verbe : il dit exactement ce qu\'on attend.' },
 { k: 'ex', h: 'Exemple guidé', d: '« Proposer deux mesures de prévention pour un électricien qui travaille en hauteur. »', st: ['Le verbe est « proposer » : je donne des solutions.', 'Je pense à l\'ordre : protection collective d\'abord.', 'Réponse : « 1. Utiliser une PIRL avec garde-corps. 2. Porter un casque. »'] },
 { k: 'q', q: 'Le verbe « justifier » demande de :', o: ['expliquer pourquoi', 'recopier le document', 'donner un nom', 'faire un schéma'], a: 0, e: 'Justifier = donner la raison.' },
 { k: 'tf', q: 'En PSE, on s\'appuie sur les documents fournis pour répondre.', a: true, e: 'Vrai : beaucoup de réponses se trouvent ou s\'appuient sur les documents.' },
 { k: 'match', q: 'Associe chaque verbe à ce qu\'il demande', p: [['Identifier', 'nommer'], ['Justifier', 'expliquer pourquoi'], ['Proposer', 'donner une solution']], e: 'Le verbe de consigne guide ta réponse.' },
]));
UNITS.e2 && UNITS.e2.push(L('e2c', 'L\'épreuve d\'économie-gestion : méthode', [
 { k: 'idea', e: '📊', h: 'Un écrit de 2 heures', p: 'L\'économie-gestion est une épreuve <b>écrite de 2 h</b>. Elle part d\'une situation d\'entreprise et de documents (textes, tableaux, graphiques).', svg: 'sectors' },
 { k: 'key', h: 'Lire un document chiffré', f: 'Titre → source → date → unité → ce qui augmente / diminue', p: 'Ne recopie pas les chiffres : dis ce qu\'ils <b>montrent</b> (« le chiffre d\'affaires a augmenté de 10 % en un an »).' },
 { k: 'ex', h: 'Exemple guidé', d: 'Un tableau : salariés de l\'entreprise : 12 en 2024, 15 en 2026. Que dire ?', st: ['Je calcule l\'évolution : 15 − 12 = +3 salariés.', 'En pourcentage : 3 ÷ 12 = 0,25, soit <b>+25 %</b>.', 'Je rédige : « L\'effectif a augmenté de 25 % en deux ans, l\'entreprise se développe. »'] },
 { k: 'q', q: 'Face à un tableau de chiffres, il faut surtout :', o: ['dire ce que les chiffres montrent', 'recopier tout le tableau', 'ignorer les unités', 'inventer des chiffres'], a: 0, e: 'On analyse : hausse, baisse, comparaison.' },
 { k: 'tf', q: 'L\'unité (€, %, milliers…) d\'un tableau est importante.', a: true, e: 'Vrai : 15 et 15 milliers, ce n\'est pas pareil.' },
 { k: 'tf', q: 'Passer de 12 à 15, c\'est une hausse de 25 %.', a: true, e: 'Vrai : (15 − 12) ÷ 12 = 0,25.' },
]));
UNITS.f2 && UNITS.f2.push(L('f2d', 'Bien rédiger : ce qui est attendu', [
 { k: 'idea', e: '✍️', h: 'L\'écrit compte plus', p: 'À partir de la session 2027, les correcteurs sont plus attentifs à la <b>qualité de la rédaction</b> dans les épreuves écrites. Ça vaut pour le français, mais aussi pour l\'histoire-géo, la PSE ou l\'éco-gestion.' },
 { k: 'key', h: 'Les 4 réflexes', f: 'Phrases complètes · une idée par paragraphe · connecteurs · relecture finale', p: 'Une réponse en phrase complète reprend la question : « Le danger est… parce que… ».' },
 { k: 'ex', h: 'Exemple guidé', d: 'Question : « Quel est le rôle du différentiel ? » Réponse trop courte : « les fuites ».', st: ['Je reprends la question : « Le rôle du différentiel est… »', 'Je complète : « …de détecter une fuite de courant vers la terre… »', 'J\'ajoute la conséquence : « …et de couper le circuit pour protéger les personnes. »'] },
 { k: 'trap', h: 'Le style SMS', p: 'Abréviations, « pk », « tt », pas de majuscule : c\'est sanctionné. Écris comme pour un client ou un chef.' },
 { k: 'q', q: 'Quelle réponse est la mieux rédigée ?', o: ['Le disjoncteur protège le câble contre les surcharges.', 'protège le câble', 'surcharge', 'pr le câble'], a: 0, e: 'Une phrase complète, avec un sujet, un verbe et un complément.' },
 { k: 'tf', q: 'Il est utile de garder quelques minutes à la fin pour relire sa copie.', a: true, e: 'Vrai : on corrige les oublis et les fautes d\'accord.' },
 { k: 'tf', q: 'Dans une copie, on peut écrire « pk » à la place de « pourquoi ».', a: false, e: 'Faux : pas d\'abréviations de type SMS dans une copie.' },
]));
