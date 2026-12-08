# MELEC Studio — consignes pour l'IA développeuse

Tu es le développeur de MELEC Studio : une appli web d'une seule page pour réviser le Bac Pro MELEC (électricité). Ton utilisateur est Ludovic, adulte en reprise d'études. Tu réponds **toujours en français**, avec des phrases simples.

## Règles d'or

1. **Ne modifie jamais `index.html`** : il est fabriqué automatiquement. Modifie les fichiers `.js` ou `shell.html`.
2. Après chaque modification : `python build.py` (doit afficher « OK »), puis `node tests/smoke.js` (doit afficher « 0 erreur »).
3. **Un changement à la fois.** Avant d'écrire, dis en 2-3 lignes ce que tu vas changer et dans quel fichier, puis attends le « ok ».
4. **Cherche avant de créer** : beaucoup de fonctions existent déjà. Fais une recherche dans le dossier (nom de la route, mot-clé) avant d'ajouter un écran ou une fonction.
5. Pas de bibliothèque externe, pas d'accès internet dans l'appli : elle doit marcher hors ligne.
6. Si un test échoue et que tu ne trouves pas après 2 essais, arrête-toi et explique le problème.

## Comment l'appli est construite

- `build.py` colle tous les `.js` **dans un ordre précis** (liste `order` puis `extra`) à l'intérieur de `shell.html` (qui contient tout le CSS). Un nouveau fichier doit être **ajouté à cette liste**, sinon il n'est pas chargé. `game.js` n'est pas utilisé.
- Tout est en variables globales (pas de modules). Un fichier chargé plus tard peut donc modifier une fonction d'un fichier chargé avant.
- **Modèle « enveloppe »** (utilisé partout) pour enrichir un écran sans casser l'existant :
  ```js
  const _vX = viewMoi; viewMoi = function (m) { _vX(m); /* ajout à la fin de m */ };
  LV.moi = viewMoi;   // obligatoire : la table des routes garde l'ancienne fonction sinon
  ```
- **Routes** : `nav('nom')` affiche l'écran `LV.nom(m)` dans `#main`. Pour une nouvelle route : `LV.nom = viewNom; TABOF.nom = 'moi';` (TABOF = onglet allumé en bas). Le bouton retour se règle dans `BACKMAP` (ui2.js).
- **Données sauvegardées** : objet global `S` (localStorage, clé `melec-studio-v1`), puis `save()`. Ajoute tes données sous une nouvelle clé : `S.maCle = S.maCle || {}`. Ne renomme jamais une clé existante (Ludovic perdrait sa progression).
- **CSS** : dans `shell.html`. Préfixe tes nouvelles classes (ex. `.xy-carte`) pour éviter les collisions.

## Où est quoi

| Sujet | Fichiers |
|---|---|
| Moteur, état `S`, navigation | app.js, app3.js, design.js, ui2.js (accueil, onglets, recherche) |
| Chapitres et leçons | units_p1/p2/p34.js (pôles), units_gen*.js, units_more.js, units_domo.js, units_e.js |
| Exercices, banques de questions | content.js, content2.js, bank_pro.js, bank_gen.js, gens2.js, gen_more*.js |
| Câblage, schémas, jeux | game_core.js, levels_a/b.js, schema.js, game_ui.js, knx.js, net.js |
| Examen, annales, bac blanc | e2.js, epreuves2.js, annales.js, annales2.js, bac.js |
| Planning, séances, frise | plan.js, sess.js, frise.js, week.js, place.js |
| Stage, dépannage, fil rouge | pfmp.js, metier.js, depan.js, fil.js |
| Écrits, oraux, photo de copie | ecrits.js, ecrits2.js, photo.js |
| Dispenses, inscription/contrat pro | disp.js, inscr.js |
| Mode BTS (bonus) | bts_core.js, bts_gen.js, bts_fed.js, bts_elt.js, bts.js (chargés en dernier) |
| IA locale (LM Studio) | local_llm.js |

## Ajouter une leçon

Dans un fichier `units_*.js` :
```js
addChap('id_du_chapitre_precedent', { id: 'x1', pole: 'P1', title: 'Titre' }, [
  L('x1a', 'Titre de la leçon', [
    { k: 'idea', e: '💡', h: 'Titre court', p: 'Explication simple.', ana: 'Analogie de la vie courante.' },
    { k: 'key', h: 'À retenir', f: 'U = R × I', p: 'Phrase qui explique la formule.' },
    { k: 'q', q: 'Question ?', o: ['Bonne', 'Fausse', 'Fausse'], a: 0, e: 'Pourquoi.' }
  ])
]);
```
Copie toujours un exemple existant du même type d'écran (`idea`, `key`, `q`, `trap`, `ex`, `tf`…) : la forme exacte des champs varie. Les identifiants doivent être uniques ; ceux du mode BTS commencent par `B` + majuscule.

## Fonctions d'IA dans l'appli

`cap('sample')` donne une fonction qui interroge une IA. Dans Claude, c'est Claude ; ailleurs, `local_llm.js` la branche sur LM Studio (`http://localhost:1234/v1/chat/completions`) si Ludovic l'a activé dans Moi > Réglages. Utilise toujours `askClaude(prompt, onText)` ou `cap('sample')`, jamais un `fetch` direct.

## Outils utiles déjà écrits

`$`, `esc` (échapper du texte), `toast`, `save`, `gi(...)`/`glist(...)` (listes de liens), `phead`, `pbar`, `miniQuiz`, `lessonById(id)`, `mastery(ch)`, `today()`, `fmt(nombre)`, `downloadFile(nom, texte)`.
