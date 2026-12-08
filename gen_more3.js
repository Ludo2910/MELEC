// ==== MATIÈRES GÉNÉRALES (3) : ANGLAIS, ÉCONOMIE-GESTION, PSE, ARTS APPLIQUÉS ====
Object.assign(SV, {
 paie: `<svg viewBox="0 0 320 150" class="ill"><rect x="20" y="20" width="280" height="30" rx="6" style="fill:#3b82f622;stroke:#3b82f6"/><text x="160" y="40" text-anchor="middle" class="t">Salaire BRUT (sur le contrat)</text><rect x="60" y="62" width="200" height="26" rx="6" style="fill:#ef444422;stroke:#ef4444"/><text x="160" y="80" text-anchor="middle" class="t">− cotisations salariales</text><rect x="20" y="100" width="220" height="30" rx="6" style="fill:#16a34a22;stroke:#16a34a"/><text x="130" y="120" text-anchor="middle" class="t">Salaire NET (sur ton compte)</text></svg>`,
 marge: `<svg viewBox="0 0 320 150" class="ill"><rect x="30" y="30" width="80" height="100" style="fill:#64748b55"/><rect x="30" y="10" width="80" height="20" style="fill:#16a34a88"/><text x="70" y="85" text-anchor="middle" class="t">coût</text><text x="70" y="24" text-anchor="middle" class="s">marge</text><text x="70" y="146" text-anchor="middle" class="s">prix de vente HT</text><rect x="180" y="10" width="80" height="120" style="fill:#3b82f644"/><rect x="180" y="10" width="80" height="20" style="fill:#f59e0b88"/><text x="220" y="24" text-anchor="middle" class="s">TVA 20 %</text><text x="220" y="85" text-anchor="middle" class="t">HT</text><text x="220" y="146" text-anchor="middle" class="s">prix TTC</text></svg>`,
 prev3: `<svg viewBox="0 0 320 150" class="ill">${[['1. Supprimer le danger', '#16a34a'], ['2. Protection collective', '#3b82f6'], ['3. Protection individuelle (EPI)', '#f59e0b'], ['4. Former, informer', '#8b5cf6']].map((d, k) => `<rect x="${20 + k * 14}" y="${10 + k * 34}" width="${280 - k * 28}" height="28" rx="7" style="fill:${d[1]}22;stroke:${d[1]}"/><text x="160" y="${29 + k * 34}" text-anchor="middle" class="t">${d[0]}</text>`).join('')}</svg>`,
 design: `<svg viewBox="0 0 330 120" class="ill">${['Constater', 'Chercher', 'Choisir', 'Réaliser', 'Présenter'].map((t, k) => `<circle cx="${35 + k * 65}" cy="55" r="26" style="fill:var(--acc);opacity:${0.35 + k * 0.13}"/><text x="${35 + k * 65}" y="60" text-anchor="middle" class="s" style="font-weight:700">${t}</text>${k < 4 ? `<path d="M${62 + k * 65} 55 H${73 + k * 65}" class="arr"/>` : ''}`).join('')}<text x="165" y="108" text-anchor="middle" class="s">on revient en arrière autant qu’il faut</text></svg>`,
});
const OL = (id, title, s) => L(id, title, s);

// ---------------- ANGLAIS : English on the job ----------------
addChap('l2', { id: 'l3', pole: 'LV', title: 'English on the job : parler anglais sur un chantier' }, [
 OL('l3a', "Introduce yourself and your job", [
  { k: 'idea', e: '👋', h: "Se présenter en 30 secondes", p: "À l’oral d’anglais, on commence souvent par se présenter. Avoir quelques phrases prêtes sur ton métier te met tout de suite en confiance.", ana: "C’est ta « fiche technique » orale : nom, formation, ce que tu fais. Toujours la même base, que tu adaptes." },
  { k: 'key', h: "Les phrases clés", f: "My name is… · I’m 18 / I’m in my final year of a vocational diploma in electrical work · I’m training to be an electrician · I install, wire and test… · I’m interested in home automation (smart homes)", p: "« Électricien » : <b>electrician</b>. « Domotique » : <b>home automation</b> ou <b>smart home</b>." },
  { k: 'ex', h: "Exemple", d: "Une présentation complète", st: ["Hi, my name is Ludo and I’m in my final year of a vocational diploma.", "I’m training to be an electrician, and I specialize in home automation.", "During my internship, I installed smart switches and connected shutters."] },
  { k: 'q', q: "Comment dit-on « Je fais un stage dans une entreprise d’électricité » ?", o: ["I’m doing an internship in an electrical company.", "I make a stage in electricity.", "I am stage electric.", "I do a training electric."], a: 0, e: "Stage = <b>internship</b>. « Stage » en anglais est un faux ami (= étape, scène)." },
  { k: 'match', q: "Associe", p: [["disjoncteur", "circuit breaker"], ["tableau électrique", "consumer unit / electrical panel"], ["câbler", "to wire"], ["volet roulant", "roller shutter"]], e: "Ces mots reviennent dans les documents techniques." },
  { k: 'tf', q: "« I specialize in home automation » veut dire « je me spécialise en domotique ».", a: true, e: "Vrai." },
 ]),
 OL('l3b', "Safety first : must, mustn’t, don’t", [
  { k: 'idea', e: '⛑️', h: "Donner une consigne de sécurité", p: "Pour dire une obligation ou une interdiction en anglais, on utilise <b>must</b> (il faut) et <b>mustn’t</b> (il est interdit de), ou simplement l’impératif." },
  { k: 'key', h: "La grammaire", f: "You must + verbe · You mustn’t + verbe · Impératif : Switch off the power! · Don’t touch the wires! · Always wear your gloves.", p: "Attention : <b>mustn’t</b> = interdiction. « Ce n’est pas obligatoire » se dit <b>you don’t have to</b>." },
  { k: 'ex', h: "Exemple", d: "Traduire : « Il faut couper le courant et vérifier l’absence de tension. Ne touchez pas les câbles. »", st: ["You must switch off the power.", "You must check that there is no voltage.", "Don’t touch the cables!"] },
  { k: 'q', q: "« You mustn’t work on a live circuit » signifie :", o: ["Il est interdit de travailler sur un circuit sous tension.", "Tu n’es pas obligé de travailler.", "Tu dois travailler sous tension.", "Le circuit est mort."], a: 0, e: "<b>mustn’t</b> = interdiction. <b>live</b> = sous tension." },
  { k: 'q', q: "Quelle phrase veut dire « tu n’es pas obligé de venir » ?", o: ["You don’t have to come.", "You mustn’t come.", "You must come.", "Don’t come!"], a: 0, e: "<b>don’t have to</b> = absence d’obligation." },
  { k: 'tf', q: "« Wear your safety glasses! » est une phrase à l’impératif.", a: true, e: "Vrai : verbe en début de phrase, sans sujet." },
 ]),
 OL('l3c', "Describe a fault", [
  { k: 'idea', e: '🔧', h: "Expliquer une panne", p: "Un client ou un collègue peut te demander ce qui ne va pas. Il faut décrire le problème, ce que tu as vérifié et ce que tu vas faire." },
  { k: 'key', h: "Les temps utiles", f: "Présent : The light doesn’t work. The breaker keeps tripping. · Passé : I checked the fuse. I replaced the switch. · Futur : I’m going to test the circuit. I will call you back.", p: "Les mots du dépannage : <b>fault</b> (défaut), <b>to trip</b> (disjoncter), <b>short circuit</b>, <b>loose connection</b> (connexion desserrée)." },
  { k: 'ex', h: "Exemple", d: "Décrire une intervention", st: ["The RCD keeps tripping in the kitchen.", "I unplugged all the appliances and tested them one by one.", "The dishwasher had a fault, so I’m going to advise you to repair it."] },
  { k: 'q', q: "Comment dit-on « le disjoncteur saute sans arrêt » ?", o: ["The breaker keeps tripping.", "The breaker is jumping.", "The breaker stops.", "The breaker is sleeping."], a: 0, e: "<b>to trip</b> = disjoncter. <b>keep + -ing</b> = sans arrêt." },
  { k: 'q', q: "« I replaced the switch » est au :", o: ["passé", "présent", "futur", "impératif"], a: 0, e: "Verbe régulier + <b>-ed</b> : passé simple (prétérit)." },
  { k: 'match', q: "Associe", p: [["court-circuit", "short circuit"], ["connexion desserrée", "loose connection"], ["différentiel", "RCD"], ["prise", "socket / outlet"]], e: "RCD = Residual Current Device." },
 ]),
 OL('l3d', "On the phone with a customer", [
  { k: 'idea', e: '📞', h: "Être poli et clair", p: "Au téléphone, on ne voit pas la personne : il faut des phrases polies, courtes, et vérifier qu’on a bien compris." },
  { k: 'key', h: "Les formules", f: "Good morning, how can I help you? · Could you give me your address, please? · Could you repeat that, please? · I’ll be there at 2 pm. · Is that OK for you? · Have a nice day!", p: "<b>Could you…?</b> est plus poli que <b>Can you…?</b>" },
  { k: 'ex', h: "Exemple de dialogue", d: "Prendre un rendez-vous", st: ["— Good morning, how can I help you?", "— My shutters don’t work anymore.", "— I see. Could you give me your address? I can come tomorrow at 9 am. Is that OK for you?"] },
  { k: 'q', q: "Quelle formule est la plus polie pour demander de répéter ?", o: ["Could you repeat that, please?", "What?", "Repeat!", "Say again you."], a: 0, e: "<b>Could you… please?</b> est la forme polie." },
  { k: 'tf', q: "« I’ll be there at 2 pm » signifie « je serai là à 14 h ».", a: true, e: "Vrai : pm = après-midi." },
  { k: 'q', q: "Le client dit « My shutters don’t work anymore ». Qu’est-ce qui est en panne ?", o: ["ses volets", "son chauffe-eau", "ses prises", "sa box internet"], a: 0, e: "<b>shutters</b> = volets." },
 ]),
 OL('l3e', "Numbers, units and times", [
  { k: 'idea', e: '🔢', h: "Dire des valeurs techniques", p: "En électricité, on donne sans cesse des valeurs : tensions, sections, distances, heures. En anglais, quelques règles changent par rapport au français." },
  { k: 'key', h: "Les règles", f: "Virgule → point : 2.5 mm² = « two point five square millimetres » · 230 V = « two hundred and thirty volts » · 16 A = « sixteen amps » · 3 kW = « three kilowatts » · 8:30 = « eight thirty »", p: "Les grands nombres prennent une virgule : 1,000 = mille." },
  { k: 'q', q: "Comment lit-on 1.5 mm² ?", o: ["one point five square millimetres", "one comma five millimetres", "fifteen millimetres", "one and five square"], a: 0, e: "La virgule française devient un <b>point</b>." },
  { k: 'q', q: "« Sixteen amps » correspond à :", o: ["16 A", "60 A", "16 V", "6 A"], a: 0, e: "<b>amps</b> = ampères." },
  { k: 'tf', q: "En anglais, « 1,000 » veut dire mille.", a: true, e: "Vrai : la virgule sépare les milliers." },
  { k: 'match', q: "Associe", p: [["section", "cross-section"], ["longueur", "length"], ["puissance", "power"], ["tension", "voltage"]], e: "Le vocabulaire des grandeurs." },
 ]),
]);

// ---------------- ÉCONOMIE-GESTION ----------------
UNITS.e1.push(
 OL('e1c', "Secteurs et formes d’entreprise", [
  { k: 'idea', e: '🏢', h: "Classer les entreprises", p: "On classe les entreprises par secteur (ce qu’elles font) et par forme juridique (comment elles sont organisées). Une entreprise d’électricité appartient au secteur secondaire, dans le bâtiment." },
  { k: 'key', h: "À retenir", f: "Primaire : agriculture, pêche · Secondaire : industrie, BTP · Tertiaire : services · Formes : entreprise individuelle (dont micro-entreprise), SARL / EURL, SAS / SASU", p: "Beaucoup d’électriciens démarrent en micro-entreprise, puis passent en société quand l’activité grandit." },
  { k: 'q', q: "Une entreprise d’installation électrique appartient au secteur :", o: ["secondaire", "primaire", "tertiaire", "quaternaire"], a: 0, e: "Le BTP fait partie du secteur secondaire." },
  { k: 'tf', q: "Un dépanneur informatique à domicile appartient au secteur tertiaire.", a: true, e: "Vrai : il vend un service." },
  { k: 'match', q: "Associe", p: [["pêcheur", "primaire"], ["usine de câbles", "secondaire"], ["banque", "tertiaire"]], e: "Trois grands secteurs." },
 ]),
 OL('e1d', "Le marché : offre, demande, concurrence", [
  { k: 'idea', e: '⚖️', h: "Là où se rencontrent vendeurs et acheteurs", p: "Un marché, c’est la rencontre entre une offre (ceux qui vendent) et une demande (ceux qui achètent). Le prix dépend en partie de cet équilibre.", ana: "Comme une balance : si beaucoup de clients veulent des bornes de recharge et peu d’installateurs sont disponibles, le prix monte." },
  { k: 'key', h: "Les notions", f: "Offre · demande · prix d’équilibre · concurrence directe (même produit) · concurrence indirecte (produit de remplacement) · part de marché", p: "Pour se démarquer : qualité, délais, conseil, prix, image." },
  { k: 'q', q: "Si la demande augmente fortement et que l’offre reste la même, le prix a tendance à :", o: ["augmenter", "baisser", "rester fixe", "disparaître"], a: 0, e: "La rareté fait monter le prix." },
  { k: 'q', q: "Un autre électricien de ta ville est un concurrent :", o: ["direct", "indirect", "fournisseur", "client"], a: 0, e: "Il propose le même service." },
  { k: 'tf', q: "Un client qui achète une prise connectée à poser lui-même est une forme de concurrence indirecte pour l’électricien.", a: true, e: "Vrai : il répond au même besoin autrement." },
 ]),
 OL('e1e', "Contrats et responsabilité", [
  { k: 'idea', e: '📄', h: "Un devis signé, c’est un contrat", p: "Un contrat est un accord qui crée des obligations. Quand un client signe un devis, l’artisan doit réaliser les travaux, et le client doit payer." },
  { k: 'key', h: "La responsabilité", f: "Responsabilité civile : réparer un dommage causé à autrui · Responsabilité contractuelle : ne pas respecter un contrat · Dans le bâtiment : garantie décennale (10 ans) pour les dommages graves", p: "Les entreprises s’assurent pour couvrir ces responsabilités." },
  { k: 'q', q: "Que devient un devis une fois accepté et signé par le client ?", o: ["un contrat", "une facture", "un simple brouillon", "un bulletin de paie"], a: 0, e: "Il engage les deux parties." },
  { k: 'n', q: "Combien d’années dure la garantie décennale ?", a: 10, u: 'ans', e: "<b>10 ans</b>." },
  { k: 'tf', q: "Un électricien qui abîme le parquet d’un client doit réparer le dommage.", a: true, e: "Vrai : c’est sa responsabilité civile (son assurance intervient)." },
 ]),
 OL('e1f', "Organiser la production et la RSE", [
  { k: 'idea', e: '🏭', h: "Qui fait quoi dans l’entreprise ?", p: "Une entreprise s’organise en fonctions : produire, vendre, acheter, gérer le personnel, gérer l’argent. L’organigramme montre qui dépend de qui." },
  { k: 'key', h: "À retenir", f: "Fonctions : production, commerciale, approvisionnement, ressources humaines, finance · Facteurs de production : travail + capital · Productivité = production ÷ facteur utilisé · RSE : responsabilité sociale et environnementale", p: "La RSE, c’est par exemple trier ses déchets de chantier, former ses salariés, choisir du matériel durable." },
  { k: 'ex', h: "Calculer une productivité", d: "Une équipe de 3 électriciens pose 60 prises par jour.", st: ["Productivité = production ÷ nombre de salariés.", "60 ÷ 3 = 20.", "Soit <b>20 prises par salarié et par jour</b>."] },
  { k: 'n', q: "2 électriciens posent 36 luminaires en une journée. Productivité par électricien ?", a: 18, u: '', e: "36 ÷ 2 = <b>18</b>." },
  { k: 'q', q: "Recycler les chutes de câbles du chantier relève :", o: ["de la RSE", "de la publicité", "de la comptabilité", "du droit pénal"], a: 0, e: "C’est un engagement environnemental." },
  { k: 'tf', q: "L’organigramme montre la répartition des responsabilités.", a: true, e: "Vrai." },
 ]));

UNITS.e2.push(
 OL('e2d', "Coûts, marge et prix", [
  { k: 'idea', e: '💶', h: "Combien ça coûte, combien ça rapporte", p: "Pour fixer un prix, l’entreprise additionne ses coûts puis ajoute une marge. La TVA s’ajoute ensuite pour le client.", svg: 'marge' },
  { k: 'key', h: "Les formules", f: "Coût de revient = matériel + main-d’œuvre + frais · Marge = prix de vente HT − coût de revient · Prix TTC = prix HT × 1,20 (TVA 20 %)", p: "Charges <b>fixes</b> (loyer, assurance) : ne bougent pas. Charges <b>variables</b> (matériel) : suivent l’activité." },
  { k: 'ex', h: "Exemple guidé", d: "Pose d’un tableau : matériel 400 €, main-d’œuvre 300 €. Prix de vente HT : 900 €.", st: ["Coût de revient = 400 + 300 = 700 €.", "Marge = 900 − 700 = 200 €.", "Prix TTC = 900 × 1,20 = 1 080 €."] },
  { k: 'n', q: "Prix HT 500 €, coût 380 €. Marge ?", a: 120, u: '€', e: "500 − 380 = <b>120 €</b>." },
  { k: 'n', q: "Prix HT 250 €. Prix TTC avec TVA 20 % ?", a: 300, u: '€', e: "250 × 1,20 = <b>300 €</b>." },
  { k: 'tf', q: "Le loyer de l’atelier est une charge fixe.", a: true, e: "Vrai : il ne dépend pas du nombre de chantiers." },
 ]),
 OL('e2e', "Lire son bulletin de paie", [
  { k: 'idea', e: '🧾', h: "Du brut au net", p: "Le contrat indique un salaire brut. Des cotisations sont retirées (santé, retraite, chômage) : ce qui arrive sur ton compte est le salaire net.", svg: 'paie', ana: "Comme une facture TTC qu’on décompose : le brut est le gros chiffre, les cotisations financent la protection sociale, le net est ce qui te reste." },
  { k: 'key', h: "À retenir", f: "Net ≈ brut − environ 22 % de cotisations salariales (ordre de grandeur pour un non-cadre) · L’employeur paie en plus des cotisations patronales · Le bulletin est à garder sans limite de durée", p: "Le bulletin indique aussi les heures, les congés et le net à payer avant impôt." },
  { k: 'q', q: "Le salaire écrit sur le contrat de travail est en général :", o: ["le brut", "le net", "le TTC", "le HT"], a: 0, e: "On négocie et on écrit le salaire <b>brut</b>." },
  { k: 'q', q: "À quoi servent les cotisations sociales ?", o: ["à financer la santé, la retraite et le chômage", "à payer le patron", "à acheter du matériel", "à rien"], a: 0, e: "Elles financent la protection sociale." },
  { k: 'tf', q: "Le salaire net est plus élevé que le salaire brut.", a: false, e: "Faux : net = brut moins les cotisations." },
 ]),
 OL('e2f', "Les contrats de travail", [
  { k: 'idea', e: '✍️', h: "Quel contrat pour quel besoin ?", p: "Le CDI est la forme normale du contrat de travail. Les autres contrats répondent à des besoins précis et sont encadrés par la loi." },
  { k: 'key', h: "Les contrats", f: "CDI : sans date de fin · CDD : pour un besoin temporaire, 18 mois maximum dans le cas général, renouvelable 2 fois · Intérim (CTT) : via une agence · Apprentissage : travail + formation", p: "Un CDD qui ne respecte pas les règles peut être requalifié en CDI." },
  { k: 'n', q: "Durée maximale d’un CDD dans le cas général (en mois) ?", a: 18, u: 'mois', e: "<b>18 mois</b>, renouvellements compris." },
  { k: 'q', q: "Combien de fois un CDD peut-il être renouvelé ?", o: ["2 fois", "jamais", "5 fois", "sans limite"], a: 0, e: "<b>2 fois</b>, dans la limite de la durée maximale." },
  { k: 'match', q: "Associe", p: [["CDI", "sans date de fin"], ["CDD", "besoin temporaire"], ["CTT", "agence d’intérim"], ["Apprentissage", "travail et école"]], e: "Chaque contrat a son usage." },
 ]),
 OL('e2g', "Rompre un contrat et se former", [
  { k: 'idea', e: '🚪', h: "Quitter un emploi, progresser ensuite", p: "Un CDI peut prendre fin de plusieurs façons. Et tout au long de sa carrière, on peut se former pour évoluer." },
  { k: 'key', h: "À retenir", f: "Rupture : démission (salarié) · licenciement (employeur, avec un motif) · rupture conventionnelle (accord des deux) · Se former : CPF (compte personnel de formation) · VAE (faire reconnaître son expérience par un diplôme)", p: "Avec la VAE, un électricien expérimenté peut obtenir un BTS sans retourner à l’école à plein temps." },
  { k: 'q', q: "La rupture conventionnelle, c’est :", o: ["un accord entre salarié et employeur pour mettre fin au CDI", "un licenciement pour faute", "une démission", "une fin de CDD"], a: 0, e: "Elle repose sur l’accord des deux parties." },
  { k: 'q', q: "Que permet la VAE ?", o: ["obtenir un diplôme grâce à son expérience", "toucher le chômage", "changer de contrat", "faire grève"], a: 0, e: "Validation des acquis de l’expérience." },
  { k: 'tf', q: "Le CPF permet de financer des formations.", a: true, e: "Vrai : il se consulte sur Mon Compte Formation." },
 ]),
 OL('e2h', "Le numérique au travail", [
  { k: 'idea', e: '💻', h: "Télétravail, plateformes, déconnexion", p: "Le numérique change le travail : télétravail, applications de mise en relation avec des clients, outils de suivi de chantier. De nouveaux droits apparaissent." },
  { k: 'key', h: "À retenir", f: "Télétravail : travail hors des locaux grâce au numérique · Plateformes : mise en relation clients / travailleurs souvent indépendants · Droit à la déconnexion : inscrit dans le Code du travail par la loi de 2016, en vigueur depuis le 1er janvier 2017", p: "Un électricien ne télétravaille pas sur un chantier, mais il peut faire ses devis et ses plans à distance." },
  { k: 'q', q: "Depuis quand le droit à la déconnexion s’applique-t-il ?", o: ["le 1er janvier 2017", "1950", "1982", "2030"], a: 0, e: "Créé par la loi Travail du 8 août 2016, en vigueur le 1er janvier 2017." },
  { k: 'tf', q: "Les travailleurs des plateformes sont souvent des indépendants, pas des salariés.", a: true, e: "Vrai : c’est un débat important sur leur protection sociale." },
  { k: 'q', q: "Que permet le droit à la déconnexion ?", o: ["ne pas répondre aux messages professionnels en dehors du temps de travail", "ne jamais utiliser d’ordinateur", "être payé double", "travailler la nuit"], a: 0, e: "Il protège les temps de repos et la vie personnelle." },
 ]),
 OL('e2i', "Richesse, PIB et redistribution", [
  { k: 'idea', e: '📊', h: "Mesurer la richesse d’un pays", p: "Le PIB additionne la valeur ajoutée produite dans un pays en un an. Mais il ne dit pas tout : l’IDH ajoute la santé et l’éducation." },
  { k: 'key', h: "À retenir", f: "Valeur ajoutée = chiffre d’affaires − consommations intermédiaires · PIB = somme des valeurs ajoutées · IDH : revenu + espérance de vie + éducation · Redistribution : impôts et cotisations → prestations (allocations, retraites)", p: "La redistribution réduit les inégalités entre ménages." },
  { k: 'ex', h: "Calculer une valeur ajoutée", d: "Une entreprise réalise 200 000 € de chiffre d’affaires et achète 120 000 € de matériel et services.", st: ["VA = CA − consommations intermédiaires.", "200 000 − 120 000.", "<b>80 000 €</b> de richesse créée."] },
  { k: 'n', q: "CA 50 000 €, consommations intermédiaires 30 000 €. Valeur ajoutée ?", a: 20000, u: '€', e: "50 000 − 30 000 = <b>20 000 €</b>." },
  { k: 'q', q: "Quel indicateur tient compte de la santé et de l’éducation ?", o: ["l’IDH", "le PIB", "le chiffre d’affaires", "la TVA"], a: 0, e: "Indice de développement humain." },
  { k: 'tf', q: "Les allocations familiales sont un exemple de redistribution.", a: true, e: "Vrai." },
 ]));

// ---------------- PSE ----------------
UNITS.p1.push(
 OL('p1c', "La sécurité alimentaire", [
  { k: 'idea', e: '🥪', h: "Manger sans risque", p: "Une intoxication alimentaire peut venir d’aliments mal conservés. Sur un chantier, la gamelle reste parfois des heures au chaud dans le camion : c’est risqué." },
  { k: 'key', h: "À retenir", f: "Chaîne du froid : réfrigérateur entre 0 et 4 °C · DLC « à consommer jusqu’au » : ne pas dépasser · DDM « de préférence avant » : encore consommable après · 14 allergènes majeurs doivent être signalés", p: "Glacière, mains lavées, aliments couverts : trois gestes qui évitent l’essentiel des problèmes." },
  { k: 'q', q: "« À consommer jusqu’au 12/03 » est :", o: ["une DLC, à ne pas dépasser", "une DDM, sans danger après", "un prix", "un numéro de lot"], a: 0, e: "La DLC concerne les produits frais : au-delà, risque sanitaire." },
  { k: 'n', q: "Combien d’allergènes majeurs doivent être signalés ?", a: 14, u: '', e: "<b>14</b> allergènes réglementés (gluten, arachide, lait, œufs…)." },
  { k: 'tf', q: "Laisser un plat cuisiné plusieurs heures dans un camion en plein soleil est sans risque.", a: false, e: "Faux : la chaleur favorise la multiplication des bactéries." },
 ]),
 OL('p1d', "Énergie et développement durable", [
  { k: 'idea', e: '♻️', h: "Consommer moins et mieux", p: "Les énergies fossiles (pétrole, gaz, charbon) émettent des gaz à effet de serre. Les énergies renouvelables (soleil, vent, eau) se reconstituent. L’électricien est un acteur direct de la transition." },
  { k: 'key', h: "À retenir", f: "Fossiles : épuisables, émettrices de CO₂ · Renouvelables : solaire, éolien, hydraulique, biomasse · Étiquette énergie : de A (sobre) à G · Économiser : LED, programmation, isolation, éviter les veilles", p: "La domotique aide : couper les veilles, programmer le chauffage, suivre sa consommation." },
  { k: 'q', q: "Laquelle est une énergie renouvelable ?", o: ["le solaire", "le gaz naturel", "le charbon", "le pétrole"], a: 0, e: "Le rayonnement solaire se renouvelle chaque jour." },
  { k: 'q', q: "Sur l’étiquette énergie, la meilleure classe est :", o: ["A", "G", "D", "Z"], a: 0, e: "<b>A</b> = la plus économe." },
  { k: 'tf', q: "Programmer l’arrêt du chauffage quand la maison est vide est un geste d’économie d’énergie.", a: true, e: "Vrai : c’est exactement ce que fait un scénario domotique." },
 ]));

UNITS.p2.push(
 OL('p2d', "Le suivi de la santé au travail", [
  { k: 'idea', e: '🩺', h: "Un médecin pour les travailleurs", p: "Chaque salarié est suivi par un service de prévention et de santé au travail. Le médecin du travail vérifie que le poste ne nuit pas à la santé. Il ne soigne pas : il prévient." },
  { k: 'key', h: "À retenir", f: "Visite d’information et de prévention à l’embauche · visites régulières · Immunité : défense du corps contre les microbes · Vaccination : stimule l’immunité · Tétanos : risque réel sur chantier (coupures, rouille, terre)", p: "Pour les adultes, les rappels diphtérie-tétanos-polio sont prévus à 25, 45 et 65 ans, puis tous les 10 ans." },
  { k: 'q', q: "Le rôle du médecin du travail est surtout de :", o: ["prévenir les atteintes à la santé liées au travail", "soigner les rhumes", "contrôler le travail fait", "fixer les salaires"], a: 0, e: "C’est un rôle de <b>prévention</b>." },
  { k: 'tf', q: "Une coupure sur un chantier peut exposer au tétanos.", a: true, e: "Vrai : d’où l’importance d’être à jour de sa vaccination." },
  { k: 'q', q: "Un vaccin agit en :", o: ["entraînant le système immunitaire", "tuant tous les microbes du corps", "remplaçant les globules", "soignant immédiatement"], a: 0, e: "Il prépare le corps à reconnaître le microbe." },
 ]),
 OL('p2e', "Déclarer et réparer un accident du travail", [
  { k: 'idea', e: '📋', h: "Des délais à respecter", p: "Un accident survenu par le fait ou à l’occasion du travail est un accident du travail. Il doit être signalé vite pour que la victime soit prise en charge." },
  { k: 'key', h: "La procédure", f: "Victime → informe l’employeur dans la journée ou au plus tard sous 24 h · Employeur → déclare à la CPAM sous 48 h (hors dimanches et jours fériés) · Victime → certificat médical", p: "Réparation : soins pris en charge, indemnités journalières, rente en cas de séquelles. La faute inexcusable de l’employeur augmente l’indemnisation." },
  { k: 'n', q: "Délai maximal pour que la victime prévienne l’employeur (en heures) ?", a: 24, u: 'h', e: "<b>24 heures</b>." },
  { k: 'n', q: "Délai de déclaration par l’employeur à la CPAM (en heures) ?", a: 48, u: 'h', e: "<b>48 heures</b>, dimanches et jours fériés non compris." },
  { k: 'q', q: "Qui déclare l’accident du travail à la CPAM ?", o: ["l’employeur", "la victime", "le médecin du travail", "un collègue"], a: 0, e: "C’est une obligation de l’<b>employeur</b>." },
  { k: 'tf', q: "Un accident survenu sur le trajet domicile-travail peut être reconnu comme accident de trajet.", a: true, e: "Vrai : il est pris en charge selon des règles proches." },
 ]),
 OL('p2f', "Les risques psychosociaux", [
  { k: 'idea', e: '🧠', h: "Quand le travail pèse sur le moral", p: "Les risques psychosociaux (RPS) regroupent le stress, les violences (internes ou venant de clients) et l’épuisement professionnel. Ils ont des effets sur la santé physique et mentale.", ana: "Comme un câble trop chargé : il chauffe peu à peu. Si on ne réduit pas la charge, il finit par lâcher." },
  { k: 'key', h: "À retenir", f: "Causes : surcharge, délais intenables, manque d’autonomie, conflits, insécurité de l’emploi · Effets : troubles du sommeil, irritabilité, maladies · Prévention : organisation du travail, dialogue, soutien", p: "En parler à son tuteur, au médecin du travail ou aux représentants du personnel est un réflexe utile." },
  { k: 'q', q: "Lequel est un facteur de risque psychosocial ?", o: ["des délais impossibles à tenir", "un casque bien réglé", "une pause déjeuner", "un éclairage correct"], a: 0, e: "La pression temporelle est un facteur classique." },
  { k: 'tf', q: "Les RPS peuvent avoir des conséquences sur la santé physique.", a: true, e: "Vrai : maux de dos, troubles digestifs, maladies cardio-vasculaires." },
  { k: 'q', q: "Un client agressif au téléphone relève de :", o: ["violences externes", "risque électrique", "risque chimique", "bruit"], a: 0, e: "Les violences externes font partie des RPS." },
 ]),
 OL('p2g', "Activité physique et TMS", [
  { k: 'idea', e: '💪', h: "Préserver son corps pour toute une carrière", p: "Les troubles musculosquelettiques (TMS) touchent les muscles, tendons et nerfs : épaule, poignet, dos. Ils viennent de gestes répétés, de postures forcées et d’efforts." },
  { k: 'key', h: "À retenir", f: "Facteurs : répétition, bras au-dessus des épaules, charges, vibrations, froid · Prévention : outils adaptés, alterner les tâches, échauffement, plateforme plutôt qu’escabeau", p: "Une activité physique régulière renforce les muscles et réduit le risque." },
  { k: 'q', q: "Tirer des câbles au plafond pendant des heures sollicite surtout :", o: ["les épaules", "les genoux uniquement", "les yeux", "l’ouïe"], a: 0, e: "Bras au-dessus des épaules : risque pour l’épaule." },
  { k: 'tf', q: "Alterner les tâches réduit le risque de TMS.", a: true, e: "Vrai : on évite de solliciter toujours les mêmes muscles." },
  { k: 'q', q: "Quel geste aide à prévenir les TMS ?", o: ["s’échauffer avant un travail physique", "porter seul une charge lourde", "travailler toujours dans la même posture", "supprimer les pauses"], a: 0, e: "L’échauffement prépare muscles et articulations." },
 ]),
 OL('p2h', "Analyser une situation de travail", [
  { k: 'idea', e: '🔍', h: "Travail prescrit, travail réel", p: "Le travail prescrit, c’est ce qui est demandé (la procédure). Le travail réel, c’est ce qui se passe vraiment. L’écart entre les deux révèle souvent les risques.", svg: 'prev3' },
  { k: 'key', h: "La démarche", f: "Situation → danger → personne exposée → dommage possible · Prévenir dans l’ordre : supprimer le danger · protection collective · protection individuelle · formation et information", p: "Exemple : supprimer le danger, c’est consigner l’installation. C’est plus efficace que des gants seuls." },
  { k: 'ex', h: "Exemple", d: "Remplacer un luminaire à 3 m de haut", st: ["Danger : chute et électrisation.", "Collectif : plateforme avec garde-corps, consignation du circuit.", "Individuel : casque, gants isolants. Formation : habilitation électrique."] },
  { k: 'q', q: "Quelle mesure est prioritaire ?", o: ["supprimer le danger", "porter des gants", "afficher une consigne", "faire attention"], a: 0, e: "La suppression du danger vient toujours en premier." },
  { k: 'tf', q: "Un garde-corps est une protection collective.", a: true, e: "Vrai : il protège tout le monde, sans action de chacun." },
  { k: 'q', q: "Le travail réel, c’est :", o: ["ce que l’opérateur fait vraiment", "la fiche de poste", "le contrat", "la norme"], a: 0, e: "Il diffère souvent du travail prescrit." },
 ]),
 OL('p2i', "Égalité de traitement et discriminations", [
  { k: 'idea', e: '🤝', h: "Être traité de façon juste", p: "Une discrimination est un traitement défavorable fondé sur un critère interdit par la loi, dans un domaine prévu par la loi (emploi, logement, accès aux services)." },
  { k: 'key', h: "À retenir", f: "Plus de 25 critères interdits : origine, sexe, âge, handicap, religion, apparence, lieu de résidence… · Recours : le Défenseur des droits, les représentants du personnel (CSE), l’inspection du travail", p: "L’égalité professionnelle femmes-hommes concerne aussi les salaires." },
  { k: 'q', q: "Refuser un candidat à cause de son lieu de résidence est :", o: ["une discrimination", "légal", "une démission", "une rupture conventionnelle"], a: 0, e: "Le lieu de résidence fait partie des critères interdits." },
  { k: 'q', q: "Quelle autorité indépendante peut-on saisir en cas de discrimination ?", o: ["le Défenseur des droits", "la CPAM", "la mairie", "le fournisseur"], a: 0, e: "C’est une autorité inscrite dans la Constitution." },
  { k: 'tf', q: "La loi reconnaît plus de 25 critères de discrimination.", a: true, e: "Vrai." },
 ]));

// ---------------- ARTS APPLIQUÉS et ORAL ----------------
UNITS.a1.push(
 OL('a1c', "La démarche de design", [
  { k: 'idea', e: '✏️', h: "Partir d’un besoin, pas d’une idée", p: "Le design ne consiste pas à faire « joli ». On part d’un besoin réel, on cherche plusieurs pistes, on choisit, on réalise, on présente.", svg: 'design', ana: "Comme un dépannage : on constate, on cherche plusieurs causes, on teste, on valide. On ne change pas une pièce au hasard." },
  { k: 'key', h: "Les étapes", f: "Constater (besoin, usager) · Chercher (croquis, plusieurs pistes) · Choisir (selon des critères) · Réaliser (maquette, prototype) · Présenter (justifier ses choix)", p: "Un bon dossier montre les pistes abandonnées : elles prouvent la réflexion." },
  { k: 'q', q: "Par quoi commence une démarche de design ?", o: ["l’analyse du besoin et de l’usager", "le choix de la couleur", "la réalisation finale", "le prix"], a: 0, e: "On part toujours du besoin." },
  { k: 'tf', q: "Il vaut mieux proposer plusieurs pistes avant de choisir.", a: true, e: "Vrai : on compare avant de décider." },
  { k: 'q', q: "Exemple de besoin pour un électricien-designer :", o: ["un interrupteur facile à trouver dans le noir pour une personne âgée", "un logo sans raison", "copier un modèle existant", "choisir le moins cher sans réfléchir"], a: 0, e: "Un besoin réel lié à un usager." },
 ]),
 OL('a1d', "Couleur, forme et lisibilité", [
  { k: 'idea', e: '🎨', h: "Les outils du designer", p: "Couleur, forme, contraste et typographie servent à rendre un objet ou une affiche lisible et compréhensible." },
  { k: 'key', h: "À retenir", f: "Couleurs chaudes (rouge, orange) : attirent, alertent · froides (bleu, vert) : apaisent · Contraste fort = bonne lisibilité · Pictogramme : un dessin simple qui se comprend sans mots", p: "Les pictogrammes de sécurité suivent des codes : rouge = interdiction, bleu = obligation, jaune = danger, vert = secours." },
  { k: 'match', q: "Associe la couleur du panneau à son sens", p: [["rouge", "interdiction"], ["bleu", "obligation"], ["jaune", "danger"], ["vert", "secours"]], e: "Le code couleur de la signalisation de sécurité." },
  { k: 'q', q: "Pour une étiquette de tableau électrique lisible, il faut :", o: ["un fort contraste et des mots courts", "du gris clair sur blanc", "des phrases longues", "une police décorative"], a: 0, e: "La lisibilité passe par le contraste et la simplicité." },
  { k: 'tf', q: "Un pictogramme doit pouvoir se comprendre sans texte.", a: true, e: "Vrai." },
 ]),
 OL('a1e', "Préparer l’oral de projet", [
  { k: 'idea', e: '🎤', h: "15 minutes pour convaincre", p: "L’oral de projet dure 15 minutes : 5 minutes de présentation, puis 10 minutes d’échange avec le jury. Seuls les points au-dessus de 10 comptent, et ils sont multipliés par 2 : c’est un bonus à aller chercher." },
  { k: 'key', h: "Les 5 minutes de présentation", f: "Le projet et le besoin (1 min) · Ton rôle et tes choix (2 min) · Les difficultés et comment tu les as surmontées (1 min) · Ce que tu as appris (1 min)", p: "Entraîne-toi chronomètre en main. Un support simple (photos, schéma) aide beaucoup." },
  { k: 'n', q: "Durée totale de l’oral (en minutes) ?", a: 15, u: 'min', e: "<b>15 minutes</b> : 5 + 10." },
  { k: 'q', q: "Tu obtiens 14/20. Combien de points bonus ?", o: ["8", "14", "4", "28"], a: 0, e: "(14 − 10) × 2 = <b>8 points</b>." },
  { k: 'tf', q: "Parler des difficultés rencontrées montre ta capacité à résoudre des problèmes.", a: true, e: "Vrai : le jury apprécie qu’on explique comment on s’en est sorti." },
  { k: 'q', q: "Pendant les 10 minutes d’échange, il faut :", o: ["répondre précisément et donner des exemples vécus", "réciter son texte", "rester muet", "lire ses notes"], a: 0, e: "Le jury veut voir que tu maîtrises ton projet." },
 ]));
