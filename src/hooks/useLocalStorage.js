import { useEffect, useState } from "react";

// Comme useState, mais la valeur est aussi enregistrée dans le localStorage.
// - createDefault : fonction qui crée la valeur de départ si rien n'est enregistré
// - repair : fonction optionnelle qui complète une valeur ancienne ou abîmée
// Renvoie [valeur, setValeur, erreurDeSauvegarde]
export function useLocalStorage(key, createDefault, repair = (value) => value) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? repair(JSON.parse(saved)) : createDefault();
    } catch {
      console.warn("Unreadable data for " + key + ", starting again.");
      return createDefault();
    }
  });
  const [saveError, setSaveError] = useState(false);

  // À chaque changement, on enregistre (le localStorage peut être plein : photo trop lourde…)
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      setSaveError(false);
    } catch (error) {
      console.error("Cannot save " + key, error);
      setSaveError(true);
    }
  }, [key, value]);

  return [value, setValue, saveError];
}
