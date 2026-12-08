// ==== SUJETS E2 : dossiers techniques complets ====
const tbl = (h, rows) => `<table><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const E2S = [
 { id: 'e2a', pole: 'P4', ep: 'E2', title: 'Sujet E2 · Maison neuve de 95 m²', ctx: `<p><b>Contexte.</b> Tu prépares l'installation électrique d'une maison neuve (schéma TT, NF C 15-100 série 2024, AGCP 500 mA). Le client veut une pompe à chaleur (PAC) à variateur.</p>
  <p><b>Doc. 1 — Équipements et puissances installées</b></p>${tbl(['Poste', 'Puissance', 'Remarque'], [['Éclairage (3 circuits)', '1,2 kW', '20 points'], ['Prises 16 A', '3,5 kW', 'séjour : 9 prises sur un circuit'], ['Plaque de cuisson', '7,2 kW', 'monophasée'], ['Four', '3 kW', ''], ['Lave-linge', '2,2 kW', ''], ['Lave-vaisselle', '2 kW', ''], ['Chauffe-eau', '2,4 kW', 'heures creuses'], ['PAC', '3 kW', 'à 25 m du tableau, câble 2,5 mm²']])}
  <p><b>Doc. 2 — Extrait du CCTP.</b> Coefficient de simultanéité global retenu : Ks = 0,55. Chute de tension : ρ = 0,023 Ω·mm²/m, limite 5 % hors éclairage. Prix unitaire d'un socle de prise : 6,80 € HT. TVA du sujet : 20 %.</p>`,
  steps: [
   M('Circuit des 9 prises du séjour :', ['1,5 mm² / 16 A', '2,5 mm² / 20 A', '6 mm² / 32 A', 'deux circuits obligatoires'], 1, 'Au-delà de 8 prises : 2,5 mm² protégé en 20 A (12 prises max).'),
   N('Courant absorbé par la plaque (cos φ = 1), en A :', 7200 / 230, 'A', 'I = P / U = 7 200 / 230 ≈ 31,3 A.'),
   M('Protection et section de la plaque :', ['20 A / 2,5 mm²', '32 A / 6 mm²', '40 A / 4 mm²', '16 A / 1,5 mm²'], 1, '32 A et 6 mm², circuit spécialisé, sous différentiel type A.'),
   N('Puissance totale installée (kW) :', 24.5, 'kW', '1,2 + 3,5 + 7,2 + 3 + 2,2 + 2 + 2,4 + 3 = 24,5 kW.'),
   N('Puissance d\'utilisation avec Ks = 0,55 (kW) :', 24.5 * 0.55, 'kW', '24,5 × 0,55 ≈ 13,5 kW.'),
   M('Abonnement à conseiller au client :', ['9 kVA', '12 kVA', '15 kVA', '36 kVA'], 2, '13,5 kVA dépasse 12 kVA : on retient 15 kVA.'),
   M('Différentiel 30 mA adapté à la PAC à variateur :', ['type AC', 'type A', 'type F', 'aucun'], 2, 'NF C 15-100-1 (2024) : type F pour les appareils à variateur.'),
   N('Chute de tension du circuit PAC (en %) : I = 3 000/230, L = 25 m, S = 2,5 mm²', 2 * 0.023 * 25 * (3000 / 230) / 2.5 / 230 * 100, '%', 'ΔU = 2 × 0,023 × 25 × 13,04 / 2,5 ≈ 6,0 V → 6,0 / 230 ≈ 2,6 %.'),
   M('Cette chute de tension est-elle acceptable ?', ['oui, inférieure à 5 %', 'non, supérieure à 3 %', 'non, il faut du 1,5 mm²', 'impossible à dire'], 0, 'Limite de 5 % hors éclairage : 2,6 % est conforme.'),
   N('Prix HT de 28 socles de prise (€) :', 28 * 6.8, '€', '28 × 6,80 = 190,40 € HT.'),
   N('Devis total 4 850 € HT. Montant TTC (€) :', 5820, '€', '4 850 × 1,20 = 5 820 € TTC.'),
   M('Avant la mise en service par le distributeur, il faut :', ['la facture payée', 'l\'attestation de conformité visée par le Consuel', 'un permis de construire', 'la DICT'], 1, 'Installation neuve : attestation de conformité visée par le Consuel.'),
   M('Le client demande pourquoi un ID type F : ta réponse', ['« C\'est la norme, c\'est tout. »', '« Votre PAC a un variateur : ses fuites ne sont pas toujours vues par un différentiel classique, le type F vous protège correctement. »', '« C\'est plus cher, donc mieux. »', '« Je ne sais pas. »'], 1, 'Compétence C13 : expliquer simplement, avec la raison technique.'),
 ] },
 { id: 'e2b', pole: 'P4', ep: 'E2', title: 'Sujet E2 · Raccordement d\'une scie d\'atelier', ctx: `<p><b>Contexte.</b> Une menuiserie installe une scie à format. Tu prépares le raccordement depuis le tableau de l'atelier (réseau 230/400 V, schéma TN-S).</p>
  <p><b>Doc. 1 — Plaque signalétique du moteur</b></p>${tbl(['Grandeur', 'Valeur'], [['Puissance utile', '5,5 kW'], ['Tensions', '400 / 690 V'], ['cos φ', '0,84'], ['Rendement', '0,87'], ['Vitesse', '1 460 tr/min'], ['Fréquence', '50 Hz']])}
  <p><b>Doc. 2 — Câble.</b> Longueur 40 m, cuivre 2,5 mm², ρ = 0,023 Ω·mm²/m. En triphasé : ΔU = ρ × L × I / S (b = 1). Le client demande un démarrage qui limite l'appel de courant et un arrêt d'urgence près de la machine.</p>`,
  steps: [
   M('Couplage du moteur sur le réseau 400 V :', ['étoile', 'triangle', 'impossible', 'monophasé'], 1, 'La plus petite tension de la plaque (400 V) = tension du réseau entre phases → triangle.'),
   N('Puissance absorbée (W) :', 5500 / 0.87, 'W', 'Pa = Pu / η = 5 500 / 0,87 ≈ 6 322 W.'),
   N('Courant en ligne (A) :', 5500 / 0.87 / (Math.sqrt(3) * 400 * 0.84), 'A', 'I = Pa / (√3 × U × cos φ) = 6 322 / (1,732 × 400 × 0,84) ≈ 10,9 A.'),
   N('Vitesse de synchronisme (tr/min) :', 1500, 'tr/min', '1 460 tr/min → p = 2 → 1 500 tr/min.'),
   N('Glissement (%) :', 40 / 1500 * 100, '%', '(1 500 − 1 460) / 1 500 ≈ 2,7 %.'),
   M('Démarrage limitant l\'appel de courant compatible avec ce moteur :', ['étoile-triangle', 'direct uniquement', 'résistances rotoriques', 'aucun'], 0, 'Moteur 400/690 V sur réseau 400 V : démarrage en étoile possible, puis triangle.'),
   N('Chute de tension (V) avec I ≈ 10,9 A :', 0.023 * 40 * (5500 / 0.87 / (Math.sqrt(3) * 400 * 0.84)) / 2.5, 'V', 'ΔU = 0,023 × 40 × 10,9 / 2,5 ≈ 4,0 V (≈ 1 % de 400 V) : conforme.'),
   M('Réglage du relais thermique :', ['30 mA', 'environ 10,9 A (courant nominal)', '5 × In', '400 V'], 1, 'On le règle sur le courant nominal du moteur.'),
   M('L\'arrêt d\'urgence se câble :', ['en parallèle des boutons marche', 'en série dans le circuit de commande, contact NF à accrochage', 'sur le neutre', 'dans le circuit de puissance seulement'], 1, 'Contact NF à accrochage en tête de la chaîne de sécurité.'),
   M('Habilitation pour réaliser ce raccordement dans le tableau :', ['B0', 'BS', 'B1V / B2V selon le rôle, après consignation (ou BR en intervention)', 'H0'], 2, 'Travaux électriques BT : B1(V) exécutant, B2(V) chargé de travaux ; consignation par un BC.'),
   M('Information à donner au client à la livraison :', ['aucune', 'le fonctionnement des commandes, l\'arrêt d\'urgence et le réarmement du relais thermique', 'le prix du cuivre', 'son numéro de compteur'], 1, 'Compétence C13 : expliquer l\'usage et la sécurité.'),
 ] },
 { id: 'e2c', pole: 'P4', ep: 'E2', title: 'Sujet E2 · Rénovation : borne de recharge et photovoltaïque', ctx: `<p><b>Contexte.</b> Un client fait installer une borne de recharge et 10 panneaux photovoltaïques en autoconsommation avec vente du surplus.</p>
  <p><b>Doc. 1 — Borne.</b> Monophasée 7,4 kW (32 A), à 30 m du tableau. Câble cuivre 10 mm², ρ = 0,023. La borne n'intègre pas de détection de courant continu.</p>
  <p><b>Doc. 2 — Photovoltaïque.</b> 10 modules de 410 Wc. Productible local : 1 250 kWh/kWc/an. Part autoconsommée estimée : 60 %. Prix d'exercice de l'électricité achetée : 0,20 €/kWh.</p>
  <p><b>Doc. 3 — Planning.</b> 3 jours : J1 tirage des câbles, J2 pose des panneaux et de l'onduleur, J3 raccordements, essais, mise en service.</p>`,
  steps: [
   N('Chute de tension du circuit de la borne (V) :', 2 * 0.023 * 30 * 32 / 10, 'V', 'ΔU = 2 × 0,023 × 30 × 32 / 10 ≈ 4,4 V.'),
   N('En pourcentage de 230 V :', 2 * 0.023 * 30 * 32 / 10 / 230 * 100, '%', '4,4 / 230 ≈ 1,9 % : conforme.'),
   M('Différentiel pour cette borne :', ['type AC', 'type B (pas de détection DC intégrée)', 'pas de différentiel', 'type A seul'], 1, 'Sans détection 6 mA DC intégrée, il faut un type B.'),
   M('Condition réglementaire pour l\'installateur (borne > 3,7 kW) :', ['aucune', 'qualification IRVE', 'permis C', 'habilitation H2'], 1, 'Qualification IRVE obligatoire au-delà de 3,7 kW.'),
   N('Puissance crête du champ PV (kWc) :', 4.1, 'kWc', '10 × 410 = 4 100 Wc.'),
   N('Production annuelle estimée (kWh) :', 4.1 * 1250, 'kWh', '4,1 × 1 250 = 5 125 kWh/an.'),
   N('Économie annuelle grâce à l\'autoconsommation (€) :', 4.1 * 1250 * 0.6 * 0.2, '€', '5 125 × 0,60 × 0,20 ≈ 615 €.'),
   M('Risque spécifique au photovoltaïque pendant la pose :', ['aucun, le DC est sans danger', 'les modules produisent du courant continu dès qu\'ils sont éclairés', 'le PV fonctionne seulement la nuit', 'le risque est seulement mécanique'], 1, 'Pas de coupure possible côté modules : arc DC, habilitation BP.'),
   M('Le délestage de la borne sert à :', ['charger plus vite', 'éviter de dépasser la puissance souscrite', 'vendre l\'électricité', 'tester le différentiel'], 1, 'La borne réduit sa puissance quand la maison consomme beaucoup.'),
   M('Outil adapté pour présenter le planning au client :', ['un diagramme de Gantt', 'un schéma développé', 'un Grafcet', 'une facture'], 0, 'Tâches dans le temps, simple à lire.'),
 ] },
];
E2S.forEach(e => CASES.push(e));
