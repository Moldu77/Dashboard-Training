<div align="center">

# 🏋️ Dashboard Training

**Ton planning d'entraînement, façon fiche de personnage.**
_Your training planner, character-sheet style._

🇫🇷 [Français](#-français) · 🇬🇧 [English](#-english)

</div>

---

## 🇫🇷 Français

### ✨ C'est quoi ?

Dashboard Training est une application web **installable sur téléphone** pour planifier et suivre ses entraînements de force (streetlifting, powerlifting, bodybuilding). Elle réunit :

- 🪪 une **licence de Hunter** : ta carte de profil (photo, badge de discipline, rang, infos, records)
- 📅 un **tableau de séances** éditable, semaine par semaine
- 📊 des **stats inspirées du Nen** de _Hunter × Hunter_ (type d'aura, Ten, Zetsu, Ren, Hatsu), calculées à partir de tes records personnels (PR) et de tes séances

Le style s'inspire des pages de manga : encre noire sur papier, cadres de cases, trames de points. Un **mode sombre** est disponible.

### 🎯 Fonctionnalités

|     | Fonctionnalité                                                                                      |
| --- | --------------------------------------------------------------------------------------------------- |
| 🪪  | Carte de profil : photo, badge de discipline, infos, records                                        |
| 🏅  | Rang de Hunter (E à S) affiché sous la photo, d'après tes stats                                     |
| 🖼️  | Photo depuis la galerie ou l'appareil photo, avec aperçu                                            |
| 🏷️  | Records et objectifs selon la discipline                                                            |
| 📅  | Tableau de séances éditable (7 jours par semaine)                                                   |
| 🗓️  | Semaines 1 à X : navigation, ajout, copie, suppression                                              |
| ☑️  | Une case à cocher par série, avec le compte (ex. 2/4)                                               |
| ✅  | Case « Done » : un jour terminé est caché et résumé                                                 |
| 📆  | Onglets des jours : un seul jour ou toute la semaine                                                |
| 🔄  | Import d'un programme depuis Google Sheets                                                          |
| 📊  | Jauges des mouvements principaux (PR ÷ objectif)                                                    |
| 🧬  | Stats Nen : type d'aura (hexagone), Ten, Zetsu, Ren, Hatsu, avec une fenêtre qui explique le calcul |
| 🌙  | Mode clair (papier) ou mode sombre, mémorisé sur l'appareil                                         |
| 🌍  | Interface en anglais ou en français                                                                 |
| 📱  | Adapté au téléphone, à la tablette et à l'ordinateur                                                |
| 📲  | Installable comme une app, fonctionne hors ligne                                                    |

### 🕹️ Utilisation

1. Clique sur **Edit profile** pour renseigner ton nom, ta discipline, ta photo, tes PR et tes objectifs.
2. Dans **Training sessions**, ajoute des exercices à chaque jour (séries, répétitions, charge, RPE, commentaire). Tout est enregistré automatiquement.
3. Pendant la séance, coche les cases de la colonne **Sets done** au fil des séries : il y a une case par série (selon le nombre indiqué dans **Sets**) et un compteur, qui passe au vert quand tout est fait. Les cases restent cochées après un import Google Sheets si l'exercice n'a pas changé, et **Copy previous week** repart de cases vides.
4. Ajoute des semaines avec **+ Add a week**, ou recopie la semaine précédente avec **Copy previous week**.
5. Les **jauges**, les **stats Nen** et ton **rang** se mettent à jour tout seuls.
6. Coche **Done** quand une séance est finie : le jour est caché de la semaine (le lien **Show them** le réaffiche, sous forme de résumé). La case reste cochée après un import Google Sheets, et **Copy previous week** repart de cases décochées.
7. Les **onglets des jours** (`Week`, `Mon`, `Tue`…) affichent un seul jour ou toute la semaine. ✓ = terminé, • = séance à faire. Sur téléphone, l'app ouvre directement la prochaine séance à faire, et passe à la suivante dès que tu coches **Done**.
8. L'interrupteur **Dark mode**, en haut de la page, passe du mode clair au mode sombre. Ton choix est gardé pour les prochaines visites.
9. En bas des stats, le bouton **How is the Nen calculated?** explique comment chaque stat est calculée.
10. Les boutons **EN / FR**, en haut de la page, changent la langue de l'interface. Au premier lancement, l'app choisit la langue de ton téléphone ou de ton navigateur, puis garde ton choix. Les noms des boutons cités ici sont ceux de la version anglaise.

### 🔄 Importer un programme Google Sheets

1. Écris ton programme dans Google Sheets. Deux formats sont reconnus.

   **Format A : un seul tableau.** Dans la fenêtre d'import du dashboard :
   - **Copy template** copie le modèle : colle-le dans la case A1 d'un nouveau Google Sheet, chaque valeur se range dans sa colonne. C'est le plus simple sur téléphone.
   - **Download template** télécharge le fichier [`template-program.csv`](public/template-program.csv), à importer dans Google Sheets (_Fichier → Importer_).

   Tu peux aussi recopier sa première ligne :

   | Week | Day    | Session  | Exercise         | Sets | Reps | Load | RPE | Comment  |
   | ---- | ------ | -------- | ---------------- | ---- | ---- | ---- | --- | -------- |
   | 1    | Monday | Pull day | Weighted pull-up | 4    | 5    | 35   | 8   | Full ROM |
   - **Obligatoires** : `Week` (1 à 52), `Day` (`Monday`, `Lundi`, `Mon`, `Lun` ou 1 à 7), `Exercise`.
   - Les titres de colonnes français marchent aussi : `Semaine`, `Jour`, `Séance`, `Exercice`, `Séries`, `Répétitions`, `Charge`, `RPE`, `Commentaire`.
   - Une ligne sans exercice sert seulement à nommer la séance du jour.

   **Format B : un onglet par semaine.** Les onglets s'appellent `S1`, `S2`… (ou `Semaine 1`, `W1`…), et le numéro de l'onglet donne la semaine. Dans chaque onglet :

   |                           |        |             |        |     |       |       |          |             |
   | ------------------------- | ------ | ----------- | ------ | --- | ----- | ----- | -------- | ----------- |
   | **Lundi — Haut du corps** |        |             |        |     |       |       |          |             |
   | Exercice                  | Series | Repetitions | Charge | RPE | Repos | Reel  | Reps min | Variante    |
   | Développé couché          | 4      | 8           | 60 kg  | 7   | 2 min | 60 kg | 6        | Prise large |
   - Une ligne qui commence par un jour (`Lundi — …`) ouvre la séance de ce jour, et le texte après le tiret devient le nom de la séance.
   - La ligne `Exercice, Series, Repetitions…` donne l'ordre des colonnes.
   - Les colonnes `Repos`, `Reel` (charge réellement faite), `Reps min` et `Variante` sont regroupées dans le commentaire de l'exercice.
   - Les autres onglets (sommaire, repères…) et les lignes de notes sont ignorés.

2. Partage le tableur : _Partager → Tous les utilisateurs disposant du lien → Lecteur_.
3. Dans le dashboard, clique sur le bouton vert **Import from Google Sheets** (au-dessus du tableau de séances), colle le lien et clique sur **Import**. En format A, l'onglet affiché dans le lien (`#gid=…`) est celui qui est lu. En format B, tous les onglets de semaine sont lus.
4. Ensuite, un seul clic sur **Import from Google Sheets** suffit pour recharger le programme. **Change sheet** permet de changer de tableur, et **Import automatically when the page opens** importe le programme à chaque ouverture.

> ⚠️ Les semaines présentes dans le tableur **remplacent** les mêmes semaines du dashboard (une confirmation est demandée lors d'un import manuel). Les autres semaines ne sont pas modifiées. L'import est **en lecture seule** : le dashboard ne modifie jamais le tableur.

### 📐 Calcul des stats (système Nen)

Les stats s'inspirent du **Nen** de _Hunter × Hunter_ (voir la page [Nen du Wiki Hunter x Hunter](https://hunterxhunter.fandom.com/fr/wiki/Nen)). Elles sont calculées sur la **semaine affichée**. Seules les **jauges des mouvements principaux** (PR ÷ objectif, plafonné à 100 %) ne dépendent pas de la semaine : elles servent de base au reste.

**Type d'aura (hexagone).** Chaque type correspond à une qualité de ton entraînement. Ton type est ton meilleur score, comme le test du verre d'eau.

| Type            | Calcul                                                                                      |
| --------------- | ------------------------------------------------------------------------------------------- |
| Renforcement    | Moyenne des jauges des mouvements principaux (ta force brute)                               |
| Transformation  | Nombre d'exercices différents dans la semaine (40 = 100 %)                                  |
| Matérialisation | Part des exercices entièrement prévus (séries, reps, charge et RPE)                         |
| Spécialisation  | Le plus bas des 5 autres scores ; devient ton type seulement s'ils sont tous à 80 % ou plus |
| Manipulation    | Part des séries faites dans la zone de contrôle (RPE 6 à 8)                                 |
| Émission        | Distance courue dans la semaine ÷ objectif (30 km par défaut)                               |

Comme sur l'hexagone du Nen, ton **efficacité** est de 100 % dans ton type, 80 % dans les deux types voisins, 60 % dans les deux suivants et 40 % dans le type opposé. La Spécialisation reste à 0 % si ce n'est pas ton type.

**Les quatre principes.**

| Principe | Rôle dans le Nen                     | Calcul                                                                      |
| -------- | ------------------------------------ | --------------------------------------------------------------------------- |
| Ten      | garder son aura, entretenir le corps | Séances de la semaine ÷ objectif de séances (5 par défaut)                  |
| Zetsu    | couper son aura, récupérer           | (Jours de repos + séances légères à RPE moyen ≤ 6) ÷ 2                      |
| Ren      | libérer plus d'aura, intensité       | Charge la plus lourde de la semaine sur chaque mouvement principal ÷ ton PR |
| Hatsu    | capacité personnelle                 | Ta meilleure jauge de mouvement (ton mouvement signature)                   |

**Niveau d'aura** = moyenne des quatre principes. Il donne ton **rang de Hunter**, affiché sous ta photo et dans les stats. Les objectifs de séances et de distance se règlent dans **Edit profile**.

Rangs : **E** < 20 % ≤ **D** < 40 % ≤ **C** < 60 % ≤ **B** < 75 % ≤ **A** < 90 % ≤ **S**.

| Discipline    | Mouvements principaux                           | Objectifs par défaut    |
| ------------- | ----------------------------------------------- | ----------------------- |
| Streetlifting | Muscle-up, Pull-up, Dip (charge ajoutée), Squat | +40, +100, +140, 220 kg |
| Powerlifting  | Squat, Bench press, Deadlift                    | 250, 180, 300 kg        |
| Bodybuilding  | Bench press, Squat, Deadlift, Overhead press    | 140, 180, 220, 90 kg    |

Les objectifs sont modifiables dans **Edit profile**.

### 📲 Installer l'app sur son téléphone

Ouvre le site sur ton téléphone, puis :

- **Android (Chrome)** : bouton **Install app** dans l'en-tête, ou menu ⋮ → _Installer l'application_.
- **iPhone (Safari)** : bouton _Partager_ → _Sur l'écran d'accueil_.

L'app s'ouvre alors en plein écran, comme une app classique, même sans réseau. Seul l'import Google Sheets a besoin d'Internet.

### ⚠️ Bon à savoir

- Tes données restent **dans ce navigateur, sur cet appareil** : rien n'est envoyé sur un serveur. Le téléphone et l'ordinateur ne partagent donc pas leurs données ; l'import Google Sheets permet de retrouver le même programme partout.
- Sur iPhone, Safari peut effacer les données d'un site **non installé** après 7 jours sans visite : installe l'app pour les garder.
- La photo est recadrée en carré et réduite à 1080 px, pour rester nette sur téléphone sans prendre trop de place.
- L'import Google Sheets va dans un seul sens (tableur → dashboard) et demande un tableur **partagé par lien** : toute personne qui a le lien peut le lire.

---

## 🇬🇧 English

### ✨ What is it?

Dashboard Training is a web app, **installable on your phone**, to plan and track strength training (streetlifting, powerlifting, bodybuilding). It brings together:

- 🪪 a **Hunter license**: your profile card (photo, discipline badge, rank, info, records)
- 📅 an editable **session table**, week by week
- 📊 **Nen-inspired stats** from _Hunter × Hunter_ (aura type, Ten, Zetsu, Ren, Hatsu), built on your personal records (PRs) and sessions

The look is inspired by manga pages: black ink on paper, panel frames, screentone dots. A **dark mode** is available.

### 🎯 Features

|     | Feature                                                                                          |
| --- | ------------------------------------------------------------------------------------------------ |
| 🪪  | Profile card: photo, discipline badge, info, PRs                                                 |
| 🏅  | Hunter rank (E to S) under the photo, based on your stats                                        |
| 🖼️  | Photo from the gallery or the camera, with preview                                               |
| 🏷️  | Records and goals per discipline                                                                 |
| 📅  | Editable session table (7 days per week)                                                         |
| 🗓️  | Weeks 1 to X: navigate, add, copy, delete                                                        |
| ☑️  | One checkbox per set, with a counter (e.g. 2/4)                                                  |
| ✅  | "Done" checkbox: a finished day is hidden and summarized                                         |
| 📆  | Day tabs: a single day or the whole week (phone opens on the next session)                       |
| 🔄  | Import a training program from Google Sheets                                                     |
| 📊  | Main-lift gauges (PR ÷ goal)                                                                     |
| 🧬  | Nen stats: aura type (hexagon), Ten, Zetsu, Ren, Hatsu, with a window explaining the calculation |
| 🌙  | Light (paper) or dark mode, remembered on the device                                             |
| 🌍  | English or French interface                                                                      |
| 📱  | Works on phone, tablet and desktop                                                               |
| 📲  | Installable app, works offline                                                                   |

### 🕹️ How to use it

1. Click **Edit profile** to fill in your name, discipline, photo, PRs and goals.
2. In **Training sessions**, add exercises to each day (sets, reps, load, RPE, comment). Everything is saved automatically.
3. During the session, tick the boxes in the **Sets done** column as you go: one box per set (based on **Sets**) and a counter that turns green when everything is done. **Copy previous week** starts with empty boxes.
4. Add weeks with **+ Add a week**, or copy the previous one with **Copy previous week**.
5. **Gauges**, **Nen stats** and your **rank** update on their own.
6. Tick **Done** when a session is finished: the day is hidden from the week view (**Show them** brings it back as a summary).
7. **Day tabs** (`Week`, `Mon`, `Tue`…) show a single day or the whole week. ✓ = done, • = session to do.
8. The **Dark mode** switch at the top of the page toggles light and dark mode. Your choice is kept for next time.
9. At the bottom of the stats, **How is the Nen calculated?** explains each stat.
10. The **EN / FR** buttons at the top of the page switch the interface language. On first launch, the app uses your phone or browser language, then keeps your choice.

### 🔄 Google Sheets import

1. Create a Google Sheet from the template: in the dashboard's import window, **Copy template** and paste it in cell A1 of a new sheet (easiest on a phone), or **Download template** and use _File → Import_. Columns: `Week`, `Day`, `Session`, `Exercise`, `Sets`, `Reps`, `Load`, `RPE`, `Comment` (French headers work too).
2. Share it with _Anyone with the link → Viewer_.
3. In the dashboard, click the green **Import from Google Sheets** button (above the session table), paste the link and click **Import**. Next time, one click on the button re-imports the program; **Change sheet** lets you pick another sheet.

Two layouts are supported: one table with `Week` and `Day` columns, or one tab per week (`S1`, `S2`…) where a row like `Lundi — Push` starts each day, followed by an `Exercice, Series, Repetitions…` header row.

Weeks found in the sheet replace the same weeks in the dashboard; other weeks are kept. The import is read-only: the dashboard never writes to the sheet.

### 📐 How the Nen stats work

Stats follow the **Nen** system of _Hunter × Hunter_ and are computed on the displayed week. Main-lift gauges (PR ÷ goal) don't depend on the week and feed the rest.

- **Aura type**: Enhancement (main-lift average), Transmutation (exercise variety), Conjuration (fully planned exercises), Manipulation (sets at RPE 6–8), Emission (running distance ÷ goal), Specialization (lowest of the five others, your type only if all reach 80%). Your type is your best score. Efficiency follows the hexagon: 100% / 80% / 60% / 40%, and 0% for Specialization unless it is your type.
- **Four principles**: Ten (sessions ÷ goal), Zetsu (rest days + light sessions, 2 = 100%), Ren (heaviest weekly load on each main lift ÷ PR), Hatsu (best main-lift gauge).
- **Aura level**: average of the four principles. It gives your **Hunter rank**, shown under your photo and in the stats.

Ranks go from **E** to **S**: E < 20% ≤ D < 40% ≤ C < 60% ≤ B < 75% ≤ A < 90% ≤ S.

### 📲 Install on your phone

Open the site on your phone. **Android (Chrome)**: tap **Install app** in the header (or ⋮ → _Install app_). **iPhone (Safari)**: _Share_ → _Add to Home Screen_. The app then opens full screen and works offline; only the Google Sheets import needs a connection.

### ⚠️ Good to know

- Your data stays **in this browser, on this device**: nothing is sent to a server. Phone and computer don't share data; the Google Sheets import lets you get the same program everywhere.
- On iPhone, Safari may erase data from a site that is **not installed** after 7 days without a visit: install the app to keep it.
- The photo is cropped to a square and resized to 1080 px: sharp on phones without taking too much space.
- Google Sheets import is one-way and requires a sheet shared by link: anyone with the link can read it.
