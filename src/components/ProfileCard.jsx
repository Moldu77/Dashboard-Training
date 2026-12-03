import { formatRecord, getDiscipline } from "../utils/format.js";

// Carte de profil façon « licence de Hunter » : photo, badge, infos et records
export default function ProfileCard({ profile, onEdit }) {
  const discipline = getDiscipline(profile);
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
