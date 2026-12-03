import { LANGUAGES } from "../config.js";
import { useTranslation } from "../hooks/useTranslation.js";

// Choix de la langue (dans l'en-tête) : deux boutons EN / FR.
// aria-pressed indique la langue active ; chaque bouton est lu dans sa propre langue.
export default function LanguageSwitch() {
  const { t, language, setLanguage } = useTranslation();
  return (
    <div
      className="language-switch"
      role="group"
      aria-label={t("language.label")}
    >
      {LANGUAGES.map((item) => (
        <button
          key={item.id}
          type="button"
          lang={item.id}
          aria-label={item.name}
          aria-pressed={language === item.id}
          onClick={() => setLanguage(item.id)}
        >
          {item.short}
        </button>
      ))}
    </div>
  );
}
