/* Configuration de l'application : valeurs fixes utilisées partout */

// Chemin de base des fichiers publics (icônes, modèle CSV).
// Vite le remplit selon l'hébergement ("/" en local, "/Dashboard-Training/" sur GitHub Pages).
const BASE = import.meta.env.BASE_URL;

// Chaque discipline a un libellé, un badge et ses mouvements principaux.
// "weighted: true" = mouvement au poids du corps : le PR est la charge AJOUTÉE (+10 kg).
// "goal" = objectif par défaut (palier maximum de la jauge), modifiable dans le profil.
export const DISCIPLINES = {
  streetlifting: {
    label: "Streetlifting",
    badge: BASE + "icons/streetlifting.svg",
    movements: [
      { id: "muscleUp", label: "Muscle-up", weighted: true, goal: 40 },
      { id: "pullUp", label: "Pull-up", weighted: true, goal: 100 },
      { id: "dip", label: "Dip", weighted: true, goal: 140 },
      { id: "squat", label: "Squat", weighted: false, goal: 220 },
    ],
  },
  powerlifting: {
    label: "Powerlifting",
    badge: BASE + "icons/powerlifting.svg",
    movements: [
      { id: "squat", label: "Squat", weighted: false, goal: 250 },
      { id: "bench", label: "Bench press", weighted: false, goal: 180 },
      { id: "deadlift", label: "Deadlift", weighted: false, goal: 300 },
    ],
  },
  bodybuilding: {
    label: "Bodybuilding",
    badge: BASE + "icons/bodybuilding.svg",
    movements: [
      { id: "bench", label: "Bench press", weighted: false, goal: 140 },
      { id: "squat", label: "Squat", weighted: false, goal: 180 },
      { id: "deadlift", label: "Deadlift", weighted: false, goal: 220 },
      { id: "ohp", label: "Overhead press", weighted: false, goal: 90 },
    ],
  },
};

export const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

// Colonnes d'une ligne d'exercice (ordre d'affichage dans le tableau)
export const EXERCISE_FIELDS = [
  { key: "name", label: "Exercise", type: "text", placeholder: "Pull-up" },
  { key: "sets", label: "Sets", type: "number", min: 0, step: 1 },
  { key: "reps", label: "Reps", type: "text", placeholder: "8-10" },
  // Champ texte (et non "number") : un champ "number" refuse la virgule dans une page
  // en anglais, donc "37,5" était effacé. inputMode garde le clavier numérique sur téléphone.
  { key: "load", label: "Load (kg)", type: "text", inputMode: "decimal" },
  { key: "rpe", label: "RPE", type: "text", placeholder: "7" },
  { key: "comment", label: "Comment", type: "text", placeholder: "Notes…" },
];

// Cases « série faite » : au plus 20 cases par exercice (au-delà, la ligne devient illisible)
export const MAX_SET_BOXES = 20;

// Les 6 types de Nen dans l'ordre de l'hexagone (sens des aiguilles d'une montre,
// en partant du haut). "divination" = ce que montre le test du verre d'eau.
export const NEN_TYPES = [
  {
    id: "enhancement",
    label: "Enhancement",
    french: "Renforcement",
    divination: "The water level changes: raw power, your lifts lead the way.",
  },
  {
    id: "transmutation",
    label: "Transmutation",
    french: "Transformation",
    divination: "The taste of the water changes: you vary your training a lot.",
  },
  {
    id: "conjuration",
    label: "Conjuration",
    french: "Matérialisation",
    divination: "Impurities appear: your program is precise and well planned.",
  },
  {
    id: "specialization",
    label: "Specialization",
    french: "Spécialisation",
    divination: "Something unique happens: you are strong everywhere.",
  },
  {
    id: "manipulation",
    label: "Manipulation",
    french: "Manipulation",
    divination: "The leaf moves: you control your effort and your pace.",
  },
  {
    id: "emission",
    label: "Emission",
    french: "Émission",
    divination: "The color of the water changes: your aura goes far, like your runs.",
  },
];

// Mots-clés pour reconnaître les mouvements principaux dans les noms d'exercices
export const MOVEMENT_KEYWORDS = {
  muscleUp: ["muscle-up", "muscle up", "muscleup"],
  pullUp: ["traction", "pull-up", "pull up", "pullup", "chin-up"],
  dip: ["dip"],
  squat: ["squat"],
  bench: ["bench", "developpe couche"],
  deadlift: ["deadlift", "souleve de terre"],
  ohp: ["overhead press", "developpe militaire", "ohp"],
};

// Les mots qui montrent qu'un exercice n'est PAS le mouvement principal
export const MOVEMENT_EXCLUSIONS = ["poids du corps", "technique", "bulgare", "jump"];

// Noms de colonnes acceptés dans Google Sheets (minuscules, sans accents)
export const COLUMN_ALIASES = {
  week: ["week", "semaine", "sem"],
  day: ["day", "jour"],
  title: ["session", "seance", "session name", "nom de la seance"],
  name: ["exercise", "exercice", "exo"],
  sets: ["sets", "series", "serie"],
  reps: ["reps", "repetitions", "rep", "repetition"],
  load: ["load", "charge", "load (kg)", "charge (kg)", "kg", "poids"],
  rpe: ["rpe"],
  comment: [
    "comment",
    "comments",
    "commentaire",
    "commentaires",
    "notes",
    "note",
    "variante",
    "variant",
    "point faible variante",
  ],
  rest: ["rest", "repos", "recup", "recuperation"],
  actual: ["actual", "reel", "charge reelle", "done"],
  minReps: ["reps min", "min reps"],
};

// Noms de jours acceptés : lundi = 0 … dimanche = 6
export const DAY_ALIASES = [
  ["monday", "mon", "lundi", "lun"],
  ["tuesday", "tue", "mardi", "mar"],
  ["wednesday", "wed", "mercredi", "mer"],
  ["thursday", "thu", "jeudi", "jeu"],
  ["friday", "fri", "vendredi", "ven"],
  ["saturday", "sat", "samedi", "sam"],
  ["sunday", "sun", "dimanche", "dim"],
];

export const STORAGE_KEYS = {
  profile: "dashboard-training-profile",
  planning: "dashboard-training-planning",
  sync: "dashboard-training-sync",
  theme: "dashboard-training-theme", // "light" ou "dark"
};

// Photo de profil : carré de 1080 px au maximum, en JPEG qualité 0,9.
// Assez net pour un écran de téléphone, et léger pour le localStorage (≈ 150 à 400 Ko).
export const MAX_PHOTO_SIZE = 1080;
export const PHOTO_QUALITY = 0.9;

export const TEMPLATE_URL = BASE + "template-program.csv";
