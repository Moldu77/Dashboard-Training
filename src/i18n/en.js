/* Textes de l'interface en anglais (langue de référence).
   fr.js doit avoir exactement les mêmes clés.
   - {n}, {day}… sont remplacés par des valeurs (voir src/utils/i18n.js)
   - { one, other } = singulier / pluriel selon {n} */

const en = {
  language: {
    label: "Language",
  },
  nav: {
    label: "Main navigation",
    profile: "Profile",
    sessions: "Sessions",
    stats: "Stats",
  },
  theme: {
    dark: "Dark mode",
  },
  install: "Install app",
  modal: {
    close: "Close",
  },
  app: {
    storageFull:
      "Storage is full: your profile could not be saved. Try a smaller picture.",
    footer:
      "Dashboard Training · V2 (React) · Data saved on this device (localStorage)",
    reset: "Reset all data",
    confirmReset:
      "Delete your profile and all your sessions from this browser?",
  },

  // Unités qui changent au pluriel
  units: {
    session: { one: "{n} session", other: "{n} sessions" },
    set: { one: "{n} set", other: "{n} sets" },
    rep: { one: "{n} rep", other: "{n} reps" },
    exercise: { one: "{n} exercise", other: "{n} exercises" },
    restDay: { one: "{n} rest day", other: "{n} rest days" },
    light: { one: "{n} light", other: "{n} light" },
    years: { one: "{n} year", other: "{n} years" },
  },

  days: [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ],
  daysShort: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],

  movements: {
    muscleUp: "Muscle-up",
    pullUp: "Pull-up",
    dip: "Dip",
    squat: "Squat",
    bench: "Bench press",
    deadlift: "Deadlift",
    ohp: "Overhead press",
  },

  // name = nom affiché, alt = l'autre nom (entre parenthèses ou après le point)
  nenTypes: {
    enhancement: {
      name: "Enhancement",
      alt: "Renforcement",
      divination:
        "The water level changes: raw power, your lifts lead the way.",
    },
    transmutation: {
      name: "Transmutation",
      alt: "Transformation",
      divination:
        "The taste of the water changes: you vary your training a lot.",
    },
    conjuration: {
      name: "Conjuration",
      alt: "Matérialisation",
      divination:
        "Impurities appear: your program is precise and well planned.",
    },
    specialization: {
      name: "Specialization",
      alt: "Spécialisation",
      divination: "Something unique happens: you are strong everywhere.",
    },
    manipulation: {
      name: "Manipulation",
      alt: "Manipulation",
      divination: "The leaf moves: you control your effort and your pace.",
    },
    emission: {
      name: "Emission",
      alt: "Émission",
      divination:
        "The color of the water changes: your aura goes far, like your runs.",
    },
  },

  profileCard: {
    title: "Hunter profile",
    lastName: "Last name",
    firstName: "First name",
    age: "Age",
    height: "Height",
    weight: "Weight",
    discipline: "Discipline",
    photoOf: "Profile photo of {name}",
    photo: "Profile photo",
    badge: "Discipline: {name}",
    rank: "Hunter rank",
    auraLevel: "Aura level {n}",
    records: "Personal records",
    edit: "Edit profile",
  },

  profileModal: {
    title: "Edit profile",
    preview: "Preview of the chosen photo",
    choosePicture: "Choose your picture",
    changePicture: "Change your picture",
    removePicture: "Remove the picture",
    wrongFile: "Please choose a picture (JPEG, PNG, WebP…).",
    photoFormat:
      "This picture format can't be read here. Please choose a JPEG or PNG picture " +
      "(on iPhone: Settings → Camera → Formats → Most Compatible).",
    lastName: "Last name",
    firstName: "First name",
    age: "Age",
    height: "Height (cm)",
    weight: "Weight (kg)",
    sport: "What's your sport?",
    chooseDiscipline: "-- Choose a discipline --",
    recordsLegend: "Personal records and goals (kg)",
    hintNoDiscipline: "Choose a discipline to enter your records.",
    hintWeighted: "Weighted movements: enter the added weight (10 = +10 kg).",
    hintBest: "Enter your best lift for each movement.",
    pr: "PR",
    goal: "Goal",
    prAria: "{movement} PR",
    goalAria: "{movement} goal",
    sessionsGoal: "Sessions per week goal (Ten)",
    distanceGoal: "Weekly running distance goal, km (Emission)",
    save: "Save",
    errors: {
      names: "Please enter your last name and first name.",
      discipline: "Please choose a discipline.",
      negative: "Age, height, weight and goals cannot be negative.",
      notNumbers: "PRs and goals must be numbers (for example 37.5 or 37,5).",
      goalsPositive: "Goals must be greater than 0.",
    },
  },

  sessions: {
    title: "Training sessions",
    previousWeek: "Previous week",
    nextWeek: "Next week",
    chooseWeek: "Choose a week",
    weekOption: "Week {n} / {total}",
    addWeek: "+ Add a week",
    copyWeek: "Copy previous week",
    deleteWeek: "Delete last week",
    confirmCopy: "Replace week {week} with a copy of week {previous}?",
    confirmDelete: "Delete week {week} and all its sessions?",
    lifted: "{kg} kg lifted",
    doneCount: "{done} / {total} done",
    doneShown: {
      one: "{n} completed day shown",
      other: "{n} completed days shown",
    },
    doneHidden: {
      one: "{n} completed day hidden",
      other: "{n} completed days hidden",
    },
    showThem: "Show them",
    hideThem: "Hide them",
    weekComplete: "🎉 Every session of this week is done.",
  },

  dayTabs: {
    label: "Show one day or the whole week",
    week: "Week",
    done: "done",
    toDo: "to do",
    rest: "rest day",
  },

  // Colonnes du tableau d'exercices (clés de EXERCISE_FIELDS dans config.js)
  fields: {
    name: "Exercise",
    sets: "Sets",
    reps: "Reps",
    load: "Load (kg)",
    rpe: "RPE",
    comment: "Comment",
  },
  placeholders: {
    name: "Pull-up",
    reps: "8-10",
    rpe: "7",
    comment: "Notes…",
  },

  day: {
    done: "Done",
    doneAria: "{day}, done",
    restDay: "Rest day",
    sessionName: "Session name",
    sessionNameAria: "{day} session name",
    session: "Session",
    caption: "{day} exercises",
    setsDone: "Sets done",
    actions: "Actions",
    fieldAria: "{field}, exercise {n}, {day}",
    setsGroup: "Sets done, {name}, {day}",
    exercise: "Exercise {n}",
    exerciseLower: "exercise {n}",
    setOf: "Set {i} of {count}",
    enterSets: "Enter sets",
    recapSets: "{done}/{count} sets done",
    deleteExercise: "Delete exercise {n} on {day}",
    addExercise: "+ Exercise",
    addExerciseAria: "Add an exercise on {day}",
  },

  sheets: {
    import: "Import from Google Sheets",
    changeSheet: "Change sheet",
    notALink: "This link is not a Google Sheets link.",
    importing: "Importing from Google Sheets…",
    confirmReplace:
      "Week(s) {weeks} will be replaced by the content of the sheet. Continue?",
    cancelled: "Import cancelled.",
    imported: "Imported: {exercises} in week(s) {weeks}.",
    ignored: {
      one: "{n} line ignored (invalid week or day).",
      other: "{n} lines ignored (invalid week or day).",
    },
    cannotRead:
      'Cannot read the sheet. Check that it is shared with "Anyone with the link" and that you are online.',
    failed: "Import failed: {message}",
    pasteFirst: "Paste the link of your Google Sheets first.",
    forgotten: "Sheet forgotten. Your sessions are kept.",
    copied: "Copied! In a new Google Sheet, paste it in cell A1.",
    copyFailed: "Copy failed: use Download instead.",
    download: "Download template",
    copy: "Copy template",
    step1: "Write your program in Google Sheets: one table with the columns",
    step1Columns:
      "Week, Day, Session, Exercise, Sets, Reps, Load, RPE, Comment",
    step1Or: ", or one tab per week named",
    step1Tabs: "S1, S2…",
    step2: "In Google Sheets:",
    share: "Share",
    anyone: "Anyone with the link",
    viewer: "Viewer.",
    step3: "Copy the link and paste it below.",
    linkLabel: "Google Sheets link",
    auto: "Import automatically when the app opens",
    submit: "Import",
    submitting: "Importing…",
    forget: "Forget this sheet",
    lastImport: "Last import: {date}",
    // Noms des colonnes obligatoires (message « Missing column(s) »)
    columns: {
      week: "week",
      day: "day",
      name: "exercise",
    },
    // Erreurs renvoyées par src/utils/sheets.js
    errors: {
      empty:
        "The sheet is empty (it needs a header row and at least one line).",
      missingColumns:
        "Missing column(s): {columns}. Check the first row of your sheet.",
      noValidLine: "No valid line found: check the Week and Day columns.",
      noProgram:
        "No program found. Use either columns Week, Day, Exercise… on one tab, " +
        "or one tab per week named S1, S2… (see the README).",
      noExercise:
        "Week tabs found, but no exercise was recognized. Each day needs a row like " +
        '"Lundi — Push" followed by a header row "Exercice, Series, Repetitions…".',
    },
  },

  stats: {
    title: "Hunter stats",
    auraType: "Aura type",
    auraLevel: "Aura level {n} · rank {rank}",
    efficiency: "eff. {n}%",
    principles: "The four principles",
    renDetail: "{n}% of your PRs",
    mainLifts: "Main lifts",
    prGoal: "(PR / goal)",
    help: "How is the Nen calculated?",
    gaugeValue: "{n}%, rank {rank}",
    hexagon: "Nen hexagon",
    tooltip: "{name} ({alt}): {score}% · efficiency {efficiency}%",
  },

  // Modale « How is the Nen calculated? » : term en gras, puis le texte
  nenHelp: {
    title: "How is the Nen calculated?",
    typeTitle: "Aura type",
    typeText:
      "Each aura type matches a quality of your training. Your type is the highest one. Like in " +
      "the Nen hexagon, you are 100 % efficient in your type, 80 % in the two next to it, " +
      "60 % in the two after and 40 % in the opposite one. Specialization stays at " +
      "0 % unless it is your type.",
    types: [
      {
        term: "Enhancement",
        text: ": average of your main lift gauges (PR ÷ goal).",
      },
      {
        term: "Emission",
        text: ": running distance of the week ÷ your weekly distance goal.",
      },
      {
        term: "Transmutation",
        text: ": number of different exercises in the week (40 = 100 %).",
      },
      {
        term: "Conjuration",
        text: ": share of exercises fully planned (sets, reps, load and RPE).",
      },
      {
        term: "Manipulation",
        text: ": share of sets done in the control zone (RPE 6 to 8).",
      },
      {
        term: "Specialization",
        text: ": your lowest score among the five others. It becomes your type only if all five reach 80 %.",
      },
    ],
    principlesTitle: "The four principles",
    principles: [
      {
        term: "Ten",
        text: " (keep the aura, regularity): sessions of the week ÷ your weekly sessions goal.",
      },
      {
        term: "Zetsu",
        text: " (cut the aura, recovery): rest days + light sessions (average RPE ≤ 6), 2 per week = 100 %.",
      },
      {
        term: "Ren",
        text: " (release the aura, intensity): heaviest load of the week on each main lift ÷ your PR.",
      },
      {
        term: "Hatsu",
        text: " (personal ability): your best main lift gauge, your signature move.",
      },
    ],
    rankTitle: "Aura level and rank",
    rankText:
      "The aura level is the average of the four principles. It gives your rank: S from " +
      "90 %, A from 75 %, B from 60 %, C from 40 %, D from 20 %, E below.",
  },
};

export default en;
