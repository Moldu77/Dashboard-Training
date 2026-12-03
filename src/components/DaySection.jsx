import { EXERCISE_FIELDS } from "../config.js";
import { countSetsDone, getSetCount, toggleSet } from "../utils/planning.js";
import { useTranslation } from "../hooks/useTranslation.js";

// Cases à cocher d'un exercice : une case numérotée par série, puis « 2/4 »
function SetChecks({ exercise, label, onToggle }) {
  const { t } = useTranslation();
  const count = getSetCount(exercise);
  if (count === 0) {
    return <span className="set-checks-empty">{t("day.enterSets")}</span>;
  }
  const doneCount = countSetsDone(exercise);
  return (
    <div className="set-checks" role="group" aria-label={label}>
      {Array.from({ length: count }, (_, setIndex) => (
        <label key={setIndex} className="set-check">
          <input
            type="checkbox"
            checked={Boolean(exercise.setsDone?.[setIndex])}
            aria-label={t("day.setOf", { i: setIndex + 1, count })}
            onChange={() => onToggle(setIndex)}
          />
          <span aria-hidden="true">{setIndex + 1}</span>
        </label>
      ))}
      <span
        className={"set-count" + (doneCount === count ? " is-complete" : "")}
      >
        {doneCount}/{count}
      </span>
    </div>
  );
}

// Résumé court d'un exercice pour un jour terminé : "4 × 5 · 35 kg · RPE 8 · 4/4 sets done"
// (t = fonction de traduction, passée en paramètre)
function describeExercise(exercise, t) {
  const parts = [];
  if (exercise.sets || exercise.reps) {
    parts.push([exercise.sets, exercise.reps].filter(Boolean).join(" × "));
  }
  if (exercise.load) {
    parts.push(
      /^[\d.,+-]+$/.test(String(exercise.load).trim())
        ? exercise.load + " kg"
        : exercise.load,
    );
  }
  if (exercise.rpe) {
    parts.push("RPE " + exercise.rpe);
  }
  if (countSetsDone(exercise) > 0) {
    parts.push(
      t("day.recapSets", {
        done: countSetsDone(exercise),
        count: getSetCount(exercise),
      }),
    );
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
  const { t } = useTranslation();
  const dayName = t("days")[dayIndex];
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
      <span>{t("day.done")}</span>
    </label>
  );

  // Jour terminé : en-tête + résumé en lecture seule, sans champs à remplir
  if (isDone) {
    return (
      <section
        className="day is-done"
        aria-label={t("day.doneAria", { day: dayName })}
      >
        <div className="day-header">
          <h3>
            <span aria-hidden="true">✓ </span>
            {dayName}
          </h3>
          <p className="day-title-text">{day.title || t("day.session")}</p>
          {doneCheckbox}
        </div>
        <ul className="day-recap">
          {day.exercises.map((exercise, rowIndex) => (
            <li key={rowIndex}>
              <span className="recap-name">
                {exercise.name || t("day.exercise", { n: rowIndex + 1 })}
              </span>
              <span className="recap-detail">
                {describeExercise(exercise, t)}
              </span>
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
          placeholder={t(isRest ? "day.restDay" : "day.sessionName")}
          aria-label={t("day.sessionNameAria", { day: dayName })}
          value={day.title}
          onChange={(event) => onChangeTitle(event.target.value)}
        />
        {doneCheckbox}
      </div>

      {!isRest && (
        <div className="table-wrapper">
          <table className="exercise-table">
            <caption className="visually-hidden">
              {t("day.caption", { day: dayName })}
            </caption>
            <thead>
              <tr>
                {EXERCISE_FIELDS.map((field) => (
                  <th
                    key={field.key}
                    scope="col"
                    className={"col-" + field.key}
                  >
                    {t("fields." + field.key)}
                  </th>
                ))}
                <th scope="col" className="col-checks">
                  {t("day.setsDone")}
                </th>
                <th scope="col">
                  <span className="visually-hidden">{t("day.actions")}</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {day.exercises.map((exercise, rowIndex) => (
                <tr key={rowIndex}>
                  {EXERCISE_FIELDS.map((field) => {
                    const label = t("fields." + field.key);
                    return (
                      <td
                        key={field.key}
                        className={"col-" + field.key}
                        data-label={label}
                      >
                        <input
                          type={field.type}
                          min={field.min}
                          step={field.step}
                          inputMode={
                            field.inputMode ??
                            (field.type === "number" ? "decimal" : undefined)
                          }
                          // Exemple grisé seulement pour les colonnes qui en ont un
                          placeholder={t("placeholders")[field.key]}
                          autoFocus={
                            field.key === "name" && rowIndex === focusRow
                          }
                          aria-label={t("day.fieldAria", {
                            field: label,
                            n: rowIndex + 1,
                            day: dayName,
                          })}
                          value={exercise[field.key] ?? ""}
                          onChange={(event) =>
                            onChangeExercise(
                              rowIndex,
                              field.key,
                              event.target.value,
                            )
                          }
                        />
                      </td>
                    );
                  })}
                  <td className="col-checks" data-label={t("day.setsDone")}>
                    <SetChecks
                      exercise={exercise}
                      label={t("day.setsGroup", {
                        name:
                          exercise.name ||
                          t("day.exerciseLower", { n: rowIndex + 1 }),
                        day: dayName,
                      })}
                      onToggle={(setIndex) =>
                        onChangeExercise(
                          rowIndex,
                          "setsDone",
                          toggleSet(exercise, setIndex),
                        )
                      }
                    />
                  </td>
                  <td className="col-action">
                    <button
                      type="button"
                      className="btn-icon btn-delete"
                      aria-label={t("day.deleteExercise", {
                        n: rowIndex + 1,
                        day: dayName,
                      })}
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
        aria-label={t("day.addExerciseAria", { day: dayName })}
        onClick={onAddExercise}
      >
        {t("day.addExercise")}
      </button>
    </section>
  );
}
