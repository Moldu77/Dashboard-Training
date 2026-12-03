/* Petits outils de calcul et d'affichage */

import { DISCIPLINES } from "../config.js";

// Transforme une saisie en nombre (une case vide donne 0)
export function toNumber(value) {
  const number = parseFloat(value);
  return isNaN(number) ? 0 : number;
}

// 1 session, 2 sessions
export function plural(count, word) {
  return count + " " + word + (count === 1 ? "" : "s");
}

// "Séries " -> "series" : minuscules, sans accents, sans espaces autour
export function normalize(text) {
  return String(text)
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

// Pourcentage entier entre 0 et 100
export function toPercent(value, goal) {
  if (!goal) return 0;
  return Math.max(0, Math.min(100, Math.round((value / goal) * 100)));
}

// Rang façon jeu vidéo selon le pourcentage
export function getRank(percent) {
  if (percent >= 90) return "S";
  if (percent >= 75) return "A";
  if (percent >= 60) return "B";
  if (percent >= 40) return "C";
  if (percent >= 20) return "D";
  return "E";
}

export function getDiscipline(profile) {
  return DISCIPLINES[profile.discipline] || DISCIPLINES.streetlifting;
}

// Objectif d'un mouvement : celui du profil, sinon celui par défaut
export function getGoal(profile, movement) {
  const customGoal = Number(profile.goals[movement.id]);
  return customGoal > 0 ? customGoal : movement.goal;
}

// "+10 kg" pour un mouvement lesté, "160 kg" sinon
export function formatRecord(movement, value) {
  if (value === "" || value === undefined || value === null) {
    return "—";
  }
  const sign = movement.weighted && Number(value) >= 0 ? "+" : "";
  return sign + value + " kg";
}

// [1, 2, 3, 5] -> "1–3, 5" : plus lisible dans les messages
export function formatWeekList(numbers) {
  const parts = [];
  let start = numbers[0];
  for (let i = 1; i <= numbers.length; i++) {
    if (numbers[i] !== numbers[i - 1] + 1) {
      const end = numbers[i - 1];
      parts.push(start === end ? String(start) : start + "–" + end);
      start = numbers[i];
    }
  }
  return parts.join(", ");
}
