# Projet perso : Dashboard de planning d'entraînement (version 1)

> Dossier de briefing à transmettre à un autre assistant (LLM). Il résume le contexte, les règles de collaboration, le périmètre de la version 1, les décisions déjà prises, l'état actuel du code et les prochaines étapes.
> Dernière mise à jour : 14 octobre 2026.

---

## 1. Règles de collaboration (à lire en premier)

L'utilisateur construit ce projet pour **apprendre**. L'assistant doit donc :

- **Donner des indices et poser des questions, jamais le code complet.** C'est l'utilisateur qui écrit son code. L'assistant relit, signale les erreurs et explique.
- **Avancer une seule étape à la fois**, avec **une seule question** à la fois.
- **Expliquer simplement**, en français, avec des mots simples. L'utilisateur demande souvent une reformulation plus simple.
- Quand l'utilisateur colle du code, **le relire entièrement** et signaler les bugs sous forme d'indices (cause probable, ce qu'il faut vérifier, comment tester), sans réécrire la solution.
- Lui faire **tester dans le navigateur** après chaque étape (cas normal et cas d'erreur) et lui demander ce qu'il observe.
- L'utilisateur dicte parfois à la voix : les messages peuvent contenir des **erreurs de transcription** (par exemple « IDR » pour « aside »). En cas de doute, demander ce qu'il voulait dire.
- Être **honnête dans les retours**, sans complaisance. Signaler quand une idée dépasse son niveau actuel et la mettre de côté pour une version ultérieure.
- Rappel utile : **Prettier refuse de formater un fichier qui contient une erreur de syntaxe** (balise non fermée en HTML, accolade manquante en JS). Quand « Prettier ne marche plus », chercher d'abord ce genre d'erreur.

## 2. Profil et niveau de l'utilisateur

- En **reconversion vers le développement web**, objectif : un emploi de développeur web à Brno (République tchèque).
- Suit la formation **développeur web d'OpenClassrooms** (programme : HTML/CSS, JavaScript, React, Node.js/Express/MongoDB, Git/GitHub, SEO, accessibilité).
- Pratique le **streetlifting / la musculation** : le projet répond à un besoin réel et sert aussi de **projet de portfolio**.
- **Acquis** :
  - HTML sémantique et CSS : Flexbox, positionnement `relative` / `absolute` / `fixed`, mise en page d'après une maquette.
  - JavaScript : manipulation du DOM (`createElement`, `querySelector`, `querySelectorAll`, `dataset`), événements, `fetch` avec `.then`, formulaires (`FormData`, `preventDefault`), `localStorage`, portée des variables, validation de formulaire, messages d'erreur.
  - Il a terminé un projet complet (portfolio d'architecte) : galerie dynamique, filtres, connexion avec token, modale avec galerie, suppression et ajout de photos par API, gestion des erreurs.
  - Accessibilité de base : `aria-hidden`, `aria-modal`, `aria-labelledby`, gestion du focus dans une modale.
- **Pas encore vu** : React, Node.js/Express, bases de données, `async/await`.
- Il a de la difficulté avec JavaScript dès que la logique devient complexe (boucles, méthodes de tableau comme `map` et `filter`) : détailler ces points si besoin.

## 3. Objectif du projet

Une application web personnelle de **planning d'entraînement**, en forme de **dashboard** :

1. Une **carte de profil** en haut, inspirée d'une carte de « Hunter » dans *Hunter × Hunter*.
2. Un **tableau de séances** éditable, organisé par jours et par semaines.
3. Un bloc de **jauges** à côté du tableau, façon « stats de personnage » de *Hunter × Hunter*, alimentées par les records (PR).

## 4. Périmètre de la version 1

### 4.1 Carte de profil

- Cadre avec une **photo** en grand (visuel principal) et une **icône / badge** en haut à droite. Pour la V1, l'icône est **fixe**, liée à la discipline.
- Informations affichées en **texte** : nom, prénom, âge, taille, poids, discipline. Puis les **PR** (records personnels).
- Un bouton **« modifier »** ouvre une **modale** avec un formulaire, comme dans son projet précédent (modale d'ajout de photo). La carte elle-même n'affiche que du texte, pas de champs.
- Disciplines proposées dans un `select` (valeurs fixes) : Streetlifting, Powerlifting, Bodybuilding. La discipline détermine les jauges.

### 4.2 Tableau de séances

- **Éditable à 100 %**, avec pour chaque ligne : nom de l'exercice, nombre de séries, nombre de répétitions, charge, RPE, commentaire sur l'exercice.
- Séances **par jour**, regroupées **par semaine**, de la **semaine 1 à la semaine X** (nombre de semaines au choix de l'utilisateur).

### 4.3 Jauges « façon Hunter × Hunter »

- Dans un bloc **à côté du tableau**.
- Deux types de jauges :
  - des **stats de personnage** : force, technique, endurance ;
  - une jauge par **mouvement principal**, selon la discipline : **3 mouvements** en powerlifting (squat, développé couché, soulevé de terre) et **4 mouvements** en streetlifting (liste exacte à préciser par l'utilisateur).
- Les jauges se **remplissent automatiquement à partir des PR** du profil, en pourcentage d'un **objectif** (palier maximum) défini pour chaque mouvement.

### 4.4 Stockage

- **`localStorage`** pour la V1 (pas de backend). Limite connue : les données restent dans le navigateur de cet ordinateur.

## 5. Hors périmètre de la V1 (idées gardées pour plus tard)

- **Stats quotidiennes** : pas, fréquence cardiaque, calories brûlées, **récupérées automatiquement** via des API externes (Google Santé, Apple Health, Garmin…). Il veut d'abord maîtriser les API et l'authentification : projet annexe.
- **Bibliothèque d'icônes déblocables** par des défis réalisés (système de progression façon jeu vidéo).
- **Backend et base de données** pour retrouver ses données depuis plusieurs appareils (probablement avec Node.js/Express quand il l'aura étudié).
- Un autre projet perso, **distinct** : un annuaire de coachs streetlifting en France.

## 6. Décisions techniques déjà prises

- **HTML, CSS et JavaScript purs**, sans framework pour la V1.
- Méthode : **d'abord le HTML et le CSS statiques**, avec de fausses valeurs, **puis** rendre le tout dynamique avec JavaScript.
- Structure de page sémantique prévue : `header` (titre de l'application), `main` (contenu principal : carte de profil, tableau de séances, bloc des jauges), `footer`.
  - La carte de profil est un `article` (contenu autonome), **dans le `main`**, pas dans le `header`.
  - Le bloc des jauges est à côté du tableau.
  - La modale d'édition du profil est un `aside`, comme dans son projet précédent, avec le modèle d'accessibilité : `role="dialog"`, `aria-hidden`, `aria-labelledby`, une croix de fermeture et un `form`.
- Badge sur la photo : conteneur de la photo en `position: relative`, badge en `position: absolute` (`top` / `right`).
- Informations de la carte : paires « étiquette et valeur » (la balise HTML pour des paires terme/description, `dl` avec `dt` et `dd`, ou à défaut une liste).
- Le `select` de la discipline utilise des **valeurs fixes** parce que les jauges en dépendent.

## 7. État actuel du code (14 octobre 2026)

L'`article` de la carte est **encore vide** :

```html
<article>

</article>
```

L'`aside` (future modale d'édition du profil) contient pour l'instant seulement les champs :

```html
<aside id="introducing-part">
  <label for="name">Name: </label>
  <input type="text" id="name" />
  <label for="age">Age: </label>
  <input type="number" id="age" />
  <label for="weight">Weight: </label>
  <input type="number" id="weight" />
  <label for="height">Height: </label>
  <input type="number" id="height" />
  <label for="discipline">What's you're sport: </label>
  <select id="discipline">
    <option></option>
    <option>Street-Lifting</option>
    <option>Powerlifting</option>
    <option>Bodybulding</option>
  </select>
</aside>
```

À corriger dans cette modale : « Bodybulding » (faute, « Bodybuilding »), « What's you're sport » (« What's your sport »), pas de `value` sur les options, un seul champ « Name » alors que nom et prénom sont voulus, et il manque le cadre de la modale (titre, croix de fermeture, `form`, bouton « Enregistrer »). Prettier a déjà posé problème une fois, résolu depuis.

## 8. Prochaines étapes proposées

1. **Remplir l'`article`** : conteneur de la photo avec le badge dedans, informations en paires « étiquette et valeur » avec de fausses valeurs, bouton « modifier » à la fin.
2. **Compléter la modale** : titre, croix, `form`, bouton « Enregistrer », nom et prénom séparés, attributs `value` sur les options, corrections de texte.
3. **CSS de la carte** (style carte de personnage) et de la modale.
4. **Tableau de séances en HTML/CSS statique**, avec un exemple de semaine.
5. **JavaScript du profil** : un objet JS pour les données, ouverture et fermeture de la modale, enregistrement dans `localStorage`, affichage depuis `localStorage` au chargement.
6. **Tableau dynamique et éditable** : ajout, modification et suppression de lignes, navigation entre les semaines, sauvegarde dans `localStorage`.
7. **Jauges** : calcul du pourcentage à partir des PR et des objectifs, affichage de la barre.
8. Ensuite seulement : les idées de la section 5.

## 9. Questions encore ouvertes

- Langue de l'interface : français ou anglais (les étiquettes actuelles sont en anglais).
- Liste exacte des 4 mouvements du streetlifting pour les jauges, et des 3 du powerlifting.
- Objectifs (paliers maximum) par mouvement : saisis par l'utilisateur ou valeurs par défaut ?
- Format du tableau : une table HTML (`table`) ou une autre structure.

## 10. Message de démarrage suggéré pour un nouvel assistant

> Voici le dossier de mon projet perso (dashboard de planning d'entraînement). Lis-le en entier, surtout la section 1 sur la façon de m'aider : des indices et des questions, jamais le code complet, une étape à la fois, avec des explications simples. Nous en sommes à l'étape 1 de la section 8 : remplir l'`article` de la carte de profil. Pose-moi ta première question.
