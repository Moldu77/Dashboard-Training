import { getRank } from "../utils/format.js";
import { useTranslation } from "../hooks/useTranslation.js";

// Une jauge : nom, détail, rang (E à S) et barre de progression accessible
export default function Gauge({ label, percent, detail }) {
  const { t } = useTranslation();
  const rank = getRank(percent);
  return (
    <li className={"gauge rank-" + rank}>
      <div className="gauge-top">
        <span className="gauge-label">{label}</span>
        <span className="gauge-value">{detail}</span>
        <span className="gauge-rank" aria-hidden="true">
          {rank}
        </span>
      </div>
      <div
        className="gauge-bar"
        role="progressbar"
        aria-label={label}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow={percent}
        aria-valuetext={t("stats.gaugeValue", { n: percent, rank })}
      >
        <div className="gauge-fill" style={{ width: percent + "%" }} />
      </div>
    </li>
  );
}
