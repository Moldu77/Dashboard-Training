import { useEffect, useRef } from "react";
import { useTranslation } from "../hooks/useTranslation.js";

// Fenêtre modale accessible, réutilisée pour « Edit profile » et l'import Google Sheets :
// - Échap ou clic sur le fond sombre = fermeture
// - le focus reste piégé dans la fenêtre (Tab / Maj+Tab)
// - à la fermeture, le focus revient sur le bouton qui l'a ouverte
export default function Modal({ open, onClose, titleId, title, children }) {
  const { t } = useTranslation();
  const contentRef = useRef(null);
  // On garde la dernière version de onClose sans relancer l'effet à chaque rendu
  // (sinon le focus repartirait sur le premier champ à chaque frappe)
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (!open) {
      return;
    }
    const previousFocus = document.activeElement;
    document.body.classList.add("modal-open");

    // Focus sur le champ marqué data-autofocus, sinon sur le premier champ
    const firstField =
      contentRef.current.querySelector("[data-autofocus]") ||
      contentRef.current.querySelector("input, select, textarea");
    (firstField || contentRef.current.querySelector("button")).focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab") {
        return;
      }
      const focusables = [
        ...contentRef.current.querySelectorAll(
          "button, input, select, textarea, a[href]",
        ),
      ].filter((element) => !element.disabled && element.offsetParent !== null);
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    // Nettoyage quand la fenêtre se ferme
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("modal-open");
      if (previousFocus && previousFocus.isConnected) {
        previousFocus.focus();
      }
    };
  }, [open]);

  if (!open) {
    return null;
  }

  return (
    <aside
      className="modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal-content" ref={contentRef}>
        <button
          type="button"
          className="modal-close"
          aria-label={t("modal.close")}
          onClick={onClose}
        >
          &times;
        </button>
        <h2 id={titleId}>{title}</h2>
        {children}
      </div>
    </aside>
  );
}
