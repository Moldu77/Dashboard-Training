import { useState } from "react";
import DaySection from "./DaySection.jsx";
import DayTabs from "./DayTabs.jsx";
import SheetsBar from "./SheetsBar.jsx";
import { useMediaQuery } from "../hooks/useMediaQuery.js";
import { plural } from "../utils/format.js";
import {
  countDoneDays,
  createEmptyExercise,
  createEmptyWeek,
  getFocusDay,
  getWeekTotals,
  resetDoneDays,
  weekHasData,
} from "../utils/planning.js";

// Tableau des séances : navigation entre les semaines, import Google Sheets, 7 jours
export default function SessionsPanel({ planning, setPlanning }) {
  const [newExercise, setNewExercise] = useState(null); // { day, row } du dernier ajout
  // Jour choisi dans les onglets : un numéro (0 = lundi), "all" pour toute la semaine,
  // ou null = choix automatique (prochaine séance sur téléphone, toute la semaine sinon)
  const [chosenDay, setChosenDay] = useState(null);
  const [showDoneDays, setShowDoneDays] = useState(false);
  const isPhone = useMediaQuery("(max-width: 719px)");

  const { weeks, currentWeek } = planning;
  const week = weeks[currentWeek];
  const totals = getWeekTotals(week);
  const doneDays = countDoneDays(week);
  const shownDay = chosenDay ?? (isPhone ? getFocusDay(week) : "all");

  // Vue « toute la semaine » : les jours terminés sont cachés, sauf si on demande à les voir
  const visibleDays = week.days
    .map((day, dayIndex) => ({ day, dayIndex }))
    .filter(({ day, dayIndex }) =>
      shownDay === "all"
        ? showDoneDays || !(day.done && day.exercises.length > 0)
        : dayIndex === shownDay
    );

  function toggleDone(dayIndex, done) {
    updateDay(dayIndex, (current) => ({ ...current, done }));
    // Jour terminé : on revient au choix automatique, qui passe à la séance suivante
    if (done && shownDay !== "all") {
      setChosenDay(null);
    }
  }

  function goToWeek(index) {
    setNewExercise(null);
    setChosenDay((current) => (current === "all" ? current : null));
    setPlanning((current) => ({ ...current, currentWeek: index }));
  }

  // Modifie un jour de la semaine affichée, sans toucher à l'état d'origine
  function updateDay(dayIndex, changeDay) {
    setPlanning((current) => {
      const updatedWeeks = [...current.weeks];
      const updatedWeek = { days: [...updatedWeeks[current.currentWeek].days] };
      updatedWeek.days[dayIndex] = changeDay(updatedWeek.days[dayIndex]);
      updatedWeeks[current.currentWeek] = updatedWeek;
      return { ...current, weeks: updatedWeeks };
    });
  }

  function addWeek() {
    setPlanning((current) => ({
      weeks: [...current.weeks, createEmptyWeek()],
      currentWeek: current.weeks.length,
    }));
  }

  function copyPreviousWeek() {
    if (
      weekHasData(week) &&
      !window.confirm(
        "Replace week " + (currentWeek + 1) + " with a copy of week " + currentWeek + "?"
      )
    ) {
      return;
    }
    setPlanning((current) => {
      const updatedWeeks = [...current.weeks];
      // structuredClone crée une copie complète et indépendante de la semaine précédente
      // (les cases « terminé » repartent à zéro)
      updatedWeeks[current.currentWeek] = resetDoneDays(
        structuredClone(updatedWeeks[current.currentWeek - 1])
      );
      return { ...current, weeks: updatedWeeks };
    });
  }

  function removeLastWeek() {
    if (!window.confirm("Delete week " + weeks.length + " and all its sessions?")) {
      return;
    }
    setPlanning((current) => {
      const updatedWeeks = current.weeks.slice(0, -1);
      return {
        weeks: updatedWeeks,
        currentWeek: Math.min(current.currentWeek, updatedWeeks.length - 1),
      };
    });
  }

  return (
    <section id="sessions" className="panel sessions" aria-labelledby="sessions-title">
      <div className="panel-header">
        <h2 id="sessions-title">Training sessions</h2>

        <div className="week-nav">
          <button
            type="button"
            className="btn-icon"
            aria-label="Previous week"
            disabled={currentWeek === 0}
            onClick={() => goToWeek(currentWeek - 1)}
          >
            &#8249;
          </button>
          <label htmlFor="week-select" className="visually-hidden">
            Choose a week
          </label>
          <select
            id="week-select"
            value={currentWeek}
            onChange={(event) => goToWeek(Number(event.target.value))}
          >
            {weeks.map((item, index) => (
              <option key={index} value={index}>
                Week {index + 1} / {weeks.length}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="btn-icon"
            aria-label="Next week"
            disabled={currentWeek === weeks.length - 1}
            onClick={() => goToWeek(currentWeek + 1)}
          >
            &#8250;
          </button>
        </div>
      </div>

      <div className="week-actions">
        <button type="button" className="btn-secondary" onClick={addWeek}>
          + Add a week
        </button>
        <button
          type="button"
          className="btn-secondary"
          disabled={currentWeek === 0}
          onClick={copyPreviousWeek}
        >
          Copy previous week
        </button>
        <button
          type="button"
          className="btn-danger"
          disabled={weeks.length === 1}
          onClick={removeLastWeek}
        >
          Delete last week
        </button>
      </div>

      <SheetsBar planning={planning} setPlanning={setPlanning} />

      <p className="week-summary" aria-live="polite">
        {plural(totals.sessions, "session")} · {plural(totals.sets, "set")} ·{" "}
        {plural(totals.reps, "rep")} · {Math.round(totals.tonnage).toLocaleString("en-US")} kg
        lifted
        {totals.sessions > 0 && (
          <>
            {" "}
            · <strong>{doneDays} / {totals.sessions} done</strong>
          </>
        )}
      </p>

      <DayTabs week={week} shownDay={shownDay} onChoose={setChosenDay} />

      {shownDay === "all" && doneDays > 0 && (
        <p className="done-toggle">
          <span>
            ✓ {plural(doneDays, "completed day")} {showDoneDays ? "shown" : "hidden"}
          </span>
          <button
            type="button"
            className="btn-link"
            aria-expanded={showDoneDays}
            onClick={() => setShowDoneDays((current) => !current)}
          >
            {showDoneDays ? "Hide them" : "Show them"}
          </button>
        </p>
      )}

      {shownDay === "all" && totals.sessions > 0 && doneDays === totals.sessions && (
        <p className="week-complete">🎉 Every session of this week is done.</p>
      )}

      <div>
        {visibleDays.map(({ day, dayIndex }) => (
          <DaySection
            // la clé change avec la semaine : React recrée les jours proprement
            key={currentWeek + "-" + dayIndex}
            day={day}
            dayIndex={dayIndex}
            focusRow={newExercise?.day === dayIndex ? newExercise.row : null}
            onToggleDone={(done) => toggleDone(dayIndex, done)}
            onChangeTitle={(title) => updateDay(dayIndex, (current) => ({ ...current, title }))}
            onChangeExercise={(row, field, value) =>
              updateDay(dayIndex, (current) => ({
                ...current,
                exercises: current.exercises.map((exercise, index) =>
                  index === row ? { ...exercise, [field]: value } : exercise
                ),
              }))
            }
            onAddExercise={() => {
              setNewExercise({ day: dayIndex, row: day.exercises.length });
              updateDay(dayIndex, (current) => ({
                ...current,
                exercises: [...current.exercises, createEmptyExercise()],
              }));
            }}
            onDeleteExercise={(row) => {
              setNewExercise(null);
              updateDay(dayIndex, (current) => ({
                ...current,
                exercises: current.exercises.filter((exercise, index) => index !== row),
              }));
            }}
          />
        ))}
      </div>
    </section>
  );
}
