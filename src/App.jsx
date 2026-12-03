import { useEffect, useMemo, useState } from "react";
import ProfileCard from "./components/ProfileCard.jsx";
import ProfileModal from "./components/ProfileModal.jsx";
import SessionsPanel from "./components/SessionsPanel.jsx";
import GaugesPanel from "./components/GaugesPanel.jsx";
import InstallButton from "./components/InstallButton.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";
import { STORAGE_KEYS } from "./config.js";
import { useLocalStorage } from "./hooks/useLocalStorage.js";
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
    repairProfile
  );
  const [planning, setPlanning] = useLocalStorage(
    STORAGE_KEYS.planning,
    createDefaultPlanning,
    repairPlanning
  );
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  // Thème clair (papier) ou sombre, mémorisé sur l'appareil
  const [theme, setTheme] = useLocalStorage(
    STORAGE_KEYS.theme,
    () => "light",
    (saved) => (saved === "dark" ? "dark" : "light")
  );

  // Le CSS change ses couleurs selon l'attribut data-theme de <html>
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // Les stats Nen ne sont recalculées que si le profil ou la semaine affichée change
  const week = planning.weeks[planning.currentWeek];
  const stats = useMemo(() => computeNenStats(week, profile), [week, profile]);

  function resetAllData() {
    if (window.confirm("Delete your profile and all your sessions from this browser?")) {
      setProfile(createDefaultProfile());
      setPlanning(createDefaultPlanning());
    }
  }

  return (
    <>
      <header className="site-header">
        <h1>Dashboard Training</h1>
        <nav aria-label="Main navigation">
          <ul>
            <li>
              <a href="#profile">Profile</a>
            </li>
            <li>
              <a href="#sessions">Sessions</a>
            </li>
            <li>
              <a href="#gauges">Stats</a>
            </li>
          </ul>
        </nav>
        <div className="header-actions">
          <ThemeToggle theme={theme} onChange={setTheme} />
          <InstallButton />
        </div>
      </header>

      <main>
        <ProfileCard profile={profile} stats={stats} onEdit={() => setProfileModalOpen(true)} />
        {profileSaveError && (
          <p className="form-error storage-error" role="alert">
            Storage is full: your profile could not be saved. Try a smaller picture.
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
        <p>Dashboard Training · V2 (React) · Data saved on this device (localStorage)</p>
        <button type="button" className="btn-link" onClick={resetAllData}>
          Reset all data
        </button>
      </footer>
    </>
  );
}
