// ==== MATIÈRES GÉNÉRALES (1) : MATHÉMATIQUES (groupement A) et PHYSIQUE-CHIMIE ====
Object.assign(SV, {
 spectre: `<svg viewBox="0 0 340 130" class="ill"><defs><linearGradient id="vis" x1="0" x2="1"><stop offset="0" stop-color="#7c3aed"/><stop offset=".25" stop-color="#2563eb"/><stop offset=".5" stop-color="#16a34a"/><stop offset=".75" stop-color="#facc15"/><stop offset="1" stop-color="#dc2626"/></linearGradient></defs>${[['γ / X', '#64748b'], ['UV', '#8b5cf6'], ['', 'url(#vis)'], ['IR', '#ef4444'], ['micro-ondes', '#f59e0b'], ['radio', '#10b981']].map((d, k) => `<rect x="${10 + k * 53}" y="40" width="53" height="34" style="fill:${d[1]}"/><text x="${36 + k * 53}" y="${k === 2 ? 34 : 92}" text-anchor="middle" class="s">${k === 2 ? 'visible' : d[0]}</text>`).join('')}<text x="10" y="116" class="s">← plus énergétique</text><text x="330" y="116" text-anchor="end" class="s">grande longueur d'onde →</text><text x="248" y="34" text-anchor="middle" class="s">Wi-Fi, micro-ondes</text></svg>`,
 dbscale: `<svg viewBox="0 0 320 150" class="ill"><path d="M30 120 H300" class="st"/>${[[0, 'seuil'], [30, 'chuchotement'], [60, 'conversation'], [85, 'danger (8 h)'], [100, 'perforateur'], [120, 'douleur']].map(([v, t], k) => `<path d="M${30 + v * 2.2} 114 V126" class="st"/><text x="${30 + v * 2.2}" y="140" text-anchor="middle" class="s">${v}</text><text x="${30 + v * 2.2}" y="${k % 2 ? 100 : 82}" text-anchor="middle" class="s" style="${v >= 85 ? 'fill:var(--bad);font-weight:700' : ''}">${t}</text>`).join('')}<text x="160" y="30" text-anchor="middle" class="t">niveau sonore en dB(A)</text><text x="160" y="50" text-anchor="middle" class="s">+10 dB = intensité × 10 · +3 dB = intensité × 2</text></svg>`,
 pontd: `<svg viewBox="0 0 320 160" class="ill"><path d="M20 80 q15 -40 30 0 t30 0" class="wave"/><text x="50" y="125" text-anchor="middle" class="s">alternatif</text><path d="M95 80 H115" class="arr"/><rect x="120" y="45" width="70" height="70" rx="8" class="wh st"/><text x="155" y="78" text-anchor="middle" class="t">pont de</text><text x="155" y="94" text-anchor="middle" class="t">diodes</text><path d="M195 80 H215" class="arr"/><path d="M222 80 q10 -36 20 0 q10 -36 20 0 q10 -36 20 0" class="wave"/><path d="M222 50 H290" class="dash"/><text x="256" y="125" text-anchor="middle" class="s">redressé (+ condensateur</text><text x="256" y="140" text-anchor="middle" class="s">= presque continu)</text></svg>`,
});
const GL = (id, title, s) => L(id, title, s);
// ---------- MATHÉMATIQUES ----------
UNITS.m1.push(
 GL('m1c', 'La droite d\'ajustement et les prévisions', [
  { k: 'idea', e: '📈', h: 'Prévoir à partir de données', p: 'Quand les points d\'un nuage sont à peu près alignés, on trace une <b>droite d\'ajustement</b> (avec la calculatrice ou un tableur). Son équation y = ax + b permet de faire des prévisions.', svg: 'cloud', ana: 'Comme tendre un fil au milieu d\'une rangée de piquets un peu tordus : le fil donne la direction générale.' },
  { k: 'key', h: 'La méthode', f: 'Tableur ou calculatrice → équation y = ax + b · prévision : on remplace x · on reste prudent loin des données', p: 'Le coefficient a dit de combien y augmente quand x augmente de 1.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Consommation d\'un atelier : y = 12x + 300 (y en kWh, x = nombre de jours ouvrés). Prévision pour 22 jours ?', st: ['On remplace x par 22.', 'y = 12 × 22 + 300 = 264 + 300.', 'y = <b>564 kWh</b>.'] },
  { k: 'n', q: 'Avec y = 5x + 20, que vaut y pour x = 8 ?', a: 60, u: '', e: '5 × 8 + 20 = <b>60</b>.' },
  { k: 'tf', q: 'Dans y = 12x + 300, quand x augmente de 1, y augmente de 12.', a: true, e: 'Vrai : c\'est le coefficient directeur a.' },
  { k: 'q', q: 'Une prévision très éloignée des données est :', o: ['moins fiable', 'plus fiable', 'toujours exacte', 'impossible à calculer'], a: 0, e: 'On extrapole loin de ce qu\'on connaît : prudence.' },
 ]),
 GL('m1d', 'Probabilités : simuler et compter', [
  { k: 'idea', e: '🎲', h: 'La fréquence se rapproche de la probabilité', p: 'Si on répète une expérience un très grand nombre de fois, la fréquence d\'apparition d\'un résultat se rapproche de sa probabilité. On peut le vérifier par une simulation (tableur, Python).', svg: 'tree' },
  { k: 'key', h: 'À retenir', f: 'P(événement) = nombre de cas favorables ÷ nombre de cas possibles (si équiprobables) · 0 ≤ P ≤ 1 · P(non A) = 1 − P(A)', p: 'Dans un arbre, on multiplie le long d\'un chemin et on additionne les chemins qui mènent au même résultat.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Un lot de 200 disjoncteurs contient 6 défectueux. On en prend un au hasard. Probabilité qu\'il soit défectueux ?', st: ['Cas favorables : 6. Cas possibles : 200.', 'P = 6 ÷ 200 = 0,03.', 'Soit <b>3 %</b>.'] },
  { k: 'n', q: 'Dans un carton de 50 LED, 2 sont en panne. Probabilité de tirer une LED en panne (en %) ?', a: 4, u: '%', e: '2 ÷ 50 = 0,04 = <b>4 %</b>.' },
  { k: 'tf', q: 'Une probabilité peut valoir 1,5.', a: false, e: 'Faux : elle est toujours entre 0 et 1.' },
  { k: 'q', q: 'Sur 1 000 lancers simulés d\'une pièce, on obtient 508 « pile ». C\'est :', o: ['normal : la fréquence est proche de 0,5', 'la preuve que la pièce est truquée', 'impossible', 'une erreur de calcul'], a: 0, e: 'La fréquence 0,508 est proche de la probabilité 0,5.' },
 ]));
UNITS.m2.push(
 GL('m2c', 'Suites arithmétiques ou géométriques ?', [
  { k: 'idea', e: '🔢', h: 'Ajouter ou multiplier', p: 'Une suite <b>arithmétique</b> ajoute toujours le même nombre (la raison r). Une suite <b>géométrique</b> multiplie toujours par le même nombre (la raison q).', ana: 'Arithmétique : tu mets 20 € de côté chaque mois. Géométrique : ton épargne rapporte 2 % chaque année, les intérêts produisent eux-mêmes des intérêts.' },
  { k: 'key', h: 'Les formules', f: 'Arithmétique : uₙ = u₀ + n × r · Géométrique : uₙ = u₀ × qⁿ', p: 'Augmenter de t % chaque fois → suite géométrique de raison q = 1 + t/100.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Un abonnement coûte 150 € et augmente de 3 % par an. Prix dans 5 ans ?', st: ['Augmentation en % → géométrique, q = 1,03.', 'u₅ = 150 × 1,03⁵.', '1,03⁵ ≈ 1,159 → u₅ ≈ <b>173,9 €</b>.'] },
  { k: 'q', q: '2, 5, 8, 11, 14… est une suite :', o: ['arithmétique de raison 3', 'géométrique de raison 3', 'géométrique de raison 2', 'ni l\'un ni l\'autre'], a: 0, e: 'On ajoute 3 à chaque fois.' },
  { k: 'q', q: '3, 6, 12, 24… est une suite :', o: ['géométrique de raison 2', 'arithmétique de raison 3', 'arithmétique de raison 2', 'ni l\'un ni l\'autre'], a: 0, e: 'On multiplie par 2.' },
  { k: 'n', q: 'u₀ = 100, suite arithmétique de raison 15. Que vaut u₄ ?', a: 160, u: '', e: '100 + 4 × 15 = <b>160</b>.' },
 ]),
 GL('m2d', 'Étudier une fonction polynôme de degré 3', [
  { k: 'idea', e: '〰️', h: 'Une courbe qui peut monter, descendre, remonter', p: 'Une fonction de degré 3, comme f(x) = x³ − 3x, peut changer deux fois de sens. La dérivée dit où.', svg: 'slope' },
  { k: 'key', h: 'Dériver', f: '(x³)′ = 3x² · (x²)′ = 2x · (x)′ = 1 · (constante)′ = 0 · (a × u)′ = a × u′', p: 'Le signe de f′(x) donne le sens de variation : f′ > 0 → f croissante, f′ < 0 → f décroissante.' },
  { k: 'ex', h: 'Exemple guidé', d: 'f(x) = x³ − 3x sur [−2 ; 2].', st: ['f′(x) = 3x² − 3.', 'f′(x) = 0 quand x² = 1 : x = −1 ou x = 1.', 'Avant −1 : f′ > 0 (croît) ; entre −1 et 1 : f′ < 0 (décroît) ; après 1 : f′ > 0 (croît).', 'Maximum local en x = −1 : f(−1) = 2. Minimum local en x = 1 : f(1) = −2.'] },
  { k: 'q', q: 'La dérivée de f(x) = 2x³ est :', o: ['6x²', '2x²', '6x³', '3x²'], a: 0, e: '2 × 3x² = 6x².', w: [null, 'On multiplie aussi par l\'exposant 3.', 'L\'exposant baisse de 1 : x³ devient x².', 'N\'oublie pas le coefficient 2.'] },
  { k: 'tf', q: 'Si f′(x) < 0 sur un intervalle, f est décroissante sur cet intervalle.', a: true, e: 'Vrai.' },
  { k: 'n', q: 'f(x) = x² − 4x + 1. Pour quelle valeur de x a-t-on f′(x) = 0 ?', a: 2, u: '', e: 'f′(x) = 2x − 4 = 0 → x = <b>2</b>.' },
 ]),
 GL('m2e', 'Le nombre dérivé et la tangente', [
  { k: 'idea', e: '📐', h: 'La pente en un point', p: 'Le nombre dérivé f′(a) est la <b>pente de la tangente</b> à la courbe au point d\'abscisse a : la « vitesse » à laquelle la fonction change à cet endroit.', ana: 'Sur une route de montagne, la pente change à chaque virage. Le nombre dérivé, c\'est la pente exactement sous tes roues.' },
  { k: 'key', h: 'L\'équation de la tangente', f: 'y = f′(a)(x − a) + f(a)', p: 'En physique, la dérivée d\'une position est une vitesse, la dérivée d\'une énergie par rapport au temps est une puissance.' },
  { k: 'ex', h: 'Exemple guidé', d: 'f(x) = x². Tangente au point d\'abscisse 3 ?', st: ['f(3) = 9 ; f′(x) = 2x donc f′(3) = 6.', 'y = 6(x − 3) + 9.', 'y = 6x − 18 + 9 = <b>6x − 9</b>.'] },
  { k: 'n', q: 'f(x) = x². Que vaut f′(5) ?', a: 10, u: '', e: 'f′(x) = 2x → f′(5) = <b>10</b>.' },
  { k: 'tf', q: 'Une tangente horizontale correspond à un nombre dérivé nul.', a: true, e: 'Vrai : pente nulle, souvent un maximum ou un minimum.' },
  { k: 'q', q: 'Le nombre dérivé f′(a) représente :', o: ['la pente de la tangente en a', 'la valeur de f en a', 'l\'aire sous la courbe', 'l\'ordonnée à l\'origine'], a: 0, e: 'C\'est une pente.' },
 ]));
UNITS.m3.push(
 GL('m3c', 'Résoudre qˣ = a avec le logarithme', [
  { k: 'idea', e: '🔍', h: 'Retrouver l\'exposant', p: 'Le logarithme décimal « défait » la puissance de 10 : log(10ˣ) = x. Il sert à trouver un exposant inconnu, par exemple un nombre d\'années.', ana: 'Comme une touche « retour » : la puissance avance, le log revient en arrière.' },
  { k: 'key', h: 'La règle', f: 'qˣ = a ⟺ x = log(a) ÷ log(q) · log(a × b) = log a + log b · log(aⁿ) = n × log a', p: 'Sur la calculatrice : touche log.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Un prix augmente de 4 % par an. Au bout de combien d\'années aura-t-il doublé ?', st: ['On cherche n tel que 1,04ⁿ = 2.', 'n = log 2 ÷ log 1,04.', 'n ≈ 0,301 ÷ 0,017 ≈ 17,7 → au bout de <b>18 ans</b>.'] },
  { k: 'n', q: 'Que vaut log(1 000) ?', a: 3, u: '', e: '1 000 = 10³ → log = <b>3</b>.' },
  { k: 'q', q: 'Pour résoudre 1,05ⁿ = 3, on calcule :', o: ['log 3 ÷ log 1,05', '3 ÷ 1,05', 'log 1,05 ÷ log 3', '3 × 1,05'], a: 0, e: 'x = log(a) ÷ log(q).' },
  { k: 'tf', q: 'log(100) + log(10) = log(1 000).', a: true, e: 'Vrai : 2 + 1 = 3, car log(a × b) = log a + log b.' },
 ]),
 GL('m3d', 'Le logarithme dans la vraie vie : les décibels', [
  { k: 'idea', e: '🔊', h: 'Une échelle qui « écrase » les grands nombres', p: 'L\'oreille perçoit des intensités sonores allant de 1 à mille milliards. Le décibel (dB) utilise le logarithme pour ramener tout ça entre 0 et environ 130.', svg: 'dbscale' },
  { k: 'key', h: 'À retenir', f: 'L = 10 × log(I ÷ I₀) · +10 dB = intensité × 10 · +3 dB ≈ intensité × 2', p: 'Deux machines identiques à 80 dB ne font pas 160 dB, mais environ 83 dB.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Une machine fait 80 dB. On en ajoute une deuxième identique. Niveau total ?', st: ['Deux sources identiques = intensité × 2.', 'Intensité × 2 = + 3 dB environ.', 'Total ≈ <b>83 dB</b>.'] },
  { k: 'q', q: 'Une intensité sonore multipliée par 10 correspond à :', o: ['+ 10 dB', '× 10 dB', '+ 1 dB', '+ 100 dB'], a: 0, e: 'Échelle logarithmique : × 10 → + 10 dB.' },
  { k: 'tf', q: 'Deux perforateurs à 100 dB font ensemble 200 dB.', a: false, e: 'Faux : environ 103 dB.' },
  { k: 'n', q: 'Un bruit passe de 70 dB à 80 dB. Par combien l\'intensité est-elle multipliée ?', a: 10, u: '', e: '+10 dB = intensité × <b>10</b>.' },
 ]));
UNITS.m4.push(
 GL('m4c', 'Degrés et radians', [
  { k: 'idea', e: '⭕', h: 'Une autre unité d\'angle', p: 'En électricité, on mesure les angles en <b>radians</b>. Un tour complet vaut 2π rad (environ 6,28 rad).', svg: 'circle' },
  { k: 'key', h: 'Les conversions', f: '180° = π rad · 360° = 2π rad · 90° = π/2 rad · angle (rad) = angle (°) × π ÷ 180', p: 'La pulsation ω = 2πf s\'exprime en rad/s.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Convertir 60° en radians, puis calculer ω pour f = 50 Hz.', st: ['60 × π ÷ 180 = π/3 ≈ 1,05 rad.', 'ω = 2 × π × 50 ≈ <b>314 rad/s</b>.'] },
  { k: 'q', q: '90° en radians :', o: ['π/2', 'π', '2π', 'π/4'], a: 0, e: 'Un quart de tour = π/2.' },
  { k: 'n', q: 'ω = 2πf. Que vaut ω (arrondi à l\'unité) pour f = 60 Hz ?', a: 377, u: 'rad/s', e: '2 × 3,1416 × 60 ≈ <b>377 rad/s</b>.' },
  { k: 'tf', q: 'π rad = 180°.', a: true, e: 'Vrai : un demi-tour.' },
 ]),
 GL('m4d', 'Déphasage : en avance, en retard', [
  { k: 'idea', e: '🔀', h: 'Deux courbes décalées', p: 'Dans un moteur (circuit inductif), le courant est <b>en retard</b> sur la tension : il atteint son maximum un peu après elle. Ce décalage s\'appelle le déphasage φ.', svg: 'sine', ana: 'Deux coureurs sur la même piste, l\'un part un peu après l\'autre : ils font le même tour, mais décalés.' },
  { k: 'key', h: 'À retenir', f: 'Inductif (moteur, bobine) : courant en retard · capacitif : courant en avance · résistif : en phase (φ = 0)', p: 'Le cos φ (facteur de puissance) vient de ce déphasage : P = U × I × cos φ.' },
  { k: 'q', q: 'Dans un moteur, le courant est :', o: ['en retard sur la tension', 'en avance sur la tension', 'en phase avec la tension', 'nul'], a: 0, e: 'Circuit inductif.' },
  { k: 'tf', q: 'Pour un radiateur (résistif), φ = 0 et cos φ = 1.', a: true, e: 'Vrai.' },
  { k: 'match', q: 'Associe', p: [['Radiateur', 'en phase'], ['Moteur', 'courant en retard'], ['Condensateur', 'courant en avance']], e: 'Le type de récepteur fixe le déphasage.' },
 ]),
 GL('m4e', 'Additionner deux tensions avec Fresnel', [
  { k: 'idea', e: '➕', h: 'Des flèches au lieu de courbes', p: 'Chaque tension sinusoïdale (même fréquence) est représentée par un vecteur : sa longueur = sa valeur, son angle = son déphasage. Pour additionner deux tensions, on additionne les vecteurs.', svg: 'fresnel' },
  { k: 'key', h: 'Le cas à connaître', f: 'Deux vecteurs perpendiculaires (90°) : résultante = √(U₁² + U₂²)', p: 'C\'est Pythagore ! Attention : on n\'additionne pas simplement les valeurs efficaces si les tensions sont déphasées.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Circuit R-L : U_R = 120 V et U_L = 160 V, déphasées de 90°. Tension totale ?', st: ['Vecteurs perpendiculaires → Pythagore.', 'U = √(120² + 160²) = √(14 400 + 25 600) = √40 000.', 'U = <b>200 V</b> (et non 280 V).'] },
  { k: 'n', q: 'U₁ = 30 V et U₂ = 40 V déphasées de 90°. Tension totale (V) ?', a: 50, u: 'V', e: '√(900 + 1 600) = √2 500 = <b>50 V</b>.' },
  { k: 'tf', q: 'Deux tensions en phase de 100 V et 50 V donnent 150 V.', a: true, e: 'Vrai : vecteurs dans le même sens, on additionne.' },
  { k: 'q', q: 'Sur un diagramme de Fresnel, l\'angle entre deux vecteurs représente :', o: ['le déphasage', 'la fréquence', 'la puissance', 'la résistance'], a: 0, e: 'L\'angle = le déphasage.' },
 ]));
UNITS.m5.push(
 GL('m5c', 'Python : les boucles', [
  { k: 'idea', e: '🔁', h: 'Répéter sans recopier', p: 'Une boucle <b>for</b> répète des instructions un nombre connu de fois. Une boucle <b>while</b> répète tant qu\'une condition est vraie.', svg: 'code' },
  { k: 'key', h: 'La syntaxe', f: 'for i in range(5): → i prend 0, 1, 2, 3, 4 · while x < 100: → tant que x est inférieur à 100', p: 'L\'indentation (le décalage vers la droite) indique ce qui est dans la boucle.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Un prix de 200 € augmente de 5 % par an. En quelle année dépasse-t-il 300 € ?<br><code>p = 200 ; n = 0<br>while p &lt;= 300:<br>&nbsp;&nbsp;p = p * 1.05<br>&nbsp;&nbsp;n = n + 1<br>print(n)</code>', st: ['La boucle multiplie le prix par 1,05 tant qu\'il ne dépasse pas 300.', 'n compte les années.', 'Le programme affiche <b>9</b> (200 × 1,05⁹ ≈ 310 €).'] },
  { k: 'n', q: 'Combien de fois s\'exécute le contenu de « for i in range(7): » ?', a: 7, u: 'fois', e: 'range(7) donne 0 à 6 : <b>7</b> fois.' },
  { k: 'tf', q: 'En Python, l\'indentation n\'a pas d\'importance.', a: false, e: 'Faux : elle définit les blocs (boucles, conditions).' },
  { k: 'q', q: 'Pour répéter « tant que la température est inférieure à 19 », on utilise :', o: ['while', 'for', 'print', 'def'], a: 0, e: 'Une condition → while.' },
 ]),
 GL('m5d', 'Python : écrire une fonction', [
  { k: 'idea', e: '🧩', h: 'Une recette réutilisable', p: 'Une fonction regroupe des instructions sous un nom. On lui donne des valeurs (paramètres), elle renvoie un résultat avec <b>return</b>.', ana: 'Comme une machine à café : tu mets la dosette (paramètre), elle te rend un café (résultat).' },
  { k: 'key', h: 'La syntaxe', f: 'def courant(P, U):<br>&nbsp;&nbsp;return P / U', p: 'courant(2300, 230) renvoie 10.0.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Écris une fonction qui donne l\'énergie en kWh à partir d\'une puissance en W et d\'une durée en h.', st: ['def energie(P, t):', '&nbsp;&nbsp;return P * t / 1000', 'energie(1500, 4) renvoie 6.0 (kWh).'] },
  { k: 'q', q: 'Quel mot renvoie le résultat d\'une fonction Python ?', o: ['return', 'print', 'def', 'input'], a: 0, e: 'return renvoie la valeur.' },
  { k: 'n', q: 'def f(x): return 3 * x + 2. Que renvoie f(4) ?', a: 14, u: '', e: '3 × 4 + 2 = <b>14</b>.' },
  { k: 'tf', q: 'On définit une fonction avec le mot-clé def.', a: true, e: 'Vrai.' },
 ]),
 GL('m5e', 'Automatismes : pourcentages et proportionnalité', [
  { k: 'idea', e: '⚡', h: 'Les calculs rapides de l\'épreuve', p: 'Les automatismes, ce sont des calculs à faire vite et sans calculatrice : pourcentages, conversions, proportionnalité, ordres de grandeur.', svg: 'percent' },
  { k: 'key', h: 'Les réflexes', f: '10 % = ÷ 10 · 50 % = ÷ 2 · 25 % = ÷ 4 · + t % = × (1 + t/100) · − t % = × (1 − t/100)', p: 'Évolutions successives : on multiplie les coefficients (+10 % puis +10 % = × 1,21, soit +21 %).' },
  { k: 'n', q: '25 % de 360 = ?', a: 90, u: '', e: '360 ÷ 4 = <b>90</b>.' },
  { k: 'n', q: 'Un câble à 80 € est soldé à −15 %. Nouveau prix (€) ?', a: 68, u: '€', e: '80 × 0,85 = <b>68 €</b>.' },
  { k: 'q', q: 'Deux hausses successives de 10 % font au total :', o: ['+ 21 %', '+ 20 %', '+ 11 %', '+ 100 %'], a: 0, e: '1,1 × 1,1 = 1,21.' },
  { k: 'tf', q: '2,5 kW = 2 500 W.', a: true, e: 'Vrai.' },
 ]));
// ---------- PHYSIQUE-CHIMIE ----------
UNITS.pc1.push(
 GL('pc1c', 'Redresser : de l\'alternatif au continu', [
  { k: 'idea', e: '↩️', h: 'La diode, un sens unique', p: 'Une <b>diode</b> ne laisse passer le courant que dans un sens. Un <b>pont de 4 diodes</b> retourne les alternances négatives : on obtient une tension toujours positive. Un <b>condensateur</b> la lisse.', svg: 'pontd', ana: 'La diode, c\'est le clapet anti-retour d\'un tuyau : l\'eau passe dans un sens, jamais dans l\'autre.' },
  { k: 'key', h: 'La chaîne d\'un chargeur', f: 'Transformateur (abaisse) → pont de diodes (redresse) → condensateur (lisse) → régulateur (stabilise)', p: 'C\'est ce qu\'on trouve dans les chargeurs et les alimentations des appareils électroniques.' },
  { k: 'q', q: 'Le rôle du pont de diodes :', o: ['redresser la tension', 'augmenter la tension', 'mesurer le courant', 'stocker l\'énergie'], a: 0, e: 'Il rend la tension toujours positive.' },
  { k: 'tf', q: 'Le condensateur sert à lisser la tension redressée.', a: true, e: 'Vrai : il se charge et se décharge pour combler les creux.' },
  { k: 'match', q: 'Associe', p: [['Transformateur', 'abaisse la tension'], ['Pont de diodes', 'redresse'], ['Condensateur', 'lisse']], e: 'Les étapes d\'une alimentation.' },
 ]),
 GL('pc1d', 'Onduler et faire varier la vitesse d\'un moteur', [
  { k: 'idea', e: '🔁', h: 'Du continu à l\'alternatif', p: 'Un <b>onduleur</b> fabrique une tension alternative à partir d\'une tension continue (batterie, panneaux solaires). Un <b>variateur de vitesse</b> enchaîne redresseur + onduleur pour fabriquer une fréquence réglable.', svg: 'm_var' },
  { k: 'key', h: 'Remplacer un moteur à courant continu', f: 'Moteur asynchrone + variateur de fréquence : vitesse réglable, robuste, peu d\'entretien', p: 'Vitesse de synchronisme : nₛ = 60 × f ÷ p. Si le variateur baisse f, la vitesse baisse.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Moteur à 2 paires de pôles. Le variateur passe de 50 Hz à 30 Hz. Vitesse de synchronisme ?', st: ['nₛ = 60 × f ÷ p.', 'À 50 Hz : 60 × 50 ÷ 2 = 1 500 tr/min.', 'À 30 Hz : 60 × 30 ÷ 2 = <b>900 tr/min</b>.'] },
  { k: 'q', q: 'Un onduleur transforme :', o: ['du continu en alternatif', 'de l\'alternatif en continu', 'du 230 V en 12 V', 'de la chaleur en électricité'], a: 0, e: 'DC → AC.' },
  { k: 'n', q: 'p = 1 paire de pôles, f = 25 Hz. nₛ en tr/min ?', a: 1500, u: 'tr/min', e: '60 × 25 ÷ 1 = <b>1 500 tr/min</b>.' },
  { k: 'tf', q: 'Un variateur de vitesse contient un redresseur et un onduleur.', a: true, e: 'Vrai.' },
 ]));
UNITS.pc2.push(
 GL('pc2c', 'Pile ou accumulateur ?', [
  { k: 'idea', e: '🔋', h: 'Rechargeable ou pas', p: 'Les deux transforment de l\'énergie chimique en énergie électrique. La différence : dans un <b>accumulateur</b> (batterie), la réaction est <b>réversible</b> : on peut la recharger. Une <b>pile</b> s\'use définitivement.', svg: 'battery' },
  { k: 'key', h: 'Les grandeurs', f: 'Tension (V) · capacité (Ah ou mAh) · énergie stockée : E (Wh) = U × Q', p: 'Lithium-ion : téléphones, voitures, batteries domestiques. Plomb : voitures thermiques, onduleurs de secours.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Batterie de vélo électrique : 36 V – 14 Ah. Énergie stockée ?', st: ['E = U × Q = 36 × 14.', '= <b>504 Wh</b>, soit environ 0,5 kWh.'] },
  { k: 'q', q: 'Ce qui différencie un accumulateur d\'une pile :', o: ['il est rechargeable', 'il est plus petit', 'il produit de l\'alternatif', 'il ne contient pas de chimie'], a: 0, e: 'Réaction réversible.' },
  { k: 'n', q: 'Batterie 12 V – 60 Ah. Énergie stockée (Wh) ?', a: 720, u: 'Wh', e: '12 × 60 = <b>720 Wh</b>.' },
  { k: 'tf', q: 'On peut recharger une pile alcaline classique sans risque.', a: false, e: 'Faux : risque de fuite ou d\'échauffement.' },
 ]),
 GL('pc2d', 'Protéger les métaux de la corrosion', [
  { k: 'idea', e: '🛡️', h: 'Empêcher la rouille', p: 'La corrosion est une oxydation du métal par l\'oxygène et l\'eau. On protège : en isolant le métal (peinture, plastique), en le recouvrant de zinc (galvanisation), ou en sacrifiant un métal plus réducteur (anode sacrificielle).', svg: 'rust' },
  { k: 'key', h: 'Les techniques', f: 'Peinture, vernis · galvanisation (zinc) · anode sacrificielle (magnésium, zinc) · acier inoxydable', p: 'Le métal le plus réducteur s\'oxyde en premier : il protège l\'autre.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Pourquoi un chauffe-eau contient-il une anode en magnésium ?', st: ['Le magnésium est plus réducteur que l\'acier de la cuve.', 'C\'est donc lui qui s\'oxyde à la place de la cuve.', 'On le remplace quand il est usé : la cuve est protégée.'] },
  { k: 'q', q: 'Une gouttière en acier galvanisé est recouverte de :', o: ['zinc', 'cuivre', 'or', 'plomb'], a: 0, e: 'Galvaniser = recouvrir de zinc.' },
  { k: 'tf', q: 'L\'anode sacrificielle s\'use à la place du métal à protéger.', a: true, e: 'Vrai : d\'où son nom.' },
  { k: 'match', q: 'Associe', p: [['Peinture', 'isoler le métal de l\'air'], ['Galvanisation', 'couche de zinc'], ['Anode en magnésium', 's\'oxyde à la place']], e: 'Trois façons de protéger.' },
 ]));
UNITS.pc3.push(
 GL('pc3c', 'Les ondes électromagnétiques', [
  { k: 'idea', e: '📡', h: 'Une même famille', p: 'Lumière, Wi-Fi, ondes radio, infrarouges, UV, rayons X : ce sont toutes des ondes électromagnétiques. Elles se propagent dans le vide à la vitesse de la lumière, c = 300 000 km/s.', svg: 'spectre' },
  { k: 'key', h: 'La relation', f: 'λ = c ÷ f · c = 3 × 10⁸ m/s · visible : environ 400 à 800 nm', p: 'Plus la fréquence est grande, plus la longueur d\'onde est petite.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Un émetteur radio à 100 MHz. Longueur d\'onde ?', st: ['f = 100 × 10⁶ Hz = 10⁸ Hz.', 'λ = 3 × 10⁸ ÷ 10⁸.', 'λ = <b>3 m</b>.'] },
  { k: 'q', q: 'Le Wi-Fi utilise :', o: ['des micro-ondes', 'des rayons X', 'des ultrasons', 'de la lumière visible'], a: 0, e: '2,4 et 5 GHz : domaine des micro-ondes.' },
  { k: 'tf', q: 'Les ondes électromagnétiques peuvent se propager dans le vide.', a: true, e: 'Vrai, contrairement au son.' },
  { k: 'match', q: 'Associe', p: [['Infrarouge', 'caméra thermique'], ['Micro-ondes', 'Wi-Fi'], ['Ultraviolet', 'coups de soleil']], e: 'Chaque domaine a ses usages.' },
 ]));
UNITS.pc4.push(
 GL('pc4c', 'Énergie et effet de serre', [
  { k: 'idea', e: '🌍', h: 'Une couverture autour de la Terre', p: 'Certains gaz (CO₂, méthane, vapeur d\'eau) retiennent une partie de la chaleur émise par la Terre. C\'est l\'effet de serre. Les activités humaines l\'augmentent, ce qui réchauffe le climat.', ana: 'Comme une couverture : une fine suffit pour dormir, mais si on en empile trop, on étouffe.' },
  { k: 'key', h: 'Le lien avec le métier', f: 'Moins de combustibles fossiles · isolation · pompes à chaleur · énergies renouvelables · pilotage intelligent', p: 'L\'électricien est un acteur direct de la transition énergétique.' },
  { k: 'q', q: 'Lequel est un gaz à effet de serre ?', o: ['le dioxyde de carbone (CO₂)', 'le dioxygène (O₂)', 'le diazote (N₂)', 'l\'argon'], a: 0, e: 'CO₂, méthane, vapeur d\'eau…' },
  { k: 'tf', q: 'Sans aucun effet de serre, la Terre serait beaucoup plus froide.', a: true, e: 'Vrai : l\'effet de serre naturel est indispensable, c\'est son renforcement qui pose problème.' },
  { k: 'tf', q: 'Remplacer une chaudière fioul par une pompe à chaleur réduit en général les émissions de CO₂.', a: true, e: 'Vrai, surtout avec une électricité peu carbonée.' },
 ]));
