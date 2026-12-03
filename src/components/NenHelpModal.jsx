import Modal from "./Modal.jsx";
import { useTranslation } from "../hooks/useTranslation.js";

// Une liste « terme en gras + explication », lue dans le dictionnaire de la langue
function TermList({ items }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.term}>
          <strong>{item.term}</strong>
          {item.text}
        </li>
      ))}
    </ul>
  );
}

// Modale « How is the Nen calculated? » : explique le calcul du type d'aura,
// des 4 principes et du niveau d'aura (ouverte depuis le bas des stats).
// Les textes sont dans src/i18n (clé nenHelp).
export default function NenHelpModal({ open, onClose }) {
  const { t } = useTranslation();
  return (
    <Modal
      open={open}
      onClose={onClose}
      titleId="nen-help-title"
      title={t("nenHelp.title")}
    >
      <div className="nen-help">
        <h3>{t("nenHelp.typeTitle")}</h3>
        <p>{t("nenHelp.typeText")}</p>
        <TermList items={t("nenHelp.types")} />

        <h3>{t("nenHelp.principlesTitle")}</h3>
        <TermList items={t("nenHelp.principles")} />

        <h3>{t("nenHelp.rankTitle")}</h3>
        <p>{t("nenHelp.rankText")}</p>
      </div>
    </Modal>
  );
}
