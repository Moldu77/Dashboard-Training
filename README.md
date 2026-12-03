<div align="center">

# 🏋️ Dashboard Training

**Ton planning d'entraînement, façon fiche de personnage.**
*Your training planner, character-sheet style.*

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-installable-5A0FC8?logo=pwa&logoColor=white)
![Status](https://img.shields.io/badge/status-V2-3fae5a)

🇫🇷 [Français](#-français) · 🇬🇧 [English](#-english)

</div>

---

## 🇫🇷 Français

### ✨ C'est quoi ?

Dashboard Training est une application web **installable sur téléphone** (PWA) pour planifier et suivre ses entraînements de force (streetlifting, powerlifting, bodybuilding). Elle réunit :

- 🪪 une **carte de profil** inspirée des fiches de personnage (photo, badge de discipline, infos, records)
- 📅 un **tableau de séances** éditable, semaine par semaine
- 📊 des **stats inspirées du Nen** de *Hunter × Hunter* (type d'aura, Ten, Zetsu, Ren, Hatsu), construites sur tes records personnels (PR) et tes séances

> 🚧 **Projet en cours (version 2 : React + PWA).** C'est un projet d'apprentissage, et il fait partie de mon portfolio. La version 1 (HTML, CSS et JavaScript sans framework) reste disponible dans l'historique Git.

<!-- Ajoute une capture d'écran ici quand tu en as une :
![Aperçu du dashboard](assets/screenshot.png) -->

### 🎯 Fonctionnalités

| | Fonctionnalité | Statut |
|---|---|---|
| 🪪 | Carte de profil (photo, badge, infos, PR) | ✅ Fait |
| 🪟 | Modale « Edit profile » accessible (focus, Échap, clic sur le fond) | ✅ Fait |
| 🖼️ | Choix de la photo avec aperçu en direct | ✅ Fait |
| 🔓 | Ouverture et fermeture de la modale | ✅ Fait |
| 💾 | Sauvegarde du profil et de la photo (`localStorage`) | ✅ Fait |
| 🏷️ | Records et objectifs selon la discipline | ✅ Fait |
| 📅 | Tableau de séances éditable (7 jours par semaine) | ✅ Fait |
| ➕ | Ajout / suppression d'exercices | ✅ Fait |
| 🗓️ | Semaines 1 à X : navigation, ajout, copie, suppression | ✅ Fait |
| ✅ | Case « Done » : un jour terminé est caché et résumé | ✅ Fait |
| 📆 | Onglets des jours : afficher un seul jour ou toute la semaine | ✅ Fait |
| 🔄 | Synchronisation d'un programme depuis Google Sheets | ✅ Fait |
| 📊 | Jauges des mouvements principaux (PR ÷ objectif) | ✅ Fait |
| 🧬 | Stats Nen : type d'aura (hexagone), Ten, Zetsu, Ren, Hatsu | ✅ Fait |
| 📱 | Responsive (téléphone, tablette, ordinateur) | ✅ Fait |
| 📲 | Installable comme une app (PWA), fonctionne hors ligne | ✅ Fait |

### 🕹️ Utilisation

1. Clique sur **Edit profile** pour renseigner ton nom, ta discipline, ta photo, tes PR et tes objectifs.
2. Dans **Training sessions**, ajoute des exercices à chaque jour (séries, répétitions, charge, RPE, commentaire). Tout est enregistré automatiquement.
3. Ajoute des semaines avec **+ Add a week**, ou recopie la semaine précédente avec **Copy previous week**.
4. Les **jauges** se mettent à jour toutes seules.
5. Coche **Done** quand une séance est finie : le jour est caché de la semaine (le lien **Show them** le réaffiche, sous forme de résumé). La case reste cochée après un import Google Sheets, et **Copy previous week** repart de cases décochées.
6. Les **onglets des jours** (`Week`, `Mon`, `Tue`…) affichent un seul jour ou toute la semaine. ✓ = terminé, • = séance à faire. Sur téléphone, l'app ouvre directement la prochaine séance à faire, et passe à la suivante dès que tu coches **Done**.

### 🔄 Synchroniser un programme Google Sheets

1. Écris ton programme dans Google Sheets. Deux formats sont reconnus.

   **Format A : un seul tableau.** Importe le modèle [`public/template-program.csv`](public/template-program.csv) (*Fichier → Importer*), ou recopie sa première ligne :

   | Week | Day | Session | Exercise | Sets | Reps | Load | RPE | Comment |
   |---|---|---|---|---|---|---|---|---|
   | 1 | Monday | Pull day | Weighted pull-up | 4 | 5 | 35 | 8 | Full ROM |

   - **Obligatoires** : `Week` (1 à 52), `Day` (`Monday`, `Lundi`, `Mon`, `Lun` ou 1 à 7), `Exercise`.
   - Les titres de colonnes français marchent aussi : `Semaine`, `Jour`, `Séance`, `Exercice`, `Séries`, `Répétitions`, `Charge`, `RPE`, `Commentaire`.
   - Une ligne sans exercice sert seulement à nommer la séance du jour.

   **Format B : un onglet par semaine.** Les onglets s'appellent `S1`, `S2`… (ou `Semaine 1`, `W1`…), et le numéro de l'onglet donne la semaine. Dans chaque onglet :

   | | | | | | | | | |
   |---|---|---|---|---|---|---|---|---|
   | **Lundi — Upper tirage** | | | | | | | | |
   | Exercice | Series | Repetitions | Charge | RPE | Repos | Reel | Reps min | Variante |
   | ★ Traction lestee | 4 | 6 | 30 kg | 6-7 | 3 min | 30 kg | 5 | Dead-stop |

   - Une ligne qui commence par un jour (`Lundi — …`) ouvre la séance de ce jour, et le texte après le tiret devient le nom de la séance.
   - La ligne `Exercice, Series, Repetitions…` donne l'ordre des colonnes.
   - Les colonnes `Repos`, `Reel` (charge réellement faite), `Reps min` et `Variante` sont regroupées dans le commentaire de l'exercice.
   - Les autres onglets (sommaire, repères…) et les lignes de notes sont ignorés.
2. Partage le tableur : *Partager → Tous les utilisateurs disposant du lien → Lecteur*.
3. Dans le dashboard, clique sur le bouton vert **Import from Google Sheets** (au-dessus du tableau de séances), colle le lien et clique sur **Import**. En format A, l'onglet affiché dans le lien (`#gid=…`) est celui qui est lu. En format B, tous les onglets de semaine sont lus.
4. Ensuite, un seul clic sur **Import from Google Sheets** suffit pour recharger le programme. **Change sheet** permet de changer de tableur, et **Import automatically when the page opens** importe le programme à chaque ouverture.

> ⚠️ Les semaines présentes dans le tableur **remplacent** les mêmes semaines du dashboard (une confirmation est demandée lors d'une synchro manuelle). Les autres semaines ne sont pas modifiées. La synchronisation est **en lecture seule** : le dashboard ne modifie jamais le tableur.

### 📐 Calcul des stats (système Nen)

Les stats s'inspirent du **Nen** de *Hunter × Hunter* (voir la page [Nen du Wiki Hunter x Hunter](https://hunterxhunter.fandom.com/fr/wiki/Nen)). Elles sont calculées sur la **semaine affichée**. Seules les **jauges des mouvements principaux** (PR ÷ objectif, plafonné à 100 %) restent inchangées : elles servent de base au reste.

**Type d'aura (hexagone).** Chaque type correspond à une qualité de ton entraînement. Ton type est ton meilleur score, comme le test du verre d'eau.

| Type | Calcul |
|---|---|
| Renforcement | Moyenne des jauges des mouvements principaux (ta force brute) |
| Transformation | Nombre d'exercices différents dans la semaine (40 = 100 %) |
| Matérialisation | Part des exercices entièrement prévus (séries, reps, charge et RPE) |
| Spécialisation | Le plus bas des 5 autres scores ; devient ton type seulement s'ils sont tous à 80 % ou plus |
| Manipulation | Part des séries faites dans la zone de contrôle (RPE 6 à 8) |
| Émission | Distance courue dans la semaine ÷ objectif (30 km par défaut) |

Comme sur l'hexagone du Nen, ton **efficacité** est de 100 % dans ton type, 80 % dans les deux types voisins, 60 % dans les deux suivants et 40 % dans le type opposé. La Spécialisation reste à 0 % si ce n'est pas ton type.

**Les quatre principes.**

| Principe | Rôle dans le Nen | Calcul |
|---|---|---|
| Ten | garder son aura, entretenir le corps | Séances de la semaine ÷ objectif de séances (5 par défaut) |
| Zetsu | couper son aura, récupérer | (Jours de repos + séances légères à RPE moyen ≤ 6) ÷ 2 |
| Ren | libérer plus d'aura, intensité | Charge la plus lourde de la semaine sur chaque mouvement principal ÷ ton PR |
| Hatsu | capacité personnelle | Ta meilleure jauge de mouvement (ton mouvement signature) |

**Niveau d'aura** = moyenne des quatre principes. Les objectifs de séances et de distance se règlent dans **Edit profile**.

Rangs : **E** < 20 % ≤ **D** < 40 % ≤ **C** < 60 % ≤ **B** < 75 % ≤ **A** < 90 % ≤ **S**.

| Discipline | Mouvements principaux | Objectifs par défaut |
|---|---|---|
| Streetlifting | Muscle-up, Pull-up, Dip (charge ajoutée), Squat | +40, +100, +140, 220 kg |
| Powerlifting | Squat, Bench press, Deadlift | 250, 180, 300 kg |
| Bodybuilding | Bench press, Squat, Deadlift, Overhead press | 140, 180, 220, 90 kg |

Les objectifs sont modifiables dans la modale.

### 🛠️ Technologies

- **React 19** : composants, `useState`, `useMemo`, `useEffect`, hook maison `useLocalStorage`
- **Vite** : serveur de développement et build
- **PWA** (`vite-plugin-pwa`) : manifeste, icônes, service worker (l'app s'ouvre hors ligne et se met à jour toute seule)
- **CSS** : Flexbox, Grid, variables, media queries (mobile first), zones sûres des téléphones (`safe-area-inset`)
- **Accessibilité** : `role="dialog"`, `aria-modal`, focus piégé dans la modale, `role="progressbar"` sur les jauges
- **GitHub Actions** : déploiement automatique sur GitHub Pages

### 🚀 Lancer le projet

Il faut [Node.js](https://nodejs.org/) (version 20 ou plus).

```bash
git clone https://github.com/Moldu77/Dashboard-Training.git
cd Dashboard-Training
npm install      # installe les dépendances
npm run dev      # lance l'app sur http://localhost:5173
```

| Commande | Rôle |
|---|---|
| `npm run dev` | Serveur de développement (rechargement à chaque modification) |
| `npm run build` | Version finale dans le dossier `dist/` |
| `npm run preview` | Teste la version finale (avec le service worker) |
| `npm run icons` | Régénère les icônes de l'app à partir de `public/icon.svg` |

### 📲 Installer l'app sur son téléphone

L'app doit d'abord être en ligne (voir la section suivante). Ouvre son adresse sur ton téléphone, puis :

- **Android (Chrome)** : bouton **Install app** dans l'en-tête, ou menu ⋮ → *Installer l'application*.
- **iPhone (Safari)** : bouton *Partager* → *Sur l'écran d'accueil*.

L'app s'ouvre alors en plein écran, comme une app classique, même sans réseau. Seul l'import Google Sheets a besoin d'Internet.

### 🌐 Mettre l'app en ligne (GitHub Pages)

1. Sur GitHub : *Settings → Pages → Source* : choisis **GitHub Actions** (à faire une seule fois).
2. Chaque `git push` sur la branche `main` lance le workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), qui construit l'app et la publie.
3. L'app est ensuite disponible sur `https://<ton-pseudo>.github.io/Dashboard-Training/`.

### 📁 Structure

```
Dashboard-Training/
├── index.html                 # point d'entrée de Vite
├── vite.config.js             # config Vite + PWA (manifeste, cache)
├── pwa-assets.config.js       # génération des icônes
├── package.json
├── public/                    # fichiers copiés tels quels
│   ├── icon.svg               # icône source de l'app
│   ├── pwa-*.png, favicon.ico # icônes générées
│   ├── template-program.csv   # modèle de programme pour Google Sheets
│   └── icons/                 # badges des disciplines (SVG)
├── src/
│   ├── main.jsx               # démarrage de React + service worker
│   ├── App.jsx                # page principale
│   ├── config.js              # disciplines, types Nen, colonnes reconnues…
│   ├── styles.css
│   ├── components/            # ProfileCard, ProfileModal, SessionsPanel, SheetsBar, GaugesPanel, NenHexagon…
│   ├── hooks/useLocalStorage.js
│   └── utils/                 # calculs : nen.js, planning.js, sheets.js, format.js, photo.js
├── .github/workflows/deploy.yml
├── projet-dashboard-entrainement.md   # dossier de briefing
└── README.md
```

### ⚠️ Limites connues

- Les données restent dans **ce navigateur, sur cet appareil** (`localStorage`, pas de backend) : le téléphone et l'ordinateur ne partagent pas leurs données. La synchro Google Sheets permet de retrouver le même programme partout.
- La photo est recadrée en carré et réduite à 1080 px (environ 150 à 400 Ko) pour tenir dans le `localStorage` tout en restant nette sur téléphone.
- La synchronisation Google Sheets va dans un seul sens (tableur → dashboard) et demande un tableur **partagé par lien** : toute personne qui a le lien peut le lire.

### 🔭 Pour plus tard

- Stats quotidiennes (pas, fréquence cardiaque, calories) via des API santé
- Icônes déblocables grâce à des défis
- Backend Node.js/Express + base de données pour synchroniser plusieurs appareils
- Synchronisation dans les deux sens avec Google Sheets (API Google + connexion OAuth)

---

## 🇬🇧 English

### ✨ What is it?

Dashboard Training is a web app, **installable on your phone** (PWA), to plan and track strength training (streetlifting, powerlifting, bodybuilding). It brings together:

- 🪪 a **profile card** inspired by character sheets (photo, discipline badge, info, records)
- 📅 an editable **session table**, week by week
- 📊 **Nen-inspired stats** from *Hunter × Hunter* (aura type, Ten, Zetsu, Ren, Hatsu), built on your personal records (PRs) and sessions

> 🚧 **Work in progress (version 2: React + PWA).** This is a learning project and part of my portfolio. Version 1 (vanilla HTML, CSS and JavaScript) is still in the Git history.

### 🎯 Features

| | Feature | Status |
|---|---|---|
| 🪪 | Profile card (photo, badge, info, PRs) | ✅ Done |
| 🪟 | Accessible "Edit profile" modal (focus trap, Escape, backdrop click) | ✅ Done |
| 🖼️ | Photo picker with live preview | ✅ Done |
| 💾 | Profile and photo saved in `localStorage` | ✅ Done |
| 🏷️ | Records and goals per discipline | ✅ Done |
| 📅 | Editable session table (7 days per week) | ✅ Done |
| 🗓️ | Weeks 1 to X: navigate, add, copy, delete | ✅ Done |
| ✅ | "Done" checkbox: a finished day is hidden and summarized | ✅ Done |
| 📆 | Day tabs: show a single day or the whole week (phone opens on the next session) | ✅ Done |
| 🔄 | Sync a training program from Google Sheets | ✅ Done |
| 📊 | Main-lift gauges (PR ÷ goal) | ✅ Done |
| 🧬 | Nen stats: aura type (hexagon), Ten, Zetsu, Ren, Hatsu | ✅ Done |
| 📱 | Responsive (phone, tablet, desktop) | ✅ Done |
| 📲 | Installable app (PWA), works offline | ✅ Done |

### 📐 How the Nen stats work

Stats follow the **Nen** system of *Hunter × Hunter* and are computed on the displayed week. Main-lift gauges (PR ÷ goal) stay as they are and feed the rest.

- **Aura type**: Enhancement (main-lift average), Transmutation (exercise variety), Conjuration (fully planned exercises), Manipulation (sets at RPE 6–8), Emission (running distance ÷ goal), Specialization (lowest of the five others, your type only if all reach 80%). Your type is your best score. Efficiency follows the hexagon: 100% / 80% / 60% / 40%, and 0% for Specialization unless it is your type.
- **Four principles**: Ten (sessions ÷ goal), Zetsu (rest days + light sessions, 2 = 100%), Ren (heaviest weekly load on each main lift ÷ PR), Hatsu (best main-lift gauge).
- **Aura level**: average of the four principles.

Ranks go from **E** to **S** (20 / 40 / 60 / 75 / 90 % thresholds).

### 🔄 Google Sheets sync

1. Create a Google Sheet from [`public/template-program.csv`](public/template-program.csv) (*File → Import*). Columns: `Week`, `Day`, `Session`, `Exercise`, `Sets`, `Reps`, `Load`, `RPE`, `Comment` (French headers work too).
2. Share it with *Anyone with the link → Viewer*.
3. In the dashboard, click the green **Import from Google Sheets** button (above the session table), paste the link and click **Import**. Next time, one click on the button re-imports the program; **Change sheet** lets you pick another sheet.

Two layouts are supported: one table with `Week` and `Day` columns, or one tab per week (`S1`, `S2`…) where a row like `Lundi — Push` starts each day, followed by an `Exercice, Series, Repetitions…` header row.

Weeks found in the sheet replace the same weeks in the dashboard; other weeks are kept. The sync is read-only: the dashboard never writes to the sheet.

### 🛠️ Tech stack

**React 19** + **Vite**, made installable with `vite-plugin-pwa` (manifest, icons, offline service worker). Data is stored in `localStorage`. Deployed to GitHub Pages with GitHub Actions.

### 🚀 Getting started

Requires [Node.js](https://nodejs.org/) 20+.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # test the production build
npm run icons     # regenerate app icons from public/icon.svg
```

### 📲 Install on your phone

Open the deployed app on your phone. **Android (Chrome)**: tap **Install app** in the header (or ⋮ → *Install app*). **iPhone (Safari)**: *Share* → *Add to Home Screen*. The app then opens full screen and works offline; only the Google Sheets import needs a connection.

### 🌐 Deploy (GitHub Pages)

In the repository, set *Settings → Pages → Source* to **GitHub Actions** once. Every push to `main` then builds and publishes the app to `https://<username>.github.io/Dashboard-Training/`.

### ⚠️ Known limitations

- Data stays in **this browser on this device** (no backend yet); phone and computer don't share data.
- The photo is cropped to a square and resized to 1080 px (about 150–400 KB): sharp on phones, small enough for `localStorage`.
- Google Sheets sync is one-way and requires a sheet shared by link.

### 🔭 Roadmap

- Daily health stats from external APIs
- Unlockable badges through challenges
- Node.js/Express backend + database for multi-device sync
