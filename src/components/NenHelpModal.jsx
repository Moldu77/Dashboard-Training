import Modal from "./Modal.jsx";

// Modale « How is the Nen calculated? » : explique le calcul du type d'aura,
// des 4 principes et du niveau d'aura (ouverte depuis le bas des stats)
export default function NenHelpModal({ open, onClose }) {
  return (
    <Modal open={open} onClose={onClose} titleId="nen-help-title" title="How is the Nen calculated?">
      <div className="nen-help">
        <h3>Aura type</h3>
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

        <h3>The four principles</h3>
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
        </ul>

        <h3>Aura level and rank</h3>
        <p>
          The aura level is the average of the four principles. It gives your rank: S from
          90&nbsp;%, A from 75&nbsp;%, B from 60&nbsp;%, C from 40&nbsp;%, D from 20&nbsp;%, E below.
        </p>
      </div>
    </Modal>
  );
}
