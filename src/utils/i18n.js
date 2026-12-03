/* Traduction de l'interface (anglais / français)
   Les textes sont rangés dans src/i18n/en.js et src/i18n/fr.js, avec les mêmes clés.
   createTranslator(langue) renvoie une fonction t :
     t("sessions.title")                -> "Training sessions" / "Séances d'entraînement"
     t("sessions.deleteWeek", { n: 3 }) -> remplace {n} par 3 dans le texte
     t("units.session", { n: 2 })       -> choisit le singulier ou le pluriel
   Si une clé manque en français, on affiche le texte anglais (jamais une case vide). */

import en from "../i18n/en.js";
import fr from "../i18n/fr.js";

export const DICTIONARIES = { en, fr };

// Va chercher "a.b.c" dans un objet : dictionary.a.b.c (ou undefined)
function lookup(dictionary, key) {
  return key.split(".").reduce((value, part) => value?.[part], dictionary);
}

// Remplace {n}, {week}… par les valeurs données
function fill(text, params) {
  return text.replace(/\{(\w+)\}/g, (match, name) =>
    params[name] === undefined ? match : String(params[name]),
  );
}

export function createTranslator(language) {
  const dictionary = DICTIONARIES[language] || en;
  // Règles du pluriel de chaque langue : en anglais 1 = singulier ;
  // en français 0 et 1 = singulier (« 0 séance », « 1 séance », « 2 séances »)
  const pluralRules = new Intl.PluralRules(language);

  return function t(key, params = {}) {
    let value = lookup(dictionary, key) ?? lookup(en, key);
    if (value === undefined) {
      console.warn("Missing translation: " + key);
      return key;
    }
    // Texte avec singulier / pluriel : { one: "{n} séance", other: "{n} séances" }
    if (
      value &&
      typeof value === "object" &&
      "other" in value &&
      "n" in params
    ) {
      value = value[pluralRules.select(params.n)] ?? value.other;
    }
    // Les listes et objets (ex. l'aide du Nen) sont renvoyés tels quels
    return typeof value === "string" ? fill(value, params) : value;
  };
}

// Langue de départ : celle du téléphone / navigateur si on la connaît, sinon l'anglais
export function detectLanguage() {
  const browserLanguage = (navigator.language || "en")
    .slice(0, 2)
    .toLowerCase();
  return browserLanguage in DICTIONARIES ? browserLanguage : "en";
}
