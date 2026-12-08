# MELEC Studio — confier le développement à ton IA locale

Ce dossier contient **tout le code source** de MELEC Studio. Ton IA locale (Bionic + Qwen) peut l'ouvrir, le modifier et reconstruire l'appli toute seule.

## 1. Préparer le PC (une seule fois)

1. Décompresse le dossier, par exemple dans `Documents\melec-studio`.
2. Installe **Python** (python.org) : coche « Add Python to PATH » pendant l'installation. Il sert à fabriquer `index.html`.
3. Facultatif mais conseillé : installe **Node.js** (nodejs.org), puis ouvre un terminal dans le dossier et tape `npm install puppeteer`. Ça permet à l'IA de tester l'appli toute seule.
4. Facultatif : `git init` puis `git add . && git commit -m "départ"` dans le dossier. Git garde une photo de chaque version : si l'IA casse quelque chose, tu reviens en arrière en un clic.

## 2. Ouvrir le projet dans Bionic

1. Crée un **Project** et active **« Allow coding »**.
2. Choisis le dossier `melec-studio` comme dossier racine.
3. Dans les réglages du modèle, mets une **longueur de contexte d'au moins 32 000 tokens** (les plus gros fichiers font environ 55 Ko).
4. Premier message à envoyer :

> Lis AGENTS.md en entier : ce sont tes consignes pour ce projet. Ensuite, résume-moi en 5 lignes comment l'appli est construite, sans rien modifier.

Bionic ne lit pas forcément `AGENTS.md` tout seul : rappelle-le-lui au début de chaque nouvelle conversation.

## 3. La bonne façon de travailler avec elle

Pense à un apprenti sur un chantier : il est rapide, mais tu valides chaque étape avant qu'il ne perce un mur.

1. **Demander** une seule chose précise : « Ajoute une leçon sur le différentiel type A et type AC dans le chapitre protection. »
2. **Laisser l'IA expliquer** ce qu'elle va faire et dans quel fichier.
3. **Valider** (« ok ») ou corriger.
4. **Elle modifie, puis lance** `python build.py` et `node tests/smoke.js`.
5. **Tu relis les changements** affichés par Bionic, puis tu ouvres `index.html` dans ton navigateur pour vérifier.

Si elle tourne en rond après deux essais : nouvelle conversation, et tu redonnes la consigne de départ.

## 4. Utiliser ton appli modifiée

- `index.html` est l'appli complète, hors ligne : double-clic pour l'ouvrir.
- Pour la mettre sur ton téléphone : envoie-toi le fichier et ouvre-le avec Chrome.
- Ta progression : dans l'ancienne appli, **Moi > Sauvegarde et synchronisation**, exporte un fichier ; importe-le dans la nouvelle.

## 5. Brancher les fonctions IA de l'appli sur LM Studio

Les boutons « Explique-le », la correction des écrits, le jury d'oral ou la correction de copie en photo peuvent utiliser ton modèle local :

1. Dans LM Studio, onglet **Développeur** : charge le modèle, démarre le serveur et active **CORS** (ou en ligne de commande : `lms server start --cors`).
2. Dans l'appli : **Moi > Réglages > IA locale**, coche « Utiliser mon IA locale », puis « Tester la connexion ».
3. Coche « Mon modèle lit les images » seulement si ton modèle est un modèle vision.

Attention : **LM Studio et Bionic ne tournent pas en même temps**. Pour coder → Bionic. Pour réviser avec l'IA dans l'appli → LM Studio.
