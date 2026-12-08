// ==== GÉNÉRATEURS SUPPLÉMENTAIRES + RATTACHEMENT AUX CHAPITRES ====
const sh4 = (good, bads) => { const o = shuffle([good, ...bads]); return { o, a: o.indexOf(good) }; };
Object.assign(GENS, {
 cable: { name: 'Résistance d\'un câble', pole: 'P1', f() {
   const L = pick([10, 20, 25, 50, 100]), S2 = pick([1.5, 2.5, 4, 6]); const R = 0.017 * 2 * L / S2;
   return { q: `Câble cuivre (ρ = 0,017 Ω·mm²/m) de <b>${L} m</b> (aller + retour = ${2 * L} m de conducteur), section <b>${fmt(S2, 1)} mm²</b>. Résistance totale ?`, a: R, u: 'Ω', s: `R = ρ × L / S = 0,017 × ${2 * L} / ${fmt(S2, 1)} = <b>${fmt(R, 3)} Ω</b>` }; } },
 pqs: { name: 'Puissances P, Q, S', pole: 'P1', f() {
   const tri = pick([[3, 4, 5], [6, 8, 10], [12, 5, 13], [8, 6, 10], [9, 12, 15]]);
   if (Math.random() < 0.5) return { q: `Installation : P = <b>${tri[0]} kW</b>, Q = <b>${tri[1]} kvar</b>. Puissance apparente S ?`, a: tri[2], u: 'kVA', s: `S = √(P² + Q²) = √(${tri[0] ** 2} + ${tri[1] ** 2}) = <b>${tri[2]} kVA</b>` };
   const c = tri[0] / tri[2]; return { q: `P = <b>${tri[0]} kW</b> et S = <b>${tri[2]} kVA</b>. Facteur de puissance cos φ ?`, a: c, u: '', s: `cos φ = P / S = ${tri[0]} / ${tri[2]} = <b>${fmt(c, 2)}</b>` }; } },
 boucherot: { name: 'Théorème de Boucherot', pole: 'P1', f() {
   const P1 = pick([2, 3, 4]), Q1 = pick([1, 2, 3]), P2 = pick([1, 2, 5]), Q2 = pick([0, 1, 2]); const P = P1 + P2, Qt = Q1 + Q2, S2 = Math.sqrt(P * P + Qt * Qt);
   return { q: `Récepteur 1 : P = ${P1} kW, Q = ${Q1} kvar. Récepteur 2 : P = ${P2} kW, Q = ${Q2} kvar. Puissance apparente totale ?`, a: S2, u: 'kVA', s: `P = ${P1} + ${P2} = ${P} kW ; Q = ${Q1} + ${Q2} = ${Qt} kvar<br>S = √(${P}² + ${Qt}²) = <b>${fmt(S2)} kVA</b>` }; } },
 couplage: { name: 'Choisir le couplage', pole: 'P1', f() {
   const pl = pick(['230/400 V', '400/690 V']); const good = pl === '230/400 V' ? 'Étoile' : 'Triangle'; const { o, a } = sh4(good, [good === 'Étoile' ? 'Triangle' : 'Étoile', 'Impossible sur ce réseau', 'Peu importe']);
   return { t: 'mcq', q: `Moteur dont la plaque indique <b>${pl}</b>, sur un réseau <b>230/400 V</b>. Quel couplage ?`, o, a, e: `Chaque enroulement supporte la plus petite tension de la plaque (${pl.split('/')[0]} V). Entre phases, le réseau donne 400 V : ${good === 'Étoile' ? 'en étoile chaque enroulement reçoit 230 V' : 'en triangle chaque enroulement reçoit 400 V'}.` }; } },
 circuit: { name: 'Section et calibre d\'un circuit', pole: 'P2', f() {
   const c = pick([['un circuit de 7 prises 16 A', '1,5 mm² / 16 A'], ['un circuit de 11 prises 16 A', '2,5 mm² / 20 A'], ['une plaque de cuisson monophasée', '6 mm² / 32 A'], ['un lave-vaisselle', '2,5 mm² / 20 A'], ['un circuit de 6 points d\'éclairage', '1,5 mm² / 16 A'], ['un chauffe-eau', '2,5 mm² / 20 A'], ['les volets roulants', '1,5 mm² / 16 A']]);
   const { o, a } = sh4(c[1], ['1,5 mm² / 16 A', '2,5 mm² / 20 A', '6 mm² / 32 A', '1,5 mm² / 20 A', '4 mm² / 10 A'].filter(x => x !== c[1]).slice(0, 3));
   return { t: 'mcq', q: `Logement (NF C 15-100) : section et calibre pour <b>${c[0]}</b> ?`, o, a, e: `${c[0]} → <b>${c[1]}</b>. Rappel : 1,5 mm² jamais protégé au-delà de 16 A.` }; } },
 ddrtype: { name: 'Choisir le type de différentiel', pole: 'P2', f() {
   const c = pick([['la plaque de cuisson', 'Type A'], ['le lave-linge', 'Type A'], ['une pompe à chaleur à variateur', 'Type F'], ['une borne de recharge sans détection DC intégrée', 'Type B'], ['des circuits d\'éclairage', 'Type AC']]);
   const { o, a } = sh4(c[1], ['Type AC', 'Type A', 'Type F', 'Type B'].filter(x => x !== c[1]));
   return { t: 'mcq', q: `Quel type de différentiel 30 mA pour <b>${c[0]}</b> ?`, o, a, e: `${c[1]}. AC : alternatif · A : + continu pulsé · F : + fréquences mixtes (variateurs) · B : + continu lisse.` }; } },
 bilan: { name: 'Bilan de puissance', pole: 'P4', f() {
   const P = pick([6, 9, 12, 15, 18, 24]); const ku = pick([0.6, 0.7, 0.8]); const ks = pick([0.5, 0.6, 0.7]); const r = P * ku * ks;
   return { q: `Puissance installée <b>${P} kW</b>, Ku = <b>${fmt(ku)}</b>, Ks = <b>${fmt(ks)}</b>. Puissance d'utilisation ?`, a: r, u: 'kW', s: `Pu = ${P} × ${fmt(ku)} × ${fmt(ks)} = <b>${fmt(r)} kW</b>` }; } },
 irve: { name: 'Recharge d\'un véhicule', pole: 'P2', f() {
   const E = pick([40, 50, 60, 75]); const P = pick([[7.4, 'wallbox 7,4 kW'], [11, 'borne 11 kW'], [3.7, 'borne 3,7 kW'], [22, 'borne 22 kW']]); const t = E / P[0];
   return { q: `Batterie de <b>${E} kWh</b> rechargée de 0 à 100 % sur une <b>${P[1]}</b> (sans pertes). Durée en heures ?`, a: t, u: 'h', s: `t = E / P = ${E} / ${fmt(P[0], 1)} = <b>${fmt(t, 1)} h</b>` }; } },
 pv: { name: 'Production photovoltaïque', pole: 'P2', f() {
   const n = pick([6, 8, 10, 12]); const wc = pick([375, 400, 425, 450]); const prod = pick([1100, 1200, 1300]); const kwc = n * wc / 1000; const E = kwc * prod;
   return { q: `<b>${n} modules de ${wc} Wc</b>, productible <b>${prod} kWh/kWc/an</b>. Production annuelle ?`, a: E, u: 'kWh', s: `Puissance crête = ${n} × ${wc} = ${fmt(kwc, 2)} kWc<br>E = ${fmt(kwc, 2)} × ${prod} = <b>${fmt(E, 0)} kWh/an</b>` }; } },
 reseauIP: { name: 'Même réseau IP ?', pole: 'P3', f() {
   const a3 = rint(0, 3), b3 = Math.random() < 0.5 ? a3 : rint(4, 9); const same = a3 === b3; const { o, a } = sh4(same ? 'Oui, même réseau' : 'Non, réseaux différents', [same ? 'Non, réseaux différents' : 'Oui, même réseau', 'Seulement en Wi-Fi', 'Impossible à savoir']);
   return { t: 'mcq', q: `Masque /24. Le PC <b>192.168.${a3}.${rint(2, 100)}</b> et la caméra <b>192.168.${b3}.${rint(101, 250)}</b> peuvent-ils communiquer sans routeur ?`, o, a, e: `En /24, les 3 premiers octets forment la partie réseau. ${same ? 'Ils sont identiques.' : 'Le 3e octet diffère : il faut passer par une passerelle.'}` }; } },
 proba: { name: 'Arbre de probabilités', pole: 'MA', f() {
   const pA = pick([0.02, 0.05, 0.1, 0.2, 0.3]); const pB = pick([0.8, 0.9, 0.95]); const r = pA * pB;
   return { q: `Une pièce est défectueuse avec une probabilité <b>${fmt(pA)}</b>. Un défaut est détecté avec une probabilité <b>${fmt(pB)}</b>. Probabilité qu'une pièce soit défectueuse ET détectée ?`, a: r, u: '', s: `On multiplie le long du chemin : ${fmt(pA)} × ${fmt(pB)} = <b>${fmt(r, 4)}</b>` }; } },
 moyenne: { name: 'Moyenne d\'une série', pole: 'MA', f() {
   const v = [...Array(5)].map(() => rint(8, 18)); const m = v.reduce((x, y) => x + y, 0) / 5;
   return { q: `Notes : <b>${v.join(' ; ')}</b>. Moyenne ?`, a: m, u: '', s: `(${v.join(' + ')}) / 5 = <b>${fmt(m)}</b>` }; } },
 pourcent: { name: 'Pourcentages et évolutions', pole: 'MA', f() {
   const a0 = pick([40, 80, 120, 250, 500]); const t = pick([5, 10, 15, 20, 25]); const up = Math.random() < 0.5; const r = a0 * (up ? 1 + t / 100 : 1 - t / 100);
   return { q: `Un prix de <b>${a0} €</b> ${up ? 'augmente' : 'baisse'} de <b>${t} %</b>. Nouveau prix ?`, a: r, u: '€', s: `${a0} × ${fmt(up ? 1 + t / 100 : 1 - t / 100)} = <b>${fmt(r)} €</b>` }; } },
 omega: { name: 'Pulsation et valeur maximale', pole: 'MA', f() {
   if (Math.random() < 0.5) { const f = pick([50, 60, 100, 400]); const w = 2 * Math.PI * f; return { q: `Fréquence <b>${f} Hz</b>. Pulsation ω ?`, a: w, u: 'rad/s', s: `ω = 2πf = 2 × 3,1416 × ${f} = <b>${fmt(w, 1)} rad/s</b>` }; }
   const U = pick([12, 24, 48, 230, 400]); const m = U * Math.SQRT2; return { q: `Tension sinusoïdale de valeur efficace <b>${U} V</b>. Valeur maximale ?`, a: m, u: 'V', s: `Umax = U × √2 = ${U} × 1,414 = <b>${fmt(m, 1)} V</b>` }; } },
 ttc: { name: 'HT, TVA, TTC', pole: 'EG', f() {
   const ht = pick([80, 150, 420, 1250, 2300]); const tva = pick([20, 10]); const ttc = ht * (1 + tva / 100);
   if (Math.random() < 0.5) return { q: `Devis : <b>${ht} € HT</b>, TVA <b>${tva} %</b>. Montant TTC ?`, a: ttc, u: '€', s: `${ht} × ${fmt(1 + tva / 100)} = <b>${fmt(ttc)} €</b>` };
   return { q: `Facture de <b>${fmt(ttc)} € TTC</b> avec TVA à <b>${tva} %</b>. Montant HT ?`, a: ht, u: '€', s: `HT = TTC / ${fmt(1 + tva / 100)} = <b>${ht} €</b>` }; } },
 va: { name: 'Valeur ajoutée et marge', pole: 'EG', f() {
   if (Math.random() < 0.5) { const ca = pick([120, 250, 480]) * 1000; const ci = Math.round(ca * pick([0.3, 0.4, 0.55])); const va = ca - ci; return { q: `Chiffre d'affaires <b>${ca} €</b>, consommations intermédiaires <b>${ci} €</b>. Valeur ajoutée ?`, a: va, u: '€', s: `VA = ${ca} − ${ci} = <b>${va} €</b>` }; }
   const cr = pick([60, 85, 140]); const pv = cr + pick([15, 25, 40]); return { q: `Coût de revient <b>${cr} €</b>, prix de vente HT <b>${pv} €</b>. Marge unitaire ?`, a: pv - cr, u: '€', s: `Marge = ${pv} − ${cr} = <b>${pv - cr} €</b>` }; } },
});
// Rattachement des exercices générés aux chapitres
const GEN_CH = { ohm: 'c1', puissance: 'c1', assoc: 'c1', energie: 'c1', cable: 'c1', mono: 'c2', pqs: 'c2', boucherot: 'c2', tri: 'c3', couplage: 'c3', tt: 'c6', circuit: 'c8', ddrtype: 'c7', moteur: 'c10', irve: 'c11', pv: 'c11', ip: 'c12', reseauIP: 'c12', chute: 'c16', bilan: 'c16',
  proba: 'm1', moyenne: 'm1', suite: 'm2', derivee: 'm2', log: 'm3', omega: 'm4', pourcent: 'm5', son: 'pc3', batterie: 'pc2', ttc: 'e2', va: 'e2' };
// GENS existants déplacés vers la bonne matière
GENS.chute.pole = 'P4';

// ==== CAS PRATIQUES TYPE BAC ====
const N = (q, a, u, e) => ({ t: 'num', q, a, u, e });
const M = (q, o, a, e) => ({ t: 'mcq', q, o, a, e });
const CASES = [
 { id: 'k1', pole: 'P4', ep: 'E2', title: 'Maison neuve : préparer le tableau', ctx: `Tu prépares le tableau d'une maison neuve de 110 m² (230 V mono). Équipements : plaque de cuisson 7 200 W, chauffe-eau 3 000 W, lave-linge, lave-vaisselle, four, 10 prises dans le séjour sur un même circuit. Puissance installée totale estimée : 18 kW.`, steps: [
   M('Circuit des 10 prises du séjour :', ['1,5 mm² / 16 A', '2,5 mm² / 20 A', '6 mm² / 32 A', '4 mm² / 25 A'], 1, 'Plus de 8 prises → 2,5 mm² / 20 A (12 max).'),
   N('Courant absorbé par la plaque de cuisson (cos φ = 1) ?', 7200 / 230, 'A', 'I = 7 200 / 230 ≈ 31,3 A.'),
   M('Protection et section de la plaque :', ['2,5 mm² / 20 A', '6 mm² / 32 A', '1,5 mm² / 16 A', '10 mm² / 63 A'], 1, '6 mm² / 32 A, sous différentiel type A.'),
   N('Courant du chauffe-eau ?', 3000 / 230, 'A', '3 000 / 230 ≈ 13 A.'),
   N('Avec Ks = 0,6 sur les 18 kW, puissance d\'utilisation (kW) ?', 10.8, 'kW', '18 × 0,6 = 10,8 kW.'),
   M('Abonnement le plus adapté (cos φ ≈ 1) :', ['6 kVA', '9 kVA', '12 kVA', '36 kVA'], 2, '10,8 kW → 12 kVA (9 kVA serait trop juste).'),
   M('Type de différentiel pour la plaque et le lave-linge :', ['AC', 'A', 'S', 'aucun'], 1, 'Type A.'),
 ]},
 { id: 'k2', pole: 'P2', ep: 'E31', title: 'Atelier : raccorder un moteur', ctx: `Plaque signalétique : 7,5 kW · 400/690 V · 14,6 A / 8,4 A · cos φ = 0,85 · 1 455 tr/min · 50 Hz. Réseau de l'atelier : 230/400 V.`, steps: [
   M('Couplage du moteur sur ce réseau :', ['étoile', 'triangle', 'impossible', 'monophasé'], 1, '400 V = plus petite tension de la plaque → triangle.'),
   M('Courant en ligne à pleine charge :', ['8,4 A', '14,6 A', '7,5 A', '25 A'], 1, 'En triangle sur 400 V : 14,6 A.'),
   N('Puissance absorbée (W) avec I = 14,6 A ?', Math.sqrt(3) * 400 * 14.6 * 0.85, 'W', '√3 × 400 × 14,6 × 0,85 ≈ 8 598 W.'),
   N('Rendement (%) ?', 7500 / (Math.sqrt(3) * 400 * 14.6 * 0.85) * 100, '%', 'η = 7 500 / 8 598 ≈ 87 %.'),
   N('Vitesse de synchronisme (tr/min) ?', 1500, 'tr/min', 'Juste au-dessus de 1 455 → p = 2 → 1 500 tr/min.'),
   N('Glissement (%) ?', 3, '%', '(1 500 − 1 455) / 1 500 = 3 %.'),
   M('Démarrage étoile-triangle possible ?', ['oui, plaque 400/690 V et réseau 400 V', 'non, jamais', 'seulement en monophasé', 'seulement à 60 Hz'], 0, 'Démarrage en étoile (enroulements sous 230 V) puis triangle.'),
   N('Réglage du relais thermique (A) ?', 14.6, 'A', 'Sur le courant nominal : 14,6 A.'),
 ]},
 { id: 'k3', pole: 'P4', ep: 'E32', title: 'Dépannage : le différentiel saute', ctx: `Un client appelle : « Le différentiel 30 mA de la cuisine saute dès que le lave-linge chauffe l'eau. » Installation en schéma TT.`, steps: [
   M('Hypothèse la plus probable :', ['surcharge', 'défaut d\'isolement (fuite à la terre) dans le lave-linge', 'court-circuit franc', 'tension trop basse'], 1, 'Un différentiel détecte les fuites à la terre, souvent la résistance chauffante.'),
   M('Première chose à faire avant de mesurer :', ['ouvrir la machine sous tension', 'questionner le client et consigner le circuit', 'changer le différentiel', 'remettre sous tension en boucle'], 1, 'Recueil des symptômes puis consignation.'),
   M('Appareil pour vérifier la résistance chauffante :', ['pince ampèremétrique', 'contrôleur d\'isolement', 'VAT', 'luxmètre'], 1, 'Mesure d\'isolement entre la résistance et la masse.'),
   M('Tension d\'essai à utiliser :', ['50 V AC', '500 V DC', '230 V AC', '1 000 V AC'], 1, '500 V continu pour un appareil 230 V.'),
   M('La mesure donne 0,05 MΩ entre résistance et carcasse. Conclusion :', ['isolement correct', 'résistance chauffante défectueuse', 'différentiel défectueux', 'mesure impossible'], 1, 'Valeur très faible : l\'isolement est mauvais.'),
   M('Action et fin d\'intervention :', ['shunter le différentiel', 'remplacer la résistance, re-tester, expliquer au client et faire la fiche d\'intervention', 'partir', 'remplacer tout le tableau'], 1, 'Remplacement, vérification, compte rendu (C9, C7, C13).'),
 ]},
 { id: 'k4', pole: 'P2', ep: 'E31', title: 'Installer une wallbox', ctx: `Le client veut une borne monophasée 7,4 kW (32 A) dans son garage, à 25 m du tableau. Câble cuivre 6 mm² (ρ = 0,023 Ω·mm²/m). Sa voiture a une batterie de 60 kWh.`, steps: [
   N('Chute de tension (V) : ΔU = 2 × ρ × L × I / S', 2 * 0.023 * 25 * 32 / 6, 'V', '2 × 0,023 × 25 × 32 / 6 ≈ 6,13 V.'),
   N('Chute de tension en % de 230 V ?', 2 * 0.023 * 25 * 32 / 6 / 230 * 100, '%', '6,13 / 230 ≈ 2,67 %.'),
   M('La section est-elle acceptable (limite 5 %) ?', ['oui', 'non', 'seulement la nuit', 'impossible à dire'], 0, '2,67 % < 5 %.'),
   M('Qualification exigée pour poser cette borne :', ['aucune', 'qualification IRVE', 'habilitation B0 seulement', 'permis C'], 1, 'Au-delà de 3,7 kW.'),
   M('Protection différentielle adaptée :', ['type AC', 'type B ou type A + détection 6 mA DC', 'aucune', '300 mA'], 1, 'Risque de courant de fuite continu.'),
   N('Durée d\'une recharge complète (h), sans pertes ?', 60 / 7.4, 'h', '60 / 7,4 ≈ 8,1 h.'),
 ]},
 { id: 'k5', pole: 'P2', ep: 'E2', title: 'Autoconsommation photovoltaïque', ctx: `Toiture plein sud : 8 modules de 400 Wc, productible local 1 200 kWh/kWc/an. Chaque module a une tension de fonctionnement d'environ 34 V. Les 8 modules sont en série. Prix d'exercice de l'électricité achetée : 0,20 €/kWh.`, steps: [
   N('Puissance crête de l\'installation (kWc) ?', 3.2, 'kWc', '8 × 400 = 3 200 Wc.'),
   N('Production annuelle (kWh) ?', 3840, 'kWh', '3,2 × 1 200 = 3 840 kWh.'),
   N('Tension de la chaîne (V) ?', 272, 'V', '8 × 34 = 272 V continu.'),
   M('Domaine de tension de cette chaîne (DC) :', ['TBT', 'BTA', 'BTB', 'HTA'], 1, 'En DC, BTA : 120 à 750 V.'),
   N('Si 70 % de la production est autoconsommée, économie annuelle (€) ?', 3840 * 0.7 * 0.2, '€', '3 840 × 0,7 × 0,20 = 537,6 €.'),
   M('Pourquoi la consignation côté modules est-elle particulière ?', ['ils produisent tant qu\'ils sont éclairés', 'ils sont en AC', 'ils n\'ont pas de tension', 'aucune raison'], 0, 'On ne peut pas « couper » le soleil : précautions spécifiques (habilitation P).'),
 ]},
 { id: 'k6', pole: 'P3', ep: 'E31', title: 'Réseau et vidéosurveillance', ctx: `Une box (passerelle) en 192.168.1.1/24 et un switch PoE. Tu installes 3 caméras IP. La plus éloignée est à 85 m du switch.`, steps: [
   M('Le câble de 85 m en catégorie 6 est-il possible ?', ['oui, < 100 m', 'non, max 50 m', 'non, il faut de la fibre', 'oui mais seulement en Wi-Fi'], 0, 'Lien cuivre Ethernet ≤ 100 m.'),
   M('Le PoE permet :', ['d\'alimenter les caméras par le câble réseau', 'de supprimer le switch', 'd\'augmenter la portée à 500 m', 'de crypter les vidéos'], 0, 'Pas besoin de prise 230 V à côté de chaque caméra.'),
   M('Adresse correcte pour une caméra :', ['192.168.1.50', '192.168.2.50', '10.0.0.1 /8', '192.168.1.255'], 0, 'Même réseau 192.168.1.x, différente de la box et du broadcast (.255).'),
   N('Nombre maximal d\'appareils sur ce réseau /24 ?', 254, '', '2^8 − 2 = 254.'),
   M('Passerelle à configurer sur les caméras :', ['192.168.1.1', '192.168.1.255', '255.255.255.0', '8.8.8.8'], 0, 'Adresse de la box.'),
 ]},
 { id: 'k7', pole: 'MA', ep: 'E11', title: 'Maths : évolution d\'un tarif', ctx: `Le prix d'un équipement est de 1 200 € en 2026 et augmente de 4 % par an. On note u<sub>n</sub> le prix l'année 2026 + n.`, steps: [
   M('(u<sub>n</sub>) est une suite :', ['arithmétique de raison 4', 'géométrique de raison 1,04', 'géométrique de raison 0,04', 'constante'], 1, 'Multiplication par 1,04 chaque année.'),
   N('Prix en 2028 (u<sub>2</sub>) ?', 1200 * 1.04 ** 2, '€', '1 200 × 1,04² ≈ 1 297,92 €.'),
   N('Prix en 2031 (u<sub>5</sub>) ?', 1200 * 1.04 ** 5, '€', '1 200 × 1,04⁵ ≈ 1 459,98 €.'),
   N('Au bout de combien d\'années le prix double-t-il ? (log 2 / log 1,04)', Math.log10(2) / Math.log10(1.04), 'ans', '≈ 17,7 ans → dépassé la 18e année.'),
   M('La fonction x ↦ 1 200 × 1,04<sup>x</sup> est :', ['croissante', 'décroissante', 'constante', 'négative'], 0, 'q > 1.'),
 ]},
 { id: 'k8', pole: 'EG', ep: 'E33', title: 'Éco-gestion : le devis d\'un artisan', ctx: `Un électricien indépendant facture une rénovation : matériel 1 850 € HT, main-d'œuvre 18 h à 45 € HT de l'heure. TVA à 10 % (taux d'exercice).`, steps: [
   N('Main-d\'œuvre HT (€) ?', 810, '€', '18 × 45 = 810 €.'),
   N('Total HT (€) ?', 2660, '€', '1 850 + 810 = 2 660 €.'),
   N('Total TTC (€) ?', 2926, '€', '2 660 × 1,10 = 2 926 €.'),
   M('Son statut d\'indépendant signifie :', ['lien de subordination avec un employeur', 'il travaille pour son compte', 'il est fonctionnaire', 'il est apprenti'], 1, 'Pas de lien de subordination.'),
   M('Le devis signé par le client devient :', ['un contrat', 'un bulletin de paie', 'une facture', 'un CDD'], 0, 'Accord des volontés.'),
 ]},
];
