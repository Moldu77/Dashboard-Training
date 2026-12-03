import { DAYS, EXERCISE_FIELDS } from "../config.js";
import { countSetsDone, getSetCount, toggleSet } from "../utils/planning.js";

// Cases à cocher d'un exercice : une case numérotée par série, puis « 2/4 »
function SetChecks({ exercise, label, onToggle }) {
  const count = getSetCount(exercise);
  if (count === 0) {
    return <span className="set-checks-empty">Enter sets</span>;
  }
  const doneCount = countSetsDone(exercise);
  return (
    <div className="set-checks" role="group" aria-label={label}>
      {Array.from({ length: count }, (_, setIndex) => (
        <label key={setIndex} className="set-check">
          <input
            type="checkbox"
            checked={Boolean(exercise.setsDone?.[setIndex])}
            aria-label={"Set " + (setIndex + 1) + " of " + count}
            onChange={() => onToggle(setIndex)}
          />
          <span aria-hidden="true">{setIndex + 1}</span>
        </label>
      ))}
      <span className={"set-count" + (doneCount === count ? " is-complete" : "")}>
        {doneCount}/{count}
      </span>
    </div>
  );
}

// Résumé court d'un exercice pour un jour terminé : "4 × 5 · 35 kg · RPE 8 · 4/4 sets done"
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
  if (countSetsDone(exercise) > 0) {
    parts.push(countSetsDone(exercise) + "/" + getSetCount(exercise) + " sets done");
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
                <th scope="col" className="col-checks">
                  Sets done
                </th>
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
                        inputMode={field.inputMode ?? (field.type === "number" ? "decimal" : undefined)}
                        placeholder={field.placeholder}
                        autoFocus={field.key === "name" && rowIndex === focusRow}
                        aria-label={field.label + ", exercise " + (rowIndex + 1) + ", " + dayName}
                        value={exercise[field.key] ?? ""}
                        onChange={(event) => onChangeExercise(rowIndex, field.key, event.target.value)}
                      />
                    </td>
                  ))}
                  <td className="col-checks" data-label="Sets done">
                    <SetChecks
                      exercise={exercise}
                      label={
                        "Sets done, " + (exercise.name || "exercise " + (rowIndex + 1)) + ", " + dayName
                      }
                      onToggle={(setIndex) =>
                        onChangeExercise(rowIndex, "setsDone", toggleSet(exercise, setIndex))
                      }
                    />
                  </td>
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
