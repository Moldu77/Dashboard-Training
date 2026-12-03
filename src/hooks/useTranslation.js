import { createContext, useContext } from "react";
import { createTranslator } from "../utils/i18n.js";

// Contexte React : App le remplit avec la langue choisie, et chaque composant
// le lit avec useTranslation(), sans faire passer t de props en props.
export const LanguageContext = createContext({
  language: "en",
  setLanguage: () => {},
  t: createTranslator("en"),
});

// const { t, language, setLanguage } = useTranslation();
export function useTranslation() {
  return useContext(LanguageContext);
}
