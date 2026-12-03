import Gauge from "./Gauge.jsx";
import NenHexagon from "./NenHexagon.jsx";
import { NEN_TYPES } from "../config.js";
import { formatRecord, getRank, plural } from "../utils/format.js";
import { getAffinity } from "../utils/nen.js";

// Bloc « Hunter stats » : type d'aura, 4 principes, jauges des mouvements
export default function GaugesPanel({ stats }) {
  const userType = NEN_TYPES[stats.typeIndex];
  const { details, principles } = stats;
  const best = details.best;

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

      <details className="gauge-help">
        <summary>How are the Nen stats calculated?</summary>
        <p>
          Each aura type matches a quality of your training. Your type is the highest one. Like in
          the Nen hexagon, you are 100&nbsp;% efficient in your type, 80&nbsp;% in the two next to
          it, 60&nbsp;% in the two after and 40&nbsp;% in the opposite one. Specialization stays at
          0&nbsp;% unless it is your type.
        </p>
        <ul>
          <li>
            <strong>Enhancement</strong>: average of your main lift gauges (PR&nbsp;÷&nbsp;goal).
          </li>
          <li>
            <strong>Emission</strong>: running distance of the week ÷ your weekly distance goal.
          </li>
          <li>
            <strong>Transmutation</strong>: number of different exercises in the week (40 =
            100&nbsp;%).
          </li>
          <li>
            <strong>Conjuration</strong>: share of exercises fully planned (sets, reps, load and
            RPE).
          </li>
          <li>
            <strong>Manipulation</strong>: share of sets done in the control zone (RPE 6 to 8).
          </li>
          <li>
            <strong>Specialization</strong>: your lowest score among the five others. It becomes
            your type only if all five reach 80&nbsp;%.
          </li>
        </ul>
        <ul>
          <li>
            <strong>Ten</strong> (keep the aura, regularity): sessions of the week ÷ your weekly
            sessions goal.
          </li>
          <li>
            <strong>Zetsu</strong> (cut the aura, recovery): rest days + light sessions (average
            RPE&nbsp;≤&nbsp;6), 2 per week = 100&nbsp;%.
          </li>
          <li>
            <strong>Ren</strong> (release the aura, intensity): heaviest load of the week on each
            main lift ÷ your PR.
          </li>
          <li>
            <strong>Hatsu</strong> (personal ability): your best main lift gauge, your signature
            move.
          </li>
          <li>
            <strong>Aura level</strong>: average of the four principles.
          </li>
        </ul>
      </details>
    </section>
  );
}
