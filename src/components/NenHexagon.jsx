import { useState } from "react";
import { NEN_TYPES } from "../config.js";
import { getAffinity } from "../utils/nen.js";
import { useTranslation } from "../hooks/useTranslation.js";

// Dessin plus large que haut : les noms des types (« Transmutation »…) doivent
// tenir à gauche et à droite sans sortir de la carte
const WIDTH = 370;
const HEIGHT = 250;
const CENTER = { x: 185, y: 122 };
const RADIUS = 82;
const LABEL_DISTANCE = 116; // en % du rayon : les noms juste après la pointe

// L'infobulle (220px max) reste dans la carte : on limite sa position horizontale
const TOOLTIP_MIN = 32; // en % de la largeur
const TOOLTIP_MAX = 68;

// Position d'un point : angle selon le type (le 1er en haut), distance selon le %
function pointAt(index, percent) {
  const angle = (-90 + index * 60) * (Math.PI / 180);
  const distance = (RADIUS * percent) / 100;
  return {
    x: CENTER.x + distance * Math.cos(angle),
    y: CENTER.y + distance * Math.sin(angle),
  };
}

function toPoints(list) {
  return list
    .map((point) => point.x.toFixed(1) + "," + point.y.toFixed(1))
    .join(" ");
}

// Hexagone du Nen : 6 axes, une forme dorée pour tes scores, infobulle au survol
export default function NenHexagon({ scores, typeIndex }) {
  const { t } = useTranslation();
  const [hovered, setHovered] = useState(null); // index du type survolé
  const shape = NEN_TYPES.map((type, index) => pointAt(index, scores[type.id]));
  const typeName = (type) => t("nenTypes." + type.id + ".name");

  const tooltipText = (index) => {
    const type = NEN_TYPES[index];
    return t("stats.tooltip", {
      name: typeName(type),
      alt: t("nenTypes." + type.id + ".alt"),
      score: scores[type.id],
      efficiency: getAffinity(index, typeIndex),
    });
  };

  return (
    <figure className="nen-chart">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-labelledby="nen-hexagon-title"
      >
        <title id="nen-hexagon-title">{t("stats.hexagon")}</title>

        {/* Grille : hexagones à 25, 50, 75 et 100 %, et les 6 axes */}
        {[25, 50, 75, 100].map((level) => (
          <polygon
            key={level}
            className="nen-grid"
            points={toPoints(
              NEN_TYPES.map((type, index) => pointAt(index, level)),
            )}
          />
        ))}
        {NEN_TYPES.map((type, index) => {
          const end = pointAt(index, 100);
          return (
            <line
              key={type.id}
              className="nen-grid"
              x1={CENTER.x}
              y1={CENTER.y}
              x2={end.x}
              y2={end.y}
            />
          );
        })}

        {/* La forme de tes scores */}
        <polygon className="nen-shape" points={toPoints(shape)} />

        {NEN_TYPES.map((type, index) => {
          const point = shape[index];
          const labelPoint = pointAt(index, LABEL_DISTANCE);
          const anchor =
            labelPoint.x < CENTER.x - 5
              ? "end"
              : labelPoint.x > CENTER.x + 5
                ? "start"
                : "middle";
          const isUserType = index === typeIndex;

          return (
            <g key={type.id}>
              <circle className="nen-dot" cx={point.x} cy={point.y} r="4" />
              <text
                className={"nen-label" + (isUserType ? " is-user-type" : "")}
                x={labelPoint.x}
                y={labelPoint.y + (index === 0 ? -4 : index === 3 ? 12 : 4)}
                textAnchor={anchor}
              >
                {(isUserType ? "● " : "") + typeName(type)}
              </text>
              {/* Zone de survol plus grande que le point */}
              <circle
                className="nen-hit"
                cx={point.x}
                cy={point.y}
                r="14"
                onMouseEnter={() => setHovered(index)}
                onMouseLeave={() => setHovered(null)}
              >
                <title>{tooltipText(index)}</title>
              </circle>
            </g>
          );
        })}
      </svg>

      {hovered !== null && (
        <div
          className="nen-tooltip"
          style={{
            left:
              Math.min(
                TOOLTIP_MAX,
                Math.max(TOOLTIP_MIN, (shape[hovered].x / WIDTH) * 100),
              ) + "%",
            top: (shape[hovered].y / HEIGHT) * 100 + "%",
          }}
        >
          {tooltipText(hovered)}
        </div>
      )}
    </figure>
  );
}
