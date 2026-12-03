import { useState } from "react";
import Gauge from "./Gauge.jsx";
import NenHexagon from "./NenHexagon.jsx";
import NenHelpModal from "./NenHelpModal.jsx";
import { NEN_TYPES } from "../config.js";
import { formatRecord, getRank, plural } from "../utils/format.js";
import { getAffinity } from "../utils/nen.js";

// Bloc « Hunter stats » : type d'aura, 4 principes, jauges des mouvements
export default function GaugesPanel({ stats }) {
  const userType = NEN_TYPES[stats.typeIndex];
  const { details, principles } = stats;
  const best = details.best;
  // Modale « How is the Nen calculated? » ouverte ou fermée
  const [helpOpen, setHelpOpen] = useState(false);

  return (
    <section id="gauges" className="panel gauges" aria-labelledby="gauges-title">
      <h2 id="gauges-title">Hunter stats</h2>

      <div className="nen-type">
        <p className="nen-type-label">Aura type</p>
        <p className="nen-type-name">
          {userType.label} · {userType.french}
        </p>
        <p className="nen-type-hint">{userType.divination}</p>
        <p className="nen-aura">
          Aura level {stats.aura} · rank {getRank(stats.aura)}
        </p>

        <NenHexagon scores={stats.scores} typeIndex={stats.typeIndex} />

        {/* Même données que l'hexagone, en liste (lisible sans le graphique) */}
        <ul className="nen-type-list">
          {NEN_TYPES.map((type, index) => (
            <li key={type.id} className={index === stats.typeIndex ? "is-user-type" : undefined}>
              <span className="nen-list-name">{type.label}</span>
              <span className="nen-list-score">{stats.scores[type.id]}%</span>
              <span className="nen-list-affinity">
                eff. {getAffinity(index, stats.typeIndex)}%
              </span>
            </li>
          ))}
        </ul>
      </div>

      <h3>The four principles</h3>
      <ul className="gauge-list">
        <Gauge
          label="Ten"
          percent={principles.ten}
          detail={plural(details.sessions, "session") + " / " + details.sessionsGoal}
        />
        <Gauge
          label="Zetsu"
          percent={principles.zetsu}
          detail={plural(details.restDays, "rest day") + " + " + details.lightSessions + " light"}
        />
        <Gauge label="Ren" percent={principles.ren} detail={principles.ren + "% of your PRs"} />
        <Gauge
          label="Hatsu"
          percent={principles.hatsu}
          detail={best ? best.movement.label + " · " + best.percent + "%" : "—"}
        />
      </ul>

      <h3>
        Main lifts <span className="gauge-hint">(PR / goal)</span>
      </h3>
      <ul className="gauge-list">
        {stats.lifts.map((lift) => (
          <Gauge
            key={lift.movement.id}
            label={lift.movement.label}
            percent={lift.percent}
            detail={formatRecord(lift.movement, lift.record) + " / " + formatRecord(lift.movement, lift.goal)}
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
          How is the Nen calculated?
        </button>
      </div>

      <NenHelpModal open={helpOpen} onClose={() => setHelpOpen(false)} />
    </section>
  );
}
