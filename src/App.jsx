import { useEffect, useMemo, useState } from "react";
import ProfileCard from "./components/ProfileCard.jsx";
import ProfileModal from "./components/ProfileModal.jsx";
import SessionsPanel from "./components/SessionsPanel.jsx";
import GaugesPanel from "./components/GaugesPanel.jsx";
import InstallButton from "./components/InstallButton.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";
import LanguageSwitch from "./components/LanguageSwitch.jsx";
import { STORAGE_KEYS } from "./config.js";
import { useLocalStorage } from "./hooks/useLocalStorage.js";
import { LanguageContext } from "./hooks/useTranslation.js";
import {
  createTranslator,
  detectLanguage,
  DICTIONARIES,
} from "./utils/i18n.js";
import { computeNenStats } from "./utils/nen.js";
import {
  createDefaultPlanning,
  createDefaultProfile,
  repairPlanning,
  repairProfile,
} from "./utils/planning.js";

export default function App() {
  // Les deux données principales, enregistrées automatiquement dans le localStorage
  const [profile, setProfile, profileSaveError] = useLocalStorage(
    STORAGE_KEYS.profile,
    createDefaultProfile,
    repairProfile,
  );
  const [planning, setPlanning] = useLocalStorage(
    STORAGE_KEYS.planning,
    createDefaultPlanning,
    repairPlanning,
  );
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  // Thème clair (papier) ou sombre, mémorisé sur l'appareil
  const [theme, setTheme] = useLocalStorage(
    STORAGE_KEYS.theme,
    () => "light",
    (saved) => (saved === "dark" ? "dark" : "light"),
  );
  // Langue de l'interface : celle du téléphone au départ, puis celle choisie (mémorisée)
  const [language, setLanguage] = useLocalStorage(
    STORAGE_KEYS.language,
    detectLanguage,
    (saved) => (saved in DICTIONARIES ? saved : detectLanguage()),
  );

  // La fonction t n'est recréée que si la langue change
  const translation = useMemo(
    () => ({ language, setLanguage, t: createTranslator(language) }),
    [language, setLanguage],
  );
  const { t } = translation;

  // Le CSS change ses couleurs selon l'attribut data-theme de <html>
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // <html lang="fr"> : bonne prononciation des lecteurs d'écran, bonnes coupures de mots
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  // Les stats Nen ne sont recalculées que si le profil ou la semaine affichée change
  const week = planning.weeks[planning.currentWeek];
  const stats = useMemo(() => computeNenStats(week, profile), [week, profile]);

  function resetAllData() {
    if (window.confirm(t("app.confirmReset"))) {
      setProfile(createDefaultProfile());
      setPlanning(createDefaultPlanning());
    }
  }

  return (
    // Tous les composants à l'intérieur peuvent lire la langue avec useTranslation()
    <LanguageContext.Provider value={translation}>
      <header className="site-header">
        <h1>Dashboard Training</h1>
        <nav aria-label={t("nav.label")}>
          <ul>
            <li>
              <a href="#profile">{t("nav.profile")}</a>
            </li>
            <li>
              <a href="#sessions">{t("nav.sessions")}</a>
            </li>
            <li>
              <a href="#gauges">{t("nav.stats")}</a>
            </li>
          </ul>
        </nav>
        <div className="header-actions">
          <LanguageSwitch />
          <ThemeToggle theme={theme} onChange={setTheme} />
          <InstallButton />
        </div>
      </header>

      <main>
        <ProfileCard
          profile={profile}
          stats={stats}
          onEdit={() => setProfileModalOpen(true)}
        />
        {profileSaveError && (
          <p className="form-error storage-error" role="alert">
            {t("app.storageFull")}
          </p>
        )}

        <div className="dashboard-grid">
          <SessionsPanel planning={planning} setPlanning={setPlanning} />
          <GaugesPanel stats={stats} />
        </div>

        <ProfileModal
          open={profileModalOpen}
          profile={profile}
          onClose={() => setProfileModalOpen(false)}
          onSave={(newProfile) => {
            setProfile(newProfile);
            setProfileModalOpen(false);
          }}
        />
      </main>

      <footer className="site-footer">
        <p>{t("app.footer")}</p>
        <button type="button" className="btn-link" onClick={resetAllData}>
          {t("app.reset")}
        </button>
      </footer>
    </LanguageContext.Provider>
  );
}
