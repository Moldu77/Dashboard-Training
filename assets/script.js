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
  { key: "reps", label: "Reps", type: "number", min: 0, step: 1 },
  { key: "load", label: "Load (kg)", type: "number", step: 0.5 },
  { key: "rpe", label: "RPE", type: "number", min: 1, max: 10, step: 0.5 },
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
    enduranceGoal: 400,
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
  form.enduranceGoal.value = profile.enduranceGoal || 400;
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
  const numberFields = [form.age, form.height, form.weight, form.enduranceGoal];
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
    enduranceGoal: toNumber(form.enduranceGoal.value) || 400,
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

// Échap pour fermer, Tab qui reste piégé dans la modale
document.addEventListener("keydown", (event) => {
  if (modal.getAttribute("aria-hidden") === "true") {
    return;
  }
  if (event.key === "Escape") {
    closeModal();
    return;
  }
  if (event.key === "Tab") {
    const focusables = modal.querySelectorAll("button, input, select");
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
      const exerciseReps = exerciseSets * toNumber(exercise.reps);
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

/* ===== 6. Jauges ===== */

const statsGauges = document.getElementById("stats-gauges");
const liftsGauges = document.getElementById("lifts-gauges");
const enduranceGoalText = document.getElementById("endurance-goal-text");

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

function renderGauges() {
  const discipline = getDiscipline();

  // Jauges des mouvements principaux : PR ÷ objectif
  liftsGauges.innerHTML = "";
  const liftPercents = discipline.movements.map((movement) => {
    const record = toNumber(profile.records[movement.id]);
    const goal = getGoal(movement);
    const percent = toPercent(record, goal);
    const detail =
      formatRecord(movement, record) + " / " + formatRecord(movement, goal);
    liftsGauges.appendChild(createGauge(movement.label, percent, detail));
    return percent;
  });

  // Stats de personnage
  const totals = getWeekTotals(getCurrentWeek());
  const enduranceGoal = toNumber(profile.enduranceGoal) || 400;

  let sumOfLifts = 0;
  liftPercents.forEach((percent) => {
    sumOfLifts += percent;
  });
  const strength = liftPercents.length ? Math.round(sumOfLifts / liftPercents.length) : 0;
  const technique = toPercent(totals.controlledSets, totals.setsWithRpe);
  const endurance = toPercent(totals.reps, enduranceGoal);

  statsGauges.innerHTML = "";
  statsGauges.append(
    createGauge("Strength", strength, strength + "%"),
    createGauge("Technique", technique, technique + "%"),
    createGauge("Endurance", endurance, totals.reps + " / " + enduranceGoal + " reps")
  );
  enduranceGoalText.textContent = enduranceGoal;
}

/* ===== 7. Démarrage ===== */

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
