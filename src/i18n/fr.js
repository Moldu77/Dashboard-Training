/* Textes de l'interface en français : mêmes clés que en.js.
   Une clé absente ici affiche le texte anglais. */

const fr = {
  language: {
    label: "Langue",
  },
  nav: {
    label: "Navigation principale",
    profile: "Profil",
    sessions: "Séances",
    stats: "Stats",
  },
  theme: {
    dark: "Mode sombre",
  },
  install: "Installer l'app",
  modal: {
    close: "Fermer",
  },
  app: {
    storageFull:
      "Stockage plein : ton profil n'a pas pu être enregistré. Essaie une photo plus légère.",
    footer:
      "Dashboard Training · V2 (React) · Données enregistrées sur cet appareil (localStorage)",
    reset: "Effacer toutes les données",
    confirmReset:
      "Supprimer ton profil et toutes tes séances de ce navigateur ?",
  },

  units: {
    session: { one: "{n} séance", other: "{n} séances" },
    set: { one: "{n} série", other: "{n} séries" },
    rep: { one: "{n} répétition", other: "{n} répétitions" },
    exercise: { one: "{n} exercice", other: "{n} exercices" },
    restDay: { one: "{n} jour de repos", other: "{n} jours de repos" },
    light: { one: "{n} légère", other: "{n} légères" },
    years: { one: "{n} an", other: "{n} ans" },
  },

  days: [
    "Lundi",
    "Mardi",
    "Mercredi",
    "Jeudi",
    "Vendredi",
    "Samedi",
    "Dimanche",
  ],
  daysShort: ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"],

  movements: {
    muscleUp: "Muscle-up",
    pullUp: "Traction",
    dip: "Dips",
    squat: "Squat",
    bench: "Développé couché",
    deadlift: "Soulevé de terre",
    ohp: "Développé militaire",
  },

  nenTypes: {
    enhancement: {
      name: "Renforcement",
      alt: "Enhancement",
      divination:
        "Le niveau de l'eau change : la force brute, tes charges mènent la danse.",
    },
    transmutation: {
      name: "Transformation",
      alt: "Transmutation",
      divination:
        "Le goût de l'eau change : tu varies beaucoup ton entraînement.",
    },
    conjuration: {
      name: "Matérialisation",
      alt: "Conjuration",
      divination:
        "Des impuretés apparaissent : ton programme est précis et bien préparé.",
    },
    specialization: {
      name: "Spécialisation",
      alt: "Specialization",
      divination: "Il se passe quelque chose d'unique : tu es fort partout.",
    },
    manipulation: {
      name: "Manipulation",
      alt: "Manipulation",
      divination: "La feuille bouge : tu contrôles ton effort et ton rythme.",
    },
    emission: {
      name: "Émission",
      alt: "Emission",
      divination:
        "La couleur de l'eau change : ton aura va loin, comme tes footings.",
    },
  },

  profileCard: {
    title: "Profil du Hunter",
    lastName: "Nom",
    firstName: "Prénom",
    age: "Âge",
    height: "Taille",
    weight: "Poids",
    discipline: "Discipline",
    photoOf: "Photo de profil de {name}",
    photo: "Photo de profil",
    badge: "Discipline : {name}",
    rank: "Rang de Hunter",
    auraLevel: "Niveau d'aura {n}",
    records: "Records personnels",
    edit: "Modifier le profil",
  },

  profileModal: {
    title: "Modifier le profil",
    preview: "Aperçu de la photo choisie",
    choosePicture: "Choisir ta photo",
    changePicture: "Changer ta photo",
    removePicture: "Retirer la photo",
    wrongFile: "Choisis une image (JPEG, PNG, WebP…).",
    photoFormat:
      "Ce format de photo ne peut pas être lu ici. Choisis une photo JPEG ou PNG " +
      "(sur iPhone : Réglages → Appareil photo → Formats → Le plus compatible).",
    lastName: "Nom",
    firstName: "Prénom",
    age: "Âge",
    height: "Taille (cm)",
    weight: "Poids (kg)",
    sport: "Quel est ton sport ?",
    chooseDiscipline: "-- Choisis une discipline --",
    recordsLegend: "Records personnels et objectifs (kg)",
    hintNoDiscipline: "Choisis une discipline pour saisir tes records.",
    hintWeighted:
      "Mouvements lestés : indique la charge ajoutée (10 = +10 kg).",
    hintBest: "Indique ta meilleure charge pour chaque mouvement.",
    pr: "PR",
    goal: "Objectif",
    prAria: "PR en {movement}",
    goalAria: "Objectif en {movement}",
    sessionsGoal: "Objectif de séances par semaine (Ten)",
    distanceGoal: "Objectif de course par semaine, km (Émission)",
    save: "Enregistrer",
    errors: {
      names: "Indique ton nom et ton prénom.",
      discipline: "Choisis une discipline.",
      negative:
        "L'âge, la taille, le poids et les objectifs ne peuvent pas être négatifs.",
      notNumbers:
        "Les PR et objectifs doivent être des nombres (par exemple 37.5 ou 37,5).",
      goalsPositive: "Les objectifs doivent être supérieurs à 0.",
    },
  },

  sessions: {
    title: "Séances d'entraînement",
    previousWeek: "Semaine précédente",
    nextWeek: "Semaine suivante",
    chooseWeek: "Choisir une semaine",
    weekOption: "Semaine {n} / {total}",
    addWeek: "+ Ajouter une semaine",
    copyWeek: "Copier la semaine précédente",
    deleteWeek: "Supprimer la dernière semaine",
    confirmCopy:
      "Remplacer la semaine {week} par une copie de la semaine {previous} ?",
    confirmDelete: "Supprimer la semaine {week} et toutes ses séances ?",
    lifted: "{kg} kg soulevés",
    doneCount: "{done} / {total} faites",
    doneShown: {
      one: "{n} jour terminé affiché",
      other: "{n} jours terminés affichés",
    },
    doneHidden: {
      one: "{n} jour terminé masqué",
      other: "{n} jours terminés masqués",
    },
    showThem: "Les afficher",
    hideThem: "Les masquer",
    weekComplete: "🎉 Toutes les séances de la semaine sont faites.",
  },

  dayTabs: {
    label: "Afficher un jour ou toute la semaine",
    week: "Semaine",
    done: "terminé",
    toDo: "à faire",
    rest: "jour de repos",
  },

  fields: {
    name: "Exercice",
    sets: "Séries",
    reps: "Reps",
    load: "Charge (kg)",
    rpe: "RPE",
    comment: "Commentaire",
  },
  placeholders: {
    name: "Traction",
    reps: "8-10",
    rpe: "7",
    comment: "Notes…",
  },

  day: {
    done: "Fait",
    doneAria: "{day}, terminé",
    restDay: "Jour de repos",
    sessionName: "Nom de la séance",
    sessionNameAria: "Nom de la séance du {day}",
    session: "Séance",
    caption: "Exercices du {day}",
    setsDone: "Séries faites",
    actions: "Actions",
    fieldAria: "{field}, exercice {n}, {day}",
    setsGroup: "Séries faites, {name}, {day}",
    exercise: "Exercice {n}",
    exerciseLower: "exercice {n}",
    setOf: "Série {i} sur {count}",
    enterSets: "Indique les séries",
    recapSets: "{done}/{count} séries faites",
    deleteExercise: "Supprimer l'exercice {n} du {day}",
    addExercise: "+ Exercice",
    addExerciseAria: "Ajouter un exercice le {day}",
  },

  sheets: {
    import: "Importer depuis Google Sheets",
    changeSheet: "Changer de tableur",
    notALink: "Ce lien n'est pas un lien Google Sheets.",
    importing: "Import depuis Google Sheets…",
    confirmReplace:
      "La ou les semaines {weeks} vont être remplacées par le contenu du tableur. Continuer ?",
    cancelled: "Import annulé.",
    imported: "Importé : {exercises} dans la ou les semaines {weeks}.",
    ignored: {
      one: "{n} ligne ignorée (semaine ou jour invalide).",
      other: "{n} lignes ignorées (semaine ou jour invalide).",
    },
    cannotRead:
      "Impossible de lire le tableur. Vérifie qu'il est partagé avec « Tous les utilisateurs disposant du lien » et que tu es connecté à Internet.",
    failed: "L'import a échoué : {message}",
    pasteFirst: "Colle d'abord le lien de ton Google Sheets.",
    forgotten: "Tableur oublié. Tes séances sont conservées.",
    copied: "Copié ! Dans un nouveau Google Sheet, colle-le dans la case A1.",
    copyFailed: "La copie a échoué : utilise plutôt Télécharger.",
    download: "Télécharger le modèle",
    copy: "Copier le modèle",
    step1:
      "Écris ton programme dans Google Sheets : un tableau avec les colonnes",
    step1Columns:
      "Semaine, Jour, Séance, Exercice, Séries, Reps, Charge, RPE, Commentaire",
    step1Or: ", ou un onglet par semaine nommé",
    step1Tabs: "S1, S2…",
    step2: "Dans Google Sheets :",
    share: "Partager",
    anyone: "Tous les utilisateurs disposant du lien",
    viewer: "Lecteur.",
    step3: "Copie le lien et colle-le ci-dessous.",
    linkLabel: "Lien du Google Sheets",
    auto: "Importer automatiquement à l'ouverture de l'app",
    submit: "Importer",
    submitting: "Import en cours…",
    forget: "Oublier ce tableur",
    lastImport: "Dernier import : {date}",
    columns: {
      week: "semaine",
      day: "jour",
      name: "exercice",
    },
    errors: {
      empty:
        "Le tableur est vide (il faut une ligne de titres et au moins une ligne).",
      missingColumns:
        "Colonne(s) manquante(s) : {columns}. Vérifie la première ligne de ton tableur.",
      noValidLine:
        "Aucune ligne valide : vérifie les colonnes Semaine et Jour.",
      noProgram:
        "Aucun programme trouvé. Utilise soit les colonnes Semaine, Jour, Exercice… sur un onglet, " +
        "soit un onglet par semaine nommé S1, S2… (voir le README).",
      noExercise:
        "Onglets de semaine trouvés, mais aucun exercice reconnu. Chaque jour a besoin d'une ligne " +
        "comme « Lundi — Push » suivie d'une ligne de titres « Exercice, Séries, Répétitions… ».",
    },
  },

  stats: {
    title: "Stats du Hunter",
    auraType: "Type d'aura",
    auraLevel: "Niveau d'aura {n} · rang {rank}",
    efficiency: "eff. {n}%",
    principles: "Les quatre principes",
    renDetail: "{n}% de tes PR",
    mainLifts: "Mouvements principaux",
    prGoal: "(PR / objectif)",
    help: "Comment le Nen est-il calculé ?",
    gaugeValue: "{n}%, rang {rank}",
    hexagon: "Hexagone du Nen",
    tooltip: "{name} ({alt}) : {score}% · efficacité {efficiency}%",
  },

  nenHelp: {
    title: "Comment le Nen est-il calculé ?",
    typeTitle: "Type d'aura",
    typeText:
      "Chaque type d'aura correspond à une qualité de ton entraînement. Ton type est le plus " +
      "élevé. Comme sur l'hexagone du Nen, tu es efficace à 100 % dans ton type, 80 % " +
      "dans les deux voisins, 60 % dans les deux suivants et 40 % dans l'opposé. La " +
      "Spécialisation reste à 0 % sauf si c'est ton type.",
    types: [
      {
        term: "Renforcement",
        text: " : moyenne des jauges de tes mouvements principaux (PR ÷ objectif).",
      },
      {
        term: "Émission",
        text: " : distance de course de la semaine ÷ ton objectif de distance par semaine.",
      },
      {
        term: "Transformation",
        text: " : nombre d'exercices différents dans la semaine (40 = 100 %).",
      },
      {
        term: "Matérialisation",
        text: " : part des exercices entièrement prévus (séries, reps, charge et RPE).",
      },
      {
        term: "Manipulation",
        text: " : part des séries faites dans la zone de contrôle (RPE 6 à 8).",
      },
      {
        term: "Spécialisation",
        text: " : ton score le plus bas parmi les cinq autres. Elle devient ton type seulement si les cinq atteignent 80 %.",
      },
    ],
    principlesTitle: "Les quatre principes",
    principles: [
      {
        term: "Ten",
        text: " (garder l'aura, régularité) : séances de la semaine ÷ ton objectif de séances par semaine.",
      },
      {
        term: "Zetsu",
        text: " (couper l'aura, récupération) : jours de repos + séances légères (RPE moyen ≤ 6), 2 par semaine = 100 %.",
      },
      {
        term: "Ren",
        text: " (libérer l'aura, intensité) : charge la plus lourde de la semaine sur chaque mouvement principal ÷ ton PR.",
      },
      {
        term: "Hatsu",
        text: " (capacité personnelle) : la jauge de ton meilleur mouvement, ta technique signature.",
      },
    ],
    rankTitle: "Niveau d'aura et rang",
    rankText:
      "Le niveau d'aura est la moyenne des quatre principes. Il donne ton rang : S dès " +
      "90 %, A dès 75 %, B dès 60 %, C dès 40 %, D dès 20 %, E en dessous.",
  },
};

export default fr;
