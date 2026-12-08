// ==== MODE BTS : matières générales (communes aux deux BTS) ====
bPole('fed', { id: 'BG1', name: 'Culture générale et expression', icon: '📖', gen: true, ep: 'E1 · U1 · coef. 4', prog: 'Épreuve écrite de 3 h depuis 2025 · thème 2027 : « Le vrai du faux »' });
bPole('elt', { id: 'BG1', name: 'Culture générale et expression', icon: '📖', gen: true, ep: 'E1 · U1', prog: 'Épreuve écrite de 3 h depuis 2025 · thème 2027 : « Le vrai du faux »' });
bPole('fed', { id: 'BG2', name: 'Anglais', icon: '🇬🇧', gen: true, ep: 'E2 · U2 · coef. 2 · CCF', prog: 'Anglais technique : compréhension et expression orales' });
bPole('elt', { id: 'BG2', name: 'Anglais', icon: '🇬🇧', gen: true, ep: 'E2 · U2 · coef. 3 · CCF', prog: 'Anglais technique : compréhension et expression orales' });
bPole('fed', { id: 'BG3', name: 'Mathématiques', icon: '📐', gen: true, ep: 'E3 · U3 · groupement B', prog: 'Fonctions, intégrales, équations différentielles, statistiques et probabilités' });
bPole('elt', { id: 'BG3', name: 'Mathématiques', icon: '📐', gen: true, ep: 'E3 · U3 · coef. 2 · CCF', prog: 'Complexes, fonctions, intégrales, équations différentielles, probabilités' });
const BOTH = ['fed', 'elt'];

// ---------------- CULTURE GÉNÉRALE ----------------
bChap(BOTH, { id: 'BGc1', pole: 'BG1', title: "L'épreuve de culture générale depuis 2025" }, [
 LB('BGc1a', 'Ce qui t’attend le jour J', [
  ['i', '📝', 'Une épreuve qui a changé', 'Depuis la session 2025, l’épreuve de culture générale et expression dure <b>3 heures</b> (au lieu de 4). La <b>synthèse de documents a disparu</b>.', 'Avant, on te demandait de résumer 4 documents en une seule synthèse. Maintenant, c’est plus court : des questions précises, puis un essai.'],
  ['k', 'La structure', 'Partie 1 : 2 à 4 questions sur 2 ou 3 documents → 10 pts<br>Partie 2 : un essai, 1 sujet au choix parmi 2 → 10 pts', 'Les documents peuvent être des textes littéraires, des articles ou des images. Tous portent sur le thème de 2e année.'],
  ['i', '🎯', 'Le thème de la session 2027', 'Le thème officiel est <b>« Le vrai du faux »</b> (note de service du 1er avril 2026). Il interroge la frontière entre vrai et faux : rumeurs, fausses informations, illusions, fiction, mensonge, trompe-l’œil, images truquées…'],
  ['q', 'Combien de temps dure l’épreuve écrite depuis 2025 ?', ['3 heures', '4 heures', '2 heures', '5 heures'], 0, 'Elle est passée de 4 h à 3 h avec la réforme de l’arrêté du 13 juillet 2023.'],
  ['t', 'La synthèse de documents fait toujours partie de l’épreuve.', false, 'Non : elle a été remplacée par des questions qui confrontent les documents.'],
  ['q', 'Comment sont réparties les notes ?', ['10 pts questions + 10 pts essai', '40 pts synthèse + 20 pts écriture', '20 pts essai seulement', '15 pts questions + 5 pts essai'], 0, 'Deux parties notées chacune sur 10.'],
 ]),
 LB('BGc1b', 'Répondre aux questions sur le corpus', [
  ['i', '🔎', 'Confronter, pas résumer', 'Les questions te demandent de <b>comparer</b> les documents : points communs, différences, façon dont chacun traite le thème.', 'C’est comme comparer deux devis : tu ne recopies pas les lignes, tu dis ce qui change d’un devis à l’autre et pourquoi.'],
  ['k', 'La méthode en 3 temps', '1. Lire la question et souligner le verbe (comparer, montrer, expliquer)<br>2. Relever des preuves précises dans chaque document<br>3. Répondre en phrases organisées : idée → preuve → explication', 'Cite brièvement (quelques mots entre guillemets) avec la référence du document.'],
  ['x', 'Exemple guidé', 'Question : « Montrez que les documents 1 et 2 présentent différemment le mensonge. »', ['Idée : le doc 1 le condamne, le doc 2 le présente comme parfois utile.', 'Preuve doc 1 : un mot fort, par exemple « trahison ».', 'Preuve doc 2 : le mensonge protège un personnage.', 'Conclusion : un même acte, deux jugements opposés.']],
  ['w', 'Raconter chaque document l’un après l’autre sans les relier. Le correcteur attend une <b>comparaison</b>.'],
  ['q', 'Que faut-il faire en priorité dans la partie 1 ?', ['Comparer les documents avec des preuves', 'Donner son avis personnel', 'Résumer chaque document séparément', 'Raconter sa vie'], 0, 'L’avis personnel, c’est pour l’essai.'],
  ['t', 'Une bonne réponse contient des citations courtes tirées des documents.', true, 'Les preuves précises font la différence.'],
  ['q', 'Dans une réponse, l’ordre efficace est :', ['idée → preuve → explication', 'preuve → conclusion → idée', 'explication → idée', 'citation seule'], 0, 'Chaque paragraphe suit ce trajet.'],
 ]),
 LB('BGc1c', 'Réussir l’essai', [
  ['i', '✍️', 'Un avis argumenté', 'L’essai te pose une question liée au thème. Tu dois répondre de manière <b>nuancée et argumentée</b>, en t’appuyant sur les documents, tes lectures et ta culture.'],
  ['k', 'Le plan simple qui marche', 'Introduction (accroche + question + annonce)<br>2 ou 3 parties (un argument + un exemple chacune)<br>Conclusion (réponse nette + ouverture)', 'Un plan « oui… mais… » ou « d’abord… ensuite… enfin » suffit s’il est clair.'],
  ['x', 'Exemple de sujet', '« Peut-on toujours distinguer le vrai du faux ? »', ['Partie 1 : souvent oui, grâce aux faits vérifiables (sources, preuves).', 'Partie 2 : mais les images retouchées et les rumeurs brouillent la frontière.', 'Partie 3 : la fiction dit parfois une vérité par l’invention.', 'Conclusion : il faut des outils (vérifier, croiser) plus qu’une certitude.']],
  ['i', '📚', 'Tes exemples', 'Prépare 4 à 5 exemples solides sur le thème : un roman, un film, une affaire de fausse information, une œuvre d’art (trompe-l’œil), une expérience personnelle.'],
  ['q', 'Que doit contenir l’introduction ?', ['Une accroche, la question et l’annonce du plan', 'Toute la réponse', 'Uniquement une citation', 'La liste des documents'], 0, 'Elle prépare le lecteur.'],
  ['t', 'Dans l’essai, on peut utiliser des exemples qui ne viennent pas des documents.', true, 'Tes lectures et ta culture personnelle sont attendues.'],
  ['q', 'Une réponse « nuancée », c’est :', ['tenir compte de plusieurs points de vue', 'dire oui à tout', 'ne pas répondre', 'écrire très long'], 0, 'Nuancer, c’est montrer les limites de son propre avis.'],
 ]),
]);
bChap(BOTH, { id: 'BGc2', pole: 'BG1', title: 'Le vrai du faux : outils pour le thème' }, [
 LB('BGc2a', 'Vérifier une information', [
  ['i', '📰', 'Réflexe du technicien', 'Un technicien vérifie une mesure avant de conclure. Face à une information, c’est pareil : <b>source</b>, <b>date</b>, <b>preuve</b>, <b>recoupement</b>.', 'Tu ne remplacerais pas un disjoncteur sur une simple rumeur de panne : tu mesures d’abord.'],
  ['k', 'Les 4 questions', 'Qui le dit ? · Quand ? · Sur quelle preuve ? · D’autres sources sérieuses le confirment-elles ?'],
  ['i', '🖼️', 'Les images aussi mentent', 'Retouche, recadrage, montage, images générées : une photo n’est pas une preuve automatique. Cherche l’origine (recherche d’image inversée, source d’origine).'],
  ['q', 'Quel est le meilleur réflexe face à une information choc ?', ['La recouper avec d’autres sources fiables', 'La partager vite', 'La croire si elle a beaucoup de likes', 'L’ignorer toujours'], 0, 'Le nombre de partages ne prouve rien.'],
  ['t', 'Une information très partagée est forcément vraie.', false, 'La popularité n’est pas une preuve.'],
  ['q', 'Un « recoupement », c’est :', ['comparer plusieurs sources indépendantes', 'couper une vidéo', 'relire deux fois le même article', 'demander à un ami'], 0, 'Des sources indépendantes qui disent la même chose renforcent la fiabilité.'],
 ]),
 LB('BGc2b', 'Fiction, mensonge et vérité', [
  ['i', '🎭', 'La fiction n’est pas un mensonge', 'Un roman invente, mais il ne cherche pas à tromper : le lecteur sait que c’est inventé. Le mensonge, lui, veut faire croire quelque chose de faux.'],
  ['k', 'Trois notions à distinguer', 'Erreur : on se trompe sans le vouloir<br>Mensonge : on trompe volontairement<br>Fiction : on invente, et tout le monde le sait'],
  ['i', '🧠', 'Pourquoi on croit au faux', 'On croit plus facilement ce qui confirme ce qu’on pense déjà (biais de confirmation), ce qui fait peur ou ce qui est répété souvent.'],
  ['q', 'Quelle est la différence entre une erreur et un mensonge ?', ['L’intention de tromper', 'La longueur du texte', 'Le support utilisé', 'Aucune'], 0, 'Le mensonge est volontaire.'],
  ['t', 'Le biais de confirmation pousse à croire ce qui va dans le sens de nos idées.', true, 'C’est pour ça qu’il faut chercher aussi les avis contraires.'],
  ['q', 'Un roman est :', ['une fiction assumée', 'un mensonge', 'une fausse information', 'une erreur'], 0, 'Le pacte de lecture est connu de tous.'],
 ]),
]);

// ---------------- ANGLAIS ----------------
bChap(BOTH, { id: 'BGc3', pole: 'BG2', title: 'Technical English' }, [
 LB('BGc3a', 'Le vocabulaire de l’électricité', [
  ['k', 'Les mots de base', 'voltage = tension · current = courant · power = puissance · wire = fil · cable = câble<br>circuit breaker = disjoncteur · fuse = fusible · RCD = différentiel · earth / ground = terre'],
  ['k', 'Sur le chantier', 'to wire = câbler · to plug in = brancher · to switch off = couper · to commission = mettre en service · troubleshooting = dépannage · lockout / tagout = consignation'],
  ['m', 'Associe chaque mot à sa traduction', [['circuit breaker', 'disjoncteur'], ['earth', 'terre'], ['to commission', 'mettre en service'], ['troubleshooting', 'dépannage']], 'Ces mots reviennent dans les notices et à l’oral.'],
  ['q', 'Que veut dire « switch off the power supply » ?', ['Coupe l’alimentation', 'Allume la lumière', 'Change l’interrupteur', 'Mesure la puissance'], 0, 'Switch off = couper, power supply = alimentation.'],
  ['t', '« Current » signifie « tension ».', false, 'Current = courant (A). Voltage = tension (V).'],
  ['q', 'Comment dit-on « mise en service » ?', ['Commissioning', 'Committing', 'Servicing off', 'Plugging'], 0, 'Commissioning, très utilisé en GTB et en industrie.'],
 ]),
 LB('BGc3b', 'Décrire un système et parler au client', [
  ['k', 'Décrire', 'The system is made of… (est composé de) · It is used to… (sert à) · It is connected to… · First…, then…, finally…'],
  ['k', 'Expliquer un problème', 'The fault is caused by… · We need to replace… · It will take about two hours · I recommend…'],
  ['x', 'Exemple', 'Expliquer une GTB à un client anglophone', ['The building management system is made of sensors, controllers and a supervisor.', 'It is used to control heating, lighting and ventilation.', 'It saves energy because it switches off equipment when rooms are empty.']],
  ['q', '« It is used to control the heating » signifie :', ['Il sert à piloter le chauffage', 'Il a chauffé', 'Il est utilisé chaud', 'Il contrôle le chauffagiste'], 0, 'Be used to + verbe = servir à.'],
  ['q', 'Pour donner un conseil poli, on dit :', ['I recommend…', 'You must now!', 'Do it.', 'Never mind.'], 0, 'I recommend / I would suggest restent polis.'],
  ['t', '« First, then, finally » sert à ordonner les étapes.', true, 'Très utile pour décrire une procédure.'],
 ]),
]);

// ---------------- MATHÉMATIQUES ----------------
bChap(BOTH, { id: 'BGc4', pole: 'BG3', title: 'Nombres complexes et impédances' }, [
 LB('BGc4a', 'Les nombres complexes en électricité', [
  ['i', '🔢', 'Pourquoi des complexes ?', 'En alternatif, courant et tension sont décalés. Un nombre complexe garde deux infos à la fois : une <b>amplitude</b> et un <b>déphasage</b>. En électricité, on note j (et non i) avec <b>j² = −1</b>.', 'C’est comme une flèche : sa longueur (le module) et sa direction (l’argument).'],
  ['k', 'Les deux écritures', 'z = a + jb (algébrique) · z = r·e<sup>jθ</sup> (exponentielle)<br>module r = √(a² + b²) · tan θ = b / a'],
  ['k', 'Les impédances', 'Résistance : Z = R · Bobine : Z = jLω · Condensateur : Z = 1 / (jCω) = −j / (Cω)<br>ω = 2πf', 'En série, les impédances s’additionnent, comme les résistances.'],
  ['x', 'Exemple guidé', 'R = 30 Ω en série avec une bobine de réactance Lω = 40 Ω.', ['Z = 30 + j40', '|Z| = √(30² + 40²) = √2500 = 50 Ω', 'tan φ = 40 / 30 → φ ≈ 53°', 'Sous 230 V : I = 230 / 50 = 4,6 A']],
  ['n', 'Module de z = 6 + j8 ?', 10, '', '√(36 + 64) = √100 = 10.'],
  ['q', 'L’impédance d’une bobine parfaite est :', ['jLω', 'R', '1/(jCω)', 'Lω²'], 0, 'Elle est purement imaginaire et positive.'],
  ['t', 'En électricité, on note j l’unité imaginaire pour ne pas confondre avec l’intensité i.', true, 'D’où j² = −1.'],
 ]),
]);
bChap(BOTH, { id: 'BGc5', pole: 'BG3', title: 'Fonctions, dérivées et intégrales' }, [
 LB('BGc5a', 'Dérivée : la vitesse de variation', [
  ['i', '📈', 'À quoi sert une dérivée', 'La dérivée f′(x) dit si une fonction <b>monte</b> (f′ > 0) ou <b>descend</b> (f′ < 0), et à quelle vitesse. Elle trouve les maximums et minimums.', 'C’est le compteur de vitesse d’une courbe.'],
  ['k', 'Les dérivées à connaître', '(xⁿ)′ = n·xⁿ⁻¹ · (eˣ)′ = eˣ · (ln x)′ = 1/x<br>(e<sup>ax</sup>)′ = a·e<sup>ax</sup> · (sin ωt)′ = ω cos ωt'],
  ['x', 'Exemple guidé', 'f(x) = x² − 4x + 1. Où est le minimum ?', ['f′(x) = 2x − 4', 'f′(x) = 0 ⇔ x = 2', 'f′ < 0 avant 2, > 0 après : c’est un minimum', 'f(2) = 4 − 8 + 1 = −3']],
  ['n', 'Dérivée de f(x) = 3x² en x = 2 ?', 12, '', 'f′(x) = 6x, donc f′(2) = 12.'],
  ['q', 'Si f′(x) > 0 sur un intervalle, f est :', ['croissante', 'décroissante', 'constante', 'nulle'], 0, 'Dérivée positive = la courbe monte.'],
  ['t', 'La dérivée de eˣ est eˣ.', true, 'C’est la seule fonction (à un facteur près) égale à sa dérivée.'],
 ]),
 LB('BGc5b', 'Intégrale : valeur moyenne et efficace', [
  ['i', '📊', 'L’intégrale, une aire', 'L’intégrale de a à b de f(t) mesure l’<b>aire sous la courbe</b>. En électricité, elle sert à calculer une énergie ou une valeur moyenne.'],
  ['k', 'Valeur moyenne et efficace', 'Moyenne : <u>u</u> = (1/T) ∫ u(t) dt<br>Efficace : U = √[(1/T) ∫ u²(t) dt]<br>Sinusoïde : U = Û / √2', 'C’est la valeur efficace que lit un multimètre en position RMS.'],
  ['x', 'Exemple guidé', 'Le réseau fait 230 V efficaces. Valeur maximale ?', ['Û = U × √2', 'Û = 230 × 1,414', 'Û ≈ 325 V']],
  ['n', 'Valeur moyenne de u(t) = 12 V constante sur 1 s ?', 12, 'V', 'Une constante a pour moyenne elle-même.'],
  ['q', 'Valeur moyenne d’une sinusoïde sur une période ?', ['0', 'Û/√2', 'Û', '2Û/π'], 0, 'Les alternances positive et négative se compensent.'],
  ['t', 'La valeur efficace d’une sinusoïde est sa valeur maximale divisée par √2.', true, 'U = Û / √2.'],
 ]),
]);
bChap(BOTH, { id: 'BGc6', pole: 'BG3', title: 'Équations différentielles et probabilités' }, [
 LB('BGc6a', 'Charge d’un condensateur : y′ + y/τ = …', [
  ['i', '⏱️', 'Un modèle partout', 'La charge d’un condensateur, l’échauffement d’un moteur, le refroidissement d’une pièce suivent la même équation du 1er ordre. Sa solution est une <b>exponentielle</b>.'],
  ['k', 'Solution type (charge RC)', 'u(t) = E (1 − e<sup>−t/τ</sup>) avec τ = R·C<br>à t = τ : 63 % · à t = 5τ : plus de 99 %', 'On dit qu’au bout de 5τ, le régime est établi.'],
  ['x', 'Exemple guidé', 'R = 10 kΩ, C = 100 µF, E = 12 V.', ['τ = 10 000 × 0,0001 = 1 s', 'à t = 1 s : u ≈ 0,63 × 12 ≈ 7,6 V', 'à t = 5 s : u ≈ 12 V (régime établi)']],
  ['n', 'τ = R·C avec R = 1 kΩ et C = 1 000 µF. τ en secondes ?', 1, 's', '1 000 × 0,001 = 1 s.'],
  ['q', 'Au bout d’une constante de temps τ, la charge atteint environ :', ['63 %', '50 %', '99 %', '37 %'], 0, '1 − e⁻¹ ≈ 0,63.'],
  ['t', 'On considère le régime établi au bout de 5τ.', true, 'Il reste moins de 1 % d’écart.'],
 ]),
 LB('BGc6b', 'Probabilités et contrôle qualité', [
  ['i', '🎲', 'Pourquoi des probabilités', 'Sur un lot de 1 000 disjoncteurs, combien seront défectueux ? Les lois de probabilité aident à décider et à fixer des tolérances.'],
  ['k', 'Les lois à connaître', 'Binomiale B(n ; p) : nombre de succès sur n essais · E = n·p<br>Normale N(μ ; σ) : 95 % des valeurs dans [μ − 2σ ; μ + 2σ] (environ)'],
  ['x', 'Exemple guidé', 'Un lot de 200 capteurs, 2 % de défauts.', ['Loi binomiale B(200 ; 0,02)', 'Espérance E = 200 × 0,02 = 4', 'On s’attend à environ 4 capteurs défectueux']],
  ['n', 'Espérance d’une loi B(50 ; 0,1) ?', 5, '', 'E = n × p = 50 × 0,1 = 5.'],
  ['q', 'Pour une loi normale, environ 95 % des valeurs sont dans :', ['[μ − 2σ ; μ + 2σ]', '[μ − σ ; μ]', '[0 ; μ]', '[μ ; μ + 3σ]'], 0, 'Règle pratique à retenir (1,96σ exactement).'],
  ['t', 'L’espérance d’une loi binomiale vaut n × p.', true, 'C’est la moyenne attendue.'],
 ]),
]);
