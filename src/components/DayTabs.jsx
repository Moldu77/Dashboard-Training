import { DAYS } from "../config.js";

// Onglets des jours : « Week » affiche toute la semaine, un jour n'affiche que ce jour.
// Chaque onglet montre l'état du jour : ✓ terminé, • séance à faire, rien = repos.
export default function DayTabs({ week, shownDay, onChoose }) {
  return (
    <div className="day-tabs" role="group" aria-label="Show one day or the whole week">
      <button
        type="button"
        className="day-tab day-tab-all"
        aria-pressed={shownDay === "all"}
        onClick={() => onChoose("all")}
      >
        Week
      </button>
      {week.days.map((day, dayIndex) => {
        const hasSession = day.exercises.length > 0;
        const isDone = hasSession && day.done;
        const status = isDone ? "done" : hasSession ? "to do" : "rest day";
        return (
          <button
            key={dayIndex}
            type="button"
            className={"day-tab" + (isDone ? " is-done" : hasSession ? " has-session" : " is-rest")}
            aria-pressed={shownDay === dayIndex}
            aria-label={DAYS[dayIndex] + ", " + status}
            onClick={() => onChoose(dayIndex)}
          >
            <span className="day-tab-name">{DAYS[dayIndex].slice(0, 3)}</span>
            <span className="day-tab-mark" aria-hidden="true">
              {isDone ? "✓" : hasSession ? "•" : ""}
            </span>
          </button>
        );
      })}
    </div>
  );
}
