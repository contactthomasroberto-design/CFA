# CFA Level I · Book 1

Application web personnelle pour apprendre et retenir l'intégralité du Book 1 de SchweserNotes 2025 : Quantitative Methods, Economics et Corporate Issuers, soit 26 readings et 40 modules.

Elle fonctionne dans le navigateur, sur ordinateur comme sur iPhone, et ne nécessite ni installation, ni compte, ni serveur.

## Ce qu'il y a dedans

- **40 modules**, chacun avec : les LOS, une fiche de synthèse, les formules, une checklist de rappel libre, des cartes (dont des cartes « Pourquoi ? ») et des QCM avec explication.
- **847 cartes** et **289 QCM**, dont 81 servent de prétest avant la lecture.
- **58 générateurs de calculs** (TVM, rendements, statistiques, tests, régression, change, NPV/IRR, WACC, MM…) : des problèmes en nombre illimité, avec la solution détaillée.
- **Révisions espacées FSRS**, mélangées entre chapitres, avec réapprentissage jusqu'au critère.
- **Examen blanc** chronométré, avec un résultat par module et un corrigé.
- **Statistiques** : heures d'étude (objectif 400 h), maîtrise mesurée comparée au ressenti, et historique.
- **Lecteur du livre** : les pages de ton PDF s'affichent à côté de chaque module.

La méthode et les études sur lesquelles elle s'appuie sont décrites dans [`docs/RECHERCHE.md`](docs/RECHERCHE.md) et dans l'onglet *Méthode* de l'app.

## Le livre n'est pas dans le repo

Le repo est public. Il ne contient donc que le code et le matériel d'étude original (synthèses, cartes, questions et exemples rédigés pour l'app). Le PDF SchweserNotes, protégé par le droit d'auteur, ne doit jamais être commité : le `.gitignore` bloque les `*.pdf`.

Pour afficher les pages du livre dans l'app : *Réglages → Charger le PDF*. Le fichier est stocké uniquement dans le navigateur de l'appareil (IndexedDB). Il faut le charger une fois sur chaque appareil.

## Mise en ligne (GitHub Pages)

1. Sur GitHub, ouvre *Settings → Pages*.
2. Dans *Source*, choisis « Deploy from a branch », puis la branche `main` et le dossier `/ (root)`.
3. L'app est disponible quelques minutes plus tard à l'adresse `https://contactthomasroberto-design.github.io/CFA/`.

Sur iPhone, ouvre cette adresse dans Safari, puis *Partager → Sur l'écran d'accueil*. L'app s'ouvre alors en plein écran et fonctionne aussi hors ligne une fois chargée.

## Sauvegarde de la progression

La progression est enregistrée dans le navigateur. Pour la sauvegarder ou la transférer sur un autre appareil, utilise *Réglages → Exporter*, puis *Importer* sur l'autre appareil. Pense à exporter régulièrement.

## Structure

```
index.html          point d'entrée
css/app.css         styles
js/fsrs.js          algorithme FSRS-5
js/md.js            rendu markdown + KaTeX
js/store.js         progression (localStorage) et PDF (IndexedDB)
js/gens.js          générateurs de problèmes numériques
js/app.js           interface et sessions
content/rXX.js      contenu des readings 1 à 26
content/methode.js  page Méthode
docs/RECHERCHE.md   synthèse de la recherche sur l'apprentissage
```

## Développement local

```
python3 -m http.server 8000
```

Puis ouvre http://localhost:8000.
