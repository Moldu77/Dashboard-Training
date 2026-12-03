/* =========================================================
   Dashboard Training — V1
   1. Configuration (disciplines, mouvements, jours)
   2. Données : chargement / sauvegarde dans localStorage
   3. Carte de profil
   4. Modale « Edit profile »
   5. Tableau de séances
   6. Jauges
   7. Démarrage
   ========================================================= */

/* ===== 1. Configuration ===== */

// Chaque discipline a un libellé, un badge et ses mouvements principaux.
// "weighted: true" = mouvement au poids du corps : le PR est la charge AJOUTÉE (+10 kg).
// "goal" = objectif par défaut (palier maximum de la jauge), modifiable dans la modale.
const DISCIPLINES = {
  streetlifting: {
    label: "Streetlifting",
    badge: "assets/icons/streetlifting.svg",
    movements: [
      { id: "muscleUp", label: "Muscle-up", weighted: true, goal: 40 },
      { id: "pullUp", label: "Pull-up", weighted: true, goal: 100 },
      { id: "dip", label: "Dip", weighted: true, goal: 140 },
      { id: "squat", label: "Squat", weighted: false, goal: 220 },
    ],
  },
  powerlifting: {
    label: "Powerlifting",
    badge: "assets/icons/powerlifting.svg",
    movements: [
      { id: "squat", label: "Squat", weighted: false, goal: 250 },
      { id: "bench", label: "Bench press", weighted: false, goal: 180 },
      { id: "deadlift", label: "Deadlift", weighted: false, goal: 300 },
    ],
  },
  bodybuilding: {
    label: "Bodybuilding",
    badge: "assets/icons/bodybuilding.svg",
    movements: [
      { id: "bench", label: "Bench press", weighted: false, goal: 140 },
      { id: "squat", label: "Squat", weighted: false, goal: 180 },
      { id: "deadlift", label: "Deadlift", weighted: false, goal: 220 },
      { id: "ohp", label: "Overhead press", weighted: false, goal: 90 },
    ],
  },
};

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

// Colonnes d'une ligne d'exercice (ordre d'affichage dans le tableau)
const EXERCISE_FIELDS = [
  { key: "name", label: "Exercise", type: "text", placeholder: "Pull-up" },
  { key: "sets", label: "Sets", type: "number", min: 0, step: 1 },
  { key: "reps", label: "Reps", type: "text", placeholder: "8-10" },
  { key: "load", label: "Load (kg)", type: "number", step: 0.5 },
  { key: "rpe", label: "RPE", type: "text", placeholder: "7" },
  { key: "comment", label: "Comment", type: "text", placeholder: "Notes…" },
];

const PROFILE_KEY = "dashboard-training-profile";
const PLANNING_KEY = "dashboard-training-planning";
const MAX_PHOTO_SIZE = 400; // en pixels : on réduit la photo pour ne pas remplir le localStorage

/* ===== 2. Données ===== */

// Profil de démonstration, utilisé au tout premier chargement
function createDefaultProfile() {
  return {
    lastname: "Duculty",
    firstname: "Maxym",
    age: 26,
    height: 178,
    weight: 78,
    discipline: "streetlifting",
    photo: "",
    records: { muscleUp: 10, pullUp: 50, dip: 90, squat: 160 },
    goals: {}, // vide = on utilise les objectifs par défaut de DISCIPLINES
    sessionsGoal: 5, // objectif de séances par semaine (Ten)
    distanceGoal: 30, // objectif de course par semaine en km (Émission)
  };
}

function createEmptyWeek() {
  const days = [];
  for (let i = 0; i < DAYS.length; i++) {
    days.push({ title: "", exercises: [] });
  }
  return { days: days };
}

function createEmptyExercise() {
  return { name: "", sets: "", reps: "", load: "", rpe: "", comment: "" };
}

// Planning de démonstration : une semaine d'exemple
function createDefaultPlanning() {
  const week = createEmptyWeek();
  week.days[0].title = "Pull day";
  week.days[0].exercises = [
    { name: "Weighted pull-up", sets: 4, reps: 5, load: 35, rpe: 8, comment: "Full ROM" },
    { name: "Muscle-up", sets: 5, reps: 2, load: 5, rpe: 7, comment: "" },
    { name: "Barbell row", sets: 3, reps: 10, load: 70, rpe: 7.5, comment: "" },
  ];
  week.days[2].title = "Push day";
  week.days[2].exercises = [
    { name: "Weighted dip", sets: 4, reps: 5, load: 60, rpe: 8, comment: "" },
    { name: "Overhead press", sets: 3, reps: 8, load: 45, rpe: 8.5, comment: "" },
  ];
  week.days[4].title = "Legs";
  week.days[4].exercises = [
    { name: "Back squat", sets: 5, reps: 5, load: 130, rpe: 8, comment: "Belt on top sets" },
    { name: "Romanian deadlift", sets: 3, reps: 8, load: 100, rpe: 7, comment: "" },
  ];
  return { currentWeek: 0, weeks: [week] };
}

// Lit une valeur JSON dans le localStorage. Si elle n'existe pas ou est abîmée,
// on renvoie la valeur par défaut.
function loadFromStorage(key, createDefault) {
  const saved = localStorage.getItem(key);
  if (!saved) {
    return createDefault();
  }
  try {
    return JSON.parse(saved);
  } catch (error) {
    console.warn("Données illisibles pour " + key + ", on repart de zéro.");
    return createDefault();
  }
}

// Écrit une valeur dans le localStorage. Renvoie false si c'est plein (photo trop lourde…).
function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error("Impossible d'enregistrer " + key, error);
    return false;
  }
}

let profile = loadFromStorage(PROFILE_KEY, createDefaultProfile);
let planning = loadFromStorage(PLANNING_KEY, createDefaultPlanning);

function saveProfile() {
  return saveToStorage(PROFILE_KEY, profile);
}

function savePlanning() {
  saveToStorage(PLANNING_KEY, planning);
}

// Petits outils
function getDiscipline() {
  return DISCIPLINES[profile.discipline] || DISCIPLINES.streetlifting;
}

function getGoal(movement) {
  const customGoal = Number(profile.goals[movement.id]);
  return customGoal > 0 ? customGoal : movement.goal;
}

// Transforme une saisie en nombre (une case vide donne 0)
function toNumber(value) {
  const number = parseFloat(value);
  return isNaN(number) ? 0 : number;
}

// 1 session, 2 sessions
function plural(count, word) {
  return count + " " + word + (count === 1 ? "" : "s");
}

function formatRecord(movement, value) {
  if (value === "" || value === undefined || value === null) {
    return "—";
  }
  const sign = movement.weighted && Number(value) >= 0 ? "+" : "";
  return sign + value + " kg";
}

/* ===== 3. Carte de profil ===== */

const card = document.querySelector(".card-presentation");
const cardPicture = card.querySelector(".personal-picture");
const cardBadge = card.querySelector(".card-badge");
const cardRecords = card.querySelector(".card-pr");

function renderProfileCard() {
  const discipline = getDiscipline();

  // Textes : on remplit chaque <dd data-field="...">
  const texts = {
    lastname: profile.lastname,
    firstname: profile.firstname,
    age: profile.age ? profile.age + " years" : "",
    height: profile.height ? profile.height + " cm" : "",
    weight: profile.weight ? profile.weight + " kg" : "",
    discipline: discipline.label,
  };
  card.querySelectorAll("[data-field]").forEach((dd) => {
    dd.textContent = texts[dd.dataset.field] || "—";
  });

  // Photo
  cardPicture.src = profile.photo || "";
  card.classList.toggle("has-photo", Boolean(profile.photo));
  const fullName = (profile.firstname + " " + profile.lastname).trim();
  cardPicture.alt = fullName ? "Profile photo of " + fullName : "Profile photo";

  // Badge
  cardBadge.src = discipline.badge;
  cardBadge.alt = "Discipline: " + discipline.label;

  // Records (selon la discipline)
  cardRecords.innerHTML = "";
  discipline.movements.forEach((movement) => {
    const div = document.createElement("div");
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = movement.label;
    dd.textContent = formatRecord(movement, profile.records[movement.id]);
    div.append(dt, dd);
    cardRecords.appendChild(div);
  });
}

/* ===== 4. Modale « Edit profile » ===== */

const modal = document.getElementById("introducing-part");
const form = document.getElementById("profile-form");
const openButton = document.querySelector(".btn-edit-profile");
const closeButton = modal.querySelector(".modal-close");
const inputPicture = document.getElementById("id-picture");
const modalPreview = modal.querySelector(".modal-preview");
const disciplineSelect = document.getElementById("discipline");
const recordsFields = document.getElementById("records-fields");
const recordsHint = document.getElementById("records-hint");
const formError = document.getElementById("form-error");

let lastFocusedElement = null; // pour rendre le focus au bouton à la fermeture
let draftPhoto = ""; // photo choisie mais pas encore enregistrée
let draftRecords = {}; // PR en cours de saisie
let draftGoals = {}; // objectifs en cours de saisie

function openModal() {
  lastFocusedElement = document.activeElement;

  // On pré-remplit le formulaire avec le profil actuel
  form.lastname.value = profile.lastname || "";
  form.firstname.value = profile.firstname || "";
  form.age.value = profile.age || "";
  form.height.value = profile.height || "";
  form.weight.value = profile.weight || "";
  form.discipline.value = profile.discipline || "";
  form.sessionsGoal.value = profile.sessionsGoal || 5;
  form.distanceGoal.value = profile.distanceGoal || 30;
  inputPicture.value = "";
  formError.textContent = "";

  draftPhoto = profile.photo || "";
  draftRecords = Object.assign({}, profile.records);
  draftGoals = Object.assign({}, profile.goals);
  showPreview(draftPhoto);
  renderRecordFields();

  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  form.lastname.focus();
}

function closeModal() {
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

function showPreview(src) {
  modalPreview.src = src || "";
  modalPreview.hidden = !src;
}

// Crée une ligne « PR + objectif » pour chaque mouvement de la discipline choisie
function renderRecordFields() {
  recordsFields.innerHTML = "";
  const discipline = DISCIPLINES[disciplineSelect.value];

  if (!discipline) {
    recordsHint.textContent = "Choose a discipline to enter your records.";
    return;
  }

  const hasWeighted = discipline.movements.some((movement) => movement.weighted);
  recordsHint.textContent = hasWeighted
    ? "Weighted movements: enter the added weight (10 = +10 kg)."
    : "Enter your best lift for each movement.";

  discipline.movements.forEach((movement) => {
    const row = document.createElement("div");
    row.className = "record-row";

    const title = document.createElement("span");
    title.className = "record-name";
    title.textContent = movement.label;

    row.append(
      title,
      createRecordInput("pr", movement, draftRecords[movement.id], "PR"),
      createRecordInput("goal", movement, draftGoals[movement.id], "Goal", movement.goal)
    );
    recordsFields.appendChild(row);
  });
}

function createRecordInput(kind, movement, value, labelText, placeholder) {
  const wrapper = document.createElement("div");
  wrapper.className = "record-input";

  const id = kind + "-" + movement.id;
  const label = document.createElement("label");
  label.htmlFor = id;
  label.textContent = labelText;
  label.className = "record-label";

  const input = document.createElement("input");
  input.type = "number";
  input.id = id;
  input.step = "0.5";
  input.dataset.kind = kind;
  input.dataset.movement = movement.id;
  if (kind === "goal") {
    input.min = "1";
  }
  input.value = value === undefined || value === null ? "" : value;
  if (placeholder) {
    input.placeholder = placeholder;
  }
  input.setAttribute("aria-label", movement.label + " " + labelText);

  wrapper.append(label, input);
  return wrapper;
}

// On garde les valeurs tapées même si on change de discipline dans le select
recordsFields.addEventListener("input", (event) => {
  const input = event.target;
  const target = input.dataset.kind === "pr" ? draftRecords : draftGoals;
  target[input.dataset.movement] = input.value;
});

disciplineSelect.addEventListener("change", renderRecordFields);

// Choix de la photo : aperçu en direct + réduction de la taille
inputPicture.addEventListener("change", () => {
  const picture = inputPicture.files[0];
  formError.textContent = "";

  if (!picture) {
    return;
  }
  if (picture.type !== "image/png" && picture.type !== "image/jpeg") {
    formError.textContent = "The picture must be a PNG or JPEG file.";
    inputPicture.value = "";
    return;
  }

  resizePicture(picture, (dataUrl) => {
    draftPhoto = dataUrl;
    showPreview(dataUrl);
  });
});

// Réduit l'image à MAX_PHOTO_SIZE px et la transforme en texte (data URL)
// pour pouvoir la ranger dans le localStorage.
function resizePicture(file, onDone) {
  const image = new Image();
  const objectUrl = URL.createObjectURL(file);

  image.onload = () => {
    const ratio = Math.min(1, MAX_PHOTO_SIZE / Math.max(image.width, image.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(image.width * ratio);
    canvas.height = Math.round(image.height * ratio);
    canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
    URL.revokeObjectURL(objectUrl);
    onDone(canvas.toDataURL("image/jpeg", 0.85));
  };
  image.onerror = () => {
    URL.revokeObjectURL(objectUrl);
    formError.textContent = "This picture could not be read.";
  };
  image.src = objectUrl;
}

// Vérifie le formulaire. Renvoie un message d'erreur, ou "" si tout va bien.
function validateForm() {
  if (form.lastname.value.trim() === "" || form.firstname.value.trim() === "") {
    return "Please enter your last name and first name.";
  }
  if (form.discipline.value === "") {
    return "Please choose a discipline.";
  }
  const numberFields = [
    form.age,
    form.height,
    form.weight,
    form.sessionsGoal,
    form.distanceGoal,
  ];
  for (const field of numberFields) {
    if (field.value !== "" && Number(field.value) < 0) {
      return "Age, height, weight and goals cannot be negative.";
    }
  }
  for (const id in draftGoals) {
    if (draftGoals[id] !== "" && Number(draftGoals[id]) <= 0) {
      return "Goals must be greater than 0.";
    }
  }
  return "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const error = validateForm();
  if (error) {
    formError.textContent = error;
    return;
  }

  const previousProfile = profile;
  profile = {
    lastname: form.lastname.value.trim(),
    firstname: form.firstname.value.trim(),
    age: form.age.value,
    height: form.height.value,
    weight: form.weight.value,
    discipline: form.discipline.value,
    photo: draftPhoto,
    records: draftRecords,
    goals: draftGoals,
    sessionsGoal: toNumber(form.sessionsGoal.value) || 5,
    distanceGoal: toNumber(form.distanceGoal.value) || 30,
  };

  if (!saveProfile()) {
    profile = previousProfile;
    formError.textContent =
      "Storage is full: try a smaller picture.";
    return;
  }

  renderProfileCard();
  renderGauges();
  closeModal();
});

openButton.addEventListener("click", openModal);
closeButton.addEventListener("click", closeModal);

// Clic sur le fond sombre = fermeture
modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

// Échap pour fermer, Tab qui reste piégé dans la modale ouverte
// (il y en a deux : « Edit profile » et « Import from Google Sheets »)
document.addEventListener("keydown", (event) => {
  const openDialog = document.querySelector('.modal[aria-hidden="false"]');
  if (!openDialog) {
    return;
  }
  if (event.key === "Escape") {
    if (openDialog === modal) {
      closeModal();
    } else {
      closeSyncModal();
    }
    return;
  }
  if (event.key === "Tab") {
    const focusables = [
      ...openDialog.querySelectorAll("button, input, select, a[href]"),
    ].filter((element) => !element.disabled && element.offsetParent !== null);
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

/* ===== 5. Tableau de séances ===== */

const weekSelect = document.getElementById("week-select");
const prevWeekButton = document.getElementById("prev-week");
const nextWeekButton = document.getElementById("next-week");
const addWeekButton = document.getElementById("add-week");
const copyWeekButton = document.getElementById("copy-week");
const removeWeekButton = document.getElementById("remove-week");
const weekSummary = document.getElementById("week-summary");
const daysContainer = document.getElementById("days-container");

function getCurrentWeek() {
  return planning.weeks[planning.currentWeek];
}

function renderWeekNav() {
  weekSelect.innerHTML = "";
  planning.weeks.forEach((week, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = "Week " + (index + 1) + " / " + planning.weeks.length;
    weekSelect.appendChild(option);
  });
  weekSelect.value = planning.currentWeek;

  prevWeekButton.disabled = planning.currentWeek === 0;
  nextWeekButton.disabled = planning.currentWeek === planning.weeks.length - 1;
  copyWeekButton.disabled = planning.currentWeek === 0;
  removeWeekButton.disabled = planning.weeks.length === 1;
}

function renderDays() {
  daysContainer.innerHTML = "";
  const week = getCurrentWeek();

  week.days.forEach((day, dayIndex) => {
    daysContainer.appendChild(createDaySection(day, dayIndex));
  });
}

function createDaySection(day, dayIndex) {
  const section = document.createElement("section");
  section.className = "day";
  if (day.exercises.length === 0) {
    section.classList.add("is-rest");
  }

  // En-tête du jour : nom du jour + titre de la séance + bouton d'ajout
  const header = document.createElement("div");
  header.className = "day-header";

  const dayName = document.createElement("h3");
  dayName.textContent = DAYS[dayIndex];

  const titleInput = document.createElement("input");
  titleInput.type = "text";
  titleInput.className = "day-title";
  titleInput.placeholder = day.exercises.length ? "Session name" : "Rest day";
  titleInput.value = day.title;
  titleInput.dataset.day = dayIndex;
  titleInput.dataset.field = "title";
  titleInput.setAttribute("aria-label", DAYS[dayIndex] + " session name");

  const addButton = document.createElement("button");
  addButton.type = "button";
  addButton.className = "btn-secondary btn-small";
  addButton.textContent = "+ Exercise";
  addButton.dataset.action = "add-exercise";
  addButton.dataset.day = dayIndex;
  addButton.setAttribute("aria-label", "Add an exercise on " + DAYS[dayIndex]);

  header.append(dayName, titleInput, addButton);
  section.appendChild(header);

  if (day.exercises.length > 0) {
    section.appendChild(createExerciseTable(day, dayIndex));
  }
  return section;
}

function createExerciseTable(day, dayIndex) {
  const wrapper = document.createElement("div");
  wrapper.className = "table-wrapper";

  const table = document.createElement("table");
  table.className = "exercise-table";

  const caption = document.createElement("caption");
  caption.className = "visually-hidden";
  caption.textContent = DAYS[dayIndex] + " exercises";
  table.appendChild(caption);

  // Ligne d'en-tête
  const thead = document.createElement("thead");
  const headRow = document.createElement("tr");
  EXERCISE_FIELDS.forEach((field) => {
    const th = document.createElement("th");
    th.scope = "col";
    th.textContent = field.label;
    th.className = "col-" + field.key;
    headRow.appendChild(th);
  });
  const thAction = document.createElement("th");
  thAction.scope = "col";
  thAction.innerHTML = '<span class="visually-hidden">Actions</span>';
  headRow.appendChild(thAction);
  thead.appendChild(headRow);
  table.appendChild(thead);

  // Une ligne par exercice, chaque case est un champ modifiable
  const tbody = document.createElement("tbody");
  day.exercises.forEach((exercise, rowIndex) => {
    const tr = document.createElement("tr");

    EXERCISE_FIELDS.forEach((field) => {
      const td = document.createElement("td");
      td.className = "col-" + field.key;
      td.dataset.label = field.label; // affiché en version mobile

      const input = document.createElement("input");
      input.type = field.type;
      if (field.min !== undefined) input.min = field.min;
      if (field.max !== undefined) input.max = field.max;
      if (field.step !== undefined) input.step = field.step;
      if (field.placeholder) input.placeholder = field.placeholder;
      input.value = exercise[field.key];
      input.dataset.day = dayIndex;
      input.dataset.row = rowIndex;
      input.dataset.field = field.key;
      input.setAttribute(
        "aria-label",
        field.label + ", exercise " + (rowIndex + 1) + ", " + DAYS[dayIndex]
      );

      td.appendChild(input);
      tr.appendChild(td);
    });

    const tdAction = document.createElement("td");
    tdAction.className = "col-action";
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "btn-icon btn-delete";
    deleteButton.innerHTML = "&times;";
    deleteButton.dataset.action = "delete-exercise";
    deleteButton.dataset.day = dayIndex;
    deleteButton.dataset.row = rowIndex;
    deleteButton.setAttribute(
      "aria-label",
      "Delete exercise " + (rowIndex + 1) + " on " + DAYS[dayIndex]
    );
    tdAction.appendChild(deleteButton);
    tr.appendChild(tdAction);

    tbody.appendChild(tr);
  });
  table.appendChild(tbody);
  wrapper.appendChild(table);
  return wrapper;
}

// Nombre de répétitions d'une case « Reps » :
// "8-10" -> 8 (bas de la fourchette), "5 km" ou "30-45 s" -> 0 (distance ou durée)
function countReps(value) {
  const text = String(value).toLowerCase();
  if (/\d\s*(km|m|min|s|sec|h)\b/.test(text)) {
    return 0;
  }
  return toNumber(text);
}

// Résumé chiffré de la semaine affichée
function getWeekTotals(week) {
  let sessions = 0;
  let sets = 0;
  let reps = 0;
  let tonnage = 0;
  let setsWithRpe = 0;
  let controlledSets = 0;

  week.days.forEach((day) => {
    if (day.exercises.length > 0) {
      sessions++;
    }
    day.exercises.forEach((exercise) => {
      const exerciseSets = toNumber(exercise.sets);
      const exerciseReps = exerciseSets * countReps(exercise.reps);
      sets += exerciseSets;
      reps += exerciseReps;
      tonnage += exerciseReps * toNumber(exercise.load);

      if (exercise.rpe !== "" && exercise.rpe !== null) {
        setsWithRpe += exerciseSets;
        if (toNumber(exercise.rpe) <= 8) {
          controlledSets += exerciseSets;
        }
      }
    });
  });

  return { sessions, sets, reps, tonnage, setsWithRpe, controlledSets };
}

function renderWeekSummary() {
  const totals = getWeekTotals(getCurrentWeek());
  weekSummary.textContent =
    plural(totals.sessions, "session") + " · " +
    plural(totals.sets, "set") + " · " +
    plural(totals.reps, "rep") + " · " +
    Math.round(totals.tonnage).toLocaleString("en-US") + " kg lifted";
}

function renderPlanning() {
  renderWeekNav();
  renderDays();
  renderWeekSummary();
}

function goToWeek(index) {
  planning.currentWeek = index;
  savePlanning();
  renderPlanning();
  renderGauges();
}

// Saisie dans une case : on met à jour les données sans tout redessiner
// (sinon on perdrait le curseur dans le champ).
daysContainer.addEventListener("input", (event) => {
  const input = event.target;
  const day = getCurrentWeek().days[input.dataset.day];
  if (!day) {
    return;
  }

  if (input.dataset.field === "title") {
    day.title = input.value;
  } else {
    day.exercises[input.dataset.row][input.dataset.field] = input.value;
  }
  savePlanning();
  renderWeekSummary();
  renderGauges();
});

// Clics sur les boutons « + Exercise » et « × »
daysContainer.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) {
    return;
  }
  const dayIndex = Number(button.dataset.day);
  const day = getCurrentWeek().days[dayIndex];

  if (button.dataset.action === "add-exercise") {
    day.exercises.push(createEmptyExercise());
    savePlanning();
    renderDays();
    renderWeekSummary();
    // On place le curseur dans le nom du nouvel exercice
    const newRow = day.exercises.length - 1;
    const nameInput = daysContainer.querySelector(
      '[data-day="' + dayIndex + '"][data-row="' + newRow + '"][data-field="name"]'
    );
    if (nameInput) nameInput.focus();
  }

  if (button.dataset.action === "delete-exercise") {
    day.exercises.splice(Number(button.dataset.row), 1);
    savePlanning();
    renderDays();
    renderWeekSummary();
    renderGauges();
    const addButton = daysContainer.querySelector(
      '[data-action="add-exercise"][data-day="' + dayIndex + '"]'
    );
    if (addButton) addButton.focus();
  }
});

weekSelect.addEventListener("change", () => goToWeek(Number(weekSelect.value)));
prevWeekButton.addEventListener("click", () => goToWeek(planning.currentWeek - 1));
nextWeekButton.addEventListener("click", () => goToWeek(planning.currentWeek + 1));

addWeekButton.addEventListener("click", () => {
  planning.weeks.push(createEmptyWeek());
  goToWeek(planning.weeks.length - 1);
});

copyWeekButton.addEventListener("click", () => {
  const index = planning.currentWeek;
  const currentHasData = getCurrentWeek().days.some((day) => day.exercises.length > 0);
  if (
    currentHasData &&
    !confirm("Replace week " + (index + 1) + " with a copy of week " + index + "?")
  ) {
    return;
  }
  // Copie profonde : JSON.parse(JSON.stringify(...)) crée un objet tout neuf
  planning.weeks[index] = JSON.parse(JSON.stringify(planning.weeks[index - 1]));
  goToWeek(index);
});

removeWeekButton.addEventListener("click", () => {
  const lastNumber = planning.weeks.length;
  if (!confirm("Delete week " + lastNumber + " and all its sessions?")) {
    return;
  }
  planning.weeks.pop();
  goToWeek(Math.min(planning.currentWeek, planning.weeks.length - 1));
});

/* ===== 6. Jauges : stats Nen =====
   Inspiré du Nen de Hunter x Hunter :
   - 6 types d'aura placés sur un hexagone. Chaque type correspond à une
     qualité de l'entraînement. Ton type = ton meilleur score.
   - Efficacité selon la place sur l'hexagone : 100 % dans ton type,
     80 % pour les deux voisins, 60 % pour les deux suivants, 40 % pour l'opposé.
   - Les 4 principes (Ten, Zetsu, Ren, Hatsu) remplacent force/technique/endurance.
   - Les jauges des mouvements (PR ÷ objectif) ne changent pas.
   Les stats sont calculées sur la semaine affichée. */

const liftsGauges = document.getElementById("lifts-gauges");
const principlesGauges = document.getElementById("principles-gauges");
const nenTypeName = document.getElementById("nen-type-name");
const nenTypeHint = document.getElementById("nen-type-hint");
const nenAura = document.getElementById("nen-aura");
const nenHexagon = document.getElementById("nen-hexagon");
const nenTooltip = document.getElementById("nen-tooltip");
const nenTypeList = document.getElementById("nen-type-list");

// Les 6 types dans l'ordre de l'hexagone (sens des aiguilles d'une montre,
// en partant du haut). "divination" = ce que montre le test du verre d'eau.
const NEN_TYPES = [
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
const MOVEMENT_KEYWORDS = {
  muscleUp: ["muscle-up", "muscle up", "muscleup"],
  pullUp: ["traction", "pull-up", "pull up", "pullup", "chin-up"],
  dip: ["dip"],
  squat: ["squat"],
  bench: ["bench", "developpe couche"],
  deadlift: ["deadlift", "souleve de terre"],
  ohp: ["overhead press", "developpe militaire", "ohp"],
};

// Les mots qui montrent qu'un exercice n'est PAS le mouvement principal
const MOVEMENT_EXCLUSIONS = ["poids du corps", "technique", "bulgare", "jump"];

// Efficacité d'un type selon sa distance avec ton type sur l'hexagone
function getAffinity(typeIndex, userTypeIndex) {
  const specialization = 3;
  if (typeIndex === specialization && userTypeIndex !== specialization) {
    return 0; // la Spécialisation est réservée aux spécialistes
  }
  const gap = Math.abs(typeIndex - userTypeIndex);
  const distance = Math.min(gap, 6 - gap); // 0, 1, 2 ou 3 cases d'écart
  return [100, 80, 60, 40][distance];
}

// "6-7" -> 6.5, "8" -> 8, "" -> null
function readRpe(value) {
  const numbers = String(value)
    .replace(",", ".")
    .match(/\d+(\.\d+)?/g);
  if (!numbers) {
    return null;
  }
  let sum = 0;
  numbers.forEach((number) => {
    sum += parseFloat(number);
  });
  return sum / numbers.length;
}

// Distance en km d'une case « Reps » : "5 km" -> 5, "400 m" -> 0.4, "8-10" -> 0
function readDistance(value) {
  const text = String(value).toLowerCase().replace(",", ".");
  const km = text.match(/(\d+(\.\d+)?)\s*km\b/);
  if (km) {
    return parseFloat(km[1]);
  }
  const meters = text.match(/(\d+(\.\d+)?)\s*m\b/);
  return meters ? parseFloat(meters[1]) / 1000 : 0;
}

// Le mouvement principal correspondant à un nom d'exercice (ou "")
function findMovement(exerciseName) {
  const name = normalize(exerciseName);
  if (MOVEMENT_EXCLUSIONS.some((word) => name.includes(word))) {
    return "";
  }
  for (const id in MOVEMENT_KEYWORDS) {
    if (MOVEMENT_KEYWORDS[id].some((word) => name.includes(word))) {
      return id;
    }
  }
  return "";
}

// Calcule toutes les stats Nen pour une semaine
function computeNenStats(week) {
  const discipline = getDiscipline();

  // Jauges des mouvements (PR ÷ objectif) : la base qui ne change pas
  const lifts = discipline.movements.map((movement) => {
    const record = toNumber(profile.records[movement.id]);
    return {
      movement: movement,
      record: record,
      percent: toPercent(record, getGoal(movement)),
    };
  });

  // On parcourt la semaine une seule fois pour tout compter
  let sessions = 0;
  let restDays = 0;
  let lightSessions = 0;
  let distance = 0;
  let exercises = 0;
  let planned = 0;
  let setsWithRpe = 0;
  let controlledSets = 0;
  const names = {};
  const heaviest = {}; // charge la plus lourde de la semaine par mouvement

  week.days.forEach((day) => {
    if (day.exercises.length === 0) {
      restDays++;
      return;
    }
    sessions++;
    let rpeSum = 0;
    let rpeCount = 0;

    day.exercises.forEach((exercise) => {
      const sets = toNumber(exercise.sets) || 1;
      const rpe = readRpe(exercise.rpe);
      const hasLoad = exercise.load !== "" && exercise.load !== null;
      exercises++;
      names[normalize(String(exercise.name).replace("★", ""))] = true;
      distance += sets * readDistance(exercise.reps);

      if (exercise.sets !== "" && exercise.reps !== "" && hasLoad && rpe !== null) {
        planned++;
      }
      if (rpe !== null) {
        rpeSum += rpe;
        rpeCount++;
        setsWithRpe += sets;
        if (rpe >= 6 && rpe <= 8) {
          controlledSets += sets;
        }
      }

      const movementId = findMovement(exercise.name);
      if (movementId && hasLoad) {
        heaviest[movementId] = Math.max(heaviest[movementId] || 0, toNumber(exercise.load));
      }
    });

    if (rpeCount > 0 && rpeSum / rpeCount <= 6) {
      lightSessions++;
    }
  });

  // --- Les 6 types d'aura (scores sur 100)
  let liftSum = 0;
  lifts.forEach((lift) => {
    liftSum += lift.percent;
  });
  const distanceGoal = toNumber(profile.distanceGoal) || 30;
  const scores = {
    enhancement: lifts.length ? Math.round(liftSum / lifts.length) : 0,
    transmutation: toPercent(Object.keys(names).length, 40),
    conjuration: toPercent(planned, exercises),
    manipulation: toPercent(controlledSets, setsWithRpe),
    emission: toPercent(distance, distanceGoal),
  };
  const fiveScores = Object.values(scores);
  scores.specialization = Math.min(...fiveScores);

  // Ton type : Spécialisation si les 5 autres sont à 80 % ou plus,
  // sinon le meilleur score (en cas d'égalité, l'ordre de l'hexagone décide)
  let typeIndex = 0;
  if (scores.specialization >= 80) {
    typeIndex = 3;
  } else {
    NEN_TYPES.forEach((type, index) => {
      if (index !== 3 && scores[type.id] > scores[NEN_TYPES[typeIndex].id]) {
        typeIndex = index;
      }
    });
  }

  // --- Les 4 principes
  const sessionsGoal = toNumber(profile.sessionsGoal) || 5;
  const recovery = restDays + lightSessions;

  // Ren : charge la plus lourde de la semaine ÷ PR, pour chaque mouvement avec un PR
  const withRecord = lifts.filter((lift) => lift.record > 0);
  let renSum = 0;
  withRecord.forEach((lift) => {
    renSum += toPercent(heaviest[lift.movement.id] || 0, lift.record);
  });

  // Hatsu : ton meilleur mouvement (ta technique signature)
  let best = lifts[0];
  lifts.forEach((lift) => {
    if (lift.percent > best.percent) {
      best = lift;
    }
  });

  const principles = {
    ten: toPercent(sessions, sessionsGoal),
    zetsu: toPercent(recovery, 2),
    ren: withRecord.length ? Math.round(renSum / withRecord.length) : 0,
    hatsu: best ? best.percent : 0,
  };
  const aura = Math.round(
    (principles.ten + principles.zetsu + principles.ren + principles.hatsu) / 4
  );

  return {
    lifts,
    scores,
    typeIndex,
    principles,
    aura,
    details: {
      sessions,
      sessionsGoal,
      recovery,
      restDays,
      lightSessions,
      distance,
      distanceGoal,
      heaviest,
      best,
    },
  };
}

// Dessine l'hexagone du Nen (SVG) : 6 axes, une forme pour tes scores
function renderNenHexagon(stats) {
  const center = { x: 150, y: 122 };
  const radius = 82;
  const svgNS = "http://www.w3.org/2000/svg";

  // Position d'un point : angle selon le type (le 1er en haut), distance selon le %
  const pointAt = (index, percent) => {
    const angle = (-90 + index * 60) * (Math.PI / 180);
    const distance = (radius * percent) / 100;
    return {
      x: center.x + distance * Math.cos(angle),
      y: center.y + distance * Math.sin(angle),
    };
  };
  const toPoints = (list) => list.map((point) => point.x.toFixed(1) + "," + point.y.toFixed(1)).join(" ");

  const create = (tag, attributes) => {
    const element = document.createElementNS(svgNS, tag);
    for (const name in attributes) {
      element.setAttribute(name, attributes[name]);
    }
    return element;
  };

  // On vide le dessin (sauf le <title>)
  nenHexagon.querySelectorAll(":scope > :not(title)").forEach((element) => element.remove());

  // Grille : hexagones à 25, 50, 75 et 100 %, et les 6 axes
  [25, 50, 75, 100].forEach((level) => {
    const ring = NEN_TYPES.map((type, index) => pointAt(index, level));
    nenHexagon.appendChild(create("polygon", { points: toPoints(ring), class: "nen-grid" }));
  });
  NEN_TYPES.forEach((type, index) => {
    const end = pointAt(index, 100);
    nenHexagon.appendChild(
      create("line", { x1: center.x, y1: center.y, x2: end.x, y2: end.y, class: "nen-grid" })
    );
  });

  // La forme de tes scores
  const shape = NEN_TYPES.map((type, index) => pointAt(index, stats.scores[type.id]));
  nenHexagon.appendChild(create("polygon", { points: toPoints(shape), class: "nen-shape" }));

  NEN_TYPES.forEach((type, index) => {
    const score = stats.scores[type.id];
    const affinity = getAffinity(index, stats.typeIndex);
    const isUserType = index === stats.typeIndex;

    // Point sur l'axe
    const point = shape[index];
    nenHexagon.appendChild(
      create("circle", { cx: point.x, cy: point.y, r: 4, class: "nen-dot" })
    );

    // Nom du type au bout de l'axe
    const labelPoint = pointAt(index, 122);
    const anchor = labelPoint.x < center.x - 5 ? "end" : labelPoint.x > center.x + 5 ? "start" : "middle";
    const label = create("text", {
      x: labelPoint.x,
      y: labelPoint.y + (index === 0 ? -4 : index === 3 ? 12 : 4),
      "text-anchor": anchor,
      class: "nen-label" + (isUserType ? " is-user-type" : ""),
    });
    label.textContent = (isUserType ? "● " : "") + type.label;
    nenHexagon.appendChild(label);

    // Zone de survol plus grande que le point, avec infobulle
    const hit = create("circle", { cx: point.x, cy: point.y, r: 14, class: "nen-hit" });
    const text =
      type.label + " (" + type.french + "): " + score + "% · efficiency " + affinity + "%";
    const title = create("title", {});
    title.textContent = text;
    hit.appendChild(title);
    hit.addEventListener("mouseenter", () => {
      nenTooltip.textContent = text;
      nenTooltip.hidden = false;
      nenTooltip.style.left = (point.x / 300) * 100 + "%";
      nenTooltip.style.top = (point.y / 250) * 100 + "%";
    });
    hit.addEventListener("mouseleave", () => {
      nenTooltip.hidden = true;
    });
    nenHexagon.appendChild(hit);
  });
}

function renderGauges() {
  const stats = computeNenStats(getCurrentWeek());
  const userType = NEN_TYPES[stats.typeIndex];
  const details = stats.details;

  // Type d'aura
  nenTypeName.textContent = userType.label + " · " + userType.french;
  nenTypeHint.textContent = userType.divination;
  nenAura.textContent = "Aura level " + stats.aura + " · rank " + getRank(stats.aura);

  renderNenHexagon(stats);

  // Liste des 6 types (score de la semaine + efficacité selon l'hexagone)
  nenTypeList.innerHTML = "";
  NEN_TYPES.forEach((type, index) => {
    const li = document.createElement("li");
    if (index === stats.typeIndex) {
      li.className = "is-user-type";
    }
    li.innerHTML =
      '<span class="nen-list-name"></span>' +
      '<span class="nen-list-score"></span>' +
      '<span class="nen-list-affinity"></span>';
    li.querySelector(".nen-list-name").textContent = type.label;
    li.querySelector(".nen-list-score").textContent = stats.scores[type.id] + "%";
    li.querySelector(".nen-list-affinity").textContent =
      "eff. " + getAffinity(index, stats.typeIndex) + "%";
    nenTypeList.appendChild(li);
  });

  // Les 4 principes
  const best = details.best;
  principlesGauges.innerHTML = "";
  principlesGauges.append(
    createGauge(
      "Ten",
      stats.principles.ten,
      plural(details.sessions, "session") + " / " + details.sessionsGoal
    ),
    createGauge(
      "Zetsu",
      stats.principles.zetsu,
      plural(details.restDays, "rest day") + " + " + details.lightSessions + " light"
    ),
    createGauge("Ren", stats.principles.ren, stats.principles.ren + "% of your PRs"),
    createGauge(
      "Hatsu",
      stats.principles.hatsu,
      best ? best.movement.label + " · " + best.percent + "%" : "—"
    )
  );

  // Jauges des mouvements principaux : PR ÷ objectif (inchangées)
  liftsGauges.innerHTML = "";
  stats.lifts.forEach((lift) => {
    const goal = getGoal(lift.movement);
    const detail =
      formatRecord(lift.movement, lift.record) + " / " + formatRecord(lift.movement, goal);
    liftsGauges.appendChild(createGauge(lift.movement.label, lift.percent, detail));
  });
}

// Rang façon jeu vidéo selon le pourcentage
function getRank(percent) {
  if (percent >= 90) return "S";
  if (percent >= 75) return "A";
  if (percent >= 60) return "B";
  if (percent >= 40) return "C";
  if (percent >= 20) return "D";
  return "E";
}

function toPercent(value, goal) {
  if (!goal) return 0;
  return Math.max(0, Math.min(100, Math.round((value / goal) * 100)));
}

function createGauge(label, percent, detail) {
  const li = document.createElement("li");
  li.className = "gauge rank-" + getRank(percent);

  const top = document.createElement("div");
  top.className = "gauge-top";
  top.innerHTML =
    '<span class="gauge-label"></span>' +
    '<span class="gauge-value"></span>' +
    '<span class="gauge-rank" aria-hidden="true"></span>';
  top.querySelector(".gauge-label").textContent = label;
  top.querySelector(".gauge-value").textContent = detail;
  top.querySelector(".gauge-rank").textContent = getRank(percent);

  const bar = document.createElement("div");
  bar.className = "gauge-bar";
  bar.setAttribute("role", "progressbar");
  bar.setAttribute("aria-label", label);
  bar.setAttribute("aria-valuemin", "0");
  bar.setAttribute("aria-valuemax", "100");
  bar.setAttribute("aria-valuenow", percent);
  bar.setAttribute("aria-valuetext", percent + "%, rank " + getRank(percent));

  const fill = document.createElement("div");
  fill.className = "gauge-fill";
  fill.style.width = percent + "%";
  bar.appendChild(fill);

  li.append(top, bar);
  return li;
}

/* ===== 7. Synchronisation Google Sheets =====
   Le tableur est la source du programme : à chaque synchro, les semaines
   présentes dans le tableur remplacent les mêmes semaines du dashboard.
   Les autres semaines ne sont pas touchées.
   Lecture seule : le dashboard lit le tableur, il n'écrit pas dedans. */

const SYNC_KEY = "dashboard-training-sync";

const syncModal = document.getElementById("sync-modal");
const sheetsImportButton = document.getElementById("sheets-import");
const sheetsSettingsButton = document.getElementById("sheets-settings");
const syncError = document.getElementById("sync-error");
const syncForm = document.getElementById("sync-form");
const syncUrlInput = document.getElementById("sync-url");
const syncOnLoadInput = document.getElementById("sync-on-load");
const syncNowButton = document.getElementById("sync-now");
const syncForgetButton = document.getElementById("sync-forget");
const syncStatus = document.getElementById("sync-status");
const syncLast = document.getElementById("sync-last");

let syncSettings = loadFromStorage(SYNC_KEY, () => ({
  url: "",
  syncOnLoad: false,
  lastSync: "",
}));

// Noms de colonnes acceptés (anglais et français), en minuscules et sans accents
const COLUMN_ALIASES = {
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
const DAY_ALIASES = [
  ["monday", "mon", "lundi", "lun"],
  ["tuesday", "tue", "mardi", "mar"],
  ["wednesday", "wed", "mercredi", "mer"],
  ["thursday", "thu", "jeudi", "jeu"],
  ["friday", "fri", "vendredi", "ven"],
  ["saturday", "sat", "samedi", "sam"],
  ["sunday", "sun", "dimanche", "dim"],
];

// "Séries " -> "series" : minuscules, sans accents, sans espaces autour
function normalize(text) {
  return String(text)
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

// Lit le lien collé. Renvoie :
// - { id, gid } pour un lien Google Sheets (gid = onglet affiché, ou "" si absent)
// - { csv } pour un lien direct vers un fichier .csv
// - null si le lien n'est pas utilisable
function parseSheetLink(link) {
  const match = link.match(/docs\.google\.com\/spreadsheets\/d\/([a-zA-Z0-9_-]+)/);
  if (match && match[1] !== "e") {
    const gidMatch = link.match(/[#&?]gid=(\d+)/);
    return { id: match[1], gid: gidMatch ? gidMatch[1] : "" };
  }
  if (/^https?:\/\/.+\.csv(\?.*)?$/i.test(link) || /^[\w./-]+\.csv$/i.test(link)) {
    return { csv: link };
  }
  return null;
}

// Adresse de téléchargement d'un onglet en CSV (sans gid = premier onglet)
function sheetCsvUrl(id, gid) {
  return (
    "https://docs.google.com/spreadsheets/d/" + id + "/export?format=csv" +
    (gid ? "&gid=" + gid : "")
  );
}

// Télécharge un texte CSV. Une page HTML à la place = tableur non partagé.
function fetchCsv(url) {
  return fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error("http");
      }
      return response.text();
    })
    .then((text) => {
      if (text.trim().startsWith("<")) {
        throw new Error("private");
      }
      return text;
    });
}

// Liste les onglets du tableur : [{ name: "S5", gid: "316196660" }, …]
// (lue dans la page « htmlview » de Google). En cas d'échec : liste vide.
function fetchTabs(id) {
  return fetch("https://docs.google.com/spreadsheets/d/" + id + "/htmlview")
    .then((response) => (response.ok ? response.text() : ""))
    .then((html) => {
      const tabs = [];
      const regex = /\{name: "((?:[^"\\]|\\.)*)", pageUrl: "[^"]*", gid: "(\d+)"/g;
      let found = regex.exec(html);
      while (found) {
        let name = found[1];
        try {
          // Les noms sont écrits comme en JavaScript (\x27, \u00e9…)
          name = JSON.parse('"' + name.replace(/\\x/g, "\\u00") + '"');
        } catch (error) {
          // on garde le nom tel quel
        }
        tabs.push({ name: name, gid: found[2] });
        found = regex.exec(html);
      }
      return tabs;
    })
    .catch(() => []);
}

// Numéro de semaine d'après le nom d'un onglet : "S5", "Semaine 12", "W3"… sinon 0
function weekNumberFromTabName(name) {
  const match = normalize(name).match(/^(s|w|sem|semaine|week|wk)\s*-?\s*(\d{1,2})$/);
  const number = match ? parseInt(match[2], 10) : 0;
  return number >= 1 && number <= 52 ? number : 0;
}

// Découpe un texte CSV en tableau de lignes, chaque ligne étant un tableau de cases.
// Gère les guillemets : "Squat, pause" reste une seule case.
function parseCsv(text) {
  // Séparateur : la virgule, ou le point-virgule (export CSV d'Excel en français)
  const firstLine = text.split("\n")[0];
  const separator = firstLine.includes(";") && !firstLine.includes(",") ? ";" : ",";
  const rows = [];
  let row = [];
  let cell = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];

    if (inQuotes) {
      if (char === '"' && text[i + 1] === '"') {
        cell += '"'; // "" dans une case = un guillemet
        i++;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        cell += char;
      }
    } else if (char === '"') {
      inQuotes = true;
    } else if (char === separator) {
      row.push(cell);
      cell = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && text[i + 1] === "\n") i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }
  if (cell !== "" || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  // On enlève les lignes complètement vides
  return rows.filter((cells) => cells.some((value) => value.trim() !== ""));
}

// Trouve, pour chaque champ (week, day…), le numéro de sa colonne
function findColumns(headerRow) {
  const columns = {};
  headerRow.forEach((header, index) => {
    const key = normalize(header);
    for (const field in COLUMN_ALIASES) {
      if (columns[field] === undefined && COLUMN_ALIASES[field].includes(key)) {
        columns[field] = index;
      }
    }
  });
  return columns;
}

function parseDay(value) {
  const text = normalize(value);
  const number = parseInt(text, 10);
  if (number >= 1 && number <= 7) {
    return number - 1;
  }
  for (let i = 0; i < DAY_ALIASES.length; i++) {
    if (DAY_ALIASES[i].includes(text)) {
      return i;
    }
  }
  return -1;
}

// "7,5" -> "7.5", "+10 kg" -> "10", "" -> ""
function parseSheetNumber(value) {
  const cleaned = String(value).replace(",", ".").replace(/[^0-9.-]/g, "");
  const number = parseFloat(cleaned);
  return isNaN(number) ? "" : number;
}

// "7,5" -> 7.5, "8" -> 8, "8-10" ou "5 km" -> gardé tel quel, "-" -> ""
function parseSheetValue(value) {
  const text = String(value).trim();
  if (text === "" || text === "-") {
    return "";
  }
  if (/^[+-]?\d+([.,]\d+)?$/.test(text)) {
    return parseFloat(text.replace(",", "."));
  }
  return text;
}

// Commentaire = variante / commentaire + repos + charge réellement faite
function buildComment(read) {
  const parts = [];
  if (read("comment")) parts.push(read("comment"));
  if (read("rest") && read("rest") !== "-") parts.push("Rest " + read("rest"));
  if (read("actual")) {
    parts.push(
      "Done " + read("actual") + (read("minReps") ? " (min reps " + read("minReps") + ")" : "")
    );
  }
  return parts.join(" · ");
}

// Crée la ligne d'exercice à partir d'une ligne du tableur
function createExerciseFromSheet(read) {
  return {
    name: read("name"),
    sets: parseSheetNumber(read("sets")),
    reps: parseSheetValue(read("reps")),
    load: parseSheetNumber(read("load")),
    rpe: parseSheetValue(read("rpe")),
    comment: buildComment(read),
  };
}

// Transforme les lignes du tableur en semaines du dashboard.
// Renvoie { weeks: { 1: semaine, 3: semaine… }, exercises, ignored } ou { error }.
function sheetToWeeks(rows) {
  if (rows.length < 2) {
    return { error: "The sheet is empty (it needs a header row and at least one line)." };
  }

  const columns = findColumns(rows[0]);
  const missing = ["week", "day", "name"].filter((field) => columns[field] === undefined);
  if (missing.length > 0) {
    return {
      error:
        "Missing column(s): " +
        missing.join(", ").replace("name", "exercise") +
        ". Check the first row of your sheet.",
    };
  }

  const weeks = {};
  let exercises = 0;
  let ignored = 0;

  // On lit les lignes à partir de la 2e (la 1re contient les titres)
  for (let i = 1; i < rows.length; i++) {
    const cells = rows[i];
    const read = (field) =>
      columns[field] === undefined ? "" : (cells[columns[field]] || "").trim();

    const weekNumber = parseInt(read("week"), 10);
    const dayIndex = parseDay(read("day"));
    if (!(weekNumber >= 1 && weekNumber <= 52) || dayIndex === -1) {
      ignored++;
      continue;
    }

    if (!weeks[weekNumber]) {
      weeks[weekNumber] = createEmptyWeek();
    }
    const day = weeks[weekNumber].days[dayIndex];

    // Le nom de séance s'écrit une fois par jour (la 1re valeur trouvée)
    if (read("title") && !day.title) {
      day.title = read("title");
    }

    // Une ligne sans exercice sert seulement à nommer la séance
    if (read("name")) {
      day.exercises.push(createExerciseFromSheet(read));
      exercises++;
    }
  }

  if (Object.keys(weeks).length === 0) {
    return { error: "No valid line found: check the Week and Day columns." };
  }
  return { weeks, exercises, ignored };
}

// Format « un onglet par semaine » (onglets S1, S2…). Dans chaque onglet :
//   Lundi — Upper tirage            <- ligne de jour (+ nom de la séance)
//   Exercice | Series | Repetitions… <- ligne de titres des colonnes
//   Traction lestee | 4 | 6 | 30 kg… <- exercices
// Les lignes avant le premier jour (titre, description) sont ignorées.
function weekTabToWeek(rows) {
  const week = createEmptyWeek();
  let columns = null;
  let day = null;
  let exercises = 0;

  rows.forEach((cells) => {
    const first = (cells[0] || "").trim();

    // Ligne de jour : commence par un nom de jour, le reste de la ligne (presque) vide
    const dayMatch = normalize(first).match(/^([a-z]+)\s*(?:[—–:-]\s*(.*))?$/);
    const filled = cells.slice(1, -1).filter((value) => value.trim() !== "").length;
    if (dayMatch && parseDay(dayMatch[1]) !== -1 && filled === 0) {
      day = week.days[parseDay(dayMatch[1])];
      // Nom de la séance = ce qui suit le tiret, avec les accents d'origine
      const separator = first.search(/[—–:-]/);
      day.title = separator === -1 ? "" : first.slice(separator + 1).trim();
      return;
    }

    // Ligne de titres : « Exercice | Series | … »
    if (COLUMN_ALIASES.name.includes(normalize(first))) {
      const newColumns = findColumns(cells);
      // Une case de titre vide garde la colonne connue (ex. « Charge » absente)
      columns = Object.assign({}, columns, newColumns);
      return;
    }

    if (!day || !columns || !first) {
      return;
    }
    const read = (field) =>
      columns[field] === undefined ? "" : (cells[columns[field]] || "").trim();

    // Une note sans séries ni répétitions n'est pas un exercice
    if (read("sets") === "" && read("reps") === "") {
      return;
    }
    day.exercises.push(createExerciseFromSheet(read));
    exercises++;
  });

  return { week, exercises };
}

// Remplace les semaines du dashboard par celles du tableur
function mergeWeeks(sheetWeeks) {
  const numbers = Object.keys(sheetWeeks).map(Number);
  const highest = Math.max(...numbers);

  // On ajoute des semaines vides si le tableur va plus loin que le dashboard
  while (planning.weeks.length < highest) {
    planning.weeks.push(createEmptyWeek());
  }
  numbers.forEach((number) => {
    planning.weeks[number - 1] = sheetWeeks[number];
  });
  // On affiche la première semaine importée
  planning.currentWeek = Math.min(...numbers) - 1;
  savePlanning();
  renderPlanning();
  renderGauges();
  return numbers.sort((a, b) => a - b);
}

function weekHasData(week) {
  return week.days.some((day) => day.exercises.length > 0 || day.title);
}

// Affiche le message sous le bouton d'import,
// et aussi dans la fenêtre d'import si elle est ouverte et que c'est une erreur
function setSyncStatus(message, type) {
  syncStatus.textContent = message;
  syncStatus.classList.toggle("is-success", type === "success");
  syncStatus.classList.toggle("is-error", type === "error");
  syncError.textContent = type === "error" && isSyncModalOpen() ? message : "";
}

function renderSyncSettings() {
  syncUrlInput.value = syncSettings.url;
  syncOnLoadInput.checked = syncSettings.syncOnLoad;
  syncLast.textContent = syncSettings.lastSync
    ? "Last import: " + new Date(syncSettings.lastSync).toLocaleString()
    : "";
  // « Change sheet » n'a de sens que si un tableur est déjà enregistré
  sheetsSettingsButton.hidden = !syncSettings.url;
  syncForgetButton.hidden = !syncSettings.url;
}

function isSyncModalOpen() {
  return syncModal.getAttribute("aria-hidden") === "false";
}

function openSyncModal() {
  lastFocusedElement = document.activeElement;
  renderSyncSettings();
  syncError.textContent = "";
  syncModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  syncUrlInput.focus();
}

function closeSyncModal() {
  syncModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

function setSyncLoading(isLoading) {
  syncNowButton.disabled = isLoading;
  sheetsImportButton.disabled = isLoading;
  sheetsImportButton.classList.toggle("is-loading", isLoading);
}

// "1, 2, 3, 5" -> "1–3, 5" : plus lisible dans les messages
function formatWeekList(numbers) {
  const parts = [];
  let start = numbers[0];
  for (let i = 1; i <= numbers.length; i++) {
    if (numbers[i] !== numbers[i - 1] + 1) {
      const end = numbers[i - 1];
      parts.push(start === end ? String(start) : start + "–" + end);
      start = numbers[i];
    }
  }
  return parts.join(", ");
}

// Lit le programme et renvoie (via une promesse) { weeks, exercises, ignored } ou { error }.
// 1) On essaie le format « tableau unique » (colonnes Week, Day, Exercise…)
//    sur l'onglet du lien.
// 2) Sinon, on cherche des onglets de semaine (S1, S2…) et on les lit tous.
function readProgram(link) {
  if (link.csv) {
    return fetchCsv(link.csv).then((text) => sheetToWeeks(parseCsv(text)));
  }

  return fetchCsv(sheetCsvUrl(link.id, link.gid)).then((text) => {
    const flat = sheetToWeeks(parseCsv(text));
    if (!flat.error) {
      return flat;
    }

    return fetchTabs(link.id).then((tabs) => {
      const weekTabs = tabs.filter((tab) => weekNumberFromTabName(tab.name) > 0);
      if (weekTabs.length === 0) {
        return {
          error:
            "No program found. Use either columns Week, Day, Exercise… on one tab, " +
            "or one tab per week named S1, S2… (see the README).",
        };
      }

      // On télécharge tous les onglets de semaine en même temps
      const downloads = weekTabs.map((tab) =>
        fetchCsv(sheetCsvUrl(link.id, tab.gid)).then((tabText) => ({
          number: weekNumberFromTabName(tab.name),
          result: weekTabToWeek(parseCsv(tabText)),
        }))
      );

      return Promise.all(downloads).then((list) => {
        const weeks = {};
        let exercises = 0;
        list.forEach((item) => {
          weeks[item.number] = item.result.week;
          exercises += item.result.exercises;
        });
        if (exercises === 0) {
          return {
            error:
              "Week tabs found, but no exercise was recognized. Each day needs a row " +
              "like \"Lundi — Push\" followed by a header row \"Exercice, Series, Repetitions…\".",
          };
        }
        return { weeks, exercises, ignored: 0 };
      });
    });
  });
}

// isAutomatic = true quand la synchro se lance toute seule à l'ouverture :
// dans ce cas on ne demande pas de confirmation.
function syncFromSheet(isAutomatic) {
  const link = parseSheetLink(syncSettings.url);
  if (!link) {
    setSyncStatus("This link is not a Google Sheets link.", "error");
    return;
  }

  setSyncStatus("Importing from Google Sheets…", "");
  setSyncLoading(true);

  readProgram(link)
    .then((result) => {
      if (result.error) {
        setSyncStatus(result.error, "error");
        return;
      }

      const numbers = Object.keys(result.weeks).map(Number).sort((a, b) => a - b);
      const overwritten = numbers.filter(
        (number) => planning.weeks[number - 1] && weekHasData(planning.weeks[number - 1])
      );
      if (
        !isAutomatic &&
        overwritten.length > 0 &&
        !confirm(
          "Week(s) " + formatWeekList(overwritten) +
          " will be replaced by the content of the sheet. Continue?"
        )
      ) {
        setSyncStatus("Import cancelled.", "");
        return;
      }

      mergeWeeks(result.weeks);
      syncSettings.lastSync = new Date().toISOString();
      saveToStorage(SYNC_KEY, syncSettings);
      renderSyncSettings();

      let message =
        "Imported: " + plural(result.exercises, "exercise") +
        " in week(s) " + formatWeekList(numbers) + ".";
      if (result.ignored > 0) {
        message += " " + plural(result.ignored, "line") + " ignored (invalid week or day).";
      }
      setSyncStatus(message, "success");
      if (isSyncModalOpen()) {
        setSyncLoading(false); // réactive le bouton avant de lui rendre le focus
        closeSyncModal();
      }
    })
    .catch((error) => {
      console.error("Google Sheets sync failed", error);
      setSyncStatus(
        error.message === "http" || error.message === "private" || error instanceof TypeError
          ? "Cannot read the sheet. Check that it is shared with \"Anyone with the link\" and that you are online."
          : "Import failed: " + error.message,
        "error"
      );
    })
    .finally(() => {
      setSyncLoading(false);
    });
}

syncForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const url = syncUrlInput.value.trim();
  if (!url) {
    setSyncStatus("Paste the link of your Google Sheets first.", "error");
    return;
  }
  syncSettings.url = url;
  syncSettings.syncOnLoad = syncOnLoadInput.checked;
  saveToStorage(SYNC_KEY, syncSettings);
  syncFromSheet(false);
});

syncOnLoadInput.addEventListener("change", () => {
  syncSettings.syncOnLoad = syncOnLoadInput.checked;
  saveToStorage(SYNC_KEY, syncSettings);
});

syncForgetButton.addEventListener("click", () => {
  syncSettings = { url: "", syncOnLoad: false, lastSync: "" };
  localStorage.removeItem(SYNC_KEY);
  renderSyncSettings();
  closeSyncModal();
  setSyncStatus("Sheet forgotten. Your sessions are kept.", "");
});

// Le bouton principal : importe tout de suite si un tableur est déjà enregistré,
// sinon ouvre la fenêtre pour coller le lien.
sheetsImportButton.addEventListener("click", () => {
  if (syncSettings.url) {
    syncFromSheet(false);
  } else {
    openSyncModal();
  }
});

sheetsSettingsButton.addEventListener("click", openSyncModal);
syncModal.querySelector(".modal-close").addEventListener("click", closeSyncModal);
syncModal.addEventListener("click", (event) => {
  if (event.target === syncModal) {
    closeSyncModal();
  }
});

/* ===== 8. Démarrage ===== */

// Sécurité : si les données sauvegardées sont incomplètes, on les répare
if (!profile.records) profile.records = {};
if (!profile.goals) profile.goals = {};
if (!Array.isArray(planning.weeks) || planning.weeks.length === 0) {
  planning = createDefaultPlanning();
}
if (planning.currentWeek >= planning.weeks.length || planning.currentWeek < 0) {
  planning.currentWeek = 0;
}

document.getElementById("reset-data").addEventListener("click", () => {
  if (confirm("Delete your profile and all your sessions from this browser?")) {
    localStorage.removeItem(PROFILE_KEY);
    localStorage.removeItem(PLANNING_KEY);
    profile = createDefaultProfile();
    planning = createDefaultPlanning();
    renderProfileCard();
    renderPlanning();
    renderGauges();
  }
});

renderProfileCard();
renderPlanning();
renderGauges();
renderSyncSettings();

if (syncSettings.url && syncSettings.syncOnLoad) {
  syncFromSheet(true);
}
