import { formatRecord, getDiscipline, getRank } from "../utils/format.js";

// Carte de profil façon « licence de Hunter » : photo, badge, rang, infos et records
export default function ProfileCard({ profile, stats, onEdit }) {
  const discipline = getDiscipline(profile);
  // Rang calculé à partir du niveau d'aura (moyenne des 4 principes du Nen)
  const rank = getRank(stats.aura);
  const fullName = (profile.firstname + " " + profile.lastname).trim();

  const infos = [
    ["Last name", profile.lastname],
    ["First name", profile.firstname],
    ["Age", profile.age ? profile.age + " years" : ""],
    ["Height", profile.height ? profile.height + " cm" : ""],
    ["Weight", profile.weight ? profile.weight + " kg" : ""],
    ["Discipline", discipline.label],
  ];

  return (
    <article
      id="profile"
      className={"card-presentation" + (profile.photo ? " has-photo" : "")}
      aria-labelledby="card-title"
    >
      <h2 id="card-title" className="visually-hidden">
        Hunter profile
      </h2>

      {/* Colonne de gauche : photo + rang du Hunter juste en dessous */}
      <div className="card-side">
        <div className="card-photo">
          {profile.photo && (
            <img
              src={profile.photo}
              alt={fullName ? "Profile photo of " + fullName : "Profile photo"}
              className="personal-picture"
            />
          )}
          <span className="card-photo-placeholder" aria-hidden="true">
            ?
          </span>
          <img
            className="card-badge"
            src={discipline.badge}
            alt={"Discipline: " + discipline.label}
          />
        </div>

        {/* Rang de E à S, le même que celui du niveau d'aura dans les stats */}
        <p className={"card-rank rank-" + rank}>
          <span className="card-rank-label">Hunter rank</span>
          <span className="card-rank-letter">{rank}</span>
          <span className="card-rank-aura">Aura level {stats.aura}</span>
        </p>
      </div>

      <dl className="card-infos">
        {infos.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value || "—"}</dd>
          </div>
        ))}
      </dl>

      <h3>Personal records</h3>
      <dl className="card-pr">
        {discipline.movements.map((movement) => (
          <div key={movement.id}>
            <dt>{movement.label}</dt>
            <dd>{formatRecord(movement, profile.records[movement.id])}</dd>
          </div>
        ))}
      </dl>

      <button type="button" className="btn-edit-profile" aria-haspopup="dialog" onClick={onEdit}>
        Edit profile
      </button>
    </article>
  );
}
