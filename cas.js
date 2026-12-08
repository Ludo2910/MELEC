const addTest = (mode, note, pole) => S.tests.push({ date: new Date().toLocaleDateString('fr-FR') + ' ' + new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }), mode, note: Math.round(note * 10) / 10, pole });
// ==== 1 · CAS CONCRETS : missions client à choix + journée de chantier ====
// nœud : { t: texte, who?: 'client'|'moi'|'info', svg?, ch: [{ t, to, p (points, négatif = pénalité), fb (conséquence), min? }] } — nœud de fin : { end: 'ok'|'moyen'|'ko', t, ret: [à retenir] }
const MCASES = [
{ id: 'volet', ic: '🪟', dom: 'Volets roulants', title: 'Le volet du salon ne répond plus', client: 'Mme Bernard', diff: 1,
 intro: 'Mme Bernard appelle l\'entreprise. Sa maison a des volets roulants motorisés, commandés par des boutons muraux et une appli.',
 n: {
  start: { who: 'client', t: '« Bonjour ! Le volet du salon ne veut plus rien savoir. Il ne bouge plus du tout. Vous pouvez venir le changer ? »', ch: [
   { t: 'Je pose d\'abord des questions pour comprendre', to: 'q1', p: 0, fb: 'Bon réflexe : un bon diagnostic commence toujours par écouter le client.' },
   { t: 'J\'arrive avec un moteur neuf pour le remplacer', to: 'q1', p: -6, fb: 'Trop rapide : tu risques de remplacer un moteur qui n\'a rien. Le client paierait pour rien. On revient en arrière et on questionne.' },
   { t: 'Je lui dis de couper et remettre le disjoncteur', to: 'q1', p: -2, fb: 'Ça peut parfois aider, mais sans comprendre la cause, on risque de revenir pour rien. Questionnons d\'abord.' }] },
  q1: { who: 'moi', t: 'Que demandes-tu en premier ?', ch: [
   { t: '« Les autres volets fonctionnent-ils ? Que s\'est-il passé juste avant ? »', to: 'r1', p: 0, fb: 'Excellent : on sait si le problème est général (alimentation, box) ou local (ce volet).' },
   { t: '« Quelle est la marque du moteur ? »', to: 'r1', p: -1, fb: 'Utile plus tard, mais ça ne dit rien sur la panne. Mme Bernard ajoute quand même des détails.' }] },
  r1: { who: 'client', t: '« Les autres volets marchent très bien. Cet après-midi, mes petits-enfants se sont amusés à monter et descendre le volet du salon pendant un bon moment… Il fait très chaud aujourd\'hui, le coffre est en plein soleil. Depuis, plus rien. »', svg: 'heat', ch: [
   { t: 'Hypothèse : le moteur est en protection thermique', to: 'h1', p: 0, fb: 'Bien vu ! Les moteurs de volet sont prévus pour fonctionner par petites périodes (environ 4 minutes en continu). Trop de manœuvres + chaleur = le moteur se coupe pour se protéger.' },
   { t: 'Hypothèse : le moteur est grillé', to: 'h1', p: -4, fb: 'Possible mais peu probable : tout s\'est arrêté juste après une utilisation intensive. Regarde les indices donnés par le client.' },
   { t: 'Hypothèse : la box domotique est en panne', to: 'h1', p: -3, fb: 'Non : les autres volets fonctionnent, donc la box et le réseau marchent.' }] },
  h1: { who: 'moi', t: 'Que proposes-tu à Mme Bernard ?', ch: [
   { t: '« Laissez-le refroidir 20 à 30 minutes sans y toucher, puis réessayez. Rappelez-moi si ça ne repart pas. »', to: 'h2', p: 0, fb: 'Parfait : ça ne coûte rien et ça confirme l\'hypothèse. Le moteur se réarme tout seul en refroidissant.' },
   { t: '« Je passe demain le démonter. »', to: 'h2', p: -3, fb: 'Déplacement probablement inutile. Mme Bernard préfère essayer d\'abord d\'attendre.' }] },
  h2: { who: 'client', t: '(30 minutes plus tard) « Ça remarche ! Mais qu\'est-ce qui s\'est passé ? Il est fragile, ce moteur ? »', ch: [
   { t: 'J\'explique la protection thermique et je conseille d\'éviter les manœuvres en rafale', to: 'fin_ok', p: 0, fb: 'Le client comprend, il est rassuré et il fera attention. Tu as gagné sa confiance.' },
   { t: '« Oui, il faudrait le remplacer par un modèle plus costaud »', to: 'fin_ko', p: -6, fb: 'Faux et malhonnête : le moteur fonctionne normalement. On ne vend pas un remplacement inutile.' },
   { t: '« Je ne sais pas, l\'essentiel c\'est que ça marche »', to: 'fin_moy', p: -2, fb: 'Le client reste inquiet et risque de recommencer. Expliquer fait partie du métier.' }] },
  fin_ok: { end: 'ok', t: 'Panne résolue sans déplacement, client rassuré.', ret: ['Un moteur de volet est prévu pour un usage intermittent (quelques minutes en continu).', 'Après trop de manœuvres, surtout quand il fait chaud, il se met en protection thermique et repart seul après refroidissement (environ 20 minutes).', 'Toujours chercher ce qui s\'est passé juste avant la panne.'] },
  fin_moy: { end: 'moyen', t: 'Panne réglée, mais le client n\'a pas compris.', ret: ['Expliquer simplement au client évite qu\'il refasse la même chose.'] },
  fin_ko: { end: 'ko', t: 'Tu as proposé une dépense inutile.', ret: ['On ne remplace jamais un matériel qui fonctionne.', 'La protection thermique est normale sur un moteur de volet.'] } } },

{ id: 'presence', ic: '💡', dom: 'Éclairage automatique', title: 'La lumière s\'allume en plein jour', client: 'M. Lefèvre (gérant d\'un cabinet)', diff: 1,
 intro: 'Le couloir du cabinet de M. Lefèvre est équipé d\'un détecteur de présence au plafond qui commande l\'éclairage.',
 n: {
  start: { who: 'client', t: '« Le couloir a une grande baie vitrée, il fait grand jour… et pourtant la lumière s\'allume à chaque passage. En plus, elle reste allumée un quart d\'heure ! C\'est du gaspillage. »', svg: 'pirl', ch: [
   { t: 'Je regarde les réglages du détecteur', to: 'reg', p: 0, fb: 'Bonne idée : la plupart des détecteurs ont deux réglages, la luminosité (en lux) et la temporisation.' },
   { t: 'Je remplace le détecteur', to: 'reg', p: -5, fb: 'Le détecteur détecte bien les passages : il n\'est pas en panne. Regardons plutôt ses réglages.' }] },
  reg: { who: 'info', t: 'Sur le détecteur, tu trouves deux molettes :<br>• <b>LUX</b> : réglée au maximum (symbole ☀️)<br>• <b>TIME</b> : réglée sur 15 min', ch: [
   { t: 'Je baisse le seuil LUX pour qu\'il n\'allume que quand il fait sombre', to: 'tps', p: 0, fb: 'Exact : le seuil de luminosité dit « n\'allume que si la lumière naturelle est en dessous de cette valeur ». Au maximum, il allume même en plein soleil.' },
   { t: 'Je monte encore le seuil LUX', to: 'tps', p: -3, fb: 'C\'est l\'inverse : plus le seuil est haut, plus il allume souvent. On le baisse.' }] },
  tps: { who: 'moi', t: 'Et pour la lumière qui reste allumée 15 minutes ?', ch: [
   { t: 'Je baisse la temporisation à quelques minutes, adaptée au passage', to: 'test', p: 0, fb: 'Bien : dans un couloir de passage, quelques minutes suffisent.' },
   { t: 'Je mets la temporisation au minimum (quelques secondes)', to: 'test', p: -2, fb: 'Trop court : la lumière risque de s\'éteindre pendant qu\'une personne marche encore. Il faut un compromis.' }] },
  test: { who: 'moi', t: 'Comment vérifies-tu ton réglage ?', ch: [
   { t: 'Je teste de jour, puis je demande au client de me dire ce qu\'il observe en fin de journée', to: 'fin_ok', p: 0, fb: 'Très bien : le réglage de luminosité se vérifie dans les vraies conditions, et le client devient acteur.' },
   { t: 'Je pars sans tester', to: 'fin_moy', p: -3, fb: 'Risqué : si le réglage est trop bas, le couloir restera sombre le soir.' }] },
  fin_ok: { end: 'ok', t: 'Économies d\'énergie et confort retrouvés.', ret: ['Un détecteur de présence a un seuil de luminosité (lux) : il n\'allume que si la lumière naturelle est plus faible que ce seuil.', 'La temporisation = durée pendant laquelle la lumière reste allumée après le dernier mouvement.', 'On règle, puis on vérifie dans les vraies conditions.'] },
  fin_moy: { end: 'moyen', t: 'Réglé, mais sans vérification.', ret: ['Toujours tester après un réglage.'] } } },

{ id: 'zigbee', ic: '📶', dom: 'Objets connectés', title: 'La box a « perdu » des objets connectés', client: 'Julie (maison connectée)', diff: 2,
 intro: 'Julie a une box domotique Zigbee avec des capteurs de température et d\'ouverture sur pile, et des prises connectées.',
 n: {
  start: { who: 'client', t: '« Depuis une semaine, les 3 capteurs de la véranda apparaissent "hors ligne" dans l\'appli. Le reste marche. Ah, et on a changé de box Internet il y a 10 jours, avec un répéteur Wi-Fi posé dans la véranda. »', svg: 'wifi', ch: [
   { t: 'Je note l\'indice : nouveau matériel Wi-Fi juste avant la panne', to: 'h', p: 0, fb: 'Très bon réflexe. Zigbee et Wi-Fi utilisent tous les deux la bande 2,4 GHz : ils peuvent se gêner.' },
   { t: 'Je propose de réinitialiser toute la box domotique', to: 'h', p: -5, fb: 'Dangereux : on perdrait tous les appairages et les scénarios de Julie. On ne casse pas tout pour 3 capteurs.' }] },
  h: { who: 'moi', t: 'Sur place, que vérifies-tu en premier ?', ch: [
   { t: 'L\'état des piles des 3 capteurs dans l\'appli', to: 'pile', p: 0, fb: 'Bien : c\'est rapide et c\'est la cause la plus fréquente.' },
   { t: 'Je démonte les capteurs', to: 'pile', p: -2, fb: 'Pas besoin : l\'appli donne déjà beaucoup d\'informations.' }] },
  pile: { who: 'info', t: 'L\'appli indique : capteur 1 → pile 5 %, capteurs 2 et 3 → piles 80 %. Les capteurs 2 et 3 sont loin de la box, et il n\'y a aucune prise connectée entre la box et la véranda.', ch: [
   { t: 'Je change la pile du capteur 1 et j\'étudie le chemin radio des deux autres', to: 'mesh', p: 0, fb: 'Parfait : une cause n\'empêche pas l\'autre. On traite les deux.' },
   { t: 'Je change toutes les piles et je m\'en vais', to: 'mesh', p: -3, fb: 'Les capteurs 2 et 3 avaient de bonnes piles : leur problème est ailleurs.' }] },
  mesh: { who: 'moi', t: 'Les capteurs sur pile ne relaient pas les messages : seuls les appareils branchés sur secteur (prises, modules) le font. Que proposes-tu ?', ch: [
   { t: 'Ajouter une prise connectée Zigbee à mi-chemin, et choisir des canaux Wi-Fi et Zigbee qui ne se chevauchent pas', to: 'fin_ok', p: 0, fb: 'Excellent : le maillage est renforcé et les interférences sont limitées.' },
   { t: 'Déplacer la box dans le placard métallique du garage, plus près', to: 'fin_ko', p: -6, fb: 'Un placard métallique bloque les ondes : ce serait pire.' },
   { t: 'Retirer le répéteur Wi-Fi définitivement', to: 'fin_moy', p: -2, fb: 'Ça peut aider, mais Julie perd son Wi-Fi dans la véranda. Mieux vaut régler les canaux.' }] },
  fin_ok: { end: 'ok', t: 'Les 3 capteurs sont de nouveau en ligne.', ret: ['Zigbee et le Wi-Fi 2,4 GHz partagent la même bande de fréquences : on choisit des canaux qui ne se chevauchent pas.', 'Dans un réseau maillé, les appareils sur secteur (prises, modules) relaient les messages ; les capteurs sur pile, non.', 'Vérifier les piles en premier : c\'est la panne la plus fréquente.'] },
  fin_moy: { end: 'moyen', t: 'Ça marche, mais la cliente a perdu du confort.', ret: ['On cherche une solution qui garde tous les usages du client.'] },
  fin_ko: { end: 'ko', t: 'Le métal bloque les ondes radio.', ret: ['Ne jamais enfermer une box ou une passerelle radio dans un coffret métallique.'] } } },

{ id: 'depart', ic: '🏠', dom: 'Scénarios et chauffage', title: 'Le scénario « départ » ne coupe pas le chauffage', client: 'M. et Mme Roux', diff: 2,
 intro: 'La maison a des radiateurs électriques pilotés par fil pilote, depuis un module domotique dans le tableau. Un bouton « Je pars » lance un scénario.',
 n: {
  start: { who: 'client', t: '« Quand on appuie sur "Je pars", les lumières s\'éteignent et les volets descendent. Mais le radiateur du séjour continue de chauffer à fond ! Les chambres, elles, passent bien en économie. »', svg: 'heat', ch: [
   { t: 'Je regarde d\'abord le contenu du scénario dans l\'appli', to: 'scen', p: 0, fb: 'Logique : on vérifie que l\'ordre est bien envoyé.' },
   { t: 'Je remplace le module fil pilote', to: 'scen', p: -5, fb: 'Les chambres reçoivent bien l\'ordre : le module fonctionne. Cherchons plus précisément.' }] },
  scen: { who: 'info', t: 'Dans l\'appli, le scénario envoie « Hors-gel » à la zone séjour ET à la zone chambres. Le module affiche bien « Hors-gel » pour les deux zones.', ch: [
   { t: 'L\'ordre part bien : le problème est entre le module et le radiateur du séjour', to: 'fil', p: 0, fb: 'Bonne logique : on coupe le problème en deux et on avance.' },
   { t: 'Le scénario est mal programmé', to: 'fil', p: -3, fb: 'Non : il envoie bien l\'ordre aux deux zones. Regarde ce que dit l\'appli.' }] },
  fil: { who: 'client', t: '« Ah, au fait… mon beau-frère a changé le radiateur du séjour le mois dernier. »', ch: [
   { t: 'Je vérifie si le fil pilote du nouveau radiateur est raccordé', to: 'cons', p: 0, fb: 'Bingo : le fil pilote n\'a pas été raccordé.' },
   { t: 'Je pense que le nouveau radiateur est défectueux', to: 'cons', p: -3, fb: 'Il chauffe très bien… Ce n\'est donc pas une panne de chauffe.' }] },
  cons: { who: 'moi', t: 'Le fil pilote n\'est pas raccordé. Pourquoi le radiateur reste-t-il en Confort ?', ch: [
   { t: 'Parce que l\'absence de signal sur le fil pilote veut dire « Confort »', to: 'secu', p: 0, fb: 'Exactement. Sans signal, le radiateur reste en Confort : il chauffe normalement.' },
   { t: 'Parce que le radiateur est mal réglé', to: 'secu', p: -3, fb: 'Non : c\'est la règle du fil pilote. Pas de signal = Confort.' }] },
  secu: { who: 'moi', t: 'Tu vas raccorder le fil pilote dans la boîte du radiateur. Comment t\'y prends-tu ?', ch: [
   { t: 'Je consigne le circuit : le fil pilote transporte du 230 V', to: 'fin_ok', p: 0, fb: 'Parfait : le fil pilote se coupe et se vérifie comme une phase.' },
   { t: 'Je travaille sans couper, c\'est juste un fil de commande', to: 'fin_ko', p: -8, fb: 'Danger : le fil pilote est en 230 V. Risque d\'électrisation.' }] },
  fin_ok: { end: 'ok', t: 'Le séjour passe en hors-gel au départ. Facture d\'énergie en baisse.', ret: ['Sur un fil pilote, l\'absence de signal donne l\'ordre Confort.', 'Le fil pilote est en 230 V : on consigne avant de le raccorder.', 'Couper le problème en deux : l\'ordre part-il ? Arrive-t-il ?'] },
  fin_ko: { end: 'ko', t: 'Faute de sécurité grave.', ret: ['Le fil pilote est sous 230 V : consignation obligatoire.'] } } },

{ id: 'alarme', ic: '🚨', dom: 'Alarme', title: 'L\'alarme se déclenche toute seule', client: 'Mme Garnier', diff: 2,
 intro: 'Mme Garnier a une alarme sans fil : centrale, détecteurs de mouvement (infrarouge), contacts d\'ouverture, sirène.',
 n: {
  start: { who: 'client', t: '« Trois fois cette semaine, l\'alarme a sonné en pleine nuit alors qu\'il n\'y avait personne. Les voisins commencent à râler. Vous pouvez débrancher la sirène ? »', svg: 'alarm', ch: [
   { t: 'Je refuse de débrancher la sirène et je propose de chercher la cause', to: 'hist', p: 0, fb: 'Bien : supprimer la sirène rendrait l\'alarme inutile. On cherche la cause.' },
   { t: 'J\'accepte de débrancher la sirène', to: 'hist', p: -7, fb: 'Mauvaise idée : en cas de vraie intrusion, rien ne sonnerait. On va plutôt chercher la cause.' }] },
  hist: { who: 'info', t: 'L\'historique de la centrale indique : « Intrusion – Détecteur IR Salon – 3 h 12 », « 2 h 40 », « 4 h 05 ». Toujours le même détecteur.', ch: [
   { t: 'Je pose des questions sur ce qui a changé dans le salon', to: 'chat', p: 0, fb: 'Bien : un déclenchement toujours au même endroit a souvent une cause locale.' },
   { t: 'Je remplace le détecteur', to: 'chat', p: -3, fb: 'Peut-être inutile : le détecteur fait peut-être juste son travail. Questionnons d\'abord.' }] },
  chat: { who: 'client', t: '« Rien de spécial… À part Mistigri, notre chat, qu\'on a adopté il y a 15 jours. Il dort dans le salon. »', ch: [
   { t: 'Le chat déclenche le détecteur infrarouge', to: 'sol', p: 0, fb: 'Évident maintenant : un détecteur infrarouge classique détecte la chaleur en mouvement, humain ou animal.' },
   { t: 'C\'est une coupure de courant la nuit', to: 'sol', p: -3, fb: 'Une coupure donnerait plutôt un message « défaut secteur », pas « intrusion ».' }] },
  sol: { who: 'moi', t: 'Quelle solution proposes-tu ?', ch: [
   { t: 'Remplacer ce détecteur par un modèle « immunité animaux » et bien le positionner', to: 'fin_ok', p: 0, fb: 'Parfaite solution : la protection reste active la nuit et le chat peut circuler.' },
   { t: 'Exclure le salon en mode nuit (alarme partielle)', to: 'fin_moy', p: -1, fb: 'Solution acceptable et gratuite, mais le salon n\'est plus protégé la nuit. À expliquer au client.' },
   { t: 'Baisser la sensibilité au minimum partout', to: 'fin_ko', p: -5, fb: 'Les autres détecteurs perdent en efficacité sans raison.' }] },
  fin_ok: { end: 'ok', t: 'Plus de fausses alarmes, sécurité conservée.', ret: ['L\'historique de la centrale indique quel détecteur a déclenché.', 'Un détecteur infrarouge détecte un corps chaud qui bouge : animaux compris.', 'Il existe des détecteurs « immunité animaux ».', 'On ne supprime jamais une sécurité pour régler un problème.'] },
  fin_moy: { end: 'moyen', t: 'Solution provisoire acceptable.', ret: ['Toujours expliquer au client ce qu\'il perd en sécurité.'] },
  fin_ko: { end: 'ko', t: 'La sécurité est dégradée.', ret: ['Traiter la cause, pas affaiblir tout le système.'] } } },

{ id: 'irve', ic: '🔌', dom: 'Borne de recharge', title: 'Le différentiel saute quand la voiture charge', client: 'M. Dupuis', diff: 3,
 intro: 'M. Dupuis a fait poser par un ami une borne de recharge de 7,4 kW dans son garage. Il vous appelle.',
 n: {
  start: { who: 'client', t: '« Dès que la voiture commence à charger, le différentiel du tableau saute. Et ça coupe aussi le congélateur et le lave-linge ! »', svg: 'evse', ch: [
   { t: 'Je demande comment la borne a été raccordée', to: 'tab', p: 0, fb: 'Bien : « ça coupe aussi le congélateur » est un indice important.' },
   { t: 'Je propose de remplacer le différentiel par un 300 mA pour qu\'il saute moins', to: 'tab', p: -9, fb: 'Très dangereux : en habitation, la protection des personnes exige du 30 mA. On ne contourne jamais une protection.' }] },
  tab: { who: 'info', t: 'Dans le tableau : la borne est raccordée sur un disjoncteur placé sous l\'interrupteur différentiel 30 mA de type AC… qui protège aussi le congélateur et le lave-linge.', ch: [
   { t: 'Deux problèmes : circuit non dédié et différentiel inadapté', to: 'doc', p: 0, fb: 'Exactement. La norme impose un circuit dédié à la borne, avec un différentiel adapté.' },
   { t: 'Juste un problème de calibre du disjoncteur', to: 'doc', p: -3, fb: 'Non : c\'est le différentiel qui saute, pas le disjoncteur.' }] },
  doc: { who: 'moi', t: 'Une voiture en charge peut créer de petites fuites de courant continu. Que regardes-tu dans la notice de la borne ?', ch: [
   { t: 'Si la borne intègre une détection de fuite continue 6 mA', to: 'choix', p: 0, fb: 'Bonne question : sans cette détection, il faut un différentiel de type B. Avec, un type A ou F suffit.' },
   { t: 'La couleur de la borne', to: 'choix', p: -2, fb: 'Sans intérêt. Cherche ce qui concerne la protection différentielle.' }] },
  choix: { who: 'info', t: 'La notice indique : « Détection de courant de fuite continu 6 mA DC intégrée ». La borne fait 7,4 kW en monophasé.', ch: [
   { t: 'Circuit dédié depuis le tableau + différentiel 30 mA de type A (ou F), calibre adapté', to: 'irve', p: 0, fb: 'Conforme : la détection 6 mA DC de la borne permet le type A ou F.' },
   { t: 'Circuit dédié + différentiel de type AC', to: 'irve', p: -5, fb: 'Le type AC ne convient pas aux appareils électroniques comme une borne.' }] },
  irve: { who: 'client', t: '« Mon ami peut le refaire, non ? »', ch: [
   { t: 'J\'explique qu\'au-delà de 3,7 kW, l\'installation doit être faite par un électricien qualifié IRVE', to: 'fin_ok', p: 0, fb: 'Exact, c\'est aussi la condition pour les aides financières.' },
   { t: '« Oui, s\'il suit mes conseils »', to: 'fin_moy', p: -3, fb: 'Non : une borne de plus de 3,7 kW doit être installée par un professionnel qualifié IRVE.' }] },
  fin_ok: { end: 'ok', t: 'Installation remise aux normes, plus de coupures.', ret: ['Une borne de recharge a toujours son propre circuit.', 'Différentiel 30 mA de type B, ou de type A/F si la borne intègre une détection 6 mA DC.', 'Au-delà de 3,7 kW : installateur qualifié IRVE obligatoire.', 'Jamais de 300 mA pour « éviter que ça saute ».'] },
  fin_moy: { end: 'moyen', t: 'Technique correcte, réglementation oubliée.', ret: ['Au-delà de 3,7 kW, qualification IRVE obligatoire.'] } } },

{ id: 'solaire', ic: '☀️', dom: 'Énergie solaire', title: 'Chauffer l\'eau avec le surplus solaire', client: 'Famille Morel', diff: 3,
 intro: 'Les Morel ont des panneaux solaires de 3 kWc en autoconsommation. Le midi, ils produisent plus qu\'ils ne consomment : le surplus part gratuitement sur le réseau.',
 n: {
  start: { who: 'client', t: '« Notre chauffe-eau chauffe la nuit en heures creuses. On aimerait qu\'il chauffe plutôt avec le soleil, quand on produit trop. C\'est possible ? »', svg: 'pv', ch: [
   { t: 'Oui : je présente les solutions possibles', to: 'sol', p: 0, fb: 'C\'est une demande très courante, et plusieurs solutions existent.' },
   { t: 'Non, ce n\'est pas possible', to: 'sol', p: -5, fb: 'Faux : c\'est même un des usages les plus rentables du solaire. Voyons les options.' }] },
  sol: { who: 'moi', t: 'Quelle solution est la plus efficace pour n\'utiliser QUE le surplus ?', ch: [
   { t: 'Un routeur solaire : il mesure ce qui part vers le réseau et l\'envoie dans le chauffe-eau', to: 'mes', p: 0, fb: 'C\'est la solution la plus fine : il envoie au ballon seulement l\'énergie en trop.' },
   { t: 'Une simple horloge qui allume le chauffe-eau de 12 h à 15 h', to: 'mes', p: -2, fb: 'Simple et pas chère, mais s\'il y a des nuages, le chauffe-eau prend sur le réseau. Moins efficace.' }] },
  mes: { who: 'moi', t: 'Où places-tu la mesure de courant du routeur ?', ch: [
   { t: 'Une pince ou un tore sur l\'arrivée générale, pour voir si on consomme ou si on renvoie au réseau', to: 'compat', p: 0, fb: 'Exact : il faut mesurer l\'échange avec le réseau.' },
   { t: 'Sur le câble du chauffe-eau seulement', to: 'compat', p: -3, fb: 'Non : on doit savoir s\'il y a du surplus, donc mesurer à l\'arrivée générale.' }] },
  compat: { who: 'moi', t: 'Avant de commander, que vérifies-tu ?', ch: [
   { t: 'Que le chauffe-eau est compatible avec le routeur (certains thermostats électroniques ne le sont pas)', to: 'relance', p: 0, fb: 'Très professionnel : la notice du routeur précise les chauffe-eau compatibles.' },
   { t: 'Rien, tous les chauffe-eau sont compatibles', to: 'relance', p: -3, fb: 'Non : on vérifie toujours la compatibilité dans les notices.' }] },
  relance: { who: 'client', t: '« Et s\'il ne fait pas beau pendant plusieurs jours ? »', ch: [
   { t: 'Je garde une relance en heures creuses si l\'eau n\'est pas assez chaude', to: 'fin_ok', p: 0, fb: 'Parfait : confort garanti, et l\'eau est régulièrement chauffée assez fort.' },
   { t: 'Ils prendront des douches froides', to: 'fin_ko', p: -6, fb: 'Inacceptable pour le confort des clients.' }] },
  fin_ok: { end: 'ok', t: 'L\'eau chaude est en grande partie gratuite.', ret: ['Un routeur solaire envoie le surplus de production dans le chauffe-eau.', 'Il mesure l\'échange avec le réseau à l\'arrivée générale.', 'On vérifie la compatibilité du chauffe-eau.', 'On garde une relance (heures creuses) pour les jours sans soleil.'] },
  fin_ko: { end: 'ko', t: 'Le confort du client n\'est pas garanti.', ret: ['Toujours prévoir un fonctionnement de secours.'] } } },

{ id: 'knxpanne', ic: '🔧', dom: 'KNX', title: 'Un bouton KNX ne commande plus rien', client: 'Bureau d\'études Atlantique', diff: 3,
 intro: 'Bureaux équipés en KNX. Depuis ce matin, dans la salle de réunion, ni le bouton poussoir ni les lumières ne réagissent. Le reste de l\'étage fonctionne.',
 n: {
  start: { who: 'client', t: '« Hier soir, le peintre a travaillé dans la salle de réunion. Ce matin, plus rien ne marche dans cette salle. »', svg: 'plc', ch: [
   { t: 'Je pense à un câble de bus abîmé ou débranché pendant les travaux', to: 'mes', p: 0, fb: 'Bonne piste : un seul local en panne + des travaux la veille.' },
   { t: 'Je reprogramme tous les appareils avec ETS', to: 'mes', p: -4, fb: 'Long et sans doute inutile : les programmes ne disparaissent pas tout seuls. Cherche d\'abord une cause physique.' }] },
  mes: { who: 'moi', t: 'Que mesures-tu sur le bornier du bouton poussoir (fils rouge et noir) ?', ch: [
   { t: 'La tension du bus : elle doit être d\'environ 30 V continu', to: 'res', p: 0, fb: 'Exact : le bus KNX est alimenté en très basse tension continue, autour de 30 V.' },
   { t: 'La tension 230 V', to: 'res', p: -4, fb: 'Non : le bus KNX est en très basse tension (environ 30 V continu), pas en 230 V.' }] },
  res: { who: 'info', t: 'Le multimètre affiche 0 V sur le bouton de la salle. Dans le couloir, un autre bouton affiche 29 V.', ch: [
   { t: 'Je remonte le câble bus depuis le couloir jusqu\'à la salle pour trouver la coupure', to: 'trouve', p: 0, fb: 'Méthodique : on suit le câble entre le point qui marche et celui qui ne marche pas.' },
   { t: 'Je change l\'alimentation KNX', to: 'trouve', p: -4, fb: 'L\'alimentation fonctionne : le couloir reçoit 29 V.' }] },
  trouve: { who: 'info', t: 'Dans le faux plafond, une borne de raccordement du bus a été arrachée (sans doute par l\'échelle du peintre).', ch: [
   { t: 'Je remplace la borne, je respecte la polarité (rouge +, noir −) et je teste', to: 'fin_ok', p: 0, fb: 'Bus rétabli : les lumières répondent à nouveau.' },
   { t: 'Je torsade les fils et je mets du ruban adhésif', to: 'fin_ko', p: -6, fb: 'Raccordement non conforme et peu fiable. On utilise la borne de raccordement prévue pour le bus.' }] },
  fin_ok: { end: 'ok', t: 'Salle de réunion de nouveau fonctionnelle.', ret: ['Le bus KNX est en très basse tension continue (environ 30 V).', 'Un seul local en panne → chercher entre le dernier point qui marche et le premier qui ne marche pas.', 'Rouge = +, noir = − sur le câble bus.'] },
  fin_ko: { end: 'ko', t: 'Réparation non conforme.', ret: ['On raccorde le bus avec les bornes prévues.'] } } },
];

// ---------- la journée de chantier (avec horloge) ----------
MCASES.push({ id: 'journee', ic: '🗓️', dom: 'Journée complète', title: 'Une journée de chantier domotique', client: 'Chantier maison neuve Leroy', diff: 3, day: true,
 intro: 'Tu installes la domotique d\'une maison neuve : éclairage KNX, volets, chauffage. Ton objectif : avancer, rester en sécurité, et bien communiquer. Chaque décision prend du temps.',
 n: {
  start: { who: 'info', t: '8 h 00 — Tu arrives. En vérifiant le matériel, tu constates que les 3 actionneurs de volets ne sont pas livrés (livraison demain).', ch: [
   { t: 'Je réorganise ma journée : éclairage et tableau aujourd\'hui, volets demain. Je préviens mon chef.', to: 'plaq', p: 0, min: 15, fb: 'Bonne organisation, et le chef est informé.' },
   { t: 'Je pars chercher les actionneurs chez le grossiste', to: 'plaq', p: -3, min: 90, fb: 'Tu perds 1 h 30 alors que tu pouvais avancer sur autre chose.' },
   { t: 'J\'attends sans rien faire en appelant le fournisseur', to: 'plaq', p: -4, min: 60, fb: 'Temps perdu : il y avait d\'autres tâches à faire.' }] },
  plaq: { who: 'info', t: '10 h 00 — Le plaquiste veut fermer la cloison de la chambre 2, mais tu n\'as pas encore passé la gaine du bus et celle de la prise.', ch: [
   { t: 'Je lui demande 30 minutes pour passer mes gaines, et je préviens le chef de chantier', to: 'repas', p: 0, min: 30, fb: 'Bonne coopération : chacun peut travailler et rien n\'est à casser après.' },
   { t: 'Je le laisse fermer, je passerai en apparent', to: 'repas', p: -4, min: 5, fb: 'Mauvais choix : finition moins belle, et le client avait demandé de l\'encastré.' },
   { t: 'Je me dispute avec lui', to: 'repas', p: -5, min: 20, fb: 'La coactivité se gère en communiquant, pas en conflit.' }] },
  repas: { who: 'client', t: '13 h 30 — M. Leroy passe : « Tant que vous êtes là, vous pouvez ajouter une prise dans le jardin ? »', ch: [
   { t: 'Je note sa demande et je lui explique qu\'elle fera l\'objet d\'un devis complémentaire validé par mon entreprise', to: 'test', p: 0, min: 10, fb: 'Professionnel : on ne modifie pas un chantier sans accord écrit.' },
   { t: 'Je la fais tout de suite, ça lui fera plaisir', to: 'test', p: -4, min: 60, fb: 'Travail non prévu, non facturé, et peut-être non conforme (extérieur = règles particulières). On passe par un devis.' }] },
  test: { who: 'info', t: '15 h 00 — Essais KNX : le bouton de l\'entrée allume… la lumière du garage au lieu de celle de l\'entrée.', ch: [
   { t: 'Je vérifie dans ETS à quelle adresse de groupe le bouton et les sorties sont liés', to: 'fin_j', p: 0, min: 20, fb: 'C\'est ça : le bouton était lié à l\'adresse de groupe du garage. Tu corriges le lien et tu recharges l\'appareil.' },
   { t: 'J\'inverse les câbles des deux lumières sur l\'actionneur', to: 'fin_j', p: -3, min: 30, fb: 'Ça marche, mais le repérage du tableau devient faux. En KNX, on corrige les liens dans la programmation.' }] },
  fin_j: { who: 'info', t: '16 h 30 — Fin de journée.', ch: [
   { t: 'Je range, je nettoie et je rédige un compte rendu (fait, reste à faire, demande du client)', to: 'fin_ok', p: 0, min: 30, fb: 'Parfait : le chef et le client savent où en est le chantier.' },
   { t: 'Je pars directement', to: 'fin_moy', p: -3, min: 0, fb: 'Personne ne sait où tu en es, et la demande du client risque d\'être oubliée.' }] },
  fin_ok: { end: 'ok', t: 'Journée efficace et bien organisée.', ret: ['S\'adapter quand il manque du matériel : réorganiser plutôt qu\'attendre.', 'Coactivité : se coordonner avec les autres métiers.', 'Toute modification passe par un devis complémentaire.', 'En KNX, une erreur de commande se corrige dans les liens (adresses de groupe).', 'Le compte rendu de fin de journée informe tout le monde.'] },
  fin_moy: { end: 'moyen', t: 'Bonne journée, mal clôturée.', ret: ['Le compte rendu fait partie du travail.'] } } });

// ---------- moteur ----------
S.mis = S.mis || {};
let CR = null;
function viewCases(m) {
  const done = MCASES.filter(c => S.mis[c.id]).length;
  m.innerHTML = `<button class="back" onclick="nav('metier')">‹ Le métier en vrai</button><h1>🧑‍🔧 Missions client</h1>
  <p class="small">Un client t'appelle avec un problème. Tu choisis quoi faire, et chaque choix a une conséquence. ${done}/${MCASES.length} missions réussies.</p>
  ${MCASES.map(c => { const r = S.mis[c.id]; return `<div class="row" onclick="nav('cas','${c.id}')"><span>${c.ic} <b>${c.title}</b><br><span class="small">${c.dom} · ${'●'.repeat(c.diff)}${'○'.repeat(3 - c.diff)}${r ? ' · meilleure note ' + fmt(r.best, 1) + '/20' : ''}</span></span><span class="badge ${r && r.best >= 14 ? 'ok' : ''}">${r ? (r.best >= 14 ? '✓' : '↻') : '▶'}</span></div>`; }).join('')}`;
}
function viewCase(m, id) {
  const c = MCASES.find(x => x.id === id); if (!c) return nav('cases');
  if (!CR || CR.id !== id) CR = { id, node: null, pts: 20, log: [], min: 8 * 60 };
  if (!CR.node) { m.innerHTML = `<button class="back" onclick="CR=null;nav('cases')">‹ Missions</button><div class="casehead"><div class="caseic">${c.ic}</div><div><div class="small">${c.dom} · client : ${c.client}</div><h1>${c.title}</h1></div></div>
    <div class="card"><p>${c.intro}</p></div><p class="small">💡 Il n'y a pas de piège caché : réfléchis comme sur un vrai chantier. Sécurité d'abord, puis diagnostic, puis communication.</p><button class="btn big" id="cgo">Commencer la mission</button>`;
    $('#cgo').onclick = () => { CR.node = 'start'; viewCase(m, id); }; return; }
  const nd = c.n[CR.node];
  if (nd.end) return caseEnd(m, c, nd);
  const who = { client: '🗣️ Le client', moi: '🧠 À toi de décider', info: '🔍 Ce que tu constates' }[nd.who] || '';
  const clock = c.day ? `<span class="clock">🕐 ${String(Math.floor(CR.min / 60)).padStart(2, '0')} h ${String(CR.min % 60).padStart(2, '0')}</span>` : '';
  m.innerHTML = `<div class="lsbar"><button class="lsx" onclick="CR=null;nav('cases')">✕</button><div class="lsprog"><i style="width:${Math.min(100, CR.log.length / 6 * 100)}%"></i></div><span class="small">${clock || CR.log.length + 1}</span></div>
   <div class="lscard ml fadein casecard"><div class="mltag ${nd.who === 'client' ? 'cl' : ''}">${who}</div><p class="mlp casetxt">${nd.t}</p>${nd.svg && SV[nd.svg] ? `<div class="illw">${SV[nd.svg]}</div>` : ''}
   ${nd.ch.map((o, k) => `<button class="opt" data-k="${k}"><span class="optl">${'ABCD'[k]}</span>${o.t}</button>`).join('')}<div class="fb"></div></div><div class="lsfoot"></div>`;
  m.querySelectorAll('.opt').forEach(b => b.onclick = () => { const o = nd.ch[+b.dataset.k]; m.querySelectorAll('.opt').forEach(x => x.disabled = true); b.classList.add(o.p >= 0 ? 'good' : 'wrong');
    CR.pts += o.p; CR.min += o.min || 0; CR.log.push({ q: nd.t, a: o.t, p: o.p, fb: o.fb });
    const fb = $('.fb'); fb.innerHTML = `<p class="${o.p >= 0 ? 'okt' : 'badt'}">${o.p >= 0 ? '✅ Bon choix' : o.p <= -6 ? '⛔ Choix dangereux ou grave' : '⚠️ Pas le meilleur choix'}${o.p < 0 ? ` (${o.p} pt)` : ''}</p><p>${o.fb}</p>${o.min ? `<p class="small">⏱ ${o.min} min</p>` : ''}`; fx(o.p >= 0, 0, fb);
    $('.lsfoot').innerHTML = `<button class="btn big ${o.p >= 0 ? 'good' : ''}" id="cnext">Continuer</button>`; $('#cnext').onclick = () => { CR.node = o.to; viewCase(m, id); window.scrollTo(0, 0); }; fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); });
}
function caseEnd(m, c, nd) {
  let note = Math.max(0, Math.min(20, CR.pts)); if (c.day && CR.min > 17 * 60) note = Math.max(0, note - 2);
  const prev = S.mis[c.id]; const first = !prev; S.mis[c.id] = { best: Math.max(note, prev ? prev.best : 0), last: note, d: today() }; markActive();
  addTest('Mission : ' + c.title, note, 'P4');
  if (first) gainXP(30 + Math.round(note)); else gainXP(5); save(); sfx('lvl'); if (note >= 14) confetti(120);
  const bad = CR.log.filter(x => x.p < 0);
  m.innerHTML = `<div class="endbox fadein"><div class="trophy">${note >= 16 ? '🏆' : note >= 10 ? '👍' : '🔁'}</div><h1>${fmt(note, 1)}/20</h1><p><b>${nd.t}</b></p>${c.day ? `<p class="small">Fin de journée à ${Math.floor(CR.min / 60)} h ${String(CR.min % 60).padStart(2, '0')}${CR.min > 17 * 60 ? ' (en retard : −2 pts)' : ''}</p>` : ''}
   <div class="card retain"><b>📌 Ce qu'il faut retenir</b>${nd.ret.map(r => `<p>• ${r}</p>`).join('')}</div>
   ${bad.length ? `<div class="card bilan"><b>🔍 Tes choix à améliorer</b>${bad.map(x => `<p>• <i>${x.a}</i><br><span class="small">${x.fb}</span></p>`).join('')}</div>` : '<div class="card okc"><b>Sans faute ! 🌟</b></div>'}
   <button class="btn big" onclick="CR=null;nav('cas','${c.id}')">🔁 Rejouer</button><button class="btn ghost big" onclick="CR=null;nav('cases')">Autres missions</button></div>`;
  CR = null;
}
