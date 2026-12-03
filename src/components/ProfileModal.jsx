import { useState } from "react";
import Modal from "./Modal.jsx";
import { DISCIPLINES } from "../config.js";
import { isDecimal, toNumber } from "../utils/format.js";
import { resizePicture } from "../utils/photo.js";

// Formulaire « Edit profile ». Le brouillon (draft) n'est enregistré qu'au clic sur Save.
export default function ProfileModal({ open, profile, onClose, onSave }) {
  return (
    <Modal open={open} onClose={onClose} titleId="modal-title" title="Edit profile">
      {/* key : on repart d'un brouillon neuf à chaque ouverture */}
      {open && <ProfileForm key={String(open)} profile={profile} onSave={onSave} />}
    </Modal>
  );
}

function ProfileForm({ profile, onSave }) {
  const [draft, setDraft] = useState(() => ({
    ...profile,
    records: { ...profile.records },
    goals: { ...profile.goals },
  }));
  const [error, setError] = useState("");

  const discipline = DISCIPLINES[draft.discipline];
  const hasWeighted = discipline?.movements.some((movement) => movement.weighted);

  // Met à jour un champ du brouillon
  function update(field, value) {
    setDraft((current) => ({ ...current, [field]: value }));
  }

  // PR ou objectif d'un mouvement (kind = "records" ou "goals")
  function updateMovement(kind, movementId, value) {
    setDraft((current) => ({
      ...current,
      [kind]: { ...current[kind], [movementId]: value },
    }));
  }

  async function handlePicture(event) {
    const picture = event.target.files[0];
    setError("");
    if (!picture) {
      return;
    }
    // Sur téléphone, la galerie envoie parfois une photo sans type, ou en HEIC / WebP :
    // on refuse seulement ce qui n'est clairement pas une image, et on laisse le
    // navigateur essayer de la lire.
    if (picture.type && !picture.type.startsWith("image/")) {
      setError("Please choose a picture (JPEG, PNG, WebP…).");
      event.target.value = "";
      return;
    }
    try {
      update("photo", await resizePicture(picture));
    } catch (pictureError) {
      setError(pictureError.message);
      event.target.value = "";
    }
  }

  // Vérifie le formulaire. Renvoie un message d'erreur, ou "" si tout va bien.
  function validate() {
    if (!draft.lastname.trim() || !draft.firstname.trim()) {
      return "Please enter your last name and first name.";
    }
    if (!draft.discipline) {
      return "Please choose a discipline.";
    }
    const numbers = [draft.age, draft.height, draft.weight, draft.sessionsGoal, draft.distanceGoal];
    if (numbers.some((value) => value !== "" && Number(value) < 0)) {
      return "Age, height, weight and goals cannot be negative.";
    }
    // PR et objectifs : un nombre, avec un point ou une virgule (37.5 ou 37,5)
    const recordValues = [...Object.values(draft.records), ...Object.values(draft.goals)];
    if (recordValues.some((value) => String(value ?? "").trim() !== "" && !isDecimal(value))) {
      return "PRs and goals must be numbers (for example 37.5 or 37,5).";
    }
    if (Object.values(draft.goals).some((goal) => String(goal ?? "").trim() !== "" && toNumber(goal) <= 0)) {
      return "Goals must be greater than 0.";
    }
    return "";
  }

  function handleSubmit(event) {
    event.preventDefault();
    const message = validate();
    if (message) {
      setError(message);
      return;
    }
    // "17,5" est enregistré "17.5" : même écriture partout (carte, jauges)
    const withDot = (values) =>
      Object.fromEntries(
        Object.entries(values).map(([id, value]) => [id, String(value ?? "").trim().replace(",", ".")])
      );
    onSave({
      ...draft,
      records: withDot(draft.records),
      goals: withDot(draft.goals),
      lastname: draft.lastname.trim(),
      firstname: draft.firstname.trim(),
      sessionsGoal: toNumber(draft.sessionsGoal) || 5,
      distanceGoal: toNumber(draft.distanceGoal) || 30,
    });
  }

  return (
    <form id="profile-form" noValidate onSubmit={handleSubmit}>
      <div className="label-input-container">
        {draft.photo && (
          <img src={draft.photo} alt="Preview of the chosen photo" className="modal-preview" />
        )}
        {/* Le vrai champ fichier est caché : on touche le bouton (label) pour ouvrir
            la galerie ou l'appareil photo du téléphone */}
        <input
          type="file"
          accept="image/*"
          id="id-picture"
          className="visually-hidden"
          onChange={handlePicture}
        />
        <label htmlFor="id-picture" className="btn-picture">
          <span aria-hidden="true">📷 </span>
          {draft.photo ? "Change your picture" : "Choose your picture"}
        </label>
        {draft.photo && (
          <button type="button" className="btn-link" onClick={() => update("photo", "")}>
            Remove the picture
          </button>
        )}
      </div>

      <label htmlFor="lastname">Last name</label>
      <input
        type="text"
        id="lastname"
        required
        data-autofocus
        value={draft.lastname}
        onChange={(event) => update("lastname", event.target.value)}
      />

      <label htmlFor="firstname">First name</label>
      <input
        type="text"
        id="firstname"
        required
        value={draft.firstname}
        onChange={(event) => update("firstname", event.target.value)}
      />

      <label htmlFor="age">Age</label>
      <input
        type="number"
        id="age"
        min="0"
        max="120"
        value={draft.age}
        onChange={(event) => update("age", event.target.value)}
      />

      <label htmlFor="height">Height (cm)</label>
      <input
        type="number"
        id="height"
        min="0"
        max="250"
        value={draft.height}
        onChange={(event) => update("height", event.target.value)}
      />

      <label htmlFor="weight">Weight (kg)</label>
      <input
        type="number"
        id="weight"
        min="0"
        max="300"
        step="0.1"
        value={draft.weight}
        onChange={(event) => update("weight", event.target.value)}
      />

      <label htmlFor="discipline">What's your sport?</label>
      <select
        id="discipline"
        required
        value={draft.discipline}
        onChange={(event) => update("discipline", event.target.value)}
      >
        <option value="">-- Choose a discipline --</option>
        {Object.entries(DISCIPLINES).map(([id, item]) => (
          <option key={id} value={id}>
            {item.label}
          </option>
        ))}
      </select>

      <fieldset className="records-fieldset">
        <legend>Personal records and goals (kg)</legend>
        <p className="form-hint">
          {!discipline
            ? "Choose a discipline to enter your records."
            : hasWeighted
              ? "Weighted movements: enter the added weight (10 = +10 kg)."
              : "Enter your best lift for each movement."}
        </p>
        {discipline?.movements.map((movement) => (
          <div className="record-row" key={movement.id}>
            <span className="record-name">{movement.label}</span>
            <div className="record-input">
              <label htmlFor={"pr-" + movement.id} className="record-label">
                PR
              </label>
              {/* Champ texte + clavier numérique : accepte la virgule (37,5), ce que
                  refuse un champ "number" dans une page en anglais */}
              <input
                type="text"
                inputMode="decimal"
                id={"pr-" + movement.id}
                aria-label={movement.label + " PR"}
                value={draft.records[movement.id] ?? ""}
                onChange={(event) => updateMovement("records", movement.id, event.target.value)}
              />
            </div>
            <div className="record-input">
              <label htmlFor={"goal-" + movement.id} className="record-label">
                Goal
              </label>
              <input
                type="text"
                inputMode="decimal"
                id={"goal-" + movement.id}
                placeholder={movement.goal}
                aria-label={movement.label + " Goal"}
                value={draft.goals[movement.id] ?? ""}
                onChange={(event) => updateMovement("goals", movement.id, event.target.value)}
              />
            </div>
          </div>
        ))}
      </fieldset>

      <label htmlFor="sessions-goal">Sessions per week goal (Ten)</label>
      <input
        type="number"
        id="sessions-goal"
        min="1"
        max="14"
        step="1"
        value={draft.sessionsGoal}
        onChange={(event) => update("sessionsGoal", event.target.value)}
      />

      <label htmlFor="distance-goal">Weekly running distance goal, km (Emission)</label>
      <input
        type="number"
        id="distance-goal"
        min="1"
        step="0.5"
        value={draft.distanceGoal}
        onChange={(event) => update("distanceGoal", event.target.value)}
      />

      <p className="form-error" role="alert">
        {error}
      </p>

      <button type="submit">Save</button>
    </form>
  );
}
