// ==== MATIÈRES GÉNÉRALES (2) : FRANÇAIS et HISTOIRE-GÉOGRAPHIE-EMC ====
Object.assign(SV, {
 frise45: `<svg viewBox="0 0 340 120" class="ill"><path d="M15 60 H325" class="st" style="stroke-width:3"/>${[[1945, 'ONU'], [1947, 'guerre froide'], [1955, 'Bandung'], [1957, 'traité de Rome'], [1962, 'Cuba'], [1989, 'mur de Berlin'], [1991, 'fin URSS'], [2001, '11 septembre']].map(([y, t], k) => { const x = 15 + (y - 1945) * 5.5; return `<circle cx="${x}" cy="60" r="4" style="fill:var(--acc)"/><text x="${x}" y="${k % 2 ? 84 : 44}" text-anchor="middle" class="s" style="font-weight:700">${y}</text><text x="${x}" y="${k % 2 ? 98 : 30}" text-anchor="middle" class="s">${t}</text>`; }).join('')}</svg>`,
 frisefr: `<svg viewBox="0 0 340 120" class="ill"><path d="M15 60 H325" class="st" style="stroke-width:3"/>${[[1944, 'vote des femmes'], [1950, 'SMIG'], [1958, 'Ve République'], [1962, 'Algérie · suffrage direct'], [1968, 'Mai 68'], [1975, 'loi Veil'], [1982, 'lois Auroux'], [2000, 'parité']].map(([y, t], k) => { const x = 15 + (y - 1944) * 5.5; return `<circle cx="${x}" cy="60" r="4" style="fill:var(--acc)"/><text x="${x}" y="${k % 2 ? 84 : 44}" text-anchor="middle" class="s" style="font-weight:700">${y}</text><text x="${x}" y="${k % 2 ? 98 : 30}" text-anchor="middle" class="s">${t}</text>`; }).join('')}</svg>`,
 risque: `<svg viewBox="0 0 320 150" class="ill"><circle cx="115" cy="72" r="52" style="fill:#f59e0b33;stroke:#f59e0b"/><circle cx="205" cy="72" r="52" style="fill:#3b82f633;stroke:#3b82f6"/><text x="90" y="70" text-anchor="middle" class="t">ALÉA</text><text x="90" y="88" text-anchor="middle" class="s">tempête, crue</text><text x="230" y="70" text-anchor="middle" class="t">ENJEUX</text><text x="230" y="88" text-anchor="middle" class="s">maisons, gens</text><text x="160" y="76" text-anchor="middle" class="t" style="fill:var(--bad)">RISQUE</text><text x="160" y="142" text-anchor="middle" class="s">risque = là où l’aléa rencontre des enjeux</text></svg>`,
 argu: `<svg viewBox="0 0 320 150" class="ill">${[['Idée (argument)', '#3b82f6'], ['Explication', '#8b5cf6'], ['Exemple précis', '#16a34a'], ['Mini-conclusion', '#f59e0b']].map((d, k) => `<rect x="40" y="${10 + k * 34}" width="240" height="28" rx="7" style="fill:${d[1]}22;stroke:${d[1]}"/><text x="160" y="${29 + k * 34}" text-anchor="middle" class="t">${k + 1}. ${d[0]}</text>`).join('')}</svg>`,
 pyram: `<svg viewBox="0 0 320 150" class="ill"><path d="M160 10 L290 140 H30 Z" class="wh st"/><path d="M95 75 H225 M62 108 H258" class="st"/><text x="160" y="58" text-anchor="middle" class="t">Constitution</text><text x="160" y="96" text-anchor="middle" class="t">traités (UE, CEDH…)</text><text x="160" y="128" text-anchor="middle" class="t">lois, puis décrets</text></svg>`,
});
const HL = (id, title, s) => L(id, title, s);

// ---------------- FRANÇAIS ----------------
UNITS.f1.push(
 HL('f1c', "Le vocabulaire du temps", [
  { k: 'idea', e: '⏱️', h: "Des mots précis pour un sujet sur le temps", p: "Le thème du bac jusqu’en 2027 est « Rythmes et cadences de la vie moderne : quel temps pour soi ? ». Pour bien écrire dessus, il faut des mots plus précis que « vite » ou « stress ».", ana: "C’est comme ta caisse à outils : avec seulement un marteau, tout ressemble à un clou. Avec plus de mots, tu dis exactement ce que tu penses." },
  { k: 'key', h: "Les mots à connaître", f: "cadence · rythme · accélération · urgence · immédiateté · hyperconnexion · disponibilité · loisir · temps libre · temps contraint · oisiveté · ennui · lenteur · déconnexion · procrastination", p: "<b>Temps contraint</b> : celui qu’on doit (travail, transports). <b>Temps libre</b> : celui qu’on choisit." },
  { k: 'ex', h: "Améliorer une phrase", d: "Phrase de départ : « Aujourd’hui on va trop vite et on n’a plus de temps. »", st: ["On remplace « on va trop vite » par un mot précis : l’<b>accélération</b> des rythmes.", "On précise « plus de temps » : le <b>temps libre</b> se réduit.", "Résultat : « L’accélération des rythmes de vie réduit notre temps libre. »"] },
  { k: 'match', q: "Associe chaque mot à sa définition", p: [["Oisiveté", "ne rien faire, par choix"], ["Procrastination", "remettre à plus tard"], ["Hyperconnexion", "être joignable en permanence"], ["Temps contraint", "temps imposé (travail, trajets)"]], e: "Ces mots reviennent souvent dans les textes du corpus." },
  { k: 'q', q: "Quel mot désigne le fait de couper volontairement ses écrans et ses notifications ?", o: ["la déconnexion", "la cadence", "l’urgence", "la disponibilité"], a: 0, e: "La <b>déconnexion</b> : en France, c’est même un droit pour les salariés depuis 2017." },
  { k: 'tf', q: "« Loisir » et « temps contraint » veulent dire la même chose.", a: false, e: "Faux : le loisir est choisi, le temps contraint est imposé." },
  { k: 'q', q: "Quelle phrase est la plus précise ?", o: ["L’immédiateté des messages crée une pression permanente.", "Les téléphones c’est trop.", "On a pas le temps.", "Tout va vite de nos jours."], a: 0, e: "Elle utilise un mot précis (immédiateté) et dit quel est l’effet." },
 ]),
 HL('f1d', "Les axes pour réfléchir au thème", [
  { k: 'idea', e: '🧭', h: "Quatre pistes pour ne jamais être bloqué", p: "Presque tous les sujets sur le temps peuvent se traiter avec quelques grandes questions. Les connaître, c’est avoir un plan de secours le jour de l’épreuve." },
  { k: 'key', h: "Les 4 axes", f: "1. Le temps subi (travail, cadences, urgence) · 2. Le temps gagné ou volé par la technique · 3. Le temps pour soi (loisirs, repos, ennui utile) · 4. Ralentir : choix personnel ou luxe ?", p: "Pour chaque axe, garde un exemple : un texte lu en classe, un film, une expérience de stage." },
  { k: 'ex', h: "Exemple avec ton métier", d: "Axe 2 : la technique fait-elle gagner du temps ?", st: ["Pour : la domotique automatise les volets et le chauffage, on n’y pense plus.", "Contre : on reçoit des notifications de l’application à toute heure.", "Bilan : la technique fait gagner du temps <b>si on la règle</b> pour qu’elle nous serve."] },
  { k: 'q', q: "Un texte décrit un ouvrier à la chaîne qui doit suivre le rythme de la machine. Quel axe ?", o: ["le temps subi", "le temps pour soi", "ralentir", "aucun"], a: 0, e: "C’est un rythme imposé : le temps <b>subi</b>." },
  { k: 'tf', q: "On peut défendre l’idée que l’ennui est utile.", a: true, e: "Vrai : beaucoup d’auteurs disent qu’il laisse place à l’imagination et à la réflexion." },
  { k: 'q', q: "Pourquoi utiliser un exemple tiré de ton stage ?", o: ["c’est personnel et précis, donc convaincant", "c’est interdit", "ça remplace les textes du corpus", "ça rallonge sans rien apporter"], a: 0, e: "Un exemple vécu et précis rend l’argument solide. Il complète le corpus, il ne le remplace pas." },
 ]));

UNITS.f2.push(
 HL('f2e', "Répondre aux questions de lecture", [
  { k: 'idea', e: '🔎', h: "La première partie : comprendre le corpus", p: "L’écrit de français dure 3 h et compte deux parties de 10 points. La première porte sur la lecture : des questions sur un corpus de textes et parfois d’images." },
  { k: 'key', h: "La méthode R.C.J.", f: "Reformuler la question · Citer le texte entre guillemets (avec la ligne) · Justifier : expliquer ce que la citation prouve", p: "Une réponse = une phrase complète qui reprend les mots de la question." },
  { k: 'ex', h: "Exemple guidé", d: "Question : « Quel est l’état d’esprit du narrateur ? »", st: ["Reformuler : « Le narrateur se sent épuisé et pressé. »", "Citer : il dit « je cours après des minutes qui m’échappent » (l. 12).", "Justifier : l’image de la course montre qu’il subit le temps au lieu de le maîtriser."] },
  { k: 'q', q: "Que manque-t-il à cette réponse : « Il est stressé. » ?", o: ["une citation et une justification", "une introduction", "une conclusion générale", "rien du tout"], a: 0, e: "Une affirmation seule ne prouve rien : il faut citer et expliquer." },
  { k: 'tf', q: "Une citation doit être recopiée exactement, entre guillemets.", a: true, e: "Vrai : sinon ce n’est plus une citation mais une reformulation." },
  { k: 'q', q: "« Reformuler », c’est :", o: ["dire la même idée avec ses propres mots", "recopier la phrase", "donner son avis", "résumer tout le texte"], a: 0, e: "Reformuler montre que tu as compris." },
  { k: 'match', q: "Associe la consigne à ce qu’on attend", p: [["Relevez", "recopier des mots du texte"], ["Expliquez", "dire pourquoi, avec ses mots"], ["Comparez", "points communs et différences"]], e: "Lis bien le verbe de la consigne : il dit ce qu’il faut faire." },
 ]),
 HL('f2f', "Le paragraphe argumenté", [
  { k: 'idea', e: '🧱', h: "Un paragraphe = une idée", p: "La deuxième partie est un écrit argumentatif d’au moins une quarantaine de lignes. Il se construit avec des paragraphes solides, chacun défendant une seule idée.", svg: 'argu', ana: "Comme un mur en parpaings : chaque bloc (paragraphe) porte une idée. Si un bloc est vide, le mur penche." },
  { k: 'key', h: "La structure en 4 temps", f: "Idée (argument) → Explication → Exemple précis → Mini-conclusion qui revient au sujet", p: "L’exemple doit être précis : un titre d’œuvre, un personnage, un fait, une expérience datée." },
  { k: 'ex', h: "Exemple guidé", d: "Sujet : « Les écrans nous volent-ils notre temps ? »", st: ["Idée : les écrans captent notre attention sans qu’on le décide.", "Explication : les notifications et le défilement infini sont conçus pour nous retenir.", "Exemple : on ouvre une appli pour 2 minutes et on y reste 40.", "Mini-conclusion : notre temps est donc parfois pris, pas choisi."] },
  { k: 'q', q: "Quel exemple est le plus convaincant ?", o: ["Dans « Les Temps modernes », Chaplin est broyé par la cadence de l’usine.", "Plein de gens pensent ça.", "C’est connu.", "Tout le monde le sait."], a: 0, e: "Un exemple précis et identifiable vaut beaucoup plus qu’une généralité." },
  { k: 'tf', q: "On peut mettre trois idées différentes dans le même paragraphe.", a: false, e: "Faux : une idée par paragraphe, sinon le correcteur s’y perd." },
  { k: 'q', q: "À quoi sert la mini-conclusion du paragraphe ?", o: ["à relier l’idée au sujet", "à annoncer le plan", "à citer l’auteur", "à rien"], a: 0, e: "Elle montre que l’argument répond bien à la question posée." },
 ]),
 HL('f2g', "Introduction et conclusion", [
  { k: 'idea', e: '🚪', h: "L’entrée et la sortie de ta copie", p: "L’introduction et la conclusion sont lues en premier par le correcteur. Elles doivent être courtes et claires." },
  { k: 'key', h: "Les étapes", f: "Introduction : amorce (fait, citation) → sujet reformulé en question → annonce du plan · Conclusion : bilan qui répond → ouverture", p: "Une introduction de 4 à 6 lignes suffit." },
  { k: 'ex', h: "Exemple d’introduction", d: "Sujet : « Faut-il ralentir pour mieux vivre ? »", st: ["Amorce : livraisons en une heure, messages instantanés : tout s’accélère.", "Question : ralentir est-il la clé d’une vie plus riche ?", "Plan : nous verrons d’abord ce que la vitesse apporte, puis pourquoi prendre son temps peut être nécessaire."] },
  { k: 'q', q: "Que doit contenir la conclusion ?", o: ["une réponse claire à la question, puis une ouverture", "un nouvel argument", "la copie de l’introduction", "uniquement une citation"], a: 0, e: "La conclusion répond, elle n’ajoute pas d’argument nouveau." },
  { k: 'tf', q: "L’annonce du plan se met dans l’introduction.", a: true, e: "Vrai : le correcteur sait ainsi où tu vas l’emmener." },
  { k: 'q', q: "Laquelle est une bonne ouverture ?", o: ["Et demain, l’intelligence artificielle nous rendra-t-elle du temps ?", "Voilà, j’ai fini.", "Merci de m’avoir lu.", "En conclusion, la conclusion."], a: 0, e: "Une ouverture élargit vers une question voisine." },
 ]),
 HL('f2h', "Connecteurs, accords et homophones", [
  { k: 'idea', e: '🔗', h: "La langue compte aussi", p: "Une partie des points d’écriture porte sur la langue : phrases correctes, orthographe, vocabulaire précis. Quelques règles évitent la plupart des fautes." },
  { k: 'key', h: "Les connecteurs utiles", f: "Ajouter : de plus, en outre · Opposer : cependant, pourtant, en revanche · Cause : car, en effet · Conséquence : donc, ainsi, c’est pourquoi · Conclure : en somme, finalement", p: "Un connecteur au début de chaque paragraphe guide le lecteur." },
  { k: 'key', h: "Les homophones pièges", f: "a / à (remplace par « avait ») · et / est (remplace par « était ») · son / sont (« étaient ») · ce / se (« cela » → ce) · ou / où (« ou bien » → ou)", p: "Le truc : remplace le mot par son « test ». Si la phrase marche, c’est la bonne forme." },
  { k: 'q', q: "« Le temps libre ___ devenu rare. » ", o: ["est", "et", "ai", "es"], a: 0, e: "On peut dire « était devenu » : c’est le verbe <b>être</b>, donc « est »." },
  { k: 'q', q: "Quel connecteur exprime une opposition ?", o: ["cependant", "de plus", "donc", "en effet"], a: 0, e: "« Cependant » introduit une idée contraire." },
  { k: 'tf', q: "« Il va à l’atelier » : on écrit « à » car on ne peut pas dire « il va avait l’atelier ».", a: true, e: "Vrai : le test « avait » ne marche pas, donc c’est la préposition « à »." },
  { k: 'match', q: "Associe le connecteur à son rôle", p: [["donc", "conséquence"], ["car", "cause"], ["en outre", "ajout"], ["pourtant", "opposition"]], e: "Varier les connecteurs rend l’argumentation claire." },
 ]));

// ---------------- HISTOIRE ----------------
UNITS.h1.push(
 HL('h1c', "1955 : Bandung et le Tiers-Monde", [
  { k: 'idea', e: '🌍', h: "Ni Washington, ni Moscou", p: "Après 1945, les empires coloniaux se défont : l’Inde et le Pakistan deviennent indépendants en 1947. En 1955, des pays d’Asie et d’Afrique se réunissent à Bandung (Indonésie) : ils refusent de choisir un camp dans la guerre froide.", svg: 'frise45', ana: "Comme dans une cour d’école où deux bandes rivales recrutent : certains décident de ne rejoindre aucune bande et de se regrouper entre eux." },
  { k: 'key', h: "Les repères", f: "1947 : indépendance de l’Inde et du Pakistan · 1949 : naissance de la Chine populaire · 1955 : conférence de Bandung · 1971 : la Chine populaire siège au Conseil de sécurité de l’ONU", p: "On parle de <b>Tiers-Monde</b> et de <b>non-alignement</b> : ces pays veulent peser sans dépendre des deux Grands." },
  { k: 'q', q: "Que dénoncent les pays réunis à Bandung ?", o: ["le colonialisme et la division du monde en deux blocs", "l’ONU", "le commerce", "la démocratie"], a: 0, e: "Ils condamnent le colonialisme et refusent l’alignement sur un bloc." },
  { k: 'n', q: "En quelle année se tient la conférence de Bandung ?", a: 1955, u: '', e: "<b>1955</b>, en Indonésie." },
  { k: 'tf', q: "En 1971, la Chine populaire obtient le siège de la Chine au Conseil de sécurité de l’ONU.", a: true, e: "Vrai : elle devient une puissance qui compte dans les décisions mondiales." },
  { k: 'q', q: "Que signifie « non-aligné » ?", o: ["qui ne rejoint ni le bloc américain ni le bloc soviétique", "qui refuse l’indépendance", "qui est en guerre", "qui fait partie de l’OTAN"], a: 0, e: "Le non-alignement est une troisième voie." },
 ]),
 HL('h1d', "1957 : la construction européenne", [
  { k: 'idea', e: '🇪🇺', h: "Faire la paix par l’économie", p: "Après deux guerres mondiales, des pays d’Europe de l’Ouest décident de coopérer. En 1957, le traité de Rome crée la Communauté économique européenne (CEE) à six pays, dont la France et l’Allemagne de l’Ouest.", ana: "Comme deux voisins qui se disputaient et qui décident d’ouvrir un atelier ensemble : quand on travaille ensemble, on a intérêt à s’entendre." },
  { k: 'key', h: "Les étapes", f: "1957 : traité de Rome (CEE, 6 pays) · 1992 : traité de Maastricht (Union européenne, citoyenneté européenne, projet d’euro) · 2002 : l’euro en pièces et billets", p: "L’Europe devient un acteur de la mondialisation, avec un grand marché commun." },
  { k: 'q', q: "Quel traité crée la CEE en 1957 ?", o: ["le traité de Rome", "le traité de Maastricht", "le traité de Versailles", "la Charte de l’ONU"], a: 0, e: "Le traité de <b>Rome</b>, signé par six pays." },
  { k: 'tf', q: "Le traité de Maastricht (1992) crée l’Union européenne.", a: true, e: "Vrai : il fonde l’UE et la citoyenneté européenne." },
  { k: 'q', q: "Pourquoi construire l’Europe après 1945 ?", o: ["pour garantir la paix et reconstruire l’économie", "pour faire la guerre à l’Amérique", "pour supprimer les États", "pour coloniser l’Afrique"], a: 0, e: "La paix et la prospérité sont les objectifs de départ." },
 ]),
 HL('h1e', "Après 1991 : un nouveau monde", [
  { k: 'idea', e: '🧱', h: "La fin de la guerre froide", p: "En 1989, le mur de Berlin tombe. En 1991, l’URSS disparaît : les États-Unis restent la seule superpuissance. Mais le monde ne devient pas pour autant paisible.", svg: 'frise45' },
  { k: 'key', h: "Les repères", f: "1962 : crise de Cuba (le monde au bord de la guerre nucléaire) · 1975 : accords d’Helsinki (détente) · 1989 : chute du mur · 1991 : guerre du Golfe et fin de l’URSS · 2001 : attentats du 11 septembre", p: "Après 2001, le terrorisme et l’affirmation de nouvelles puissances, comme la Chine, changent le jeu." },
  { k: 'match', q: "Associe l’année à l’événement", p: [["1962", "crise de Cuba"], ["1989", "chute du mur de Berlin"], ["1991", "fin de l’URSS"], ["2001", "attentats du 11 septembre"]], e: "Ces repères sont exigés au bac." },
  { k: 'q', q: "Après 1991, quelle puissance domine le monde ?", o: ["les États-Unis", "l’URSS", "la France", "le Japon"], a: 0, e: "On parle d’hyperpuissance américaine." },
  { k: 'tf', q: "La crise de Cuba de 1962 oppose les États-Unis et l’URSS à propos de missiles nucléaires.", a: true, e: "Vrai : elle se termine par le retrait des missiles soviétiques." },
 ]));

UNITS.h2.push(
 HL('h2c', "1958-1962 : la Ve République", [
  { k: 'idea', e: '🏛️', h: "Une nouvelle Constitution", p: "En 1958, en pleine guerre d’Algérie, le général de Gaulle revient au pouvoir. Une nouvelle Constitution donne un rôle fort au président : c’est la Ve République, toujours en place aujourd’hui.", svg: 'frisefr' },
  { k: 'key', h: "Les repères", f: "1954-1962 : guerre d’Algérie · 1958 : Constitution de la Ve République · 1962 : indépendance de l’Algérie et élection du président au suffrage universel direct", p: "Depuis 1962, ce sont les citoyens qui élisent directement le président." },
  { k: 'q', q: "Depuis 1962, comment le président est-il élu ?", o: ["au suffrage universel direct, par les citoyens", "par les députés", "par le Premier ministre", "par tirage au sort"], a: 0, e: "La réforme de 1962 a été adoptée par référendum." },
  { k: 'n', q: "En quelle année l’Algérie devient-elle indépendante ?", a: 1962, u: '', e: "<b>1962</b>, après huit ans de guerre." },
  { k: 'tf', q: "La Constitution de la Ve République date de 1958.", a: true, e: "Vrai." },
 ]),
 HL('h2d', "L’État-providence", [
  { k: 'idea', e: '🛡️', h: "Protéger chacun contre les risques de la vie", p: "À la Libération, la France crée la Sécurité sociale (1945) : maladie, vieillesse, famille. En 1950, un salaire minimum est créé, le SMIG, qui deviendra le SMIC en 1970.", ana: "Comme une cagnotte commune : tout le monde cotise quand il travaille, et celui qui tombe malade ou prend sa retraite est aidé." },
  { k: 'key', h: "À retenir", f: "1944 : droit de vote des femmes · 1945 : Sécurité sociale · 1950 : SMIG · 1982 : lois Auroux (nouveaux droits des salariés) · 1985 : création du bac professionnel", p: "L’État-providence, c’est un État qui protège et redistribue." },
  { k: 'q', q: "Que protège la Sécurité sociale ?", o: ["la santé, la retraite et la famille", "uniquement les patrons", "les frontières", "les entreprises étrangères"], a: 0, e: "Elle couvre les grands risques de la vie." },
  { k: 'tf', q: "Le bac professionnel a été créé en 1985.", a: true, e: "Vrai : ton diplôme fait partie de l’histoire de la démocratisation de l’école." },
  { k: 'q', q: "Le SMIG, créé en 1950, est :", o: ["un salaire minimum garanti", "un impôt", "un syndicat", "un parti politique"], a: 0, e: "Salaire minimum interprofessionnel garanti." },
 ]),
 HL('h2e', "1968-2005 : de nouveaux droits", [
  { k: 'idea', e: '✊', h: "La société change, la loi suit", p: "Mai 1968 exprime une envie de liberté. Dans les années suivantes, de nombreuses lois accordent de nouveaux droits, notamment aux jeunes et aux femmes." },
  { k: 'key', h: "Les repères", f: "1974 : majorité à 18 ans · 1975 : loi Veil (IVG) et loi Haby (collège unique) · 2000 : loi sur la parité en politique · 2003 : décentralisation inscrite dans la Constitution · 2005 : Charte de l’environnement", p: "La démocratie s’élargit : plus de citoyens, plus d’égalité, plus de pouvoirs locaux." },
  { k: 'match', q: "Associe la loi à son contenu", p: [["1974", "majorité à 18 ans"], ["1975 (Veil)", "droit à l’IVG"], ["2000", "parité femmes-hommes en politique"], ["2005", "Charte de l’environnement"]], e: "Ces lois montrent l’approfondissement de la démocratie." },
  { k: 'q', q: "Que veut dire « parité » ?", o: ["autant de femmes que d’hommes candidats", "un seul parti", "le vote obligatoire", "l’égalité des salaires"], a: 0, e: "La loi de 2000 favorise l’égal accès aux mandats." },
  { k: 'tf', q: "La loi Haby de 1975 crée le collège unique.", a: true, e: "Vrai : tous les élèves vont dans le même type de collège." },
 ]));

// ---------------- GÉOGRAPHIE ----------------
(function () { const c = CHAPTERS.find(x => x.id === 'h3'); if (c) c.title = 'Géographie 1 : l’accès aux ressources'; })();
UNITS.h3.push(
 HL('h3c', "Les conflits d’usage de l’eau", [
  { k: 'idea', e: '💧', h: "Une ressource, plusieurs besoins", p: "Il y a conflit d’usage quand plusieurs acteurs veulent la même ressource pour des usages différents : boire, irriguer, produire de l’électricité, préserver la nature.", ana: "Comme une seule prise de courant pour quatre appareils : il faut décider qui branche quoi, et quand." },
  { k: 'key', h: "Deux exemples à connaître", f: "En France : les « bassines » de Sainte-Soline (Deux-Sèvres), réserves d’eau pour l’irrigation contestées · Dans le monde : le Grand barrage de la Renaissance sur le Nil, inauguré par l’Éthiopie en 2025, contesté par l’Égypte", p: "L’Égypte dépend presque entièrement du Nil pour son eau : elle craint une baisse du débit." },
  { k: 'ex', h: "Analyser un conflit", d: "Les bassines de Sainte-Soline", st: ["Ressource : l’eau des nappes souterraines.", "Acteurs : agriculteurs irrigants, associations écologistes, État, habitants.", "Enjeu : stocker l’eau l’hiver pour irriguer l’été, ou la laisser aux nappes et aux milieux naturels ?"] },
  { k: 'q', q: "Qu’est-ce qu’un conflit d’usage ?", o: ["une opposition entre acteurs qui veulent utiliser une même ressource", "une guerre entre deux armées", "une panne d’électricité", "un désaccord sur un prix"], a: 0, e: "C’est la définition clé du thème." },
  { k: 'tf', q: "Le Grand barrage de la Renaissance est construit par l’Éthiopie sur le Nil.", a: true, e: "Vrai : il a été inauguré en septembre 2025." },
  { k: 'q', q: "À Sainte-Soline, l’eau des bassines sert surtout :", o: ["à l’irrigation agricole", "à produire de l’électricité", "aux piscines", "à l’industrie nucléaire"], a: 0, e: "Ce sont des réserves pour l’irrigation." },
 ]),
 HL('h3d', "Nourrir le monde et les ODD", [
  { k: 'idea', e: '🌾', h: "L’insécurité alimentaire", p: "Une partie de l’humanité n’a pas accès à une nourriture suffisante et saine. L’ONU a fixé en 2015 des Objectifs de développement durable (ODD) à atteindre d’ici 2030, dont « faim zéro » et « eau propre »." },
  { k: 'key', h: "À retenir", f: "17 ODD adoptés par l’ONU en 2015, horizon 2030 · ODD 2 : faim zéro · ODD 6 : eau propre · ODD 7 : énergie propre et abordable", p: "Ton métier touche directement l’ODD 7 : installer du solaire ou des équipements économes, c’est y contribuer." },
  { k: 'n', q: "Combien d’Objectifs de développement durable l’ONU a-t-elle adoptés ?", a: 17, u: '', e: "<b>17</b> ODD, en 2015." },
  { k: 'q', q: "Quel ODD concerne directement un électricien qui pose des panneaux solaires ?", o: ["énergie propre et abordable", "vie aquatique", "faim zéro", "paix et justice"], a: 0, e: "L’ODD 7." },
  { k: 'tf', q: "Les ODD doivent être atteints d’ici 2030.", a: true, e: "Vrai : c’est l’Agenda 2030." },
 ]),
 HL('h3e', "Aménager pour accéder aux ressources", [
  { k: 'idea', e: '🏗️', h: "Qui décide d’un aménagement ?", p: "Un parc éolien, une ligne électrique, une station d’épuration : chaque aménagement fait intervenir plusieurs acteurs, avec des intérêts parfois opposés." },
  { k: 'key', h: "Les acteurs", f: "État (autorise, finance) · collectivités : région, département, intercommunalité, commune · entreprises · associations · habitants (consultés, parfois opposés)", p: "Un projet réussi cherche un équilibre entre économie, environnement et société : c’est le développement durable." },
  { k: 'ex', h: "Exemple", d: "Un parc éolien en mer au large de la Vendée", st: ["Intérêt : produire une électricité renouvelable.", "Oppositions possibles : pêcheurs, paysage, oiseaux.", "Réponse : concertation, études d’impact, compensations."] },
  { k: 'q', q: "Quelle collectivité est la plus proche des habitants ?", o: ["la commune", "la région", "l’Union européenne", "l’État"], a: 0, e: "La commune, avec son maire." },
  { k: 'tf', q: "Le développement durable cherche à concilier économie, environnement et société.", a: true, e: "Vrai : ce sont ses trois piliers." },
  { k: 'q', q: "Pourquoi organiser une concertation avant un projet ?", o: ["pour écouter les habitants et éviter les blocages", "parce que c’est un loisir", "pour retarder volontairement", "pour choisir l’entreprise la plus chère"], a: 0, e: "Elle permet d’ajuster le projet avant de le lancer." },
 ]));

// Chapitre risques : on y déplace la leçon existante sur les risques
(function () {
 const i = UNITS.h3.findIndex(l => /risque/i.test(l.title)); const moved = i >= 0 ? UNITS.h3.splice(i, 1) : [];
 addChap('h3', { id: 'h5', pole: 'HG', title: 'Géographie 2 : les sociétés face aux risques' }, moved.concat([
 HL('h5a', "Aléa, enjeux, vulnérabilité", [
  { k: 'idea', e: '⚠️', h: "Le risque, c’est une rencontre", p: "Un risque naît quand un aléa (phénomène dangereux) menace des enjeux (personnes, maisons, réseaux). Une tempête au milieu de l’océan n’est pas un risque pour nous ; la même tempête sur une ville en est un.", svg: 'risque', ana: "Comme un court-circuit : il faut à la fois un défaut (l’aléa) et quelque chose à abîmer (les enjeux). Le disjoncteur réduit la vulnérabilité." },
  { k: 'key', h: "Les mots clés", f: "Aléa : phénomène possible (crue, tempête, séisme) · Enjeux : ce qui peut être touché · Vulnérabilité : fragilité face à l’aléa · Résilience : capacité à se relever", p: "On peut rarement supprimer l’aléa. On agit surtout sur la vulnérabilité." },
  { k: 'match', q: "Associe le mot à l’exemple", p: [["Aléa", "une submersion marine"], ["Enjeu", "un lotissement en bord de mer"], ["Vulnérabilité", "des maisons de plain-pied sans étage refuge"], ["Résilience", "un village qui se reconstruit et s’adapte"]], e: "Le risque combine aléa et vulnérabilité des enjeux." },
  { k: 'q', q: "Que peut-on le plus facilement réduire ?", o: ["la vulnérabilité", "la force des tempêtes", "la marée", "le climat d’une année"], a: 0, e: "Construire mieux, alerter, informer : on réduit la vulnérabilité." },
  { k: 'tf', q: "Sans enjeux humains, il n’y a pas de risque au sens géographique.", a: true, e: "Vrai : le risque concerne les sociétés." },
 ]),
 HL('h5b', "Étude de cas : Xynthia (2010)", [
  { k: 'idea', e: '🌊', h: "Une nuit de février en Vendée", p: "Dans la nuit du 27 au 28 février 2010, la tempête Xynthia, combinée à une forte marée, provoque une submersion marine sur la côte atlantique. Elle fait 47 morts en France, dont 29 à La Faute-sur-Mer, en Vendée." },
  { k: 'key', h: "Pourquoi un tel bilan ?", f: "Aléa : vent violent + fort coefficient de marée + nuit · Vulnérabilité : maisons construites derrière une digue, en zone basse, souvent de plain-pied · Défaillances : digue qui cède, alerte peu comprise", p: "Les juges ont relevé que le quartier détruit avait été construit dans une zone qui aurait dû être inconstructible." },
  { k: 'ex', h: "Ce qui a changé ensuite", d: "Les leçons de Xynthia", st: ["Des centaines de maisons en zone dangereuse ont été rachetées puis démolies.", "Les plans de prévention ont été renforcés sur le littoral.", "La vigilance « vagues-submersion » a été créée pour mieux alerter."] },
  { k: 'n', q: "Combien de victimes à La Faute-sur-Mer ?", a: 29, u: '', e: "<b>29</b> morts, sur 47 en France." },
  { k: 'q', q: "Quel est l’aléa principal de Xynthia sur le littoral vendéen ?", o: ["une submersion marine", "un séisme", "un feu de forêt", "une avalanche"], a: 0, e: "La mer a envahi les terres basses." },
  { k: 'tf', q: "Une partie du bilan s’explique par l’urbanisation de zones basses derrière une digue.", a: true, e: "Vrai : c’est la vulnérabilité qui a aggravé la catastrophe." },
 ]),
 HL('h5c', "Les acteurs et les outils de prévention", [
  { k: 'idea', e: '🧑‍⚖️', h: "Chacun son rôle", p: "Face aux risques, l’État, le maire et les habitants ont chacun des responsabilités. Des documents officiels organisent la prévention et la gestion de crise." },
  { k: 'key', h: "Les outils", f: "PPR (plan de prévention des risques) : fait par l’État, il dit où on peut construire (loi Barnier, 1995) · DICRIM : le maire informe les habitants · PCS (plan communal de sauvegarde) : le maire organise la crise · ORSEC : le préfet organise les secours", p: "Toi aussi tu es acteur : en installant un éclairage de secours ou une alarme, tu protèges." },
  { k: 'match', q: "Associe le document à son auteur", p: [["PPR", "l’État (préfet)"], ["DICRIM", "le maire"], ["PCS", "le maire"], ["ORSEC", "le préfet"]], e: "Prévention par l’État, information et sauvegarde par la commune." },
  { k: 'q', q: "Le PPR sert surtout à :", o: ["réglementer la construction selon les risques", "fixer le prix des maisons", "élire le maire", "prévoir la météo"], a: 0, e: "Il délimite des zones (rouges, bleues) avec des règles." },
  { k: 'tf', q: "Le DICRIM informe la population des risques de la commune.", a: true, e: "Vrai : c’est le document d’information communal." },
 ]),
 HL('h5d', "Les littoraux menacés : Miquelon", [
  { k: 'idea', e: '🏘️', h: "Déplacer tout un village", p: "À Miquelon (Saint-Pierre-et-Miquelon, au sud de Terre-Neuve), le village est menacé par la montée des eaux et l’érosion. Il est en train d’être relocalisé à environ 2 km, sur des terres plus hautes : une première en France." },
  { k: 'key', h: "Les solutions possibles sur un littoral", f: "Protéger (digues, enrochements) · S’adapter (maisons sur pilotis, étage refuge) · Se retirer (recul stratégique, relocalisation)", p: "Le recul coûte cher et touche à l’attachement des habitants à leur lieu de vie. Il a été accéléré après la tempête Fiona de 2022." },
  { k: 'q', q: "Quelle solution est choisie à Miquelon ?", o: ["déplacer le village sur des terres plus hautes", "construire un mur de 30 m", "ne rien faire", "évacuer l’archipel entier"], a: 0, e: "C’est une relocalisation." },
  { k: 'tf', q: "Le recul stratégique consiste à déplacer les enjeux loin du danger.", a: true, e: "Vrai : on ne lutte plus contre la mer, on s’en éloigne." },
  { k: 'q', q: "Pourquoi la relocalisation est-elle difficile ?", o: ["elle coûte cher et les habitants sont attachés à leur lieu", "elle est interdite", "elle est trop rapide", "elle ne concerne personne"], a: 0, e: "Coût, organisation et attachement au lieu de vie." },
 ]),
 ]));
})();

// ---------------- EMC ----------------
UNITS.h4.push(
 HL('h4c', "Opinion publique, médias et numérique", [
  { k: 'idea', e: '📱', h: "Débattre à l’ère des réseaux", p: "En démocratie, l’opinion publique s’exprime dans les médias, les sondages et aujourd’hui les réseaux sociaux. Ils permettent à chacun de s’exprimer, mais favorisent aussi les fausses informations et les bulles d’opinion.", ana: "Comme un capteur mal calibré : si tu ne regardes qu’une seule source, ta mesure est faussée. Il faut croiser." },
  { k: 'key', h: "Les réflexes", f: "Qui parle ? (source) · Quand ? (date) · Est-ce repris ailleurs ? (croiser) · Est-ce un fait ou une opinion ?", p: "Les algorithmes montrent surtout ce qui nous ressemble : c’est la « bulle de filtre »." },
  { k: 'q', q: "Que faire avant de partager une information choquante ?", o: ["vérifier la source et la croiser", "la partager vite", "la modifier", "l’envoyer à tous ses contacts"], a: 0, e: "Vérifier, c’est le réflexe citoyen." },
  { k: 'tf', q: "Une bulle de filtre nous montre surtout des contenus proches de nos idées.", a: true, e: "Vrai : ça réduit la diversité des points de vue." },
  { k: 'match', q: "Fait ou opinion ?", p: [["« Le texte a été voté le 12 mai »", "fait"], ["« Cette loi est injuste »", "opinion"], ["« 52 % des votants ont dit oui »", "fait"]], e: "Un fait se vérifie ; une opinion se discute." },
 ]),
 HL('h4d', "La démocratie participative", [
  { k: 'idea', e: '🗳️', h: "Participer au-delà du vote", p: "Voter est essentiel, mais les citoyens peuvent aussi participer autrement : référendum, consultations, budgets participatifs, conventions de citoyens tirés au sort." },
  { k: 'key', h: "Un exemple à connaître", f: "Convention citoyenne pour le climat : 150 citoyens tirés au sort, d’octobre 2019 à juin 2020 · 149 propositions remises au gouvernement", p: "Une partie de ces propositions a inspiré la loi « Climat et résilience »." },
  { k: 'q', q: "Comment ont été choisis les membres de la Convention citoyenne pour le climat ?", o: ["par tirage au sort", "par élection", "par concours", "par les partis"], a: 0, e: "Ils ont été <b>tirés au sort</b> pour représenter la diversité des Français." },
  { k: 'n', q: "Combien de citoyens composaient cette convention ?", a: 150, u: '', e: "<b>150</b> citoyens." },
  { k: 'tf', q: "Un budget participatif permet aux habitants de choisir certains projets financés par leur commune.", a: true, e: "Vrai : c’est une forme de démocratie participative locale." },
  { k: 'q', q: "Quelle est une limite de la démocratie participative ?", o: ["les décideurs ne sont pas obligés de suivre les propositions", "elle est interdite", "elle remplace le vote", "elle ne concerne que les élus"], a: 0, e: "Les élus gardent la décision finale, d’où parfois de la déception." },
 ]),
 HL('h4e', "Droit européen et droit international", [
  { k: 'idea', e: '⚖️', h: "Des règles au-dessus de la loi", p: "La loi française doit respecter la Constitution, mais aussi les traités signés par la France : traités européens, Convention européenne des droits de l’homme, engagements de l’ONU.", svg: 'pyram', ana: "Comme les normes électriques : la NF C 15-100 s’applique chez toi, mais elle doit elle-même respecter des normes européennes et internationales." },
  { k: 'key', h: "Les institutions", f: "UE : Parlement européen (élu), Conseil, Commission, Cour de justice · CEDH : Cour européenne des droits de l’homme (Strasbourg) · ONU : Assemblée générale, Conseil de sécurité", p: "Un citoyen français peut saisir la Cour européenne des droits de l’homme après avoir épuisé les recours en France." },
  { k: 'q', q: "Quelle institution européenne est élue directement par les citoyens ?", o: ["le Parlement européen", "la Commission européenne", "la Cour de justice", "le Conseil de sécurité"], a: 0, e: "Les députés européens sont élus au suffrage universel." },
  { k: 'tf', q: "La Cour européenne des droits de l’homme est une institution de l’Union européenne.", a: false, e: "Faux : elle dépend du Conseil de l’Europe, une organisation différente de l’UE." },
  { k: 'q', q: "Qui peut décider d’une intervention armée au nom de l’ONU ?", o: ["le Conseil de sécurité", "le Parlement européen", "le maire", "la CEDH"], a: 0, e: "Le Conseil de sécurité, où cinq membres permanents ont un droit de veto." },
 ]));

// ---------------- MÉTHODES HG-EMC ----------------
addChap('h4', { id: 'h6', pole: 'HG', title: 'Méthodes pour l’épreuve d’HG-EMC' }, [
 HL('h6a', "Comment se passe l’épreuve", [
  { k: 'idea', e: '📝', h: "2 h 30, trois parties obligatoires", p: "L’épreuve d’histoire-géographie-EMC dure 2 h 30, coefficient 2,5. Tu traites obligatoirement l’histoire, la géographie et l’EMC." },
  { k: 'key', h: "La structure habituelle", f: "Une partie sur 6 points : questions courtes, repères, parfois une frise ou un croquis à compléter · Une partie sur 8 points : étude de documents puis texte rédigé · EMC sur 6 points : dossier, enjeux, avis argumenté", p: "Ces dernières années, les sujets ont souvent mis l’histoire sur 6 points et la géographie sur 8, mais l’ordre peut changer : lis bien le sujet." },
  { k: 'q', q: "Combien de temps dure l’épreuve ?", o: ["2 h 30", "1 h", "4 h", "3 h"], a: 0, e: "<b>2 h 30</b>." },
  { k: 'tf', q: "On peut choisir de ne pas traiter l’EMC.", a: false, e: "Faux : les trois parties sont obligatoires." },
  { k: 'q', q: "Sur combien de points compte l’EMC ?", o: ["6", "2", "10", "14"], a: 0, e: "<b>6 points</b>." },
 ]),
 HL('h6b', "Analyser un document", [
  { k: 'idea', e: '🗂️', h: "Présenter avant d’expliquer", p: "Avant de répondre aux questions, on identifie le document. C’est comme lire la plaque signalétique d’un appareil avant de l’utiliser." },
  { k: 'key', h: "La méthode N.A.D.S.", f: "Nature (texte, carte, photo, graphique) · Auteur · Date · Sujet (de quoi ça parle) · puis : relever les infos et les relier à tes connaissances", p: "La date est essentielle : un discours de 1947 ne dit pas la même chose qu’un article de 2025." },
  { k: 'ex', h: "Exemple", d: "« Document 1 : extrait du rapport du comité militaire sur l’OTAN, 1954. »", st: ["Nature : un rapport officiel.", "Auteur : le comité militaire de l’OTAN.", "Date : 1954, en pleine guerre froide.", "Sujet : le rôle militaire de l’OTAN face au bloc soviétique."] },
  { k: 'q', q: "Que signifie le « N » de N.A.D.S. ?", o: ["nature du document", "nombre de lignes", "note", "nom du candidat"], a: 0, e: "La nature : texte, carte, photo…" },
  { k: 'tf', q: "On peut répondre uniquement avec le document, sans connaissances.", a: false, e: "Faux : on attend aussi tes connaissances du cours." },
  { k: 'q', q: "Pourquoi la date d’un document est-elle importante ?", o: ["elle situe le document dans son contexte", "elle n’a aucune importance", "elle remplace l’auteur", "elle sert juste à décorer"], a: 0, e: "Le contexte change le sens du document." },
 ]),
 HL('h6c', "Rédiger un texte en histoire-géo", [
  { k: 'idea', e: '✍️', h: "Une dizaine de lignes bien construites", p: "On demande souvent un texte court, d’une dizaine de lignes, qui utilise les documents et tes connaissances. Ce n’est pas une dissertation : c’est une réponse organisée." },
  { k: 'key', h: "Le plan simple", f: "1 phrase d’introduction (contexte + question) · 2 ou 3 idées, chacune avec un exemple ou un chiffre (doc ou cours) · 1 phrase de conclusion", p: "Utilise le vocabulaire du cours : guerre froide, aléa, vulnérabilité, parité…" },
  { k: 'ex', h: "Exemple", d: "Consigne : « Montrez que La Faute-sur-Mer était vulnérable en 2010. »", st: ["Intro : en février 2010, la tempête Xynthia frappe la Vendée.", "Idée 1 : des maisons construites en zone basse, derrière une digue.", "Idée 2 : beaucoup de maisons de plain-pied, sans étage refuge.", "Conclusion : la vulnérabilité explique en partie les 29 morts."] },
  { k: 'q', q: "Qu’apporte un mot de vocabulaire du cours ?", o: ["il montre que tu maîtrises les notions", "il fait perdre des points", "rien", "il remplace les exemples"], a: 0, e: "Les notions sont évaluées." },
  { k: 'tf', q: "Un texte d’une dizaine de lignes doit avoir une introduction et une conclusion, même très courtes.", a: true, e: "Vrai : une phrase chacune suffit." },
  { k: 'q', q: "En EMC, que demande souvent la dernière question ?", o: ["donner un avis personnel argumenté", "recopier un document", "dessiner un logo", "rien"], a: 0, e: "On attend une position personnelle justifiée, qui respecte les valeurs de la République." },
 ]),
]);
