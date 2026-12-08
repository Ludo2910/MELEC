// ==== MICRO-LEÇONS : MATHÉMATIQUES et PHYSIQUE-CHIMIE ====
SV.cloud = `<svg viewBox="0 0 300 150" class="ill"><path d="M30 130 H290 M30 130 V10" class="st"/>${[[50, 112], [75, 104], [95, 98], [120, 86], [140, 82], [165, 70], [190, 62], [215, 52], [240, 42], [265, 30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" class="f2 st"/>`).join('')}<path d="M40 117 L280 25" class="wave"/><circle cx="157" cy="74" r="7" style="fill:#ff3b3b"/><text x="168" y="92" class="s">G (point moyen)</text><text x="160" y="146" text-anchor="middle" class="s">température →</text></svg>`;
SV.tree = `<svg viewBox="0 0 300 150" class="ill"><path d="M20 75 L120 35 M20 75 L120 115 M130 35 L240 15 M130 35 L240 55 M130 115 L240 95 M130 115 L240 135" class="st"/><text x="125" y="39" class="t">D</text><text x="125" y="119" class="t">D̄</text><text x="245" y="19" class="s">détecté</text><text x="245" y="59" class="s">non détecté</text><text x="245" y="99" class="s">…</text><text x="245" y="139" class="s">…</text><text x="62" y="46" class="s act">0,03</text><text x="62" y="112" class="s">0,97</text><text x="178" y="18" class="s act">0,95</text><text x="178" y="56" class="s">0,05</text></svg>`;
SV.circle = `<svg viewBox="0 0 220 220" class="ill"><circle cx="110" cy="110" r="80" class="st"/><path d="M20 110 H200 M110 20 V200" class="ax"/><path d="M110 110 L179 70" class="st" style="stroke:var(--pc,var(--ac));stroke-width:4"/><path d="M179 70 V110" class="dash"/><path d="M110 110 H179" style="stroke:#3ccf8e;stroke-width:4"/><path d="M135 110 A25 25 0 0 0 132 98" class="st"/><text x="140" y="104" class="s">x</text><text x="145" y="126" class="s okt">cos x</text><text x="184" y="94" class="s act">sin x</text></svg>`;
SV.fresnel = `<svg viewBox="0 0 260 150" class="ill"><path d="M30 120 H240" class="ax"/><path d="M30 120 L210 120" style="stroke:var(--pc,var(--ac));stroke-width:4"/><text x="214" y="124" class="t">U</text><path d="M30 120 L170 55" style="stroke:#5aa9ff;stroke-width:4"/><text x="174" y="52" class="t">I</text><path d="M80 120 A50 50 0 0 0 75 99" class="st"/><text x="84" y="110" class="s">φ</text><text x="130" y="145" text-anchor="middle" class="s">l'angle entre U et I = le déphasage φ</text></svg>`;
SV.rect = `<svg viewBox="0 0 320 120" class="ill"><path d="M10 40 C30 0 50 0 70 40 S110 80 130 40" class="wave"/><text x="70" y="100" text-anchor="middle" class="s">alternatif</text><text x="150" y="45" class="t">→</text><path d="M170 40 C185 5 200 5 215 40 C230 5 245 5 260 40" class="wave"/><text x="215" y="100" text-anchor="middle" class="s">redressé</text><path d="M270 22 H315" class="wave" style="stroke:#3ccf8e"/><text x="292" y="60" text-anchor="middle" class="s okt">filtré</text></svg>`;
SV.wave = `<svg viewBox="0 0 320 110" class="ill"><path d="M10 55 C30 10 50 10 70 55 S110 100 130 55 S170 10 190 55 S230 100 250 55 S290 10 310 55" class="wave"/><path d="M70 85 H190" class="st"/><text x="130" y="102" text-anchor="middle" class="s">λ = longueur d'onde</text></svg>`;

UNITS.m1 = [
 L('m1a', 'Le nuage de points', [
  { k: 'idea', e: '📈', h: 'Deux grandeurs liées', p: 'Quand il fait froid, on chauffe plus. Pour étudier ce lien, on place chaque couple (température ; consommation) comme un point : on obtient un <b>nuage de points</b>.', svg: 'cloud' },
  { k: 'key', h: 'Le point moyen', f: 'G (x̄ ; ȳ)', p: 'Moyenne des x, moyenne des y. La droite d\'ajustement passe toujours par G.' },
  { k: 'idea', e: '📏', h: 'La droite d\'ajustement', p: 'C\'est la droite y = ax + b qui passe <b>au plus près</b> de tous les points. La calculatrice ou le tableur la donne. Elle sert à <b>prévoir</b>.', ana: 'Comme tendre un élastique au milieu d\'une nuée de punaises : il prend la direction générale.' },
  { k: 'trap', h: 'Prévoir, oui, mais prudemment', p: '<b>Interpolation</b> (à l\'intérieur des données) : fiable. <b>Extrapolation</b> (en dehors) : plus risquée, la tendance peut changer.' },
  { k: 'q', q: 'La droite d\'ajustement passe toujours par :', o: ['le point moyen G', 'l\'origine', 'le premier point', 'le point le plus haut'], a: 0, e: 'Propriété de la méthode des moindres carrés.' },
 ]),
 L('m1b', 'Les probabilités et les arbres', [
  { k: 'idea', e: '🌳', h: 'L\'arbre pondéré', p: 'Un arbre montre tous les cas possibles. Sur chaque branche, on écrit la probabilité.', svg: 'tree' },
  { k: 'key', h: 'Les règles de l\'arbre', f: 'On MULTIPLIE le long d\'un chemin · On ADDITIONNE les chemins', p: 'Les branches qui partent d\'un même point ont une somme égale à 1.' },
  { k: 'ex', h: 'Exemple guidé', d: '3 % des disjoncteurs sont défectueux. Le contrôle détecte 95 % des défectueux. Probabilité qu\'un disjoncteur soit défectueux <b>et</b> détecté ?', st: ['On suit le chemin « défectueux » puis « détecté ».', 'On multiplie : 0,03 × 0,95', '<b>= 0,0285</b>, soit 2,85 %'] },
  { k: 'key', h: 'Probabilité conditionnelle', f: 'P A (B) = P(A ∩ B) ÷ P(A)', p: '« Probabilité de B <b>sachant</b> A ». A et B sont indépendants si P(A ∩ B) = P(A) × P(B).' },
  { k: 'n', q: 'P(A) = 0,4 et P A (B) = 0,5. P(A ∩ B) ?', a: 0.2, u: '', e: 'On multiplie le long du chemin : 0,4 × 0,5 = <b>0,2</b>.' },
 ]),
];
UNITS.m2 = [
 L('m2a', 'Les suites géométriques', [
  { k: 'idea', e: '✖️', h: 'Multiplier toujours par le même nombre', p: 'Dans une suite géométrique, on passe d\'un terme au suivant en <b>multipliant par la raison q</b>.', ana: 'Une boule de neige qui grossit de 4 % à chaque tour : elle grossit de plus en plus vite.' },
  { k: 'key', h: 'Les formules', f: 'u n+1 = q × u n · u n = u 0 × q ⁿ', p: 'Hausse de t % → q = 1 + t/100. Baisse de t % → q = 1 − t/100.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Un tarif de <b>100 €</b> augmente de <b>4 %</b> par an. Prix dans 2 ans ?', st: ['q = 1 + 4/100 = 1,04', 'u 2 = 100 × 1,04²', '= 100 × 1,0816 = <b>108,16 €</b>'] },
  { k: 'q', q: 'Une baisse de 10 % correspond à q =', o: ['0,9', '1,1', '0,1', '10'], a: 0, e: 'q = 1 − 10/100 = 0,9.' },
 ]),
 L('m2b', 'La dérivée', [
  { k: 'idea', e: '⛰️', h: 'La pente de la courbe', p: 'La dérivée f′(x) indique si la courbe <b>monte</b> ou <b>descend</b>, et à quelle vitesse.', ana: 'Le panneau « pente 10 % » sur une route de montagne : il dit si ça monte ou descend, et à quel point.' },
  { k: 'key', h: 'Les dérivées à connaître', f: 'k → 0 · x → 1 · x² → 2x · x³ → 3x²', p: 'Et k·u → k·u′. Exemple : f(x) = 2x³ − 3x² + 5 → f′(x) = 6x² − 6x.' },
  { k: 'key', h: 'Le sens de variation', f: 'f′ > 0 → f croît · f′ < 0 → f décroît', p: 'Là où f′ s\'annule en changeant de signe, f a un <b>maximum</b> ou un <b>minimum</b>. On résume tout dans un tableau de variations.' },
  { k: 'q', q: 'La dérivée de f(x) = 4x² est :', o: ['8x', '4x', '2x', '8'], a: 0, e: '4 × 2x = 8x.' },
  { k: 'q', q: 'Si f′(x) < 0 sur un intervalle, f y est :', o: ['décroissante', 'croissante', 'constante', 'nulle'], a: 0, e: 'Pente négative = la courbe descend.' },
 ]),
];
UNITS.m3 = [
 L('m3a', 'Les fonctions exponentielles', [
  { k: 'idea', e: '🚀', h: 'Les suites géométriques, en continu', p: 'La fonction x ↦ qˣ prolonge les suites géométriques à tous les nombres. Elle décrit tout ce qui évolue d\'un <b>pourcentage constant</b> : intérêts, refroidissement, décharge d\'un condensateur.' },
  { k: 'key', h: 'Le sens', f: 'q > 1 → croissante · 0 < q < 1 → décroissante', p: '' },
  { k: 'q', q: 'La fonction x ↦ 0,8ˣ est :', o: ['décroissante', 'croissante', 'constante', 'négative'], a: 0, e: '0 < 0,8 < 1 → décroissante.' },
 ]),
 L('m3b', 'Le logarithme décimal', [
  { k: 'idea', e: '🔎', h: 'Le log retrouve l\'exposant', p: 'log(1 000) = 3, car 10³ = 1 000. Le log répond à la question : « 10 puissance combien ? »', ana: 'Compter les zéros : log(100) = 2 (deux zéros), log(1 000 000) = 6.' },
  { k: 'key', h: 'Les règles', f: 'log(a×b) = log a + log b · log(aⁿ) = n·log a', p: 'Pour résoudre qˣ = a : <b>x = log a ÷ log q</b>.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Un prix augmente de 4 % par an. Au bout de combien d\'années double-t-il ?', st: ['On cherche x tel que 1,04ˣ = 2', 'x = log 2 ÷ log 1,04', 'x ≈ 0,301 ÷ 0,017 ≈ <b>17,7</b> : il double en environ 18 ans.'] },
  { k: 'idea', e: '🔊', h: 'Les décibels', p: 'Le niveau sonore utilise le log : L = 10 log(I ÷ I₀). Doubler l\'intensité ajoute environ <b>3 dB</b>.' },
  { k: 'n', q: 'log(10 000) = ?', a: 4, u: '', e: '10⁴ = 10 000 → <b>4</b>.' },
 ]),
];
UNITS.m4 = [
 L('m4a', 'Le cercle trigonométrique', [
  { k: 'key', h: 'Le radian', f: 'π rad = 180° · π/2 = 90° · π/3 = 60° · π/4 = 45° · π/6 = 30°', p: '' },
  { k: 'idea', e: '⭕', h: 'cos et sin sur le cercle', p: 'Sur un cercle de rayon 1, le point repéré par l\'angle x a pour coordonnées <b>(cos x ; sin x)</b>.', svg: 'circle', ana: 'Une grande roue : cos x, c\'est où est ta cabine à l\'horizontale ; sin x, sa hauteur.' },
  { k: 'key', h: 'À retenir', f: 'cos²x + sin²x = 1', p: 'cos 0 = 1, sin 0 = 0 · cos π/2 = 0, sin π/2 = 1 · cos π/3 = 1/2 · sin π/6 = 1/2.' },
  { k: 'q', q: '60° en radians, c\'est :', o: ['π/3', 'π/6', 'π/4', 'π/2'], a: 0, e: '180° = π, donc 60° = π/3.' },
 ]),
 L('m4b', 'Grandeurs sinusoïdales et Fresnel', [
  { k: 'key', h: 'L\'équation d\'une tension alternative', f: 'u(t) = U max · sin(ωt + φ) · ω = 2πf', p: 'U max = amplitude, ω = pulsation (rad/s), φ = phase à l\'origine. À 50 Hz, ω ≈ 314 rad/s.' },
  { k: 'idea', e: '➡️', h: 'Le vecteur de Fresnel', p: 'On représente une grandeur sinusoïdale par une <b>flèche</b> : sa longueur = l\'amplitude, son angle = la phase. L\'angle entre la flèche U et la flèche I, c\'est le <b>déphasage φ</b>… le même que dans le cos φ !', svg: 'fresnel', ana: 'L\'aiguille d\'une horloge qui tourne : sa projection monte et descend comme une sinusoïde.' },
  { k: 'q', q: 'À 50 Hz, la pulsation ω vaut environ :', o: ['314 rad/s', '50 rad/s', '100 rad/s', '3,14 rad/s'], a: 0, e: 'ω = 2π × 50 ≈ 314 rad/s.' },
 ]),
];
UNITS.m5 = [
 L('m5a', 'Python : les bases', [
  { k: 'idea', e: '📦', h: 'Les variables', p: 'Une variable est une <b>boîte</b> qui contient une valeur : <code>tension = 230</code>.' },
  { k: 'idea', e: '🔀', h: 'Les tests', p: '<code>if P > 3000:</code> … <code>else:</code> … : le programme choisit selon une condition. Attention à l\'<b>indentation</b> (le décalage).', ana: 'Un aiguillage : si la condition est vraie, on prend une voie, sinon l\'autre.' },
  { k: 'idea', e: '🔁', h: 'Les boucles', p: '<code>for i in range(10):</code> répète 10 fois. <code>while condition:</code> répète tant que la condition est vraie.', ana: 'for : faire 10 tours de piste. while : courir tant que tu n\'es pas fatigué.' },
  { k: 'idea', e: '🧩', h: 'Les fonctions', p: '<code>def puissance(u, i): return u * i</code> : un petit programme réutilisable.' },
  { k: 'q', q: 'Combien de fois s\'exécute <code>for i in range(5):</code> ?', o: ['5 fois', '4 fois', '6 fois', 'à l\'infini'], a: 0, e: 'i prend les valeurs 0, 1, 2, 3, 4.' },
 ]),
 L('m5b', 'Les automatismes de calcul', [
  { k: 'key', h: 'À savoir sans calculatrice', f: 'Pourcentages · conversions · puissances de 10 · isoler une variable', p: 'Exemple : de P = U × I, on isole I = P ÷ U.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Un prix passe de <b>80 €</b> à <b>100 €</b>. Évolution en % ?', st: ['Évolution = (arrivée − départ) ÷ départ', '= (100 − 80) ÷ 80 = 20 ÷ 80 = 0,25', '<b>+25 %</b>'] },
  { k: 'n', q: 'Appliquer une remise de 20 % sur 150 €. Prix final ?', a: 120, u: '€', e: '150 × 0,8 = <b>120 €</b>.' },
 ]),
];

UNITS.pc1 = [
 L('pc1a', 'Du continu à l\'alternatif, et retour', [
  { k: 'idea', e: '🚦', h: 'La diode : un sens unique', p: 'Une diode ne laisse passer le courant que <b>dans un sens</b>.', ana: 'Un clapet anti-retour dans un tuyau, ou une porte de métro qui ne tourne que dans un sens.' },
  { k: 'idea', e: '〰️', h: 'Redresser et filtrer', p: 'Un <b>pont de 4 diodes</b> redresse l\'alternatif : la tension garde toujours le même signe. Un <b>condensateur</b> la lisse ensuite. C\'est ce qu\'il y a dans un chargeur de téléphone.', svg: 'rect', ana: 'Le condensateur, c\'est un petit réservoir qui comble les creux, comme un château d\'eau qui garde la pression constante.' },
  { k: 'idea', e: '🔁', h: 'L\'onduleur', p: 'Il fait l\'inverse : continu → alternatif. On le trouve dans les installations solaires et les variateurs.' },
  { k: 'q', q: 'Un chargeur de téléphone contient surtout :', o: ['un redresseur et un filtrage', 'un onduleur', 'un alternateur', 'un moteur'], a: 0, e: 'Il transforme le 230 V alternatif en petite tension continue.' },
 ]),
 L('pc1b', 'Moteurs et induction', [
  { k: 'key', h: 'Le rendement', f: 'P absorbée = P utile + pertes · η = P u ÷ P a < 1', p: 'Une partie de l\'énergie se perd toujours en chaleur.' },
  { k: 'idea', e: '⚙️', h: 'Qui règle la vitesse ?', p: 'Moteur à courant <b>continu</b> : sa vitesse dépend de la <b>tension</b>. Moteur <b>asynchrone</b> : sa vitesse dépend de la <b>fréquence</b>, d\'où les variateurs de fréquence.' },
  { k: 'idea', e: '🧲', h: 'L\'induction', p: 'Un aimant qui bouge près d\'une bobine crée une tension : c\'est le principe de l\'<b>alternateur</b> et du <b>transformateur</b>. Loi de Lenz : le courant induit s\'oppose à ce qui le crée.', ana: 'La dynamo d\'un vélo : tu pédales, l\'aimant tourne, la lampe s\'allume. Et plus elle éclaire, plus c\'est dur de pédaler (Lenz).' },
  { k: 'n', q: 'Un moteur absorbe 2 000 W et fournit 1 700 W. Rendement en % ?', a: 85, u: '%', e: '1 700 ÷ 2 000 = 0,85 = <b>85 %</b>.' },
 ]),
];
UNITS.pc2 = [
 L('pc2a', 'Piles et batteries', [
  { k: 'idea', e: '🔋', h: 'Chimie → électricité', p: 'Une <b>pile</b> transforme l\'énergie chimique en électricité. Un <b>accumulateur</b> (batterie) fait pareil, mais on peut le recharger : la réaction marche dans les deux sens.' },
  { k: 'key', h: 'L\'énergie stockée', f: 'E (Wh) = Q (Ah) × U (V)', p: 'Pour comparer les technologies : l\'énergie <b>massique</b> (Wh/kg). Le lithium-ion stocke beaucoup plus que le plomb pour le même poids.' },
  { k: 'n', q: 'Batterie <b>12 V – 100 Ah</b>. Énergie en Wh ?', a: 1200, u: 'Wh', e: '100 × 12 = <b>1 200 Wh</b> = 1,2 kWh.' },
 ]),
 L('pc2b', 'Oxydoréduction et corrosion', [
  { k: 'key', h: 'Qui donne, qui prend ?', f: 'Oxydant : CAPTE des électrons · Réducteur : CÈDE des électrons', p: 'Couple Ox/Red : Ox + n e⁻ = Red. Dans une pile : oxydation à l\'anode (−), réduction à la cathode (+).', ana: 'Un échange de cartes : le réducteur donne ses électrons, l\'oxydant les prend.' },
  { k: 'idea', e: '🦀', h: 'La rouille', p: 'Le fer s\'oxyde avec l\'eau et l\'oxygène. On le protège par la peinture, la galvanisation (zinc) ou une <b>anode sacrificielle</b> : un métal plus réducteur (zinc, magnésium) s\'abîme à sa place.', ana: 'Le garde du corps qui prend les coups à la place de la personne protégée. On en met dans les chauffe-eau !' },
  { k: 'q', q: 'Dans un chauffe-eau, l\'anode en magnésium sert à :', o: ['se corroder à la place de la cuve', 'chauffer l\'eau', 'mesurer la température', 'faire la terre'], a: 0, e: 'C\'est une anode sacrificielle.' },
 ]),
];
UNITS.pc3 = [
 L('pc3a', 'Les ondes et le son', [
  { k: 'idea', e: '🌊', h: 'Transmettre l\'information', p: 'Une onde transporte de l\'énergie sans transporter de matière. Elle peut être libre (radio, Wi-Fi, son) ou guidée (câble, <b>fibre optique</b>).', svg: 'wave', ana: 'La ola dans un stade : les gens restent à leur place, mais la vague fait le tour.' },
  { k: 'key', h: 'Le son', f: '≈ 340 m/s dans l\'air · audible de 20 Hz à 20 kHz', p: 'Le son a besoin d\'un milieu : pas de son dans le vide. Plus grave que 20 Hz : infrasons. Plus aigu que 20 kHz : ultrasons.' },
  { k: 'key', h: 'Longueur d\'onde', f: 'λ = c ÷ f', p: 'c = vitesse, f = fréquence.' },
  { k: 'n', q: 'Un son de <b>340 Hz</b> dans l\'air (c = 340 m/s). λ en mètres ?', a: 1, u: 'm', e: 'λ = 340 ÷ 340 = <b>1 m</b>.' },
 ]),
 L('pc3b', 'Décibels et fibre optique', [
  { k: 'idea', e: '🔊', h: 'Le niveau sonore', p: 'Il se mesure en <b>décibels (dB)</b>. Deux sources identiques ensemble : <b>+3 dB</b> seulement, pas le double.' },
  { k: 'trap', h: 'Protège tes oreilles', p: 'Un bruit fort et prolongé abîme l\'audition <b>pour toujours</b>. Bouchons ou casque sur chantier (perforateur, rainureuse).' },
  { k: 'idea', e: '💡', h: 'La fibre optique', p: 'La lumière reste prisonnière de la fibre grâce à la <b>réflexion totale</b> : elle rebondit sur les parois sans en sortir.', ana: 'Une bille qui roule dans un toboggan fermé : elle rebondit sur les bords et arrive au bout.' },
  { k: 'q', q: 'Deux perceuses identiques à 90 dB fonctionnent ensemble. Niveau total ?', o: ['93 dB', '180 dB', '90 dB', '100 dB'], a: 0, e: 'Doubler la source ajoute 3 dB.' },
 ]),
];
UNITS.pc4 = [
 L('pc4a', 'Chaleur et effet de serre', [
  { k: 'idea', e: '🌡️', h: 'Tout objet rayonne', p: 'Un objet chaud émet un rayonnement <b>infrarouge</b>, invisible à l\'œil. La <b>caméra thermique</b> le voit : idéal pour repérer une connexion desserrée qui chauffe.' },
  { k: 'idea', e: '🌍', h: 'L\'effet de serre', p: 'Le Soleil chauffe la Terre. La Terre réémet de l\'infrarouge, que certains gaz (vapeur d\'eau, CO₂, méthane, protoxyde d\'azote) retiennent. Les activités humaines renforcent cet effet : c\'est le réchauffement climatique.', ana: 'Une voiture garée au soleil, vitres fermées : la chaleur entre mais ne ressort plus.' },
  { k: 'q', q: 'Pour repérer une borne qui chauffe dans un tableau, on utilise :', o: ['une caméra thermique', 'un VAT', 'un mégohmmètre', 'un sonomètre'], a: 0, e: 'Elle visualise l\'infrarouge émis par les points chauds.' },
 ]),
 L('pc4b', 'Mesures et sécurité au labo', [
  { k: 'idea', e: '🎯', h: 'Aucune mesure n\'est parfaite', p: 'On répète la mesure : la <b>moyenne</b> est la meilleure estimation, l\'<b>écart-type</b> montre la dispersion.', ana: 'Des fléchettes : la moyenne, c\'est le centre de tes lancers ; l\'écart-type, c\'est à quel point ils sont dispersés.' },
  { k: 'trap', h: 'Les chiffres significatifs', p: 'On écrit 230 V, pas 229,8743 V : le nombre de chiffres doit correspondre à la précision de l\'appareil.' },
  { k: 'idea', e: '🥽', h: 'Sécurité', p: 'EPI (lunettes, gants, blouse), pictogrammes de danger, tri des déchets chimiques, pas de multiprises en cascade.' },
 ]),
];
