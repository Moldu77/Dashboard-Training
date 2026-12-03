import { useState } from "react";
import Gauge from "./Gauge.jsx";
import NenHexagon from "./NenHexagon.jsx";
import NenHelpModal from "./NenHelpModal.jsx";
import { NEN_TYPES } from "../config.js";
import { formatRecord, getRank } from "../utils/format.js";
import { getAffinity } from "../utils/nen.js";
import { useTranslation } from "../hooks/useTranslation.js";

// Bloc « Hunter stats » : type d'aura, 4 principes, jauges des mouvements
export default function GaugesPanel({ stats }) {
  const { t } = useTranslation();
  const userType = NEN_TYPES[stats.typeIndex];
  const { details, principles } = stats;
  const best = details.best;
  // Modale « How is the Nen calculated? » ouverte ou fermée
  const [helpOpen, setHelpOpen] = useState(false);

  return (
    <section
      id="gauges"
      className="panel gauges"
      aria-labelledby="gauges-title"
    >
      <h2 id="gauges-title">{t("stats.title")}</h2>

      <div className="nen-type">
        <p className="nen-type-label">{t("stats.auraType")}</p>
        <p className="nen-type-name">
          {t("nenTypes." + userType.id + ".name")} ·{" "}
          {t("nenTypes." + userType.id + ".alt")}
        </p>
        <p className="nen-type-hint">
          {t("nenTypes." + userType.id + ".divination")}
        </p>
        <p className="nen-aura">
          {t("stats.auraLevel", { n: stats.aura, rank: getRank(stats.aura) })}
        </p>

        <NenHexagon scores={stats.scores} typeIndex={stats.typeIndex} />

        {/* Même données que l'hexagone, en liste (lisible sans le graphique) */}
        <ul className="nen-type-list">
          {NEN_TYPES.map((type, index) => (
            <li
              key={type.id}
              className={index === stats.typeIndex ? "is-user-type" : undefined}
            >
              <span className="nen-list-name">
                {t("nenTypes." + type.id + ".name")}
              </span>
              <span className="nen-list-score">{stats.scores[type.id]}%</span>
              <span className="nen-list-affinity">
                {t("stats.efficiency", {
                  n: getAffinity(index, stats.typeIndex),
                })}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <h3>{t("stats.principles")}</h3>
      <ul className="gauge-list">
        <Gauge
          label="Ten"
          percent={principles.ten}
          detail={
            t("units.session", { n: details.sessions }) +
            " / " +
            details.sessionsGoal
          }
        />
        <Gauge
          label="Zetsu"
          percent={principles.zetsu}
          detail={
            t("units.restDay", { n: details.restDays }) +
            " + " +
            t("units.light", { n: details.lightSessions })
          }
        />
        <Gauge
          label="Ren"
          percent={principles.ren}
          detail={t("stats.renDetail", { n: principles.ren })}
        />
        <Gauge
          label="Hatsu"
          percent={principles.hatsu}
          detail={
            best
              ? t("movements." + best.movement.id) + " · " + best.percent + "%"
              : "—"
          }
        />
      </ul>

      <h3>
        {t("stats.mainLifts")}{" "}
        <span className="gauge-hint">{t("stats.prGoal")}</span>
      </h3>
      <ul className="gauge-list">
        {stats.lifts.map((lift) => (
          <Gauge
            key={lift.movement.id}
            label={t("movements." + lift.movement.id)}
            percent={lift.percent}
            detail={
              formatRecord(lift.movement, lift.record) +
              " / " +
              formatRecord(lift.movement, lift.goal)
            }
          />
        ))}
      </ul>

      {/* Le bouton est le seul moyen d'ouvrir la modale d'explication */}
      <div className="gauge-help">
        <button
          type="button"
          className="btn-secondary"
          aria-haspopup="dialog"
          onClick={() => setHelpOpen(true)}
        >
          {t("stats.help")}
        </button>
      </div>

      <NenHelpModal open={helpOpen} onClose={() => setHelpOpen(false)} />
    </section>
  );
}
