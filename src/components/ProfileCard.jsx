import { formatRecord, getDiscipline, getRank } from "../utils/format.js";
import { useTranslation } from "../hooks/useTranslation.js";

// Carte de profil façon « licence de Hunter » : photo, badge, rang, infos et records
export default function ProfileCard({ profile, stats, onEdit }) {
  const { t } = useTranslation();
  const discipline = getDiscipline(profile);
  // Rang calculé à partir du niveau d'aura (moyenne des 4 principes du Nen)
  const rank = getRank(stats.aura);
  const fullName = (profile.firstname + " " + profile.lastname).trim();

  const infos = [
    ["lastName", profile.lastname],
    ["firstName", profile.firstname],
    ["age", profile.age ? t("units.years", { n: Number(profile.age) }) : ""],
    ["height", profile.height ? profile.height + " cm" : ""],
    ["weight", profile.weight ? profile.weight + " kg" : ""],
    ["discipline", discipline.label],
  ];

  return (
    <article
      id="profile"
      className={"card-presentation" + (profile.photo ? " has-photo" : "")}
      aria-labelledby="card-title"
    >
      <h2 id="card-title" className="visually-hidden">
        {t("profileCard.title")}
      </h2>

      {/* Colonne de gauche : photo + rang du Hunter juste en dessous */}
      <div className="card-side">
        <div className="card-photo">
          {profile.photo && (
            <img
              src={profile.photo}
              alt={
                fullName
                  ? t("profileCard.photoOf", { name: fullName })
                  : t("profileCard.photo")
              }
              className="personal-picture"
            />
          )}
          <span className="card-photo-placeholder" aria-hidden="true">
            ?
          </span>
          <img
            className="card-badge"
            src={discipline.badge}
            alt={t("profileCard.badge", { name: discipline.label })}
          />
        </div>

        {/* Rang de E à S, le même que celui du niveau d'aura dans les stats */}
        <p className={"card-rank rank-" + rank}>
          <span className="card-rank-label">{t("profileCard.rank")}</span>
          <span className="card-rank-letter">{rank}</span>
          <span className="card-rank-aura">
            {t("profileCard.auraLevel", { n: stats.aura })}
          </span>
        </p>
      </div>

      <dl className="card-infos">
        {infos.map(([key, value]) => (
          <div key={key}>
            <dt>{t("profileCard." + key)}</dt>
            <dd>{value || "—"}</dd>
          </div>
        ))}
      </dl>

      <h3>{t("profileCard.records")}</h3>
      <dl className="card-pr">
        {discipline.movements.map((movement) => (
          <div key={movement.id}>
            <dt>{t("movements." + movement.id)}</dt>
            <dd>{formatRecord(movement, profile.records[movement.id])}</dd>
          </div>
        ))}
      </dl>

      <button
        type="button"
        className="btn-edit-profile"
        aria-haspopup="dialog"
        onClick={onEdit}
      >
        {t("profileCard.edit")}
      </button>
    </article>
  );
}
