const WLEVELS = [
 { id: 'w1', dom: 'Habitat', title: 'Simple allumage', diff: 1, h: 330, goal: 'Commander une lampe depuis un interrupteur.',
   mat: 'Alimentation 230 V, interrupteur S1, point lumineux E1.',
   hints: ['La phase (L) arrive sur l\'interrupteur : c\'est lui qui la coupe.', 'Le retour lampe va de l\'interrupteur à la borne L du DCL.', 'Le neutre va directement de l\'alimentation au DCL, la terre en vert-jaune aussi.'],
   comps: [C('P', 'src1', 95, 10), C('S1', 'sw', 40, 120), C('E1', 'lamp', 220, 230)],
   sol: [W('P.L', 'S1.1', 'marron'), W('S1.2', 'E1.L', 'orange'), W('P.N', 'E1.N', 'bleu'), W('P.PE', 'E1.PE', 'vj')],
   check(t, E) { E('Au repos, la lampe est éteinte', !t.lamp('E1')); E('Lampe éteinte = plus de phase au DCL (l\'interrupteur coupe la phase)', !t.phaseAt('E1'));
     t.set('S1', 'on', true); E('Interrupteur fermé : la lampe s\'allume', t.lamp('E1')); t.set('S1', 'on', false); E('Interrupteur ouvert : la lampe s\'éteint', !t.lamp('E1')); } },
 { id: 'w2', dom: 'Habitat', title: 'Deux prises de courant', diff: 1, h: 300, goal: 'Alimenter deux prises 2P+T en parallèle (repiquage de la 1re vers la 2e).',
   mat: 'Alimentation 230 V, prises X1 et X2.',
   hints: ['Chaque prise reçoit L, N et PE.', 'Tu peux repiquer de X1 vers X2 : 2 fils maximum sous une même borne.', 'Couleurs : phase marron/noir/rouge, neutre bleu, terre vert-jaune.'],
   comps: [C('P', 'src1', 95, 10), C('X1', 'socket', 30, 190), C('X2', 'socket', 230, 190)],
   sol: [W('P.L', 'X1.L', 'marron'), W('X1.L', 'X2.L', 'marron'), W('P.N', 'X1.N', 'bleu'), W('X1.N', 'X2.N', 'bleu'), W('P.PE', 'X1.PE', 'vj'), W('X1.PE', 'X2.PE', 'vj')],
   check(t, E) { E('X1 est alimentée en 230 V', t.lamp('X1')); E('X2 est alimentée en 230 V', t.lamp('X2')); } },
 { id: 'w3', dom: 'Habitat', title: 'Double allumage', diff: 1, h: 340, goal: 'Commander deux points lumineux séparément depuis un interrupteur double.',
   mat: 'Alimentation, interrupteur double S1 (commun L, sorties 1 et 2), lampes E1 et E2.',
   hints: ['La phase arrive sur la borne commune L de l\'interrupteur double.', 'Sortie 1 → E1, sortie 2 → E2 (deux retours lampe).', 'Neutre et terre : repique de E1 vers E2.'],
   comps: [C('P', 'src1', 95, 10), C('S1', 'sw2', 30, 120), C('E1', 'lamp', 150, 250), C('E2', 'lamp', 260, 250)],
   sol: [W('P.L', 'S1.L', 'marron'), W('S1.1', 'E1.L', 'orange'), W('S1.2', 'E2.L', 'violet'), W('P.N', 'E1.N', 'bleu'), W('E1.N', 'E2.N', 'bleu'), W('P.PE', 'E1.PE', 'vj'), W('E1.PE', 'E2.PE', 'vj')],
   check(t, E) { E('Au repos, tout est éteint', !t.lamp('E1') && !t.lamp('E2'));
     t.set('S1', 'a', true); E('Touche 1 : E1 s\'allume seule', t.lamp('E1') && !t.lamp('E2')); t.set('S1', 'a', false); t.set('S1', 'b', true); E('Touche 2 : E2 s\'allume seule', t.lamp('E2') && !t.lamp('E1'));
     t.set('S1', 'a', true); E('Les deux touches : les deux lampes', t.lamp('E1') && t.lamp('E2')); t.set('S1', 'a', false); t.set('S1', 'b', false); E('Lampes éteintes = plus de phase aux DCL', !t.phaseAt('E1') && !t.phaseAt('E2')); } },
 { id: 'w4', dom: 'Habitat', title: 'Va-et-vient', diff: 2, h: 420, goal: 'Commander une lampe depuis deux endroits (couloir, escalier).',
   mat: 'Alimentation, deux interrupteurs va-et-vient S1 et S2 (commun L, bornes 1 et 2), lampe E1.',
   hints: ['La phase arrive sur le commun (L) de S1.', 'Les bornes 1 et 2 de S1 sont reliées aux bornes 1 et 2 de S2 : ce sont les deux « navettes ».', 'Le commun de S2 part vers la lampe (retour lampe).'],
   comps: [C('P', 'src1', 95, 10), C('S1', 'vv', 25, 120), C('S2', 'vv', 150, 230), C('E1', 'lamp', 250, 330)],
   sol: [W('P.L', 'S1.L', 'marron'), W('S1.1', 'S2.1', 'noir'), W('S1.2', 'S2.2', 'noir'), W('S2.L', 'E1.L', 'orange'), W('P.N', 'E1.N', 'bleu'), W('P.PE', 'E1.PE', 'vj')],
   check(t, E) { const st = {}; for (const a of [0, 1]) for (const b of [0, 1]) { t.set('S1', 'pos', a); t.set('S2', 'pos', b); st[a + '' + b] = t.lamp('E1'); }
     E('La lampe s\'allume dans au moins une position', Object.values(st).some(Boolean));
     E('S1 change l\'état de la lampe dans toutes les positions de S2', st['00'] !== st['10'] && st['01'] !== st['11']);
     E('S2 change l\'état de la lampe dans toutes les positions de S1', st['00'] !== st['01'] && st['10'] !== st['11']);
     let ok = true; for (const a of [0, 1]) for (const b of [0, 1]) { t.set('S1', 'pos', a); t.set('S2', 'pos', b); if (!t.lamp('E1') && t.phaseAt('E1')) ok = false; } E('Lampe éteinte = plus de phase au DCL', ok); } },
 { id: 'w5', dom: 'Habitat', title: 'Télérupteur', diff: 2, h: 390, goal: 'Commander une lampe depuis 3 boutons-poussoirs avec un télérupteur.',
   mat: 'Alimentation, boutons-poussoirs S1, S2, S3, télérupteur KL (bobine A1-A2, contact 1-2), lampe E1.',
   hints: ['Circuit de commande : phase → BP en parallèle → bobine A1 ; A2 → neutre.', 'Mets les BP en parallèle en repiquant leurs bornes 13 entre elles, et leurs bornes 14 entre elles.', 'Circuit de puissance : phase → contact 1, contact 2 → lampe.'],
   comps: [C('P', 'src1', 95, 10), C('S1', 'bp', 20, 120), C('S2', 'bp', 90, 120), C('S3', 'bp', 160, 120), C('KL', 'tr', 250, 120), C('E1', 'lamp', 240, 290)],
   sol: [W('P.L', 'S1.13', 'marron'), W('S1.13', 'S2.13', 'marron'), W('S2.13', 'S3.13', 'marron'), W('S1.14', 'S2.14', 'noir'), W('S2.14', 'S3.14', 'noir'), W('S3.14', 'KL.A1', 'noir'), W('KL.A2', 'P.N', 'bleu'), W('P.L', 'KL.1', 'marron'), W('KL.2', 'E1.L', 'orange'), W('P.N', 'E1.N', 'bleu'), W('P.PE', 'E1.PE', 'vj')],
   check(t, E) { E('Au repos, la lampe est éteinte', !t.lamp('E1'));
     t.pulse('S1'); E('Impulsion sur S1 : la lampe s\'allume', t.lamp('E1')); t.pulse('S2'); E('Impulsion sur S2 : la lampe s\'éteint', !t.lamp('E1'));
     E('Lampe éteinte = plus de phase au DCL', !t.phaseAt('E1')); t.pulse('S3'); E('Impulsion sur S3 : la lampe s\'allume', t.lamp('E1')); t.pulse('S1'); E('Nouvelle impulsion : elle s\'éteint', !t.lamp('E1')); } },
 { id: 'w6', dom: 'Habitat', title: 'Minuterie d\'escalier', diff: 2, h: 390, goal: 'Allumer l\'escalier pendant une durée limitée depuis deux boutons-poussoirs.',
   mat: 'Alimentation, BP S1 et S2, minuterie KA (bobine A1-A2, contact 1-2 temporisé), lampe E1.',
   hints: ['Même principe que le télérupteur : BP en parallèle sur la bobine A1-A2.', 'La lampe est alimentée par le contact 1-2 de la minuterie.', 'En mode test, la lampe s\'éteint seule au bout de quelques secondes.'],
   comps: [C('P', 'src1', 95, 10), C('S1', 'bp', 30, 120), C('S2', 'bp', 110, 120), C('KA', 'min', 240, 120), C('E1', 'lamp', 240, 290)],
   sol: [W('P.L', 'S1.13', 'marron'), W('S1.13', 'S2.13', 'marron'), W('S1.14', 'S2.14', 'noir'), W('S2.14', 'KA.A1', 'noir'), W('KA.A2', 'P.N', 'bleu'), W('P.L', 'KA.1', 'marron'), W('KA.2', 'E1.L', 'orange'), W('P.N', 'E1.N', 'bleu'), W('P.PE', 'E1.PE', 'vj')],
   check(t, E) { E('Au repos, la lampe est éteinte', !t.lamp('E1')); t.pulse('S1'); E('Appui sur S1 : la lampe s\'allume', t.lamp('E1')); t.wait(); E('Après la temporisation, elle s\'éteint seule', !t.lamp('E1'));
     t.pulse('S2'); E('Appui sur S2 : la lampe s\'allume', t.lamp('E1')); t.wait(); E('Puis s\'éteint seule', !t.lamp('E1')); E('Lampe éteinte = plus de phase au DCL', !t.phaseAt('E1')); } },
 { id: 'w7', dom: 'Habitat', title: 'Tableau : différentiel et disjoncteurs', diff: 2, h: 600, goal: 'Câbler un interrupteur différentiel 30 mA qui alimente un disjoncteur 16 A (éclairage) et un disjoncteur 20 A (prise).',
   mat: 'Alimentation, ID 30 mA, Q1 (16 A, éclairage), Q2 (20 A, prise), interrupteur S1, lampe E1, prise X1.',
   hints: ['Phase et neutre entrent par le haut de l\'ID (bornes 1 et N).', 'Sorties de l\'ID (2 et N\') → entrées des deux disjoncteurs (repiquage : 2 fils max par borne).', 'Q1 → interrupteur → lampe ; Q2 → prise. Le neutre de chaque circuit part de son propre disjoncteur.'],
   comps: [C('P', 'src1', 95, 10), C('ID', 'id', 140, 90), C('Q1', 'dj', 40, 230, { label: 'Q1 16 A' }), C('Q2', 'dj', 240, 230, { label: 'Q2 20 A' }), C('S1', 'sw', 45, 370), C('E1', 'lamp', 30, 500), C('X1', 'socket', 240, 410)],
   sol: [W('P.L', 'ID.1', 'marron'), W('P.N', 'ID.N', 'bleu'), W('ID.2', 'Q1.1', 'marron'), W('ID.2', 'Q2.1', 'marron'), W("ID.N'", 'Q1.N', 'bleu'), W("ID.N'", 'Q2.N', 'bleu'), W('Q1.2', 'S1.1', 'marron'), W('S1.2', 'E1.L', 'orange'), W("Q1.N'", 'E1.N', 'bleu'), W('Q2.2', 'X1.L', 'marron'), W("Q2.N'", 'X1.N', 'bleu'), W('P.PE', 'E1.PE', 'vj'), W('P.PE', 'X1.PE', 'vj')],
   check(t, E) { E('Prise X1 alimentée', t.lamp('X1')); t.set('S1', 'on', true); E('S1 fermé : la lampe s\'allume', t.lamp('E1')); t.set('S1', 'on', false); E('S1 ouvert : lampe éteinte et sans phase', !t.lamp('E1') && !t.phaseAt('E1')); t.set('S1', 'on', true);
     t.set('Q1', 'on', false); E('Q1 ouvert : circuit éclairage coupé (phase ET neutre)', t.dead('E1')); E('Q1 ouvert : la prise reste alimentée', t.lamp('X1')); t.set('Q1', 'on', true);
     t.set('Q2', 'on', false); E('Q2 ouvert : prise coupée (phase et neutre), éclairage toujours OK', t.dead('X1') && t.lamp('E1')); t.set('Q2', 'on', true);
     t.set('ID', 'on', false); E('ID ouvert : tout est coupé', t.dead('E1') && t.dead('X1')); t.set('ID', 'on', true); } },
 { id: 'w8', dom: 'Industrie', title: 'Contacteur et auto-maintien', diff: 3, h: 450, goal: 'Commande marche/arrêt d\'un contacteur avec auto-maintien. Le voyant H1 s\'allume quand KM est enclenché.',
   mat: 'Alimentation, fusible FU, BP arrêt S1 (NF 11-12), BP marche S2 (NO 13-14), contacteur KM, voyant H1.',
   hints: ['Commande : phase → FU → S1 (NF) → S2 (NO) → bobine A1. A2 → neutre.', 'Auto-maintien : le contact 13-14 de KM se câble en parallèle de S2.', 'Le voyant est alimenté par un contact de puissance de KM (1 → 2).'],
   comps: [C('P', 'src1', 95, 10), C('FU', 'fu', 40, 100), C('S1', 'bpnf', 30, 200), C('S2', 'bp', 30, 310), C('KM', 'km', 130, 210), C('H1', 'voyant', 280, 350, { col: '#3ccf8e' })],
   sol: [W('P.L', 'FU.1', 'marron'), W('FU.2', 'S1.11', 'rouge'), W('S1.12', 'S2.13', 'rouge'), W('S2.13', 'KM.13', 'rouge'), W('S2.14', 'KM.14', 'rouge'), W('KM.14', 'KM.A1', 'rouge'), W('KM.A2', 'P.N', 'bleu'), W('FU.2', 'KM.1', 'rouge'), W('KM.2', 'H1.X1', 'rouge'), W('H1.X2', 'P.N', 'bleu')],
   check(t, E) { E('Au repos, KM est relâché', !t.on('KM') && !t.lamp('H1')); t.press('S2'); E('Appui sur marche : KM s\'enclenche, H1 s\'allume', t.on('KM') && t.lamp('H1'));
     t.release('S2'); E('Marche relâché : KM reste enclenché (auto-maintien)', t.on('KM')); t.press('S1'); E('Appui sur arrêt : KM retombe', !t.on('KM') && !t.lamp('H1')); t.release('S1'); E('Arrêt relâché : KM ne redémarre pas seul', !t.on('KM'));
     t.pulse('S2'); E('Nouveau démarrage possible', t.on('KM')); t.pulse('S1'); E('Nouvel arrêt', !t.on('KM')); } },
 { id: 'w9', dom: 'Industrie', title: 'Démarrage direct d\'un moteur', diff: 3, h: 640, goal: 'Puissance et commande d\'un moteur triphasé : sectionneur, contacteur, relais thermique, marche/arrêt avec auto-maintien.',
   mat: 'Réseau 230/400 V, sectionneur Q, fusible de commande FU, contacteur KM, relais thermique F, moteur M, BP arrêt S1, BP marche S2.',
   hints: ['Puissance : L1-L2-L3 → Q → KM (1-3-5 / 2-4-6) → F (1-3-5 / 2-4-6) → U1-V1-W1. Moteur à la terre.', 'Commande prise après Q (sur L1) → FU → contact 95-96 du relais thermique → S1 → S2 // KM 13-14 → A1. A2 → neutre.', 'Le contact NF 95-96 coupe la commande si le moteur est en surcharge.'],
   comps: [C('P', 'src3', 15, 10), C('Q', 'q3', 20, 100), C('FU', 'fu', 290, 100), C('KM', 'km', 10, 230), C('F', 'rt', 10, 380), C('M', 'motor', 20, 520), C('S1', 'bpnf', 250, 230), C('S2', 'bp', 250, 360)],
   sol: [W('P.L1', 'Q.1', 'marron'), W('P.L2', 'Q.3', 'noir'), W('P.L3', 'Q.5', 'gris'), W('Q.2', 'KM.1', 'marron'), W('Q.4', 'KM.3', 'noir'), W('Q.6', 'KM.5', 'gris'), W('KM.2', 'F.1', 'marron'), W('KM.4', 'F.3', 'noir'), W('KM.6', 'F.5', 'gris'), W('F.2', 'M.U1', 'marron'), W('F.4', 'M.V1', 'noir'), W('F.6', 'M.W1', 'gris'), W('P.PE', 'M.PE', 'vj'),
     W('Q.2', 'FU.1', 'rouge'), W('FU.2', 'F.95', 'rouge'), W('F.96', 'S1.11', 'rouge'), W('S1.12', 'S2.13', 'rouge'), W('S2.13', 'KM.13', 'rouge'), W('S2.14', 'KM.14', 'rouge'), W('KM.14', 'KM.A1', 'rouge'), W('KM.A2', 'P.N', 'bleu')],
   check(t, E) { E('Au repos, le moteur est arrêté', t.motor('M') === 'off'); t.pulse('S2'); const d = t.motor('M'); E('Marche : le moteur tourne sur ses 3 phases', d === 'fwd' || d === 'rev'); E('Marche relâché : il continue (auto-maintien)', t.motor('M') === d && d !== 'off');
     t.pulse('S1'); E('Arrêt : le moteur s\'arrête', t.motor('M') === 'off'); t.pulse('S2'); t.set('F', 'trip', true); E('Surcharge (relais thermique) : le moteur s\'arrête', t.motor('M') === 'off'); t.set('F', 'trip', false); E('Après réarmement, pas de redémarrage seul', t.motor('M') === 'off');
     t.pulse('S2'); t.set('Q', 'on', false); E('Sectionneur ouvert : tout est hors tension', t.motor('M') === 'off' && !t.on('KM')); t.set('Q', 'on', true); } },
 { id: 'w10', dom: 'Industrie', title: 'Voyants de marche et de défaut', diff: 3, h: 640, goal: 'Reprendre le démarrage direct et ajouter H1 (marche, vert) et H2 (défaut thermique, rouge).',
   mat: 'Même matériel que le démarrage direct + voyants H1 et H2.',
   hints: ['H1 est alimenté par le contact NO 33-34 de KM.', 'H2 est alimenté par le contact NO 97-98 du relais thermique : relie 95 et 97 pour leur donner la même phase.', 'Attention : 2 fils maximum par borne. Repique le neutre d\'un voyant à l\'autre.'],
   comps: [C('P', 'src3', 15, 10), C('Q', 'q3', 20, 100), C('FU', 'fu', 290, 100), C('KM', 'km', 10, 230), C('F', 'rt', 10, 380), C('M', 'motor', 20, 520), C('S1', 'bpnf', 250, 230), C('S2', 'bp', 250, 360), C('H1', 'voyant', 200, 520, { col: '#3ccf8e' }), C('H2', 'voyant', 280, 520, { col: '#ff6b6b' })],
   sol: [W('P.L1', 'Q.1', 'marron'), W('P.L2', 'Q.3', 'noir'), W('P.L3', 'Q.5', 'gris'), W('Q.2', 'KM.1', 'marron'), W('Q.4', 'KM.3', 'noir'), W('Q.6', 'KM.5', 'gris'), W('KM.2', 'F.1', 'marron'), W('KM.4', 'F.3', 'noir'), W('KM.6', 'F.5', 'gris'), W('F.2', 'M.U1', 'marron'), W('F.4', 'M.V1', 'noir'), W('F.6', 'M.W1', 'gris'), W('P.PE', 'M.PE', 'vj'),
     W('Q.2', 'FU.1', 'rouge'), W('FU.2', 'F.95', 'rouge'), W('F.96', 'S1.11', 'rouge'), W('S1.12', 'S2.13', 'rouge'), W('S2.13', 'KM.13', 'rouge'), W('S2.14', 'KM.14', 'rouge'), W('KM.14', 'KM.A1', 'rouge'), W('KM.A2', 'P.N', 'bleu'),
     W('FU.2', 'KM.33', 'rouge'), W('KM.34', 'H1.X1', 'rouge'), W('H1.X2', 'KM.A2', 'bleu'), W('F.95', 'F.97', 'rouge'), W('F.98', 'H2.X1', 'rouge'), W('H2.X2', 'H1.X2', 'bleu')],
   check(t, E) { E('Au repos : moteur arrêté, voyants éteints', t.motor('M') === 'off' && !t.lamp('H1') && !t.lamp('H2')); t.pulse('S2'); E('En marche : moteur + H1 allumé', t.motor('M') !== 'off' && t.motor('M') !== 'fault' && t.lamp('H1')); E('En marche : H2 éteint', !t.lamp('H2'));
     t.pulse('S1'); E('Arrêt : moteur et H1 éteints', t.motor('M') === 'off' && !t.lamp('H1')); t.pulse('S2'); t.set('F', 'trip', true); E('Défaut thermique : moteur arrêté, H2 allumé, H1 éteint', t.motor('M') === 'off' && t.lamp('H2') && !t.lamp('H1')); t.set('F', 'trip', false); E('Réarmement : H2 s\'éteint', !t.lamp('H2')); } },
 { id: 'w11', dom: 'Industrie', title: 'Inversion du sens de marche', diff: 3, h: 700, goal: 'Deux sens de rotation (KM1 avant, KM2 arrière) avec verrouillage électrique : impossible d\'enclencher KM2 quand KM1 est enclenché, et inversement.',
   mat: 'Réseau 230/400 V, Q, FU, KM1, KM2, relais thermique F, moteur M, S1 arrêt, S2 avant, S3 arrière.',
   hints: ['Puissance : KM1 reprend L1-L2-L3 dans l\'ordre ; KM2 permute deux phases (ex. L1 et L3). Les sorties de KM1 et KM2 se rejoignent sur F.', 'Commande : … → S1 → S2 // KM1 13-14 → contact NF 21-22 de KM2 → bobine KM1. Même chose pour KM2 avec le NF de KM1.', 'Repique le point commun après S1 de borne en borne : S2.13 → KM1.13 → S3.13 → KM2.13.'],
   comps: [C('P', 'src3', 15, 10), C('Q', 'q3', 20, 90), C('FU', 'fu', 290, 90), C('KM1', 'km', 10, 210), C('KM2', 'km', 10, 340), C('F', 'rt', 10, 470), C('M', 'motor', 20, 590), C('S1', 'bpnf', 250, 200), C('S2', 'bp', 225, 300), C('S3', 'bp', 295, 300)],
   sol: [W('P.L1', 'Q.1', 'marron'), W('P.L2', 'Q.3', 'noir'), W('P.L3', 'Q.5', 'gris'), W('Q.2', 'KM1.1', 'marron'), W('Q.4', 'KM1.3', 'noir'), W('Q.6', 'KM1.5', 'gris'), W('Q.2', 'KM2.5', 'marron'), W('Q.4', 'KM2.3', 'noir'), W('Q.6', 'KM2.1', 'gris'),
     W('KM1.2', 'F.1', 'marron'), W('KM1.4', 'F.3', 'noir'), W('KM1.6', 'F.5', 'gris'), W('KM2.2', 'F.1', 'gris'), W('KM2.4', 'F.3', 'noir'), W('KM2.6', 'F.5', 'marron'), W('F.2', 'M.U1', 'marron'), W('F.4', 'M.V1', 'noir'), W('F.6', 'M.W1', 'gris'), W('P.PE', 'M.PE', 'vj'),
     W('KM1.1', 'FU.1', 'rouge'), W('FU.2', 'F.95', 'rouge'), W('F.96', 'S1.11', 'rouge'), W('S1.12', 'S2.13', 'rouge'), W('S2.13', 'KM1.13', 'rouge'), W('KM1.13', 'S3.13', 'rouge'), W('S3.13', 'KM2.13', 'rouge'),
     W('S2.14', 'KM1.14', 'rouge'), W('KM1.14', 'KM2.21', 'rouge'), W('KM2.22', 'KM1.A1', 'rouge'), W('KM1.A2', 'P.N', 'bleu'), W('S3.14', 'KM2.14', 'rouge'), W('KM2.14', 'KM1.21', 'rouge'), W('KM1.22', 'KM2.A1', 'rouge'), W('KM2.A2', 'KM1.A2', 'bleu')],
   check(t, E) { E('Au repos, moteur arrêté', t.motor('M') === 'off'); t.pulse('S2'); const d1 = t.motor('M'); E('Avant (S2) : le moteur tourne', d1 === 'fwd' || d1 === 'rev');
     t.pulse('S3'); E('Appui sur arrière pendant la marche avant : rien ne change (verrouillage)', t.motor('M') === d1 && !t.on('KM2')); t.pulse('S1'); E('Arrêt', t.motor('M') === 'off');
     t.pulse('S3'); const d2 = t.motor('M'); E('Arrière (S3) : le moteur tourne', d2 === 'fwd' || d2 === 'rev'); E('Le sens arrière est inverse du sens avant', d1 !== d2 && d1 !== 'off' && d2 !== 'off');
     t.pulse('S2'); E('Appui sur avant pendant la marche arrière : rien ne change', t.motor('M') === d2 && !t.on('KM1')); t.set('F', 'trip', true); E('Défaut thermique : arrêt', t.motor('M') === 'off'); t.set('F', 'trip', false); } },
];
