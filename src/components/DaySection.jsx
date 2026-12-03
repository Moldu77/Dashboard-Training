import { DAYS, EXERCISE_FIELDS } from "../config.js";

// Un jour de la semaine : nom de séance + tableau d'exercices modifiable
// - onChangeTitle(texte), onChangeExercise(ligne, champ, valeur)
// - onAddExercise(), onDeleteExercise(ligne)
// - focusRow : ligne qui doit recevoir le curseur (nouvel exercice), sinon null
export default function DaySection({
  day,
  dayIndex,
  focusRow,
  onChangeTitle,
  onChangeExercise,
  onAddExercise,
  onDeleteExercise,
}) {
  const dayName = DAYS[dayIndex];
  const isRest = day.exercises.length === 0;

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
        <button
          type="button"
          className="btn-secondary btn-small"
          aria-label={"Add an exercise on " + dayName}
          onClick={onAddExercise}
        >
          + Exercise
        </button>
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
    </section>
  );
}
