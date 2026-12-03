<div align="center">

# 🏋️ Dashboard Training

**Ton planning d'entraînement, façon fiche de personnage.**
*Your training planner, character-sheet style.*

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Status](https://img.shields.io/badge/status-V1-3fae5a)

🇫🇷 [Français](#-français) · 🇬🇧 [English](#-english)

</div>

---

## 🇫🇷 Français

### ✨ C'est quoi ?

Dashboard Training est une application web pour planifier et suivre ses entraînements de force (streetlifting, powerlifting, bodybuilding). Elle réunit :

- 🪪 une **carte de profil** inspirée des fiches de personnage (photo, badge de discipline, infos, records)
- 📅 un **tableau de séances** éditable, semaine par semaine
- 📊 des **stats inspirées du Nen** de *Hunter × Hunter* (type d'aura, Ten, Zetsu, Ren, Hatsu), construites sur tes records personnels (PR) et tes séances

> 🚧 **Projet en cours (version 1).** C'est un projet d'apprentissage, et il fait partie de mon portfolio.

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
| 🔄 | Synchronisation d'un programme depuis Google Sheets | ✅ Fait |
| 📊 | Jauges des mouvements principaux (PR ÷ objectif) | ✅ Fait |
| 🧬 | Stats Nen : type d'aura (hexagone), Ten, Zetsu, Ren, Hatsu | ✅ Fait |
| 📱 | Responsive (téléphone, tablette, ordinateur) | ✅ Fait |

### 🕹️ Utilisation

1. Clique sur **Edit profile** pour renseigner ton nom, ta discipline, ta photo, tes PR et tes objectifs.
2. Dans **Training sessions**, ajoute des exercices à chaque jour (séries, répétitions, charge, RPE, commentaire). Tout est enregistré automatiquement.
3. Ajoute des semaines avec **+ Add a week**, ou recopie la semaine précédente avec **Copy previous week**.
4. Les **jauges** se mettent à jour toutes seules.

### 🔄 Synchroniser un programme Google Sheets

1. Écris ton programme dans Google Sheets. Deux formats sont reconnus.

   **Format A : un seul tableau.** Importe le modèle [`assets/template-program.csv`](assets/template-program.csv) (*Fichier → Importer*), ou recopie sa première ligne :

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

- **HTML** sémantique (`header`, `main`, `article`, `section`, `aside`, `dl`, `table`)
- **CSS** : Flexbox, Grid, variables, media queries (mobile first)
- **JavaScript** sans framework : DOM, événements, `localStorage`, `FileReader`/`canvas` pour la photo
- **Accessibilité** : `role="dialog"`, `aria-modal`, `aria-hidden`, focus piégé dans la modale, `role="progressbar"` sur les jauges

### 🚀 Lancer le projet

Aucune installation : ouvre `index.html` dans ton navigateur, ou utilise l'extension **Live Server** de VS Code.

```bash
git clone https://github.com/Moldu77/Dashboard-Training.git
cd Dashboard-Training
```

### 📁 Structure

```
Dashboard-Training/
├── index.html
├── assets/
│   ├── styles.css
│   ├── script.js
│   ├── template-program.csv   # modèle de programme pour Google Sheets
│   └── icons/        # badges des disciplines (SVG)
├── projet-dashboard-entrainement.md   # dossier de briefing
└── README.md
```

### ⚠️ Limites connues

- Les données restent dans **ce navigateur, sur cet ordinateur** (`localStorage`, pas de backend).
- La photo est réduite à 400 px pour tenir dans le `localStorage`.
- La synchronisation Google Sheets va dans un seul sens (tableur → dashboard) et demande un tableur **partagé par lien** : toute personne qui a le lien peut le lire.

### 🔭 Pour plus tard

- Stats quotidiennes (pas, fréquence cardiaque, calories) via des API santé
- Icônes déblocables grâce à des défis
- Backend Node.js/Express + base de données pour synchroniser plusieurs appareils
- Synchronisation dans les deux sens avec Google Sheets (API Google + connexion OAuth)

---

## 🇬🇧 English

### ✨ What is it?

Dashboard Training is a web app to plan and track strength training (streetlifting, powerlifting, bodybuilding). It brings together:

- 🪪 a **profile card** inspired by character sheets (photo, discipline badge, info, records)
- 📅 an editable **session table**, week by week
- 📊 **Nen-inspired stats** from *Hunter × Hunter* (aura type, Ten, Zetsu, Ren, Hatsu), built on your personal records (PRs) and sessions

> 🚧 **Work in progress (version 1).** This is a learning project and part of my portfolio.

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
| 🔄 | Sync a training program from Google Sheets | ✅ Done |
| 📊 | Main-lift gauges (PR ÷ goal) | ✅ Done |
| 🧬 | Nen stats: aura type (hexagon), Ten, Zetsu, Ren, Hatsu | ✅ Done |
| 📱 | Responsive (phone, tablet, desktop) | ✅ Done |

### 📐 How the Nen stats work

Stats follow the **Nen** system of *Hunter × Hunter* and are computed on the displayed week. Main-lift gauges (PR ÷ goal) stay as they are and feed the rest.

- **Aura type**: Enhancement (main-lift average), Transmutation (exercise variety), Conjuration (fully planned exercises), Manipulation (sets at RPE 6–8), Emission (running distance ÷ goal), Specialization (lowest of the five others, your type only if all reach 80%). Your type is your best score. Efficiency follows the hexagon: 100% / 80% / 60% / 40%, and 0% for Specialization unless it is your type.
- **Four principles**: Ten (sessions ÷ goal), Zetsu (rest days + light sessions, 2 = 100%), Ren (heaviest weekly load on each main lift ÷ PR), Hatsu (best main-lift gauge).
- **Aura level**: average of the four principles.

Ranks go from **E** to **S** (20 / 40 / 60 / 75 / 90 % thresholds).

### 🔄 Google Sheets sync

1. Create a Google Sheet from [`assets/template-program.csv`](assets/template-program.csv) (*File → Import*). Columns: `Week`, `Day`, `Session`, `Exercise`, `Sets`, `Reps`, `Load`, `RPE`, `Comment` (French headers work too).
2. Share it with *Anyone with the link → Viewer*.
3. In the dashboard, click the green **Import from Google Sheets** button (above the session table), paste the link and click **Import**. Next time, one click on the button re-imports the program; **Change sheet** lets you pick another sheet.

Two layouts are supported: one table with `Week` and `Day` columns, or one tab per week (`S1`, `S2`…) where a row like `Lundi — Push` starts each day, followed by an `Exercice, Series, Repetitions…` header row.

Weeks found in the sheet replace the same weeks in the dashboard; other weeks are kept. The sync is read-only: the dashboard never writes to the sheet.

### 🛠️ Tech stack

Vanilla **HTML**, **CSS** and **JavaScript**, no framework, no build step. Data is stored in `localStorage`.

### 🚀 Getting started

No install needed: open `index.html` in your browser (or use VS Code's **Live Server**).

### ⚠️ Known limitations

- Data stays in **this browser on this computer** (no backend yet).
- The photo is resized to 400 px to fit in `localStorage`.
- Google Sheets sync is one-way and requires a sheet shared by link.

### 🔭 Roadmap

- Daily health stats from external APIs
- Unlockable badges through challenges
- Node.js/Express backend + database for multi-device sync
