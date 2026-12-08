// ==== MATIÈRES GÉNÉRALES ====
POLES.push(
  { id: 'MA', gen: true, name: 'Mathématiques', icon: '📐', ep: 'E11 · coef. 1,5 · CCF', prog: 'Programme de terminale pro (2019), groupement A' },
  { id: 'PC', gen: true, name: 'Physique-chimie', icon: '🧪', ep: 'E12 · coef. 1,5 · CCF', prog: 'Programme 2019, groupement électricité et systèmes numériques' },
  { id: 'FR', gen: true, name: 'Français', icon: '📖', ep: 'E51 · coef. 2,5 · écrit 3 h', prog: 'Objet d\'étude de terminale + programme limitatif 2024-2027' },
  { id: 'HG', gen: true, name: 'Histoire-géographie-EMC', icon: '🌍', ep: 'E52 · coef. 2,5 · écrit 2 h 30', prog: 'Histoire-géo 2019 · EMC 2024 (en terminale depuis la rentrée 2026)' },
  { id: 'LV', gen: true, name: 'Anglais', icon: '🇬🇧', ep: 'E4 · coef. 2 · CCF', prog: 'Niveau B1+ du CECRL (langue vivante A)' },
  { id: 'EG', gen: true, name: 'Économie-gestion', icon: '💼', ep: 'E33 · coef. 1 · écrit 2 h', prog: 'Programme 2019 : 4 modules' },
  { id: 'PS', gen: true, name: 'Prévention santé environnement', icon: '🩺', ep: 'E34 · coef. 1 · écrit 2 h', prog: 'Programme 2019-2020 : thématiques A, B, C' },
  { id: 'AE', gen: true, name: 'Arts appliqués · EPS · Chef-d\'œuvre', icon: '🎨', ep: 'E6 · E7 · chef-d\'œuvre', prog: 'Arts appliqués 2019 · EPS · projet' },
);

CHAPTERS.push(
// ================= MATHS
{ id: 'm1', pole: 'MA', title: 'Statistiques à deux variables et probabilités', mins: 35,
html: `
<h3>Statistiques à deux variables</h3>
<p>On étudie deux grandeurs liées (ex. température et consommation de chauffage). On place les couples (x<sub>i</sub> ; y<sub>i</sub>) : c'est le <b>nuage de points</b>.</p>
<ul><li><b>Point moyen</b> G (x̄ ; ȳ) : moyenne des x, moyenne des y.</li>
<li><b>Ajustement affine</b> : droite y = ax + b qui passe « au plus près » des points (méthode des moindres carrés, donnée par la calculatrice ou le tableur). Elle passe par G.</li>
<li>Le programme demande aussi d'autres ajustements (exponentiel…) quand le nuage n'est pas aligné.</li>
<li>On s'en sert pour <b>prévoir</b> : interpolation (dans la zone des données) ou extrapolation (hors zone, plus risquée).</li></ul>
<h3>Probabilités</h3>
<div class="formula">P<sub>A</sub>(B) = P(A ∩ B) / P(A)<br>Probabilités totales : P(B) = P(A ∩ B) + P(Ā ∩ B)<br>A et B indépendants ⇔ P(A ∩ B) = P(A) × P(B)</div>
<p><b>Arbre pondéré</b> : la somme des branches issues d'un même nœud vaut 1. On <b>multiplie</b> le long d'un chemin, on <b>additionne</b> les chemins qui mènent au même événement.</p>
<div class="tip">💡 Exemple MELEC : 3 % des disjoncteurs d'un lot sont défectueux, le contrôle détecte 95 % des défectueux. Un arbre te donne la probabilité qu'un disjoncteur soit défectueux ET détecté : 0,03 × 0,95 = 0,0285.</div>`,
quiz: [
 Q('La droite d\'ajustement affine passe toujours par :', ['l\'origine', 'le point moyen G', 'le premier point', 'le point le plus haut'], 1, 'Elle passe par G(x̄ ; ȳ).'),
 Q('Sur un arbre pondéré, le long d\'un chemin on :', ['additionne', 'multiplie', 'soustrait', 'divise'], 1, 'On multiplie les probabilités le long du chemin.'),
 Q('P(A) = 0,4 et P(A ∩ B) = 0,1. P<sub>A</sub>(B) = ?', ['0,04', '0,25', '0,5', '4'], 1, '0,1 / 0,4 = 0,25.'),
 Q('A et B sont indépendants si :', ['P(A∩B) = P(A) + P(B)', 'P(A∩B) = P(A) × P(B)', 'P(A) = P(B)', 'P(A∩B) = 0'], 1, 'Définition de l\'indépendance.'),
 Q('Prévoir une valeur hors de la zone des données s\'appelle :', ['interpolation', 'extrapolation', 'dérivation', 'régression nulle'], 1, 'Extrapolation, à utiliser avec prudence.'),
]},
{ id: 'm2', pole: 'MA', title: 'Suites géométriques, fonctions et dérivation', mins: 35,
html: `
<h3>Suites géométriques</h3>
<p>On passe d'un terme au suivant en multipliant par la même raison q (q &gt; 0).</p>
<div class="formula">u<sub>n+1</sub> = q × u<sub>n</sub> &nbsp;|&nbsp; u<sub>n</sub> = u<sub>0</sub> × q<sup>n</sup></div>
<p>Hausse de t % → q = 1 + t/100. Baisse de t % → q = 1 − t/100. Ex. un tarif qui augmente de 4 % par an : q = 1,04.</p>
<h3>Fonctions polynômes de degré 3</h3>
<p>f(x) = ax³ + bx² + cx + d. La fonction cube x ↦ x³ est croissante sur ℝ.</p>
<h3>Dérivation</h3>
<table><tr><th>f(x)</th><th>f′(x)</th></tr><tr><td>k (constante)</td><td>0</td></tr><tr><td>x</td><td>1</td></tr><tr><td>x²</td><td>2x</td></tr><tr><td>x³</td><td>3x²</td></tr><tr><td>k·u(x)</td><td>k·u′(x)</td></tr></table>
<p>Ex. f(x) = 2x³ − 3x² + 5 → f′(x) = 6x² − 6x.</p>
<h3>Sens de variation</h3>
<p>Si f′(x) &gt; 0, f est <b>croissante</b> ; si f′(x) &lt; 0, f est <b>décroissante</b>. Là où f′ s'annule en changeant de signe, f a un <b>extremum</b> (maximum ou minimum). On présente tout dans un <b>tableau de variations</b>.</p>
<div class="tip">💡 Application : trouver la puissance maximale d'un système, ou le coût minimal d'une fabrication.</div>`,
quiz: [
 Q('u<sub>0</sub> = 100, q = 2. u<sub>3</sub> = ?', ['600', '800', '106', '200'], 1, '100 × 2³ = 800.'),
 Q('Raison d\'une baisse de 5 % par an :', ['0,05', '0,95', '1,05', '−5'], 1, '1 − 0,05 = 0,95.'),
 Q('Dérivée de x³ :', ['3x', 'x²', '3x²', '3'], 2, '(x³)′ = 3x².'),
 Q('Dérivée de 4x² − 7x + 2 :', ['8x − 7', '4x − 7', '8x + 2', '2x − 7'], 0, '4×2x − 7 = 8x − 7.'),
 Q('Si f′(x) > 0 sur un intervalle, f y est :', ['décroissante', 'constante', 'croissante', 'nulle'], 2, 'Dérivée positive = croissante.'),
]},
{ id: 'm3', pole: 'MA', title: 'Fonctions exponentielles et logarithme décimal', mins: 30,
html: `
<h3>Fonctions exponentielles x ↦ q<sup>x</sup></h3>
<p>Elles prolongent les suites géométriques à tous les réels. Si q &gt; 1 : croissante ; si 0 &lt; q &lt; 1 : décroissante. Elles décrivent les croissances (ou décroissances) « en pourcentage constant » : intérêts, refroidissement, décharge…</p>
<h3>Le logarithme décimal (log)</h3>
<div class="formula">log(10<sup>n</sup>) = n &nbsp;|&nbsp; 10<sup>log a</sup> = a (a &gt; 0)<br>log(a × b) = log a + log b &nbsp;|&nbsp; log(a / b) = log a − log b &nbsp;|&nbsp; log(a<sup>n</sup>) = n·log a</div>
<h3>Résoudre une équation</h3>
<ul><li>10<sup>x</sup> = 50 → x = log 50 ≈ 1,70</li>
<li>q<sup>x</sup> = a → x = log a / log q. Ex. 1,04<sup>x</sup> = 2 → x = log 2 / log 1,04 ≈ 17,7 (un prix double en ~18 ans à +4 %/an).</li></ul>
<h3>Lien avec la physique</h3>
<p>Les <b>décibels</b> utilisent log : L = 10 log(I / I<sub>0</sub>). Doubler l'intensité sonore ajoute ≈ 3 dB (car 10 log 2 ≈ 3).</p>`,
quiz: [
 Q('log(1 000) = ?', ['10', '3', '100', '30'], 1, '1 000 = 10³.'),
 Q('log(a × b) = ?', ['log a × log b', 'log a + log b', 'log(a) − log(b)', 'a·log b'], 1, 'Le log transforme un produit en somme.'),
 Q('Solution de 10<sup>x</sup> = 200 :', ['x = 20', 'x = log 200 ≈ 2,30', 'x = 2', 'x = 200/10'], 1, 'x = log 200.'),
 Q('x ↦ 0,8<sup>x</sup> est :', ['croissante', 'décroissante', 'constante', 'négative'], 1, 'q < 1 : décroissante.'),
 Q('Doubler l\'intensité sonore ajoute environ :', ['1 dB', '3 dB', '10 dB', '20 dB'], 1, '10 log 2 ≈ 3 dB.'),
]},
{ id: 'm4', pole: 'MA', title: 'Trigonométrie et vecteurs de Fresnel (groupement A)', mins: 35,
html: `
<p>C'est la partie <b>spécifique aux spécialités de l'électricité</b> : elle sert directement à décrire le courant alternatif.</p>
<h3>Le radian et le cercle trigonométrique</h3>
<div class="formula">π rad = 180° &nbsp;|&nbsp; 90° = π/2 &nbsp;|&nbsp; 60° = π/3 &nbsp;|&nbsp; 45° = π/4 &nbsp;|&nbsp; 30° = π/6</div>
<p>Sur le cercle de rayon 1, un point repéré par l'angle x a pour coordonnées (cos x ; sin x). Toujours : cos²x + sin²x = 1.</p>
<table><tr><th>x</th><th>0</th><th>π/6</th><th>π/4</th><th>π/3</th><th>π/2</th></tr>
<tr><td>cos x</td><td>1</td><td>√3/2</td><td>√2/2</td><td>1/2</td><td>0</td></tr>
<tr><td>sin x</td><td>0</td><td>1/2</td><td>√2/2</td><td>√3/2</td><td>1</td></tr></table>
<h3>Grandeurs sinusoïdales</h3>
<div class="formula">u(t) = U<sub>max</sub> · sin(ωt + φ) &nbsp;avec ω = 2πf</div>
<p>U<sub>max</sub> = amplitude, ω = pulsation (rad/s), φ = phase à l'origine.</p>
<h3>Vecteurs de Fresnel</h3>
<p>On représente une grandeur sinusoïdale par un <b>vecteur tournant</b> : sa longueur = l'amplitude (ou la valeur efficace), son angle avec l'axe horizontal = la phase φ. L'angle entre le vecteur tension et le vecteur courant est le <b>déphasage</b> φ — celui du cos φ en électrotechnique. Additionner deux tensions sinusoïdales de même fréquence = additionner leurs vecteurs.</p>
<h3>Équations</h3>
<p>cos x = a ou sin x = b : on lit les solutions sur le cercle (en général deux par tour), puis on ajoute 2kπ.</p>`,
quiz: [
 Q('180° en radians :', ['π/2', 'π', '2π', '3,14°'], 1, 'π rad = 180°.'),
 Q('cos(π/3) = ?', ['√3/2', '1/2', '0', '1'], 1, 'cos 60° = 1/2.'),
 Q('Pulsation à 50 Hz :', ['50 rad/s', '≈ 314 rad/s', '100 rad/s', '2π rad/s'], 1, 'ω = 2π × 50 ≈ 314 rad/s.'),
 Q('La longueur d\'un vecteur de Fresnel représente :', ['la fréquence', 'l\'amplitude (ou valeur efficace)', 'la période', 'le temps'], 1, 'Longueur = amplitude, angle = phase.'),
 Q('cos²x + sin²x = ?', ['0', '1', '2', 'cos 2x'], 1, 'Relation fondamentale.'),
]},
{ id: 'm5', pole: 'MA', title: 'Algorithmique, Python et automatismes', mins: 25,
html: `
<h3>Python : l'essentiel</h3>
<div class="formula left">tension = 230<br>courant = 10<br>P = tension * courant<br>if P &gt; 3000:<br>&nbsp;&nbsp;&nbsp;&nbsp;print("Circuit spécialisé")<br>else:<br>&nbsp;&nbsp;&nbsp;&nbsp;print("Circuit standard")</div>
<ul><li><b>Variable</b> : une boîte qui contient une valeur (<code>x = 5</code>).</li>
<li><b>Test</b> : <code>if … elif … else</code> (attention à l'indentation).</li>
<li><b>Boucle bornée</b> : <code>for i in range(10):</code> répète 10 fois (i de 0 à 9).</li>
<li><b>Boucle non bornée</b> : <code>while condition:</code> répète tant que la condition est vraie.</li>
<li><b>Fonction</b> : <code>def puissance(u, i): return u * i</code></li></ul>
<div class="tip">💡 Exemple classique : au bout de combien d'années un prix qui augmente de 4 %/an dépasse 1 000 € ? Boucle <code>while prix &lt; 1000: prix = prix * 1.04; n = n + 1</code></div>
<h3>Automatismes (à savoir sans calculatrice)</h3>
<ul><li>Proportionnalité, pourcentages (appliquer, calculer une évolution).</li>
<li>Conversions d'unités, puissances de 10, écriture scientifique.</li>
<li>Calcul littéral : développer, factoriser, isoler une variable dans une formule (ex. I = P/U).</li>
<li>Lire un graphique, une équation de droite y = ax + b.</li></ul>
<h3>Vocabulaire logique</h3>
<p>« et », « ou », « non », implication (si… alors…), contre-exemple, ensembles et intervalles [a ; b].</p>`,
quiz: [
 Q('<code>for i in range(5):</code> répète la boucle :', ['4 fois', '5 fois', '6 fois', 'à l\'infini'], 1, 'i prend 0, 1, 2, 3, 4.'),
 Q('Quelle boucle utiliser quand on ne connaît pas le nombre de tours ?', ['for', 'while', 'def', 'if'], 1, 'while = tant que.'),
 Q('Isoler U dans P = U × I :', ['U = P × I', 'U = P / I', 'U = I / P', 'U = P − I'], 1, 'On divise par I.'),
 Q('Augmenter 80 € de 25 % donne :', ['100 €', '105 €', '85 €', '120 €'], 0, '80 × 1,25 = 100.'),
 Q('4,7 × 10³ Ω s\'écrit aussi :', ['47 Ω', '470 Ω', '4,7 kΩ', '4,7 MΩ'], 2, '10³ = kilo.'),
]},

// ================= PHYSIQUE-CHIMIE
{ id: 'pc1', pole: 'PC', title: 'Électricité : convertir, moteurs, induction', mins: 35,
html: `
<p>Ton programme de physique-chimie (groupement de l'électricité et des systèmes numériques) a pour fil rouge : <b>obtenir et utiliser efficacement l'énergie électrique</b>.</p>
<h3>Continu ↔ alternatif</h3>
<ul><li><b>Diode</b> : ne laisse passer le courant que dans un sens.</li>
<li><b>Pont de diodes</b> (4 diodes) : redressement double alternance → tension toujours de même signe.</li>
<li><b>Filtrage</b> par condensateur : lisse la tension redressée (chargeurs, alimentations).</li>
<li><b>Onduleur</b> : transforme du continu en alternatif (panneaux solaires, variateurs, onduleurs de secours).</li></ul>
<h3>Moteurs</h3>
<div class="formula">P<sub>absorbée</sub> = P<sub>utile</sub> + pertes &nbsp;|&nbsp; η = P<sub>u</sub> / P<sub>a</sub> &lt; 1</div>
<p>Moteur à courant continu : vitesse liée à la <b>tension</b>. Moteur asynchrone : vitesse liée à la <b>fréquence</b> (d'où les variateurs de fréquence).</p>
<h3>Réseau triphasé</h3>
<p>Trois tensions déphasées de 120°, U = V√3. Le conducteur de protection (vert-jaune) ne transporte pas d'énergie en fonctionnement normal.</p>
<h3>Induction électromagnétique</h3>
<p>Un champ magnétique variable (ou un circuit qui bouge dans un champ) crée une tension : c'est le principe de l'<b>alternateur</b> et du <b>transformateur</b>. <b>Loi de Lenz</b> : le courant induit s'oppose à la cause qui lui a donné naissance. Le rendement d'un alternateur est toujours &lt; 1.</p>`,
quiz: [
 Q('Un pont de diodes sert à :', ['onduler', 'redresser', 'amplifier', 'mesurer'], 1, 'Redressement double alternance.'),
 Q('Un onduleur transforme :', ['AC en DC', 'DC en AC', 'BT en HT', 'chaleur en électricité'], 1, 'Continu → alternatif.'),
 Q('La vitesse d\'un moteur asynchrone dépend surtout de :', ['la couleur des fils', 'la fréquence', 'la longueur du câble', 'la température'], 1, 'ns = 60f/p.'),
 Q('Loi de Lenz : le courant induit…', ['renforce la cause', 's\'oppose à la cause', 'est toujours nul', 'est continu'], 1, 'Il s\'oppose à sa cause.'),
 Q('Pa = 2 000 W, Pu = 1 700 W. Rendement ?', ['85 %', '117 %', '15 %', '0,3 %'], 0, '1 700/2 000 = 0,85.'),
]},
{ id: 'pc2', pole: 'PC', title: 'Stockage électrochimique et oxydoréduction', mins: 30,
html: `
<h3>Piles et accumulateurs</h3>
<p>Une pile transforme de l'énergie <b>chimique</b> en énergie <b>électrique</b>. Un accumulateur (batterie) est rechargeable : la réaction est réversible.</p>
<div class="formula">Énergie stockée E (Wh) = Capacité Q (Ah) × Tension U (V)</div>
<p>Ex. batterie 12 V – 100 Ah → 1 200 Wh = 1,2 kWh. On compare les technologies par leur <b>énergie massique</b> (Wh/kg) : le lithium-ion est bien meilleur que le plomb.</p>
<h3>Oxydoréduction</h3>
<ul><li><b>Oxydant</b> : capte des électrons. <b>Réducteur</b> : cède des électrons.</li>
<li>Couple Ox/Red : Ox + n e⁻ = Red (ex. Cu²⁺/Cu, Zn²⁺/Zn, Fe²⁺/Fe).</li>
<li>Réaction : l'oxydant le plus fort réagit avec le réducteur le plus fort. On écrit l'équation en combinant deux demi-équations pour que les électrons s'éliminent.</li>
<li>Dans une pile : oxydation à l'anode (−), réduction à la cathode (+).</li></ul>
<h3>Corrosion et protection</h3>
<p>Le fer s'oxyde (rouille) en présence d'eau et de dioxygène. Protections : peinture, <b>passivation</b> (couche d'oxyde protectrice, ex. aluminium, inox), <b>galvanisation</b> (zinc), <b>anode sacrificielle</b> : un métal plus réducteur (zinc, magnésium) s'oxyde à la place du fer (coques de bateaux, chauffe-eau).</p>`,
quiz: [
 Q('Batterie 24 V – 50 Ah : énergie ?', ['74 Wh', '1 200 Wh', '2 Wh', '500 Wh'], 1, '24 × 50 = 1 200 Wh.'),
 Q('Un oxydant…', ['cède des électrons', 'capte des électrons', 'n\'échange rien', 'est toujours un métal'], 1, 'Oxydant = capteur d\'électrons.'),
 Q('Une anode sacrificielle est en :', ['cuivre', 'or', 'zinc ou magnésium', 'plastique'], 2, 'Métal plus réducteur que le fer.'),
 Q('Énergie massique la plus élevée :', ['plomb', 'lithium-ion', 'pile saline', 'égale partout'], 1, 'Le lithium-ion.'),
 Q('Dans une pile, l\'oxydation a lieu à :', ['la cathode', 'l\'anode', 'l\'électrolyte', 'le fil'], 1, 'Oxydation à l\'anode.'),
]},
{ id: 'pc3', pole: 'PC', title: 'Signaux : son, ondes et fibre optique', mins: 30,
html: `
<h3>Transmettre l'information</h3>
<p>Propagation <b>libre</b> (ondes radio, Wi-Fi, son dans l'air) ou <b>guidée</b> (câble, fibre optique). Dans une fibre, la lumière reste prisonnière grâce à la <b>réflexion totale</b>.</p>
<h3>Le son</h3>
<ul><li>Onde mécanique : il lui faut un <b>milieu matériel</b> (pas de son dans le vide). Vitesse ≈ 340 m/s dans l'air, bien plus dans l'eau et les solides.</li>
<li>Humain : on entend de <b>20 Hz à 20 kHz</b>. En dessous : infrasons, au-dessus : ultrasons.</li></ul>
<div class="formula">λ = c × T = c / f &nbsp;|&nbsp; L = 10 log(I / I<sub>0</sub>) avec I<sub>0</sub> = 10⁻¹² W/m²</div>
<ul><li>Le niveau sonore L est en <b>décibels (dB)</b>. Deux sources identiques : +3 dB. Le son s'atténue avec la distance.</li>
<li>Une paroi atténue le son : on parle d'<b>indice d'affaiblissement acoustique</b> (en dB).</li></ul>
<div class="warn">⚠️ Une exposition prolongée à un bruit élevé abîme l'audition de façon irréversible : bouchons ou casque sur chantier (perforateur, rainureuse).</div>`,
quiz: [
 Q('Le son peut-il se propager dans le vide ?', ['oui', 'non', 'seulement les aigus', 'seulement les graves'], 1, 'Il faut un milieu matériel.'),
 Q('Domaine audible humain :', ['2 Hz – 2 kHz', '20 Hz – 20 kHz', '200 Hz – 200 kHz', '0 – 1 000 Hz'], 1, '20 Hz à 20 kHz.'),
 Q('Son à 340 Hz dans l\'air (340 m/s). λ = ?', ['1 m', '340 m', '0,5 m', '115 600 m'], 0, 'λ = c/f = 340/340 = 1 m.'),
 Q('La lumière reste dans une fibre optique grâce à :', ['la réfraction', 'la réflexion totale', 'l\'induction', 'la diffraction'], 1, 'Réflexion totale interne.'),
 Q('Deux machines identiques de 80 dB ensemble font :', ['160 dB', '83 dB', '80 dB', '100 dB'], 1, '+3 dB.'),
]},
{ id: 'pc4', pole: 'PC', title: 'Thermique, effet de serre, mesures et sécurité', mins: 25,
html: `
<h3>Rayonnement thermique</h3>
<p>Tout objet émet un rayonnement qui dépend de sa température. Aux températures usuelles, il est <b>infrarouge</b> (invisible) : c'est ce que voit une caméra thermique pour repérer une connexion qui chauffe.</p>
<h3>Effet de serre</h3>
<p>Le Soleil chauffe la Terre (surtout en lumière visible), la Terre réémet de l'infrarouge. Les <b>gaz à effet de serre</b> (vapeur d'eau, CO₂, méthane CH₄, protoxyde d'azote N₂O) absorbent cet infrarouge. Les activités humaines renforcent l'effet → réchauffement climatique.</p>
<h3>Mesures et incertitudes</h3>
<ul><li>Toute mesure a une incertitude. On fait plusieurs mesures : <b>moyenne</b> = meilleure estimation, <b>écart-type</b> = dispersion.</li>
<li>On écrit le résultat avec un nombre de <b>chiffres significatifs</b> cohérent avec la précision (ex. 230 V et pas 229,8743 V).</li></ul>
<h3>Sécurité au labo (transversal)</h3>
<p>EPI (lunettes, gants, blouse), pictogrammes de danger, tri des déchets chimiques, protections électriques (fusible, disjoncteur, différentiel, prise de terre), pas de multiprises en cascade, dangers des lasers et du bruit.</p>`,
quiz: [
 Q('Un objet à température ambiante émet surtout :', ['de l\'ultraviolet', 'de l\'infrarouge', 'des rayons X', 'de la lumière visible'], 1, 'Infrarouge.'),
 Q('Lequel n\'est PAS un gaz à effet de serre majeur ?', ['CO₂', 'méthane', 'diazote N₂', 'vapeur d\'eau'], 2, 'N₂ n\'absorbe pas l\'infrarouge.'),
 Q('La dispersion d\'une série de mesures se décrit par :', ['la moyenne', 'l\'écart-type', 'le maximum', 'la médiane uniquement'], 1, 'Écart-type.'),
 Q('Les GES absorbent principalement :', ['la lumière visible du Soleil', 'l\'infrarouge émis par la Terre', 'les ondes radio', 'les sons'], 1, 'Infrarouge terrestre.'),
]},

// ================= FRANÇAIS
{ id: 'f1', pole: 'FR', title: 'Le programme de terminale et le thème « Rythmes et cadences »', mins: 30,
html: `
<h3>Un seul objet d'étude en terminale</h3>
<p><b>« Vivre aujourd'hui : l'humanité, le monde, les sciences et la technique »</b>. Il est précisé par un <b>programme limitatif</b> qui fixe un thème et une liste d'œuvres ; ton professeur en choisit une et construit un groupement de textes. Le sujet du bac s'appuie sur ce thème.</p>
<div class="tip">📘 Thème pour les années 2024-2025, 2025-2026 et 2026-2027 : <b>« Rythmes et cadences de la vie moderne : quel temps pour soi ? »</b></div>
<h3>Les grandes questions du thème</h3>
<ul><li><b>Accélération</b> : vitesse du travail, des transports, de l'information, des notifications. Gagne-t-on du temps ou en perd-on ?</li>
<li><b>Le temps imposé</b> : horaires, cadences de production, productivité, travail à la chaîne, urgence permanente.</li>
<li><b>Le temps pour soi</b> : loisirs, lenteur, ennui, contemplation, déconnexion, rêverie.</li>
<li><b>Technique et numérique</b> : les outils nous libèrent-ils du temps ou nous enferment-ils dans de nouveaux rythmes ?</li>
<li><b>Le corps</b> : sport, performance, fatigue, sommeil, rythmes biologiques.</li></ul>
<h3>Rappel du cycle</h3>
<p>Seconde : « Devenir soi : écritures autobiographiques », « S'informer, informer : les circuits de l'information », « Dire et se faire entendre : la parole, le théâtre, l'éloquence ». Première : « Créer, fabriquer : l'invention et l'imaginaire » et d'autres objets d'étude selon le programme.</p>
<div class="tip">💡 Prépare-toi un « carnet de références » : l'œuvre étudiée en classe, 2-3 autres textes, un film, une chanson, une situation vécue en stage (cadences sur chantier, astreintes, urgences de dépannage).</div>`,
quiz: [
 Q('Objet d\'étude unique de terminale :', ['Devenir soi', 'Vivre aujourd\'hui : l\'humanité, le monde, les sciences et la technique', 'S\'informer, informer', 'Créer, fabriquer'], 1, 'Un seul objet d\'étude en terminale.'),
 Q('Thème du programme limitatif 2024-2027 :', ['Le jeu : fluidité, nécessité', 'Rythmes et cadences de la vie moderne : quel temps pour soi ?', 'Identité et diversité', 'La parole en spectacle'], 1, 'Valable jusqu\'en 2026-2027.'),
 Q('Le programme limitatif fixe :', ['un thème et une liste d\'œuvres', 'seulement la grammaire', 'la note finale', 'les horaires'], 0, 'Thème + bibliographie.'),
 Q('« Le temps pour soi » renvoie à :', ['la productivité', 'les loisirs, la lenteur, la déconnexion', 'les cadences de production', 'les délais de livraison'], 1, 'Temps choisi et non subi.'),
]},
{ id: 'f2', pole: 'FR', title: 'Méthode : lire, argumenter, rédiger', mins: 35,
html: `
<h3>L'épreuve écrite (3 h)</h3>
<p>Elle s'appuie sur le programme limitatif : une partie évalue tes <b>compétences de lecture</b> (comprendre et analyser des textes) et une partie tes <b>compétences d'écriture</b> (produire un texte argumenté ou d'invention). Lis bien le sujet : il précise la longueur et la forme attendues.</p>
<h3>Analyser un texte</h3>
<ul><li><b>Qui parle ?</b> narrateur, point de vue (interne, externe, omniscient), énonciation (je, on, nous).</li>
<li><b>Genre et type</b> : roman, poésie, théâtre, essai, article ; texte narratif, descriptif, argumentatif.</li>
<li><b>Procédés</b> : comparaison, métaphore, personnification, énumération, gradation, hyperbole, anaphore, antithèse, rythme des phrases (courtes = vitesse, longues = lenteur — très utile pour ton thème !).</li>
<li>Toujours : <b>procédé + citation + effet produit</b>.</li></ul>
<h3>Argumenter</h3>
<ul><li><b>Thèse</b> (ton idée) → <b>arguments</b> (raisons) → <b>exemples</b> (preuves concrètes).</li>
<li>Connecteurs : d'abord, ensuite, de plus, en effet, car, cependant, pourtant, en revanche, ainsi, donc, finalement.</li>
<li>Un paragraphe = une idée. Introduction (amorce, problème, annonce) · développement · conclusion (bilan + ouverture).</li></ul>
<h3>Soigner la langue</h3>
<p>Relis-toi 10 minutes à la fin : accords sujet-verbe, participes passés (avec être → accord avec le sujet ; avec avoir → accord avec le COD placé avant), homophones (a/à, et/est, ces/ses, leur/leurs), ponctuation.</p>`,
quiz: [
 Q('« Le temps file comme le vent » est :', ['une métaphore', 'une comparaison', 'une anaphore', 'une antithèse'], 1, 'Outil de comparaison « comme ».'),
 Q('Ordre d\'un paragraphe argumentatif :', ['exemple, thèse, argument', 'argument, exemple, explication', 'conclusion, introduction', 'citation seule'], 1, 'Idée → explication/exemple.'),
 Q('Connecteur d\'opposition :', ['de plus', 'cependant', 'donc', 'ensuite'], 1, 'Cependant marque l\'opposition.'),
 Q('Des phrases courtes et nombreuses créent souvent :', ['un effet de lenteur', 'un effet de rapidité', 'aucun effet', 'une rime'], 1, 'Rythme rapide, haché.'),
 Q('« Les fiches qu\'il a rempli… » : correction ?', ['remplis', 'remplies', 'remplit', 'rempli est juste'], 1, 'COD « fiches » placé avant, féminin pluriel.'),
]},

// ================= HISTOIRE-GÉO-EMC
{ id: 'h1', pole: 'HG', title: 'Histoire 1 : le jeu des puissances depuis 1945', mins: 35,
html: `
<h3>1945-1991 : la guerre froide</h3>
<table><tr><th>Date</th><th>Repère</th></tr>
<tr><td>1945</td><td>Fin de la Seconde Guerre mondiale, création de l'<b>ONU</b></td></tr>
<tr><td>1947</td><td>Doctrine Truman (endiguement) et plan Marshall : début de la guerre froide</td></tr>
<tr><td>1948-1949</td><td>Blocus de Berlin ; création de l'<b>OTAN</b> (1949)</td></tr>
<tr><td>1955</td><td>Pacte de Varsovie (bloc soviétique)</td></tr>
<tr><td>1961</td><td>Construction du mur de Berlin</td></tr>
<tr><td>1962</td><td>Crise des missiles de Cuba : le monde au bord de la guerre nucléaire</td></tr>
<tr><td>9 novembre 1989</td><td>Chute du mur de Berlin</td></tr>
<tr><td>Décembre 1991</td><td>Disparition de l'URSS : fin de la guerre froide</td></tr></table>
<p>Deux superpuissances, les <b>États-Unis</b> (capitalisme, démocratie libérale) et l'<b>URSS</b> (communisme), s'affrontent sans guerre directe : course aux armements nucléaires (équilibre de la terreur), conquête spatiale, guerres « par procuration » (Corée, Vietnam, Afghanistan).</p>
<h3>Décolonisation</h3>
<p>Indépendance de l'Inde (1947), guerre d'Algérie (1954-1962), conférence de <b>Bandung</b> (1955) : naissance du « tiers-monde » et des non-alignés.</p>
<h3>Depuis 1991 : un monde multipolaire</h3>
<p>Les États-Unis « hyperpuissance » dans les années 1990, puis contestés : attentats du <b>11 septembre 2001</b>, montée de la <b>Chine</b>, retour de la Russie, puissances émergentes (BRICS), construction européenne (CECA 1951, traité de Rome 1957, Maastricht 1992, euro 2002).</p>
<div class="tip">💡 Notion clé : la <b>puissance</b> = capacité d'un État à imposer sa volonté (armée, économie, influence culturelle = « soft power », diplomatie).</div>`,
quiz: [
 Q('Année de création de l\'OTAN :', ['1945', '1949', '1955', '1961'], 1, '1949.'),
 Q('La crise des missiles de Cuba a lieu en :', ['1948', '1962', '1975', '1989'], 1, 'Octobre 1962.'),
 Q('Chute du mur de Berlin :', ['1961', '1989', '1991', '2001'], 1, '9 novembre 1989.'),
 Q('La conférence de Bandung (1955) concerne :', ['la construction européenne', 'les pays du tiers-monde', 'la conquête spatiale', 'la fin de l\'URSS'], 1, 'Pays décolonisés / non-alignés.'),
 Q('Le « soft power » désigne :', ['la force militaire', 'l\'influence culturelle et l\'attractivité', 'l\'arme nucléaire', 'le commerce du pétrole'], 1, 'Puissance douce.'),
]},
{ id: 'h2', pole: 'HG', title: 'Histoire 2 : vivre en France en démocratie depuis 1945', mins: 30,
html: `
<table><tr><th>Date</th><th>Repère</th></tr>
<tr><td>1944-1945</td><td>Droit de vote des femmes (ordonnance 1944, premier vote 1945)</td></tr>
<tr><td>1945</td><td>Création de la <b>Sécurité sociale</b></td></tr>
<tr><td>1946</td><td>IVe République</td></tr>
<tr><td>1958</td><td><b>Ve République</b> (Constitution du 4 octobre 1958, général de Gaulle)</td></tr>
<tr><td>1962</td><td>Élection du président au suffrage universel direct (référendum)</td></tr>
<tr><td>1968</td><td>Mai 68 : contestation étudiante et grève générale</td></tr>
<tr><td>1974</td><td>Majorité à 18 ans</td></tr>
<tr><td>1975</td><td>Loi Veil (IVG)</td></tr>
<tr><td>1981</td><td>Abolition de la peine de mort</td></tr>
<tr><td>1982</td><td>Lois de décentralisation</td></tr>
<tr><td>2000</td><td>Loi sur la parité en politique</td></tr></table>
<h3>Ce qu'il faut savoir expliquer</h3>
<ul><li>La démocratie s'élargit : nouveaux droits (femmes, jeunes), nouvelles libertés.</li>
<li>Les <b>Trente Glorieuses</b> (1945-1975) : forte croissance, société de consommation, exode rural, immigration de travail.</li>
<li>Depuis 1975 : crises économiques, chômage, mais l'État-providence protège (Sécurité sociale, retraites).</li>
<li>La société évolue : place des femmes, des jeunes, des immigrés ; débats démocratiques permanents.</li></ul>`,
quiz: [
 Q('Constitution de la Ve République :', ['1946', '1958', '1962', '1968'], 1, '4 octobre 1958.'),
 Q('Abolition de la peine de mort en France :', ['1945', '1975', '1981', '2000'], 2, '1981.'),
 Q('Majorité abaissée à 18 ans :', ['1958', '1968', '1974', '1982'], 2, '1974.'),
 Q('Les Trente Glorieuses correspondent à :', ['une guerre', 'une forte croissance 1945-1975', 'la décolonisation', 'la Révolution'], 1, 'Période de croissance.'),
 Q('La Sécurité sociale est créée en :', ['1936', '1945', '1958', '1981'], 1, '1945.'),
]},
{ id: 'h3', pole: 'HG', title: 'Géographie : ressources et risques', mins: 35,
html: `
<p>Programme de géographie de terminale : <b>« Les hommes face aux changements globaux »</b>.</p>
<h3>Thème 1 : l'accès aux ressources pour produire, consommer, se loger et se déplacer</h3>
<ul><li>Ressources : énergie (pétrole, gaz, uranium, renouvelables), eau, minerais (lithium, cuivre, terres rares pour les batteries et l'électronique).</li>
<li>Elles sont <b>inégalement réparties</b> et inégalement accessibles : tensions, dépendances (ex. Europe et gaz russe), conflits d'usage de l'eau.</li>
<li><b>Transition énergétique</b> : passer des énergies fossiles aux énergies bas carbone, sobriété, efficacité — c'est ton futur métier (PV, IRVE, rénovation).</li>
<li>Se loger et se déplacer : étalement urbain, mobilités douces, véhicule électrique, logement économe.</li></ul>
<h3>Thème 2 : les sociétés et les risques — anticiper, réagir, se coordonner, s'adapter</h3>
<div class="formula">Risque = aléa × vulnérabilité (enjeux exposés)</div>
<ul><li>Risques <b>naturels</b> (inondation, tempête, submersion marine, séisme) et <b>technologiques</b> (industriel, nucléaire, transport de matières dangereuses).</li>
<li>Exemples : tempête <b>Xynthia</b> (février 2010, submersion sur la côte vendéenne et charentaise), explosion de l'usine <b>AZF</b> à Toulouse (2001).</li>
<li>Prévention : plans de prévention des risques (PPR), sites <b>Seveso</b>, alerte, information, exercices. Réaction : secours, solidarité. Adaptation : <b>résilience</b>, repli stratégique, changement climatique.</li></ul>`,
quiz: [
 Q('Risque = ?', ['aléa + chance', 'aléa × vulnérabilité', 'catastrophe − prévention', 'vulnérabilité seule'], 1, 'Un aléa sans enjeu exposé n\'est pas un risque.'),
 Q('Xynthia (2010) est :', ['un séisme', 'une tempête avec submersion marine', 'un accident industriel', 'une sécheresse'], 1, 'Submersion en Vendée et Charente-Maritime.'),
 Q('Les sites industriels dangereux sont classés :', ['RGPD', 'Seveso', 'HQE', 'IRVE'], 1, 'Directive Seveso.'),
 Q('Le lithium sert surtout à fabriquer :', ['des batteries', 'du ciment', 'des câbles en cuivre', 'du verre'], 0, 'Batteries lithium-ion.'),
 Q('La résilience désigne :', ['la capacité à se relever après une crise', 'un type de séisme', 'une énergie fossile', 'une assurance'], 0, 'Capacité d\'adaptation et de récupération.'),
]},
{ id: 'h4', pole: 'HG', title: 'EMC : la vie démocratique (nouveau programme)', mins: 25,
html: `
<div class="tip">📘 Depuis la rentrée 2026, la terminale suit le <b>nouveau programme d'EMC (2024)</b>. Thème annuel : <b>« La vie démocratique : débat, délibération et prise de décision »</b>.</div>
<h3>Sous-thème 1 : les principes et les espaces du débat démocratique</h3>
<ul><li><b>Culture du débat</b> et éthique de la discussion : écouter, argumenter, respecter l'autre et accepter les désaccords.</li>
<li>Libertés qui rendent le débat possible : liberté d'expression, de la presse, de réunion, d'association.</li>
<li>Acteurs : citoyens, partis politiques, syndicats, associations, médias, réseaux sociaux (risques : désinformation, bulles de filtre, haine en ligne).</li>
<li><b>Opinion publique</b> et <b>démocratie participative</b> : pétitions, consultations, conventions citoyennes, budgets participatifs.</li></ul>
<h3>Sous-thème 2 : la délibération dans les institutions</h3>
<table><tr><th>Échelle</th><th>Où délibère-t-on ?</th></tr>
<tr><td>Nationale</td><td><b>Parlement</b> = Assemblée nationale (577 députés) + Sénat (348 sénateurs). Navette parlementaire, vote de la loi. Le gouvernement est responsable devant l'Assemblée.</td></tr>
<tr><td>Européenne</td><td>Commission européenne (propose), <b>Parlement européen</b> (élu par les citoyens) et Conseil de l'UE (ministres) votent les textes.</td></tr>
<tr><td>Internationale</td><td><b>ONU</b> : Assemblée générale (tous les États), Conseil de sécurité (15 membres dont 5 permanents avec droit de veto).</td></tr></table>`,
quiz: [
 Q('Thème annuel d\'EMC en terminale (programme 2024) :', ['La démocratie, les démocraties', 'La vie démocratique : débat, délibération et prise de décision', 'Égalité et discrimination', 'La laïcité'], 1, 'Nouveau programme en vigueur depuis la rentrée 2026.'),
 Q('Nombre de députés :', ['348', '577', '705', '100'], 1, '577 députés.'),
 Q('Qui propose les textes de loi européens ?', ['le Parlement européen', 'la Commission européenne', 'l\'ONU', 'le Sénat'], 1, 'La Commission a l\'initiative.'),
 Q('Combien de membres permanents au Conseil de sécurité ?', ['3', '5', '15', '27'], 1, 'États-Unis, Russie, Chine, Royaume-Uni, France.'),
 Q('Une convention citoyenne relève de :', ['la démocratie participative', 'la dictature', 'la justice', 'l\'armée'], 0, 'Participation directe des citoyens.'),
]},

// ================= ANGLAIS
{ id: 'l1', pole: 'LV', title: 'L\'épreuve d\'anglais et la méthode', mins: 20,
html: `
<p>Niveau attendu en langue vivante A : <b>B1+</b> (utilisateur indépendant). L'épreuve (coef. 2) se passe en contrôle en cours de formation, en deux situations :</p>
<table><tr><th>Situation</th><th>Contenu</th></tr>
<tr><td>A – écrit (1 h)</td><td>Compréhension de l'oral (document audio/vidéo court, compte rendu en français) · compréhension de l'écrit (texte court) · expression écrite (un sujet au choix parmi deux, souvent répondre à un mail, un post…)</td></tr>
<tr><td>B – oral</td><td>Expression orale en continu (environ 5 min, tu présentes un sujet : souvent un projet, ton stage, ton métier) puis interaction (environ 5 min de questions-réponses)</td></tr></table>
<h3>Méthode compréhension</h3>
<ul><li>Repère d'abord : qui ? quoi ? où ? quand ? pourquoi ? chiffres, noms propres.</li>
<li>Note les mots-clés à chaque écoute, puis rédige un compte rendu en français, organisé.</li></ul>
<h3>Méthode oral</h3>
<ul><li>Prépare une présentation de ton <b>stage</b> (company, tasks, tools, safety, what you learned) et de ton <b>projet</b>.</li>
<li>Structure : <i>First… Then… After that… Finally… To conclude…</i></li>
<li>Si tu ne comprends pas : <i>Could you repeat, please? What do you mean by…?</i></li></ul>`,
quiz: [
 Q('Niveau attendu en anglais (LVA) :', ['A1', 'A2', 'B1+', 'C2'], 2, 'B1+.'),
 Q('Le compte rendu de compréhension orale se fait en :', ['anglais', 'français', 'au choix sans écrire', 'espagnol'], 1, 'En français.'),
 Q('« Could you repeat, please? » sert à :', ['saluer', 'demander de répéter', 'conclure', 'remercier'], 1, 'Demander de répéter.'),
 Q('L\'oral en continu dure environ :', ['30 s', '5 min', '30 min', '1 h'], 1, 'Environ 5 minutes.'),
]},
{ id: 'l2', pole: 'LV', title: 'English for electricians : vocabulaire et grammaire', mins: 30,
html: `
<h3>Vocabulaire du métier</h3>
<table><tr><th>English</th><th>Français</th></tr>
<tr><td>wire / cable</td><td>fil / câble</td></tr><tr><td>switch</td><td>interrupteur</td></tr>
<tr><td>socket (UK) / outlet (US)</td><td>prise de courant</td></tr><tr><td>circuit breaker</td><td>disjoncteur</td></tr>
<tr><td>RCD / GFCI</td><td>différentiel</td></tr><tr><td>fuse</td><td>fusible</td></tr>
<tr><td>earth (UK) / ground (US)</td><td>terre</td></tr><tr><td>consumer unit / fuse box</td><td>tableau électrique</td></tr>
<tr><td>voltage · current · power</td><td>tension · courant · puissance</td></tr><tr><td>meter</td><td>compteur</td></tr>
<tr><td>solar panel · inverter</td><td>panneau solaire · onduleur</td></tr><tr><td>EV charger / wallbox</td><td>borne de recharge</td></tr>
<tr><td>lockout / tagout</td><td>consignation (cadenas + étiquette)</td></tr><tr><td>safety gloves · goggles</td><td>gants · lunettes de protection</td></tr>
<tr><td>to troubleshoot · fault</td><td>dépanner · défaut / panne</td></tr><tr><td>to wire · wiring diagram</td><td>câbler · schéma de câblage</td></tr></table>
<h3>Grammaire utile</h3>
<ul><li><b>Present simple</b> (habitudes) : <i>I install sockets every day.</i></li>
<li><b>Present continuous</b> (en ce moment) : <i>I'm checking the wiring.</i></li>
<li><b>Past simple</b> (stage) : <i>I worked for an electrical company. I installed a wallbox.</i> (verbes irréguliers : go/went, do/did, make/made, take/took, see/saw)</li>
<li><b>Present perfect</b> : <i>I have already switched off the power.</i></li>
<li><b>Modaux</b> : <i>You must wear gloves. You should test the RCD. You mustn't touch live parts.</i></li>
<li><b>Impératif</b> (consignes) : <i>Switch off the power. Check the absence of voltage.</i></li></ul>`,
quiz: [
 Q('« Circuit breaker » signifie :', ['interrupteur', 'disjoncteur', 'câble', 'compteur'], 1, 'Disjoncteur.'),
 Q('« Socket » (UK) =', ['prise de courant', 'fusible', 'onduleur', 'terre'], 0, 'Prise.'),
 Q('Passé de « take » :', ['taked', 'took', 'taken', 'takes'], 1, 'take – took – taken.'),
 Q('« You mustn\'t touch live parts » exprime :', ['un conseil', 'une interdiction', 'une possibilité', 'un souhait'], 1, 'Mustn\'t = interdiction.'),
 Q('« Inverter » =', ['inverseur de sens', 'onduleur', 'variateur de lumière', 'transformateur'], 1, 'Onduleur (DC → AC).'),
]},

// ================= ÉCONOMIE-GESTION
{ id: 'e1', pole: 'EG', title: 'L\'entreprise et son environnement · la production', mins: 30,
html: `
<p>Le programme compte <b>4 modules</b> répartis sur les trois années. Ici, modules 1 et 2.</p>
<h3>Module 1 — Découvrir l'environnement d'une entreprise</h3>
<ul><li><b>Secteur d'activité</b> : primaire (agriculture, extraction), secondaire (industrie, BTP — l'électricité du bâtiment en fait partie), tertiaire (services).</li>
<li><b>Agents économiques</b> : ménages, entreprises, administrations (État), banques, reste du monde. Ils échangent biens, services, revenus.</li>
<li>Environnement : clients, fournisseurs, concurrents, partenaires, État (lois, impôts, aides), contexte technologique et écologique.</li>
<li><b>Contrat</b> : accord qui crée des obligations. Conditions de validité : consentement, capacité, contenu licite et certain. Ex. devis signé = contrat.</li></ul>
<h3>Module 2 — Les choix d'une entreprise en matière de production</h3>
<ul><li><b>Structure</b> : organigramme, services, statut juridique (entreprise individuelle, micro-entrepreneur, SARL, SAS…).</li>
<li><b>Facteurs de production</b> : travail (salariés) et capital (machines, outils, véhicules).</li>
<li>Organiser la production : à la commande ou sur stock, flux tendu (juste-à-temps), sous-traitance, qualité, sécurité.</li>
<li>S'adapter : innovation, numérique, démarche RSE (responsabilité sociétale), transition énergétique — énormes opportunités pour l'électricité (PV, IRVE, rénovation).</li></ul>`,
quiz: [
 Q('Une entreprise d\'électricité du bâtiment est dans le secteur :', ['primaire', 'secondaire', 'tertiaire', 'quaternaire'], 1, 'BTP = secondaire.'),
 Q('Lequel n\'est PAS un agent économique ?', ['les ménages', 'les entreprises', 'les capteurs', 'les banques'], 2, 'Un capteur est un objet.'),
 Q('Un devis signé par le client est :', ['un simple papier', 'un contrat', 'une facture', 'un bulletin de paie'], 1, 'Il engage les deux parties.'),
 Q('Les deux facteurs de production :', ['travail et capital', 'prix et TVA', 'clients et fournisseurs', 'offre et demande'], 0, 'Travail et capital.'),
 Q('Produire au plus juste, sans stock, c\'est :', ['le flux tendu', 'la sous-traitance', 'la RSE', 'l\'intérim'], 0, 'Juste-à-temps.'),
]},
{ id: 'e2', pole: 'EG', title: 'Valeur, prix, budget et relation de travail', mins: 35,
html: `
<h3>Module 3 — De la création de valeur à sa répartition</h3>
<div class="formula">Valeur ajoutée = Chiffre d'affaires − Consommations intermédiaires<br>Prix de vente HT = Coût de revient + Marge &nbsp;|&nbsp; TTC = HT × (1 + taux de TVA)</div>
<ul><li>La valeur ajoutée se répartit entre : salariés (salaires), État (impôts, taxes), organismes sociaux (cotisations), associés (dividendes), entreprise (autofinancement), banques (intérêts).</li>
<li>Fixer un prix : coûts, prix des concurrents, ce que le client accepte de payer. <b>Seuil de rentabilité</b> : chiffre d'affaires à partir duquel l'entreprise fait du bénéfice.</li>
<li><b>Budget des ménages</b> : revenus − dépenses (fixes et variables) = épargne ou déficit. Attention au crédit et au surendettement.</li></ul>
<h3>Module 4 — Les mutations de la relation de travail</h3>
<ul><li><b>Salarié ou indépendant ?</b> Le salarié a un <b>lien de subordination</b> avec l'employeur (ordres, contrôle, sanctions) et un contrat de travail. L'indépendant (artisan, micro-entrepreneur) travaille pour son compte.</li>
<li>Contrats : <b>CDI</b> (contrat normal), <b>CDD</b> (motif précis, durée limitée), intérim, <b>apprentissage</b>.</li>
<li>Bulletin de paie : salaire brut − cotisations salariales = salaire net.</li>
<li><b>Numérique</b> : télétravail, plateformes, outils connectés, droit à la déconnexion.</li>
<li><b>Formation tout au long de la vie</b> : CPF (compte personnel de formation), VAE (validation des acquis de l'expérience), qualifications (IRVE, RGE…).</li></ul>`,
quiz: [
 Q('CA = 100 000 €, consommations intermédiaires = 40 000 €. VA ?', ['140 000 €', '60 000 €', '40 000 €', '2,5'], 1, '100 000 − 40 000.'),
 Q('Ce qui distingue le salarié :', ['il fixe ses prix', 'le lien de subordination', 'il n\'a pas de contrat', 'il paie la TVA'], 1, 'Lien de subordination.'),
 Q('Salaire brut − cotisations salariales =', ['salaire net', 'chiffre d\'affaires', 'marge', 'TVA'], 0, 'Salaire net.'),
 Q('La VAE permet :', ['d\'obtenir un diplôme grâce à son expérience', 'de louer un véhicule', 'de payer moins d\'impôts', 'de créer une SAS'], 0, 'Validation des acquis de l\'expérience.'),
 Q('Le contrat de travail « normal » est :', ['le CDD', 'le CDI', 'l\'intérim', 'le stage'], 1, 'CDI.'),
]},

// ================= PSE
{ id: 'p1', pole: 'PS', title: 'PSE : démarches, santé et environnement', mins: 30,
html: `
<p>Trois thématiques sur les trois ans : <b>A</b> l'individu responsable de son capital santé · <b>B</b> l'individu responsable dans son environnement · <b>C</b> l'individu acteur de prévention dans son milieu professionnel.</p>
<h3>Les démarches à maîtriser</h3>
<ul><li><b>Approche par le risque</b> : danger → situation dangereuse → événement déclencheur → dommage. On agit en priorité sur la <b>prévention intrinsèque</b> (supprimer le danger), puis <b>collective</b>, puis <b>individuelle</b> (EPI), et enfin l'information/formation.</li>
<li><b>Approche par le travail</b> : comparer travail prescrit et travail réel.</li>
<li><b>Approche par l'accident</b> : <b>arbre des causes</b> (on remonte les faits, sans chercher de coupable).</li></ul>
<h3>Terminale, thématique A9 : la sécurité alimentaire</h3>
<p>Qualité microbiologique et chimique des aliments, chaîne du froid, DLC (date limite de consommation) ≠ DDM (date de durabilité minimale), hygiène des mains, allergènes, additifs, principe de précaution.</p>
<h3>Terminale, thématique B5 : ressources en énergie et développement durable</h3>
<ul><li>Énergies renouvelables (solaire, éolien, hydraulique, biomasse, géothermie) / non renouvelables (pétrole, gaz, charbon, uranium).</li>
<li>Postes de consommation d'un ménage : chauffage (le plus gros), eau chaude, électroménager, éclairage, transport.</li>
<li>Effet de serre, réchauffement, <b>empreinte carbone</b>. Gestes : isoler, régler le chauffage, LED, éteindre les veilles, mobilités douces.</li></ul>`,
quiz: [
 Q('Ordre des mesures de prévention :', ['EPI d\'abord', 'intrinsèque → collective → individuelle', 'individuelle → collective', 'information seule'], 1, 'On supprime le danger en premier.'),
 Q('L\'arbre des causes sert à :', ['trouver un coupable', 'analyser un accident', 'calculer un salaire', 'trier les déchets'], 1, 'Approche par l\'accident.'),
 Q('Premier poste de consommation d\'énergie d\'un logement :', ['éclairage', 'chauffage', 'télévision', 'box Internet'], 1, 'Le chauffage.'),
 Q('Énergie non renouvelable :', ['éolien', 'uranium', 'biomasse', 'solaire'], 1, 'Ressource épuisable.'),
 Q('Danger + exposition d\'une personne =', ['situation dangereuse', 'accident', 'EPI', 'maladie'], 0, 'Situation dangereuse.'),
]},
{ id: 'p2', pole: 'PS', title: 'PSE : santé au travail, accidents et risques', mins: 35,
html: `
<h3>C7 · Suivi de la santé au travail</h3>
<p>Visite d'information et de prévention (VIP), examen médical d'aptitude pour les postes à risques, vaccinations, immunité (antigène, anticorps, mémoire immunitaire), protections individuelles et collectives.</p>
<h3>C8 · Accidents du travail et maladies professionnelles</h3>
<ul><li>Accident du travail : survenu par le fait ou à l'occasion du travail. Accident de trajet : entre domicile et travail.</li>
<li>La victime prévient l'employeur dans les <b>24 h</b> ; l'employeur déclare à la CPAM sous <b>48 h</b>.</li>
<li>Prise en charge : soins (prestations en nature), indemnités journalières (en espèces), rente en cas d'incapacité permanente. Responsabilité civile / pénale, faute inexcusable de l'employeur.</li></ul>
<h3>C9 · Risques psychosociaux</h3>
<p>Stress, violences internes (harcèlement) et externes (clients agressifs), épuisement. Prévention collective : organisation du travail, dialogue, formation.</p>
<h3>C10 · Risques liés à l'activité physique</h3>
<p><b>TMS</b> (troubles musculo-squelettiques : dos, épaules, poignets), postures, port de charges, travail en hauteur, gestes répétitifs. Prévention : aides à la manutention, alternance des tâches, échauffement, principes d'économie d'effort.</p>
<h3>C11 · Analyser une situation de travail · C12 · Égalité de traitement</h3>
<p>Ergonomie, travail prescrit/réel, plusieurs causes. Discrimination interdite (origine, sexe, âge, handicap…), égalité femmes-hommes. Interlocuteurs : CSE, inspection du travail, Défenseur des droits, syndicats.</p>`,
quiz: [
 Q('Délai pour l\'employeur pour déclarer un accident du travail :', ['24 h', '48 h', '15 jours', '1 mois'], 1, '48 h à la CPAM.'),
 Q('TMS signifie :', ['troubles musculo-squelettiques', 'travail en milieu sec', 'test médical simple', 'taux minimum de salaire'], 0, 'Dos, épaules, poignets…'),
 Q('Le harcèlement est un risque :', ['chimique', 'psychosocial', 'électrique', 'biologique'], 1, 'Risque psychosocial.'),
 Q('Qui contrôle l\'application du Code du travail ?', ['la CPAM', 'l\'inspection du travail', 'le Consuel', 'la mairie'], 1, 'Inspection du travail.'),
 Q('Un accident entre domicile et travail est un accident :', ['de trajet', 'domestique', 'de loisir', 'non reconnu'], 0, 'Accident de trajet.'),
]},

// ================= ARTS · EPS · CHEF-D'ŒUVRE
{ id: 'a1', pole: 'AE', title: 'Arts appliqués, EPS et chef-d\'œuvre', mins: 25,
html: `
<h3>Arts appliqués et cultures artistiques (E6, coef. 1, CCF)</h3>
<p>Il s'agit de <b>design</b> : concevoir des objets, espaces, images utiles et adaptés aux usagers. L'évaluation se fait en terminale par plusieurs situations en classe (dossier de recherche, réalisation, présentation orale).</p>
<ul><li>Démarche de projet : <b>investigation</b> (rechercher, analyser des références) → <b>expérimentation</b> (croquis, pistes) → <b>réalisation et communication</b> (présenter et justifier).</li>
<li>Notions : fonction / forme, ergonomie, couleur (synthèse additive RVB pour les écrans, soustractive CMJ pour l'impression), contraste, composition, typographie, éco-conception.</li>
<li>Lien MELEC : design d'un interrupteur, d'un tableau, d'une borne de recharge, d'une signalétique.</li></ul>
<h3>EPS (E7, coef. 1, CCF)</h3>
<p>Tu es évalué sur <b>3 activités</b> issues de <b>3 champs d'apprentissage</b> différents parmi 5 :</p>
<ol><li>Réaliser une performance motrice maximale mesurable (athlétisme…)</li>
<li>Adapter ses déplacements à des environnements variés (course d'orientation, escalade…)</li>
<li>Réaliser une prestation corporelle destinée à être vue et appréciée (acrosport, danse…)</li>
<li>Conduire et maîtriser un affrontement individuel ou collectif (badminton, sports collectifs…)</li>
<li>Réaliser et orienter son activité pour développer ses ressources et s'entretenir (musculation, step…)</li></ol>
<h3>Le chef-d'œuvre</h3>
<p>Projet concret réalisé en première et en terminale, souvent en groupe, présenté à l'<b>oral de projet</b> en fin de terminale. Au bac, l'<b>écart de ta note par rapport à 10</b> compte avec un <b>coefficient 2</b> : 14/20 te rapporte +8 points, 7/20 te retire 6 points.</p>
<div class="tip">💡 Pour l'oral du chef-d'œuvre : explique ton rôle précis, les difficultés rencontrées, comment vous les avez résolues et ce que tu as appris.</div>`,
quiz: [
 Q('En EPS, combien d\'activités sont évaluées en CCF ?', ['1', '2', '3', '5'], 2, '3 activités de 3 champs différents.'),
 Q('Synthèse des couleurs d\'un écran :', ['soustractive CMJ', 'additive RVB', 'aucune', 'noir et blanc'], 1, 'Additive : rouge, vert, bleu.'),
 Q('Chef-d\'œuvre noté 15/20 : effet sur le total ?', ['+5 points', '+10 points', '+15 points', 'aucun'], 1, '(15 − 10) × 2 = +10.'),
 Q('Première phase d\'une démarche de projet en design :', ['réalisation', 'investigation', 'vente', 'évaluation'], 1, 'On commence par rechercher et analyser.'),
 Q('Le badminton relève du champ :', ['performance maximale', 'affrontement', 'prestation artistique', 'environnement varié'], 1, 'Conduire et maîtriser un affrontement.'),
]},
);

// ---- Générateurs maths / physique ----
Object.assign(GENS, {
 suite: { name: 'Suites géométriques', pole: 'MA', f() {
   const u0 = pick([100, 200, 500, 1000, 1500]); const t = pick([2, 3, 4, 5, 10]); const up = Math.random() < 0.6; const q = up ? 1 + t / 100 : 1 - t / 100; const n = rint(2, 6); const r = u0 * q ** n;
   return { q: `Une valeur de <b>${u0}</b> ${up ? 'augmente' : 'baisse'} de <b>${t} %</b> chaque année. Calcule sa valeur après <b>${n} ans</b>.`, a: r, u: '', s: `q = ${fmt(q)} → u<sub>${n}</sub> = ${u0} × ${fmt(q)}<sup>${n}</sup> = <b>${fmt(r)}</b>` }; } },
 derivee: { name: 'Dérivée d\'un polynôme', pole: 'MA', f() {
   const a = pick([1, 2, -1, 3]), b = pick([-3, -2, 0, 2, 4]), c = pick([-5, 1, 3, 6]), x = rint(-2, 3); const d = 3 * a * x * x + 2 * b * x + c;
   const sg = v => (v < 0 ? '− ' + (-v) : '+ ' + v);
   return { q: `f(x) = ${a}x³ ${sg(b)}x² ${sg(c)}x + 1. Calcule f′(${x}).`, a: d, u: '', s: `f′(x) = ${3 * a}x² ${sg(2 * b)}x ${sg(c)}<br>f′(${x}) = ${3 * a}×${x * x} ${sg(2 * b * x)} ${sg(c)} = <b>${d}</b>` }; } },
 log: { name: 'Logarithme décimal', pole: 'MA', f() {
   if (Math.random() < 0.5) { const a = pick([20, 50, 150, 300, 2000, 5000]); const r = Math.log10(a); return { q: `Résous 10<sup>x</sup> = <b>${a}</b> (arrondi à 0,01).`, a: r, u: '', s: `x = log ${a} = <b>${fmt(r)}</b>` }; }
   const t = pick([2, 3, 4, 5]); const r = Math.log10(2) / Math.log10(1 + t / 100); return { q: `Un prix augmente de <b>${t} %</b> par an. Au bout de combien d'années double-t-il ? (résous ${fmt(1 + t / 100)}<sup>x</sup> = 2, arrondi à 0,1)`, a: r, u: 'ans', s: `x = log 2 / log ${fmt(1 + t / 100)} = <b>${fmt(r, 1)} ans</b>` }; } },
 son: { name: 'Son : longueur d\'onde et dB', pole: 'PC', f() {
   if (Math.random() < 0.5) { const f = pick([100, 170, 340, 680, 1000, 2000]); const l = 340 / f; return { q: `Un son de <b>${f} Hz</b> se propage dans l'air (c = 340 m/s). Calcule sa longueur d'onde.`, a: l, u: 'm', s: `λ = c / f = 340 / ${f} = <b>${fmt(l, 3)} m</b>` }; }
   const L = pick([70, 75, 80, 85, 90]); const n = pick([2, 4]); const r = L + 10 * Math.log10(n); return { q: `${n} machines identiques produisent chacune <b>${L} dB</b>. Niveau sonore total ?`, a: r, u: 'dB', s: `L = ${L} + 10 log ${n} = <b>${fmt(r, 1)} dB</b>` }; } },
 batterie: { name: 'Énergie d\'une batterie', pole: 'PC', f() {
   const U = pick([12, 24, 48]); const Q2 = pick([50, 100, 200]); const E = U * Q2;
   return { q: `Une batterie de <b>${U} V</b> a une capacité de <b>${Q2} Ah</b>. Énergie stockée en Wh ?`, a: E, u: 'Wh', s: `E = Q × U = ${Q2} × ${U} = <b>${E} Wh</b> (${fmt(E / 1000, 1)} kWh)` }; } },
});

// ---- Fiches mémo générales ----
CARDS.push(
 ['Probabilité conditionnelle', 'P_A(B) = P(A∩B) / P(A)'], ['Indépendance', 'P(A∩B) = P(A) × P(B)'], ['Suite géométrique', 'u_n = u_0 × q^n'],
 ['Hausse de t %', 'Coefficient q = 1 + t/100'], ['Dérivée de x³', '3x²'], ['f′ > 0', 'f croissante'], ['log(a×b)', 'log a + log b'], ['Résoudre q^x = a', 'x = log a / log q'],
 ['π rad', '180°'], ['cos(π/3)', '1/2'], ['Vecteur de Fresnel', 'Longueur = amplitude, angle = phase'], ['Pont de diodes', 'Redressement double alternance'],
 ['Onduleur', 'Continu → alternatif'], ['Énergie batterie', 'E (Wh) = Q (Ah) × U (V)'], ['Oxydant', 'Capte des électrons'], ['Anode sacrificielle', 'Zinc ou magnésium, protège le fer'],
 ['Longueur d\'onde', 'λ = c / f'], ['Domaine audible', '20 Hz – 20 kHz'], ['2 sources identiques', '+3 dB'],
 ['Français terminale', 'Vivre aujourd\'hui : l\'humanité, le monde, les sciences et la technique'], ['Programme limitatif 2024-2027', 'Rythmes et cadences de la vie moderne : quel temps pour soi ?'],
 ['Analyse littéraire', 'Procédé + citation + effet produit'], ['OTAN', '1949'], ['Crise de Cuba', '1962'], ['Chute du mur de Berlin', '9 novembre 1989'], ['Fin de l\'URSS', 'Décembre 1991'],
 ['Ve République', '4 octobre 1958'], ['Abolition peine de mort', '1981'], ['Risque', 'Aléa × vulnérabilité'], ['Xynthia', 'Tempête + submersion, février 2010'],
 ['EMC terminale 2024', 'La vie démocratique : débat, délibération et prise de décision'], ['Députés / sénateurs', '577 / 348'], ['Conseil de sécurité ONU', '15 membres dont 5 permanents (veto)'],
 ['Circuit breaker', 'Disjoncteur'], ['Earth / ground', 'Terre'], ['Lockout / tagout', 'Consignation'], ['Must / mustn\'t', 'Obligation / interdiction'],
 ['Valeur ajoutée', 'CA − consommations intermédiaires'], ['Prix TTC', 'HT × (1 + TVA)'], ['Salarié', 'Lien de subordination'], ['VAE', 'Diplôme par l\'expérience'],
 ['Prévention (ordre)', 'Intrinsèque → collective → individuelle'], ['Déclaration AT', 'Victime : 24 h · employeur : 48 h'], ['TMS', 'Troubles musculo-squelettiques'],
 ['EPS au bac', '3 activités, 3 champs d\'apprentissage'], ['Chef-d\'œuvre', '(note − 10) × 2 ajouté au total'],
);

// ---- Calendrier ----
const EXAM_NOTE = `Pour les élèves de terminale cette année (session 2027), les épreuves écrites du bac pro sont repoussées à la <b>mi-juin</b>, comme au bac général. Les dates exactes seront publiées par le ministère : vérifie ta convocation et le site de ton académie.`;
