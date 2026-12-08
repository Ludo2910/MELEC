// ==== MICRO-LEÇONS : pôle 1 « Grandeurs électriques » ====
// Types d'écran : idea (une idée), key (à retenir), ex (exemple guidé pas à pas), trap (piège), q (QCM), n (calcul)
const UNITS = window.UNITS || {};
const SV = {
 water: `<svg viewBox="0 0 320 120" class="ill"><rect x="20" y="20" width="60" height="80" rx="8" class="f2"/><text x="50" y="65" text-anchor="middle" class="t">pompe</text><path d="M80 45 H240" class="pipe"/><path d="M80 75 H240" class="pipe"/><rect x="235" y="35" width="60" height="50" rx="8" class="f3"/><text x="265" y="64" text-anchor="middle" class="t">moulin</text><path d="M110 45 l14 0 m-6 -6 l6 6 -6 6" class="ar"/><path d="M180 45 l14 0 m-6 -6 l6 6 -6 6" class="ar"/><text x="20" y="114" class="s">pression = tension U</text><text x="160" y="30" text-anchor="middle" class="s">débit = courant I</text></svg>`,
 tri: `<svg viewBox="0 0 220 150" class="ill"><path d="M110 12 L200 138 H20 Z" class="f2 st"/><line x1="58" y1="88" x2="162" y2="88" class="st"/><line x1="110" y1="88" x2="110" y2="138" class="st"/><text x="110" y="72" text-anchor="middle" class="big">U</text><text x="78" y="124" text-anchor="middle" class="big">R</text><text x="142" y="124" text-anchor="middle" class="big">I</text></svg>`,
 serpar: `<svg viewBox="0 0 320 150" class="ill"><text x="75" y="16" text-anchor="middle" class="s">SÉRIE : à la queue leu leu</text><path d="M15 40 H45 M105 40 H135 V110 H15 V40" class="w"/><rect x="45" y="30" width="60" height="20" rx="4" class="f3 st"/><text x="75" y="44" text-anchor="middle" class="t">R1 · R2</text><circle cx="15" cy="75" r="9" class="f2 st"/><text x="15" y="79" text-anchor="middle" class="t">+</text>
  <text x="245" y="16" text-anchor="middle" class="s">PARALLÈLE : côte à côte</text><path d="M180 40 H310 M180 110 H310 M215 40 V58 M215 82 V110 M275 40 V58 M275 82 V110 M180 40 V110" class="w"/><rect x="200" y="58" width="30" height="24" rx="4" class="f3 st"/><rect x="260" y="58" width="30" height="24" rx="4" class="f3 st"/><text x="215" y="74" text-anchor="middle" class="t">R1</text><text x="275" y="74" text-anchor="middle" class="t">R2</text><circle cx="180" cy="75" r="9" class="f2 st"/><text x="180" y="79" text-anchor="middle" class="t">+</text><text x="245" y="134" text-anchor="middle" class="s">chacune reçoit la même tension</text></svg>`,
 sine: `<svg viewBox="0 0 320 150" class="ill"><line x1="20" y1="75" x2="310" y2="75" class="ax"/><path d="M20 75 C45 -5 75 -5 100 75 S155 155 180 75 S235 -5 260 75 S300 120 310 105" class="wave"/><line x1="20" y1="20" x2="310" y2="20" class="dash"/><line x1="20" y1="36" x2="310" y2="36" class="dash ok"/><text x="300" y="16" text-anchor="end" class="s">U max ≈ 325 V</text><text x="300" y="50" text-anchor="end" class="s okt">U eff = 230 V (ce qu'affiche le multimètre)</text><line x1="20" y1="140" x2="180" y2="140" class="st"/><text x="100" y="135" text-anchor="middle" class="s">1 période T = 20 ms</text></svg>`,
 ptri: `<svg viewBox="0 0 300 150" class="ill"><path d="M30 125 H250 V30 Z" class="f2 st"/><text x="140" y="143" text-anchor="middle" class="t">P active (W) : le travail utile</text><text x="258" y="85" class="t">Q (var)</text><text x="120" y="66" text-anchor="middle" class="t" transform="rotate(-23 120 66)">S apparente (VA)</text><path d="M75 125 A45 45 0 0 0 71 108" class="st"/><text x="84" y="119" class="s">φ</text></svg>`,
 beer: `<svg viewBox="0 0 160 170" class="ill"><path d="M40 30 L50 160 H110 L120 30 Z" class="st"/><path d="M42 30 H118 L116 58 H44 Z" class="foam"/><path d="M44 58 H116 L110 160 H50 Z" class="beer"/><text x="132" y="48" class="s">Q</text><text x="132" y="115" class="s">P</text><text x="80" y="22" text-anchor="middle" class="s">S = le verre entier</text></svg>`,
 three: `<svg viewBox="0 0 320 140" class="ill"><g class="w"><path d="M20 25 H300"/><path d="M20 55 H300"/><path d="M20 85 H300"/><path d="M20 115 H300" class="dash"/></g><text x="12" y="29" text-anchor="end" class="s">L1</text><text x="12" y="59" text-anchor="end" class="s">L2</text><text x="12" y="89" text-anchor="end" class="s">L3</text><text x="12" y="119" text-anchor="end" class="s">N</text>
  <path d="M90 25 V115" class="arr ok"/><text x="96" y="100" class="s okt">V = 230 V</text><path d="M200 25 V55" class="arr"/><text x="206" y="44" class="s act">U = 400 V</text></svg>`,
 meter: `<svg viewBox="0 0 320 170" class="ill"><path d="M40 40 H130 M170 40 H260 V130 H40 V40" class="w"/><circle cx="40" cy="85" r="14" class="f2 st"/><text x="40" y="90" text-anchor="middle" class="t">~</text><circle cx="150" cy="40" r="18" class="f3 st"/><text x="150" y="46" text-anchor="middle" class="big2">A</text><circle cx="260" cy="85" r="14" class="st"/><path d="M250 75 L270 95 M270 75 L250 95" class="st"/><path d="M260 60 H300 V70 M260 110 H300 V100" class="w dash2"/><circle cx="300" cy="85" r="15" class="f2 st"/><text x="300" y="91" text-anchor="middle" class="big2">V</text><text x="150" y="16" text-anchor="middle" class="s">A : DANS le circuit (série)</text><text x="200" y="160" text-anchor="middle" class="s">V : aux bornes de la lampe (parallèle)</text></svg>`,
};
const L = (id, title, s) => ({ id, title, s });

UNITS.c1 = [
 L('c1a', 'Tension et courant : l\'image de l\'eau', [
  { k: 'idea', e: '💧', h: 'L\'électricité, c\'est comme de l\'eau', p: 'Imagine de l\'eau qui circule dans un tuyau. Une pompe la pousse, et l\'eau fait tourner un moulin. L\'électricité fonctionne pareil, avec des fils à la place des tuyaux.', svg: 'water' },
  { k: 'idea', e: '⚡', h: 'La tension U = la poussée', p: 'La <b>tension</b> est la force qui pousse le courant. On la note <b>U</b> et elle se mesure en <b>volts (V)</b>.<br>Une prise de maison : <b>230 V</b>. Une pile : 1,5 V.' },
  { k: 'idea', e: '🌊', h: 'Le courant I = le débit', p: 'Le <b>courant</b> (ou intensité) est la quantité d\'électricité qui passe. On le note <b>I</b> et il se mesure en <b>ampères (A)</b>.<br>Une lampe LED : environ 0,04 A. Un four : environ 10 A.' },
  { k: 'key', h: 'À retenir', f: 'U en volts (V) · I en ampères (A)', p: 'Sans tension, pas de courant. Et un courant ne circule que si le circuit est <b>fermé</b> (une boucle complète).' },
  { k: 'q', q: 'Dans l\'image de l\'eau, à quoi correspond la tension ?', o: ['À la poussée de la pompe', 'Au débit de l\'eau', 'À la taille du tuyau', 'Au moulin'], a: 0, e: 'La tension pousse le courant, comme la pompe pousse l\'eau.' },
  { k: 'q', q: 'Quelle est l\'unité du courant ?', o: ['L\'ampère (A)', 'Le volt (V)', 'Le watt (W)', 'L\'ohm (Ω)'], a: 0, e: 'Courant I → ampères. Tension U → volts.' },
 ]),
 L('c1b', 'La résistance et la loi d\'Ohm', [
  { k: 'idea', e: '🚧', h: 'La résistance R = le frein', p: 'Un tuyau étroit freine l\'eau. En électricité, la <b>résistance</b> freine le courant. On la note <b>R</b>, en <b>ohms (Ω)</b>.<br>Plus R est grande, moins le courant passe.' },
  { k: 'key', h: 'La loi d\'Ohm', f: 'U = R × I', p: 'La tension est égale à la résistance multipliée par le courant. C\'est LA formule de base : elle revient dans toutes les épreuves.' },
  { k: 'idea', e: '🔺', h: 'L\'astuce du triangle', p: 'Cache avec ton doigt ce que tu cherches :<br>• tu caches <b>U</b> → il reste R × I<br>• tu caches <b>I</b> → il reste U ÷ R<br>• tu caches <b>R</b> → il reste U ÷ I', svg: 'tri' },
  { k: 'ex', h: 'Exemple guidé', d: 'Une résistance de <b>46 Ω</b> est branchée sur <b>230 V</b>. Quel courant la traverse ?', st: ['On cherche I : on cache I dans le triangle → <b>I = U ÷ R</b>', 'On remplace : I = 230 ÷ 46', 'On calcule : <b>I = 5 A</b>'] },
  { k: 'n', q: 'Une résistance de <b>10 Ω</b> est traversée par <b>2 A</b>. Quelle tension à ses bornes ?', a: 20, u: 'V', e: 'U = R × I = 10 × 2 = <b>20 V</b>.' },
  { k: 'n', q: 'Sous <b>12 V</b>, un courant de <b>3 A</b> traverse un appareil. Quelle est sa résistance ?', a: 4, u: 'Ω', e: 'On cache R → R = U ÷ I = 12 ÷ 3 = <b>4 Ω</b>.' },
 ]),
 L('c1c', 'La puissance', [
  { k: 'idea', e: '💪', h: 'La puissance P = ce que fait l\'appareil', p: 'La <b>puissance</b> dit si un appareil « travaille fort » : chauffe beaucoup, tourne vite, éclaire fort. On la note <b>P</b>, en <b>watts (W)</b>.<br>Lampe LED : 8 W. Radiateur : 2 000 W.' },
  { k: 'key', h: 'À retenir', f: 'P = U × I', p: 'Puissance = tension × courant. Elle est souvent écrite sur l\'appareil (plaque signalétique).' },
  { k: 'ex', h: 'Exemple guidé', d: 'Un radiateur de <b>2 300 W</b> est branché sur <b>230 V</b>. Quel courant consomme-t-il ?', st: ['On cherche I. Comme P = U × I, on a <b>I = P ÷ U</b>', 'I = 2 300 ÷ 230', '<b>I = 10 A</b>. C\'est ce calcul qui permet de choisir le bon disjoncteur et le bon câble.'] },
  { k: 'trap', h: 'Piège classique', p: 'Ne confonds pas <b>W</b> (watt, la puissance) et <b>Wh</b> (wattheure, l\'énergie). On voit la différence à la leçon suivante.' },
  { k: 'n', q: 'Une plaque de cuisson consomme <b>16 A</b> sous <b>230 V</b>. Sa puissance ?', a: 3680, u: 'W', e: 'P = U × I = 230 × 16 = <b>3 680 W</b>.' },
  { k: 'q', q: 'Une lampe de 46 W sous 230 V consomme :', o: ['0,2 A', '5 A', '10 580 A', '2 A'], a: 0, e: 'I = P ÷ U = 46 ÷ 230 = 0,2 A.' },
 ]),
 L('c1d', 'L\'énergie et le compteur', [
  { k: 'idea', e: '⏱️', h: 'L\'énergie = la puissance pendant un temps', p: 'Un radiateur allumé 1 heure consomme moins que le même radiateur allumé 5 heures. L\'<b>énergie</b> tient compte du <b>temps</b>. C\'est elle que compte le compteur.' },
  { k: 'key', h: 'À retenir', f: 'W = P × t', p: 'Avec P en watts et t en <b>heures</b>, on obtient des <b>wattheures (Wh)</b>.<br>1 000 Wh = 1 <b>kWh</b> : c\'est l\'unité de la facture.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Un radiateur de <b>2 000 W</b> chauffe pendant <b>3 h</b>. Quelle énergie consomme-t-il ?', st: ['W = P × t = 2 000 × 3', 'W = 6 000 Wh', 'On divise par 1 000 : <b>W = 6 kWh</b>'] },
  { k: 'n', q: 'Une lampe de <b>10 W</b> reste allumée <b>100 h</b>. Énergie consommée en <b>kWh</b> ?', a: 1, u: 'kWh', e: 'W = 10 × 100 = 1 000 Wh = <b>1 kWh</b>.' },
  { k: 'q', q: 'Le compteur électrique mesure :', o: ['l\'énergie (kWh)', 'la tension (V)', 'la puissance (W)', 'la résistance (Ω)'], a: 0, e: 'Le compteur additionne l\'énergie consommée au fil du temps, en kWh.' },
 ]),
 L('c1e', 'Série ou parallèle ?', [
  { k: 'idea', e: '🔗', h: 'Deux façons de brancher', p: '<b>En série</b> : les récepteurs sont l\'un après l\'autre, le courant traverse tout. <b>En parallèle</b> : ils sont côte à côte, chacun branché directement sur la source.', svg: 'serpar' },
  { k: 'idea', e: '🏠', h: 'Dans une maison : tout en parallèle', p: 'Les prises et les lampes d\'une maison sont <b>en parallèle</b>. Résultat : chacune reçoit <b>230 V</b>, et si une lampe grille, les autres restent allumées.' },
  { k: 'key', h: 'En série', f: 'R éq = R1 + R2 + R3…', p: 'Les résistances s\'additionnent. Le courant est le même partout.' },
  { k: 'key', h: 'En parallèle (2 résistances)', f: 'R éq = (R1 × R2) ÷ (R1 + R2)', p: 'La résistance totale est <b>plus petite</b> que la plus petite. Les courants s\'additionnent.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Deux résistances de <b>20 Ω</b> en parallèle. Résistance équivalente ?', st: ['R éq = (20 × 20) ÷ (20 + 20)', 'R éq = 400 ÷ 40', '<b>R éq = 10 Ω</b> (deux résistances identiques en parallèle → la moitié)'] },
  { k: 'n', q: 'Trois résistances de <b>5 Ω</b>, <b>10 Ω</b> et <b>15 Ω</b> en <b>série</b>. R éq ?', a: 30, u: 'Ω', e: 'En série on additionne : 5 + 10 + 15 = <b>30 Ω</b>.' },
  { k: 'q', q: 'Pourquoi les prises d\'une maison sont-elles en parallèle ?', o: ['Pour que chacune reçoive 230 V', 'Pour économiser du câble', 'Pour diviser la tension', 'Par obligation esthétique'], a: 0, e: 'En parallèle, chaque appareil reçoit la tension complète du réseau.' },
 ]),
 L('c1f', 'Pourquoi les câbles chauffent', [
  { k: 'idea', e: '🔥', h: 'L\'effet Joule', p: 'Quand un courant traverse un fil, le fil <b>chauffe</b>. C\'est utile dans un radiateur… mais dangereux dans un câble trop fin : il peut fondre et provoquer un incendie.' },
  { k: 'key', h: 'Résistance d\'un câble', f: 'R = ρ × L ÷ S', p: '<b>L</b> = longueur (m), <b>S</b> = section (mm²), <b>ρ</b> = résistivité du métal (cuivre ≈ 0,017).<br>Câble <b>long</b> → plus résistant. Câble <b>épais</b> → moins résistant.' },
  { k: 'idea', e: '📏', h: 'Ce que ça change sur le chantier', p: 'Plus le courant est fort, plus il faut une <b>grosse section</b> : 1,5 mm² pour l\'éclairage, 2,5 mm² pour les prises, 6 mm² pour la plaque de cuisson. Et sur une grande longueur, on augmente encore la section.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Un fil de cuivre : <b>L = 20 m</b>, <b>S = 2,5 mm²</b>, ρ = 0,017. Sa résistance ?', st: ['R = ρ × L ÷ S', 'R = 0,017 × 20 ÷ 2,5', 'R = 0,34 ÷ 2,5 = <b>0,136 Ω</b>'] },
  { k: 'q', q: 'Si on double la longueur d\'un câble, sa résistance :', o: ['double', 'est divisée par 2', 'ne change pas', 'est multipliée par 4'], a: 0, e: 'R est proportionnelle à L : deux fois plus long → deux fois plus résistant.' },
 ]),
 L('c1g', 'Les multiples : k, m, M', [
  { k: 'idea', e: '🔢', h: 'Des petites lettres qui changent tout', p: 'Devant une unité, une lettre indique de multiplier ou de diviser :<br>• <b>k</b> (kilo) = × 1 000<br>• <b>M</b> (méga) = × 1 000 000<br>• <b>m</b> (milli) = ÷ 1 000' },
  { k: 'key', h: 'Exemples', f: '3 kW = 3 000 W · 30 mA = 0,03 A · 2 MΩ = 2 000 000 Ω' },
  { k: 'trap', h: 'Attention majuscule / minuscule', p: '<b>m</b> minuscule = milli (÷ 1 000). <b>M</b> majuscule = méga (× 1 000 000). Un différentiel <b>30 mA</b>, ce n\'est pas 30 MA !' },
  { k: 'n', q: 'Un différentiel de <b>30 mA</b>, c\'est combien d\'ampères ?', a: 0.03, u: 'A', e: '30 ÷ 1 000 = <b>0,03 A</b>.' },
  { k: 'n', q: 'Un four de <b>3,5 kW</b>, c\'est combien de watts ?', a: 3500, u: 'W', e: '3,5 × 1 000 = <b>3 500 W</b>.' },
 ]),
];

UNITS.c2 = [
 L('c2a', 'Continu ou alternatif ?', [
  { k: 'idea', e: '🔋', h: 'Le courant continu', p: 'Une pile ou une batterie donne un courant <b>continu</b> (DC) : il va toujours dans le même sens. Symbole : <b>⎓</b>.' },
  { k: 'idea', e: '🔌', h: 'Le courant alternatif', p: 'La prise de la maison donne un courant <b>alternatif</b> (AC) : il change de sens sans arrêt, <b>50 fois par seconde</b>. Symbole : <b>~</b>.' },
  { k: 'key', h: 'À retenir', f: 'f = 50 Hz → T = 20 ms', p: '<b>f</b> = fréquence, en hertz (Hz) : le nombre d\'allers-retours par seconde.<br><b>T</b> = période : la durée d\'un aller-retour. T = 1 ÷ f = 1 ÷ 50 = 0,02 s.' },
  { k: 'q', q: 'Le réseau électrique français est :', o: ['alternatif, 50 Hz', 'continu, 230 V', 'alternatif, 60 Hz', 'continu, 50 Hz'], a: 0, e: 'En France (et en Europe) : alternatif 50 Hz. Aux États-Unis : 60 Hz.' },
  { k: 'q', q: 'Avant de mesurer une prise au multimètre, tu choisis :', o: ['V~ (AC)', 'V⎓ (DC)', 'Ω', 'A'], a: 0, e: 'La prise est en alternatif : position V~.' },
 ]),
 L('c2b', '230 V… mais 325 V en pointe', [
  { k: 'idea', e: '〰️', h: 'Une tension qui ondule', p: 'En alternatif, la tension monte, redescend, passe en négatif, remonte… Elle dessine une vague : la <b>sinusoïde</b>.', svg: 'sine' },
  { k: 'idea', e: '📟', h: 'Deux valeurs à ne pas confondre', p: 'La <b>valeur efficace</b> (230 V) : c\'est celle qu\'on annonce et qu\'affiche le multimètre.<br>La <b>valeur maximale</b> (crête) : le sommet de la vague, plus haut.' },
  { k: 'key', h: 'À retenir', f: 'U max = U eff × √2', p: '230 × 1,414 ≈ <b>325 V</b>. √2 ≈ 1,414.' },
  { k: 'n', q: 'Une tension efficace de <b>400 V</b>. Valeur maximale ? (arrondi à l\'unité)', a: 566, u: 'V', e: '400 × 1,414 ≈ <b>566 V</b>.' },
  { k: 'q', q: 'Le multimètre affiche 230 V sur une prise. C\'est :', o: ['la valeur efficace', 'la valeur maximale', 'la valeur moyenne', 'la fréquence'], a: 0, e: 'Les multimètres affichent la valeur efficace (RMS).' },
 ]),
 L('c2c', 'Les 3 familles de récepteurs', [
  { k: 'idea', e: '♨️', h: 'Les récepteurs résistifs', p: 'Ils transforment l\'électricité en <b>chaleur</b> : radiateur, chauffe-eau, grille-pain. Le courant suit parfaitement la tension : on dit qu\'ils sont <b>en phase</b>.' },
  { k: 'idea', e: '🌀', h: 'Les récepteurs inductifs', p: 'Ils contiennent des <b>bobines</b> : moteurs, transformateurs. Le courant est <b>en retard</b> sur la tension.' },
  { k: 'idea', e: '🔋', h: 'Les récepteurs capacitifs', p: 'Ce sont les <b>condensateurs</b>. Le courant est <b>en avance</b> sur la tension.' },
  { k: 'key', h: 'Le décalage : φ et cos φ', f: 'cos φ = 1 → parfait · cos φ < 1 → décalé', p: 'L\'angle de décalage s\'appelle <b>φ</b> (phi). Un radiateur a un cos φ = 1. Un moteur a souvent un cos φ autour de 0,8.' },
  { k: 'q', q: 'Un moteur est un récepteur :', o: ['inductif', 'résistif', 'capacitif', 'en continu'], a: 0, e: 'Il est fait de bobinages → inductif, courant en retard.' },
  { k: 'q', q: 'Le cos φ d\'un radiateur électrique vaut :', o: ['1', '0', '0,5', '√3'], a: 0, e: 'Récepteur résistif : en phase, cos φ = 1.' },
 ]),
 L('c2d', 'Les 3 puissances P, Q, S', [
  { k: 'idea', e: '🍺', h: 'L\'image du verre de bière', p: 'Dans un verre de bière, il y a le liquide (ce qu\'on boit) et la mousse (qui prend de la place pour rien). Le verre entier, c\'est la somme des deux.', svg: 'beer' },
  { k: 'idea', e: '📐', h: 'Les 3 puissances', p: '<b>P active</b> (W) = le liquide : le travail utile (chaleur, mouvement).<br><b>Q réactive</b> (var) = la mousse : échangée par les bobines, sans travail utile.<br><b>S apparente</b> (VA) = le verre : ce que le réseau doit fournir.', svg: 'ptri' },
  { k: 'key', h: 'Les formules', f: 'P = U·I·cos φ · Q = U·I·sin φ · S = U·I', p: 'Et comme dans un triangle rectangle : <b>S² = P² + Q²</b>.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Un moteur : <b>U = 230 V</b>, <b>I = 10 A</b>, <b>cos φ = 0,8</b>. Puissances P et S ?', st: ['S = U × I = 230 × 10 = <b>2 300 VA</b>', 'P = U × I × cos φ = 2 300 × 0,8', '<b>P = 1 840 W</b> : c\'est la puissance vraiment utile.'] },
  { k: 'n', q: 'Une installation : <b>P = 3 kW</b> et <b>Q = 4 kvar</b>. S en kVA ?', a: 5, u: 'kVA', e: 'S = √(3² + 4²) = √25 = <b>5 kVA</b>.' },
 ]),
 L('c2e', 'Additionner les puissances', [
  { k: 'idea', e: '➕', h: 'La règle de Boucherot', p: 'Pour une installation avec plusieurs appareils, on additionne <b>les P entre elles</b>, puis <b>les Q entre elles</b>. Ensuite seulement, on calcule S.' },
  { k: 'trap', h: 'Piège', p: 'On n\'additionne <b>jamais</b> directement les S : ça donnerait un résultat faux.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Appareil 1 : P = 2 kW, Q = 1 kvar. Appareil 2 : P = 2 kW, Q = 2 kvar.', st: ['P totale = 2 + 2 = 4 kW', 'Q totale = 1 + 2 = 3 kvar', 'S = √(4² + 3²) = √25 = <b>5 kVA</b>'] },
  { k: 'idea', e: '🔧', h: 'Relever le cos φ', p: 'Trop de moteurs → beaucoup de « mousse » (Q) → plus de courant pour rien. On ajoute une <b>batterie de condensateurs</b> : elle compense la réactive et améliore le cos φ.' },
  { k: 'q', q: 'Pour améliorer le cos φ d\'un atelier plein de moteurs, on installe :', o: ['des condensateurs', 'des résistances', 'des bobines en plus', 'un parafoudre'], a: 0, e: 'Les condensateurs fournissent la réactive dont les moteurs ont besoin.' },
 ]),
];

UNITS.c3 = [
 L('c3a', 'Trois phases au lieu d\'une', [
  { k: 'idea', e: '🏭', h: 'Le triphasé, c\'est quoi ?', p: 'À la maison, on a souvent <b>1 phase + 1 neutre</b> (monophasé). Dans les ateliers et pour les gros appareils, on utilise le <b>triphasé</b> : <b>3 phases (L1, L2, L3) + le neutre (N)</b>.' },
  { k: 'idea', e: '🔄', h: 'Pourquoi 3 phases ?', p: 'Les 3 phases sont décalées d\'<b>un tiers de tour (120°)</b>, comme trois cyclistes qui appuient sur les pédales à tour de rôle. Résultat : plus de puissance, et les moteurs tournent tout seuls, régulièrement.' },
  { k: 'q', q: 'Un réseau triphasé avec neutre comporte combien de conducteurs actifs ?', o: ['4 (L1, L2, L3, N)', '3', '2', '5'], a: 0, e: '3 phases + le neutre = 4 conducteurs actifs (sans compter la terre PE).' },
  { k: 'q', q: 'Les 3 phases sont décalées de :', o: ['120°', '90°', '180°', '360°'], a: 0, e: '360° ÷ 3 = 120°.' },
 ]),
 L('c3b', '230 V ou 400 V ?', [
  { k: 'idea', e: '📏', h: 'Deux tensions dans le même réseau', p: 'Entre <b>une phase et le neutre</b> : <b>230 V</b>. C\'est la tension <b>simple</b>, notée <b>V</b>.<br>Entre <b>deux phases</b> : <b>400 V</b>. C\'est la tension <b>composée</b>, notée <b>U</b>.', svg: 'three' },
  { k: 'key', h: 'À retenir', f: 'U = V × √3', p: '230 × 1,732 ≈ <b>400 V</b>. C\'est pour ça qu\'on parle de réseau « 230/400 V ».' },
  { k: 'q', q: 'Tu mesures entre L1 et L3. Tu dois lire :', o: ['400 V', '230 V', '0 V', '690 V'], a: 0, e: 'Entre deux phases = tension composée = 400 V.' },
  { k: 'q', q: 'Tu mesures entre L2 et N. Tu dois lire :', o: ['230 V', '400 V', '0 V', '325 V'], a: 0, e: 'Entre une phase et le neutre = tension simple = 230 V.' },
 ]),
 L('c3c', 'Étoile ou triangle ?', [
  { k: 'idea', e: '⭐', h: 'Deux façons de brancher un moteur', p: 'Un moteur triphasé a 3 bobinages. On peut les relier en <b>étoile (Y)</b> : chaque bobinage reçoit 230 V. Ou en <b>triangle (Δ)</b> : chaque bobinage reçoit 400 V.' },
  { k: 'key', h: 'La règle de la plaque', f: 'Petite tension de la plaque = tension reçue par chaque bobinage', p: 'Sur la plaque du moteur, il y a deux tensions, par exemple « 230/400 V ». La <b>plus petite</b> est ce que chaque bobinage supporte.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Moteur <b>230/400 V</b> sur réseau <b>400 V</b>. Étoile ou triangle ?', st: ['Chaque bobinage supporte 230 V (la petite valeur).', 'En étoile, chaque bobinage reçoit 230 V. En triangle, il recevrait 400 V : trop !', 'Réponse : <b>étoile</b>.'] },
  { k: 'q', q: 'Moteur <b>400/690 V</b> sur réseau 400 V :', o: ['triangle', 'étoile', 'impossible', 'monophasé'], a: 0, e: 'Chaque bobinage supporte 400 V → triangle. (C\'est ce moteur qu\'on peut démarrer en étoile-triangle.)' },
 ]),
 L('c3d', 'La puissance en triphasé', [
  { k: 'key', h: 'La formule', f: 'P = √3 × U × I × cos φ', p: 'Avec <b>U = 400 V</b> et <b>I</b> = le courant dans une phase. √3 ≈ 1,732.' },
  { k: 'ex', h: 'Exemple guidé', d: 'Un moteur : <b>U = 400 V</b>, <b>I = 10 A</b>, <b>cos φ = 0,85</b>. Puissance P ?', st: ['P = 1,732 × 400 × 10 × 0,85', '1,732 × 400 = 692,8 ; × 10 = 6 928 ; × 0,85', '<b>P ≈ 5 889 W</b>, soit environ 5,9 kW.'] },
  { k: 'n', q: 'Un radiateur triphasé (cos φ = 1) : U = 400 V, I = 5 A. P en W ? (arrondi)', a: 3464, u: 'W', e: 'P = 1,732 × 400 × 5 × 1 ≈ <b>3 464 W</b>.' },
 ]),
 L('c3e', 'Sens de rotation et neutre', [
  { k: 'idea', e: '↩️', h: 'Inverser le sens d\'un moteur', p: 'Le sens de rotation dépend de l\'<b>ordre des phases</b>. Pour inverser un moteur triphasé, on <b>croise deux phases</b> (par exemple L1 et L2). C\'est le principe de l\'inverseur.' },
  { k: 'idea', e: '🧭', h: 'À la mise en service', p: 'Avant de lancer une machine, on vérifie l\'ordre des phases avec un <b>indicateur d\'ordre des phases</b>. Un moteur de pompe qui tourne à l\'envers peut s\'abîmer.' },
  { k: 'idea', e: '⚖️', h: 'Le neutre en triphasé', p: 'Si les 3 phases sont <b>chargées pareil</b> (on dit « équilibré »), le courant dans le neutre est <b>nul</b>. Un moteur triphasé n\'a d\'ailleurs pas besoin du neutre.' },
  { k: 'q', q: 'Pour inverser le sens d\'un moteur triphasé, on :', o: ['croise deux phases', 'inverse phase et neutre', 'croise les trois phases', 'retire le neutre'], a: 0, e: 'On permute deux phases quelconques.' },
 ]),
];

UNITS.c4 = [
 L('c4a', 'Le multimètre', [
  { k: 'idea', e: '📟', h: 'L\'appareil à tout faire', p: 'Le multimètre mesure la tension (V), le courant (A) et la résistance (Ω). Mais il ne se branche <b>pas pareil</b> selon ce que tu mesures.', svg: 'meter' },
  { k: 'key', h: 'Comment le brancher', f: 'V → en parallèle · A → en série · Ω → hors tension', p: '<b>Voltmètre</b> : les deux pointes aux bornes de l\'appareil.<br><b>Ampèremètre</b> : on ouvre le circuit et on le met dedans.<br><b>Ohmmètre</b> : toujours <b>circuit coupé</b>.' },
  { k: 'trap', h: 'Piège dangereux', p: 'Ne mets <b>jamais</b> le multimètre en position A (ampèremètre) sur une prise : c\'est un court-circuit direct.' },
  { k: 'q', q: 'Pour mesurer une tension, le voltmètre se branche :', o: ['en parallèle, aux bornes', 'en série, dans le circuit', 'hors tension', 'sur la terre uniquement'], a: 0, e: 'Voltmètre = en parallèle.' },
  { k: 'q', q: 'On mesure une résistance :', o: ['circuit hors tension', 'sous tension', 'en série', 'avec une pince'], a: 0, e: 'L\'ohmmètre envoie son propre petit courant : le circuit doit être coupé.' },
 ]),
 L('c4b', 'La pince ampèremétrique', [
  { k: 'idea', e: '🦀', h: 'Mesurer un courant sans couper', p: 'La pince se referme <b>autour d\'un fil</b> et mesure le courant qui le traverse, sans rien débrancher. Pratique et sûr.' },
  { k: 'trap', h: 'Un seul conducteur !', p: 'Si tu pinces la phase <b>et</b> le neutre ensemble, les courants s\'annulent : tu lis <b>0 A</b>. Il faut pincer <b>un seul</b> fil.' },
  { k: 'idea', e: '🔍', h: 'L\'astuce du dépanneur', p: 'Justement : si tu pinces phase + neutre et que tu lis autre chose que 0, c\'est qu\'une partie du courant <b>fuit</b> (vers la terre). Ça aide à trouver un défaut d\'isolement.' },
  { k: 'q', q: 'Tu pinces phase + neutre d\'un circuit sain. Tu lis :', o: ['environ 0 A', 'le double du courant', 'le courant normal', '230 V'], a: 0, e: 'Le courant aller et le courant retour s\'annulent.' },
 ]),
 L('c4c', 'Le VAT : vérifier l\'absence de tension', [
  { k: 'idea', e: '🛑', h: 'Avant de toucher : on vérifie', p: 'Avant de travailler sur un circuit, on doit être <b>sûr</b> qu\'il n\'y a plus de tension. On utilise un <b>VAT</b> (vérificateur d\'absence de tension).' },
  { k: 'key', h: 'La règle', f: 'Tester le VAT → vérifier le circuit → retester le VAT', p: 'On teste le VAT sur une source sous tension <b>avant</b> et <b>après</b>, pour être sûr qu\'il fonctionne. On vérifie entre <b>tous</b> les conducteurs, et entre chacun et la terre.' },
  { k: 'trap', h: 'Pas le multimètre', p: 'Pour la vérification d\'absence de tension lors d\'une consignation, seul le <b>VAT</b> est autorisé, pas le multimètre (il peut être sur le mauvais calibre ou avoir un fusible grillé).' },
  { k: 'q', q: 'Pourquoi tester le VAT avant ET après la mesure ?', o: ['Pour être sûr qu\'il fonctionnait pendant la mesure', 'Pour le recharger', 'Par habitude', 'Pour mesurer la terre'], a: 0, e: 'Un VAT en panne afficherait « pas de tension » même sur un circuit sous tension.' },
 ]),
 L('c4d', 'Isolement et continuité', [
  { k: 'idea', e: '🧱', h: 'Le contrôleur d\'isolement', p: 'Il vérifie que les fils ne se « touchent » pas électriquement (ni entre eux, ni avec la terre). Il envoie une tension de test de <b>500 V continu</b> pour une installation 230/400 V.' },
  { k: 'trap', h: 'Deux conditions obligatoires', p: '1. L\'installation est <b>hors tension</b>.<br>2. Les appareils sont <b>débranchés</b> : les 500 V de test pourraient détruire l\'électronique.' },
  { k: 'idea', e: '✅', h: 'Le résultat', p: 'Une installation saine affiche une valeur <b>très grande</b>, en <b>mégohms (MΩ)</b>. Une valeur faible = défaut d\'isolement (fil abîmé, humidité…). La valeur minimale est fixée par la norme : demande à ton prof la valeur de l\'édition étudiée.' },
  { k: 'idea', e: '🟢', h: 'Le contrôleur de continuité', p: 'Il vérifie que le fil de terre (vert-jaune) est bien raccordé partout, avec un courant d\'au moins <b>200 mA</b>. On attend une valeur <b>très faible</b> (quelques dixièmes d\'ohm).' },
  { k: 'q', q: 'Un isolement « sain » se mesure en :', o: ['mégohms (MΩ), valeur élevée', 'ohms, valeur proche de 0', 'volts', 'ampères'], a: 0, e: 'Bon isolement = très grande résistance entre conducteurs.' },
 ]),
 L('c4e', 'La terre et le différentiel', [
  { k: 'idea', e: '🌍', h: 'La prise de terre', p: 'En maison (schéma <b>TT</b>), le fil vert-jaune est relié à un piquet planté dans le sol. Sa résistance <b>R<sub>A</sub></b> se mesure avec un <b>mesureur de terre</b>.' },
  { k: 'key', h: 'La condition de sécurité', f: 'R A × I Δn ≤ 50 V', p: 'R<sub>A</sub> = résistance de terre. I<sub>Δn</sub> = sensibilité du différentiel de tête. 50 V = tension qu\'on ne doit pas dépasser sur une carcasse métallique (local sec).' },
  { k: 'ex', h: 'Exemple guidé', d: 'Différentiel de tête : <b>500 mA</b>. Résistance de terre maximale ?', st: ['500 mA = 0,5 A', 'R A ≤ 50 ÷ 0,5', '<b>R A ≤ 100 Ω</b>'] },
  { k: 'idea', e: '🧪', h: 'Tester un différentiel', p: 'Le bouton « Test » vérifie le mécanisme. Le contrôleur multifonction va plus loin : il mesure le <b>courant</b> et le <b>temps</b> de déclenchement.' },
  { k: 'n', q: 'Avec un différentiel de <b>300 mA</b>, R A maximale ? (Ω, arrondi)', a: 167, u: 'Ω', e: 'R A ≤ 50 ÷ 0,3 ≈ <b>167 Ω</b>.' },
 ]),
 L('c4f', 'Les catégories de mesure (CAT)', [
  { k: 'idea', e: '🏷️', h: 'Un appareil adapté à l\'endroit', p: 'Plus on est près de l\'arrivée EDF, plus une surtension peut être violente. Chaque appareil de mesure a donc une <b>catégorie</b>.' },
  { k: 'key', h: 'Les 3 catégories', f: 'CAT II → prises · CAT III → tableau · CAT IV → branchement', p: 'On utilise toujours un appareil de catégorie <b>au moins égale</b> à l\'endroit où on mesure.' },
  { k: 'q', q: 'Pour mesurer dans le tableau électrique, il faut au minimum :', o: ['CAT III', 'CAT II', 'CAT I', 'aucune catégorie'], a: 0, e: 'Tableau / installation fixe = CAT III.' },
  { k: 'q', q: 'Pour mesurer au compteur, au branchement :', o: ['CAT IV', 'CAT III', 'CAT II', 'CAT I'], a: 0, e: 'Origine de l\'installation = CAT IV.' },
 ]),
];
window.UNITS = UNITS;
