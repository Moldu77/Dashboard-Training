import { useTranslation } from "../hooks/useTranslation.js";

// Onglets des jours : « Week » affiche toute la semaine, un jour n'affiche que ce jour.
// Chaque onglet montre l'état du jour : ✓ terminé, • séance à faire, rien = repos.
export default function DayTabs({ week, shownDay, onChoose }) {
  const { t } = useTranslation();
  const days = t("days");
  const daysShort = t("daysShort");

  return (
    <div className="day-tabs" role="group" aria-label={t("dayTabs.label")}>
      <button
        type="button"
        className="day-tab day-tab-all"
        aria-pressed={shownDay === "all"}
        onClick={() => onChoose("all")}
      >
        {t("dayTabs.week")}
      </button>
      {week.days.map((day, dayIndex) => {
        const hasSession = day.exercises.length > 0;
        const isDone = hasSession && day.done;
        const status = t(
          isDone
            ? "dayTabs.done"
            : hasSession
              ? "dayTabs.toDo"
              : "dayTabs.rest",
        );
        return (
          <button
            key={dayIndex}
            type="button"
            className={
              "day-tab" +
              (isDone ? " is-done" : hasSession ? " has-session" : " is-rest")
            }
            aria-pressed={shownDay === dayIndex}
            aria-label={days[dayIndex] + ", " + status}
            onClick={() => onChoose(dayIndex)}
          >
            <span className="day-tab-name">{daysShort[dayIndex]}</span>
            <span className="day-tab-mark" aria-hidden="true">
              {isDone ? "✓" : hasSession ? "•" : ""}
            </span>
          </button>
        );
      })}
    </div>
  );
}
