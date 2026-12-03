import { DAYS, EXERCISE_FIELDS } from "../config.js";

// Résumé court d'un exercice pour un jour terminé : "4 × 5 · 35 kg · RPE 8"
function describeExercise(exercise) {
  const parts = [];
  if (exercise.sets || exercise.reps) {
    parts.push([exercise.sets, exercise.reps].filter(Boolean).join(" × "));
  }
  if (exercise.load) {
    parts.push(/^[\d.,+-]+$/.test(String(exercise.load).trim()) ? exercise.load + " kg" : exercise.load);
  }
  if (exercise.rpe) {
    parts.push("RPE " + exercise.rpe);
  }
  return parts.join(" · ");
}

// Un jour de la semaine : nom de séance + tableau d'exercices modifiable
// - onChangeTitle(texte), onChangeExercise(ligne, champ, valeur)
// - onAddExercise(), onDeleteExercise(ligne), onToggleDone(coché)
// - focusRow : ligne qui doit recevoir le curseur (nouvel exercice), sinon null
export default function DaySection({
  day,
  dayIndex,
  focusRow,
  onChangeTitle,
  onChangeExercise,
  onAddExercise,
  onDeleteExercise,
  onToggleDone,
}) {
  const dayName = DAYS[dayIndex];
  const isRest = day.exercises.length === 0;
  const isDone = Boolean(day.done) && !isRest;

  // Case « terminé » : seulement pour les jours avec des exercices
  const doneCheckbox = !isRest && (
    <label className="day-done">
      <input
        type="checkbox"
        checked={isDone}
        onChange={(event) => onToggleDone(event.target.checked)}
      />
      <span>Done</span>
    </label>
  );

  // Jour terminé : en-tête + résumé en lecture seule, sans champs à remplir
  if (isDone) {
    return (
      <section className="day is-done" aria-label={dayName + ", done"}>
        <div className="day-header">
          <h3>
            <span aria-hidden="true">✓ </span>
            {dayName}
          </h3>
          <p className="day-title-text">{day.title || "Session"}</p>
          {doneCheckbox}
        </div>
        <ul className="day-recap">
          {day.exercises.map((exercise, rowIndex) => (
            <li key={rowIndex}>
              <span className="recap-name">{exercise.name || "Exercise " + (rowIndex + 1)}</span>
              <span className="recap-detail">{describeExercise(exercise)}</span>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <section className={"day" + (isRest ? " is-rest" : "")}>
      <div className="day-header">
        <h3>{dayName}</h3>
        <input
          type="text"
          className="day-title"
          placeholder={isRest ? "Rest day" : "Session name"}
          aria-label={dayName + " session name"}
          value={day.title}
          onChange={(event) => onChangeTitle(event.target.value)}
        />
        {doneCheckbox}
      </div>

      {!isRest && (
        <div className="table-wrapper">
          <table className="exercise-table">
            <caption className="visually-hidden">{dayName} exercises</caption>
            <thead>
              <tr>
                {EXERCISE_FIELDS.map((field) => (
                  <th key={field.key} scope="col" className={"col-" + field.key}>
                    {field.label}
                  </th>
                ))}
                <th scope="col">
                  <span className="visually-hidden">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {day.exercises.map((exercise, rowIndex) => (
                <tr key={rowIndex}>
                  {EXERCISE_FIELDS.map((field) => (
                    <td key={field.key} className={"col-" + field.key} data-label={field.label}>
                      <input
                        type={field.type}
                        min={field.min}
                        step={field.step}
                        inputMode={field.type === "number" ? "decimal" : undefined}
                        placeholder={field.placeholder}
                        autoFocus={field.key === "name" && rowIndex === focusRow}
                        aria-label={field.label + ", exercise " + (rowIndex + 1) + ", " + dayName}
                        value={exercise[field.key] ?? ""}
                        onChange={(event) => onChangeExercise(rowIndex, field.key, event.target.value)}
                      />
                    </td>
                  ))}
                  <td className="col-action">
                    <button
                      type="button"
                      className="btn-icon btn-delete"
                      aria-label={"Delete exercise " + (rowIndex + 1) + " on " + dayName}
                      onClick={() => onDeleteExercise(rowIndex)}
                    >
                      &times;
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <button
        type="button"
        className="btn-secondary btn-small btn-add-exercise"
        aria-label={"Add an exercise on " + dayName}
        onClick={onAddExercise}
      >
        + Exercise
      </button>
    </section>
  );
}
