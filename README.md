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
- 📊 des **jauges de progression** alimentées par tes records personnels (PR)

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
| 📊 | Jauges des mouvements principaux (PR ÷ objectif) | ✅ Fait |
| 🧬 | Stats de personnage : force, technique, endurance | ✅ Fait |
| 📱 | Responsive (téléphone, tablette, ordinateur) | ✅ Fait |

### 🕹️ Utilisation

1. Clique sur **Edit profile** pour renseigner ton nom, ta discipline, ta photo, tes PR et tes objectifs.
2. Dans **Training sessions**, ajoute des exercices à chaque jour (séries, répétitions, charge, RPE, commentaire). Tout est enregistré automatiquement.
3. Ajoute des semaines avec **+ Add a week**, ou recopie la semaine précédente avec **Copy previous week**.
4. Les **jauges** se mettent à jour toutes seules.

### 📐 Calcul des jauges

| Jauge | Calcul |
|---|---|
| Mouvement principal | PR ÷ objectif (plafonné à 100 %) |
| Force | Moyenne des jauges des mouvements principaux |
| Technique | Part des séries de la semaine affichée faites à RPE ≤ 8 |
| Endurance | Répétitions de la semaine affichée ÷ objectif hebdomadaire (400 par défaut) |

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
│   └── icons/        # badges des disciplines (SVG)
├── projet-dashboard-entrainement.md   # dossier de briefing
└── README.md
```

### ⚠️ Limites connues

- Les données restent dans **ce navigateur, sur cet ordinateur** (`localStorage`, pas de backend).
- La photo est réduite à 400 px pour tenir dans le `localStorage`.

### 🔭 Pour plus tard

- Stats quotidiennes (pas, fréquence cardiaque, calories) via des API santé
- Icônes déblocables grâce à des défis
- Backend Node.js/Express + base de données pour synchroniser plusieurs appareils

---

## 🇬🇧 English

### ✨ What is it?

Dashboard Training is a web app to plan and track strength training (streetlifting, powerlifting, bodybuilding). It brings together:

- 🪪 a **profile card** inspired by character sheets (photo, discipline badge, info, records)
- 📅 an editable **session table**, week by week
- 📊 **progress gauges** driven by your personal records (PRs)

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
| 📊 | Main-lift gauges (PR ÷ goal) | ✅ Done |
| 🧬 | Character stats: strength, technique, endurance | ✅ Done |
| 📱 | Responsive (phone, tablet, desktop) | ✅ Done |

### 📐 How the gauges work

- **Main lift**: PR ÷ goal (capped at 100%).
- **Strength**: average of the main-lift gauges.
- **Technique**: share of the displayed week's sets done at RPE ≤ 8.
- **Endurance**: reps of the displayed week ÷ weekly goal (400 by default).

Ranks go from **E** to **S** (20 / 40 / 60 / 75 / 90 % thresholds).

### 🛠️ Tech stack

Vanilla **HTML**, **CSS** and **JavaScript**, no framework, no build step. Data is stored in `localStorage`.

### 🚀 Getting started

No install needed: open `index.html` in your browser (or use VS Code's **Live Server**).

### ⚠️ Known limitations

- Data stays in **this browser on this computer** (no backend yet).
- The photo is resized to 400 px to fit in `localStorage`.

### 🔭 Roadmap

- Daily health stats from external APIs
- Unlockable badges through challenges
- Node.js/Express backend + database for multi-device sync
