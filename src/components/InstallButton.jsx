import { useEffect, useState } from "react";
import { useTranslation } from "../hooks/useTranslation.js";

// Bouton « Install app » : visible seulement quand le navigateur propose l'installation
// (Chrome / Edge / Android). Sur iPhone, on passe par Partager → Sur l'écran d'accueil.
export default function InstallButton() {
  const { t } = useTranslation();
  const [installEvent, setInstallEvent] = useState(null);

  useEffect(() => {
    function handleBeforeInstall(event) {
      event.preventDefault(); // on garde l'invitation pour notre propre bouton
      setInstallEvent(event);
    }
    function handleInstalled() {
      setInstallEvent(null);
    }
    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  if (!installEvent) {
    return null;
  }

  return (
    <button
      type="button"
      className="btn-secondary btn-install"
      onClick={async () => {
        installEvent.prompt();
        await installEvent.userChoice;
        setInstallEvent(null);
      }}
    >
      {t("install")}
    </button>
  );
}
