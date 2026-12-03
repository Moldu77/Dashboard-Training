import { useEffect, useRef, useState } from "react";
import Modal from "./Modal.jsx";
import { STORAGE_KEYS, TEMPLATE_URL } from "../config.js";
import { formatWeekList } from "../utils/format.js";
import { mergeWeeks, weekHasData } from "../utils/planning.js";
import { csvToTabs, parseSheetLink, readProgram } from "../utils/sheets.js";
import { useLocalStorage } from "../hooks/useLocalStorage.js";
import { useTranslation } from "../hooks/useTranslation.js";

const EMPTY_SETTINGS = { url: "", syncOnLoad: false, lastSync: "" };

// Bouton « Import from Google Sheets » + fenêtre pour coller le lien.
// Le tableur est la source du programme : les semaines qu'il contient remplacent
// les mêmes semaines du dashboard. Lecture seule : rien n'est écrit dans le tableur.
export default function SheetsBar({ planning, setPlanning }) {
  const { t } = useTranslation();
  const [settings, setSettings] = useLocalStorage(
    STORAGE_KEYS.sync,
    () => EMPTY_SETTINGS,
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ message: "", type: "" });

  // On garde le planning à jour dans une ref pour l'import automatique
  const planningRef = useRef(planning);
  planningRef.current = planning;

  async function runImport(url, isAutomatic) {
    const link = parseSheetLink(url);
    if (!link) {
      setStatus({ message: t("sheets.notALink"), type: "error" });
      return false;
    }

    setStatus({ message: t("sheets.importing"), type: "" });
    setLoading(true);
    try {
      const result = await readProgram(link);
      if (result.error) {
        // readProgram renvoie un code d'erreur : on affiche le texte traduit
        const columns = (result.missing || []).map((field) =>
          t("sheets.columns." + field),
        );
        setStatus({
          message: t("sheets.errors." + result.error, {
            columns: columns.join(", "),
          }),
          type: "error",
        });
        return false;
      }

      const numbers = Object.keys(result.weeks)
        .map(Number)
        .sort((a, b) => a - b);
      const current = planningRef.current;
      const overwritten = numbers.filter(
        (number) =>
          current.weeks[number - 1] && weekHasData(current.weeks[number - 1]),
      );
      if (
        !isAutomatic &&
        overwritten.length > 0 &&
        !window.confirm(
          t("sheets.confirmReplace", { weeks: formatWeekList(overwritten) }),
        )
      ) {
        setStatus({ message: t("sheets.cancelled"), type: "" });
        return false;
      }

      setPlanning((latest) => mergeWeeks(latest, result.weeks));
      setSettings((latest) => ({
        ...latest,
        url,
        lastSync: new Date().toISOString(),
      }));

      let message = t("sheets.imported", {
        exercises: t("units.exercise", { n: result.exercises }),
        weeks: formatWeekList(numbers),
      });
      if (result.ignored > 0) {
        message += " " + t("sheets.ignored", { n: result.ignored });
      }
      setStatus({ message, type: "success" });
      return true;
    } catch (error) {
      console.error("Google Sheets sync failed", error);
      setStatus({
        message:
          error.message === "http" ||
          error.message === "private" ||
          error instanceof TypeError
            ? t("sheets.cannotRead")
            : t("sheets.failed", { message: error.message }),
        type: "error",
      });
      return false;
    } finally {
      setLoading(false);
    }
  }

  // Import automatique à l'ouverture de l'app (si l'option est cochée).
  // La ref évite un double import en mode développement (React lance les effets deux fois).
  const autoImportDone = useRef(false);
  useEffect(() => {
    if (autoImportDone.current) {
      return;
    }
    autoImportDone.current = true;
    if (settings.url && settings.syncOnLoad) {
      runImport(settings.url, true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- une seule fois, au démarrage
  }, []);

  // Le bouton principal : importe tout de suite si un tableur est déjà enregistré,
  // sinon ouvre la fenêtre pour coller le lien.
  function handleImportClick() {
    if (settings.url) {
      runImport(settings.url, false);
    } else {
      openModal();
    }
  }

  function openModal() {
    setStatus((current) =>
      current.type === "error" ? { message: "", type: "" } : current,
    );
    setModalOpen(true);
  }

  return (
    <>
      <div className="sheets-bar">
        <button
          type="button"
          className={"btn-sheets" + (loading ? " is-loading" : "")}
          disabled={loading}
          onClick={handleImportClick}
        >
          <span className="sheets-icon" aria-hidden="true">
            &#x21BB;
          </span>
          {t("sheets.import")}
        </button>
        {settings.url && (
          <button
            type="button"
            className="btn-link"
            aria-haspopup="dialog"
            onClick={openModal}
          >
            {t("sheets.changeSheet")}
          </button>
        )}
        {status.message && (
          <p
            className={"sync-status is-" + (status.type || "info")}
            role="status"
          >
            {status.message}
          </p>
        )}
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        titleId="sync-modal-title"
        title={t("sheets.import")}
      >
        <SyncForm
          settings={settings}
          loading={loading}
          error={status.type === "error" ? status.message : ""}
          onSubmit={async (url, syncOnLoad) => {
            if (!url) {
              setStatus({
                message: t("sheets.pasteFirst"),
                type: "error",
              });
              return;
            }
            setSettings((latest) => ({ ...latest, url, syncOnLoad }));
            if (await runImport(url, false)) {
              setModalOpen(false);
            }
          }}
          onToggleAuto={(syncOnLoad) =>
            setSettings((latest) => ({ ...latest, syncOnLoad }))
          }
          onForget={() => {
            setSettings(EMPTY_SETTINGS);
            setModalOpen(false);
            setStatus({
              message: t("sheets.forgotten"),
              type: "",
            });
          }}
        />
      </Modal>
    </>
  );
}

// Modèle de programme : à télécharger (fichier .csv) ou à copier.
// Sur téléphone, « Copy » est le plus simple : on colle dans la case A1 d'un nouveau
// Google Sheet, et chaque valeur va dans sa colonne.
function TemplateActions() {
  const { t } = useTranslation();
  const [templateText, setTemplateText] = useState("");
  const [copyStatus, setCopyStatus] = useState("");

  // Le modèle est chargé dès l'ouverture : au clic, la copie doit être immédiate
  // (Safari refuse de copier si on attend un téléchargement après le clic)
  useEffect(() => {
    fetch(TEMPLATE_URL)
      .then((response) => response.text())
      .then((text) => setTemplateText(csvToTabs(text)))
      .catch(() => setTemplateText(""));
  }, []);

  async function copyTemplate() {
    try {
      await navigator.clipboard.writeText(templateText);
      setCopyStatus(t("sheets.copied"));
    } catch {
      setCopyStatus(t("sheets.copyFailed"));
    }
  }

  return (
    <span className="template-actions">
      <span className="template-buttons">
        <a
          className="btn-secondary btn-small"
          href={TEMPLATE_URL}
          download="template-program.csv"
        >
          {t("sheets.download")}
        </a>
        <button
          type="button"
          className="btn-secondary btn-small"
          disabled={!templateText}
          onClick={copyTemplate}
        >
          {t("sheets.copy")}
        </button>
      </span>
      <span className="template-status" role="status">
        {copyStatus}
      </span>
    </span>
  );
}

function SyncForm({
  settings,
  loading,
  error,
  onSubmit,
  onToggleAuto,
  onForget,
}) {
  const { t, language } = useTranslation();
  const [url, setUrl] = useState(settings.url);

  return (
    <form
      className="sync-form"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit(url.trim(), settings.syncOnLoad);
      }}
    >
      <ol className="sync-steps">
        <li>
          {t("sheets.step1")} <strong>{t("sheets.step1Columns")}</strong>
          {t("sheets.step1Or")} <strong>{t("sheets.step1Tabs")}</strong>
          <TemplateActions />
        </li>
        <li>
          {t("sheets.step2")} <strong>{t("sheets.share")}</strong> &rarr;{" "}
          <strong>{t("sheets.anyone")}</strong> &rarr; {t("sheets.viewer")}
        </li>
        <li>{t("sheets.step3")}</li>
      </ol>

      <label htmlFor="sync-url">{t("sheets.linkLabel")}</label>
      <input
        type="url"
        id="sync-url"
        required
        placeholder="https://docs.google.com/spreadsheets/d/…/edit#gid=0"
        value={url}
        onChange={(event) => setUrl(event.target.value)}
      />

      <label className="sync-check">
        <input
          type="checkbox"
          checked={settings.syncOnLoad}
          onChange={(event) => onToggleAuto(event.target.checked)}
        />
        {t("sheets.auto")}
      </label>

      <p className="form-error" role="alert">
        {error}
      </p>

      <button type="submit" disabled={loading}>
        {t(loading ? "sheets.submitting" : "sheets.submit")}
      </button>
      {settings.url && (
        <button type="button" className="btn-link" onClick={onForget}>
          {t("sheets.forget")}
        </button>
      )}
      {settings.lastSync && (
        <p className="sync-last">
          {t("sheets.lastImport", {
            date: new Date(settings.lastSync).toLocaleString(language),
          })}
        </p>
      )}
    </form>
  );
}
