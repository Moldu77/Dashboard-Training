/* Données du profil et du planning : valeurs par défaut et calculs */

import { DAYS } from "../config.js";
import { toNumber } from "./format.js";

// Profil de démonstration (fictif), utilisé au tout premier chargement.
// Toute personne qui ouvre le lien le voit : aucune vraie donnée personnelle ici.
export function createDefaultProfile() {
  return {
    lastname: "Hunter",
    firstname: "Gon",
    age: 22,
    height: 175,
    weight: 75,
    discipline: "streetlifting",
    photo: "",
    records: { muscleUp: 15, pullUp: 40, dip: 70, squat: 150 },
    goals: {}, // vide = on utilise les objectifs par défaut de DISCIPLINES
    sessionsGoal: 5, // objectif de séances par semaine (Ten)
    distanceGoal: 30, // objectif de course par semaine en km (Émission)
  };
}

export function createEmptyWeek() {
  return { days: DAYS.map(() => ({ title: "", exercises: [] })) };
}

export function createEmptyExercise() {
  return { name: "", sets: "", reps: "", load: "", rpe: "", comment: "" };
}

// Planning de démonstration : une semaine d'exemple
export function createDefaultPlanning() {
  const week = createEmptyWeek();
  week.days[0] = {
    title: "Pull day",
    exercises: [
      { name: "Weighted pull-up", sets: 4, reps: 5, load: 35, rpe: 8, comment: "Full ROM" },
      { name: "Muscle-up", sets: 5, reps: 2, load: 5, rpe: 7, comment: "" },
      { name: "Barbell row", sets: 3, reps: 10, load: 70, rpe: 7.5, comment: "" },
    ],
  };
  week.days[2] = {
    title: "Push day",
    exercises: [
      { name: "Weighted dip", sets: 4, reps: 5, load: 60, rpe: 8, comment: "" },
      { name: "Overhead press", sets: 3, reps: 8, load: 45, rpe: 8.5, comment: "" },
    ],
  };
  week.days[4] = {
    title: "Legs",
    exercises: [
      { name: "Back squat", sets: 5, reps: 5, load: 130, rpe: 8, comment: "Belt on top sets" },
      { name: "Romanian deadlift", sets: 3, reps: 8, load: 100, rpe: 7, comment: "" },
    ],
  };
  return { currentWeek: 0, weeks: [week] };
}

// Sécurité : si les données sauvegardées sont incomplètes, on les répare
export function repairProfile(profile) {
  return { ...createDefaultProfile(), ...profile, records: profile.records || {}, goals: profile.goals || {} };
}

export function repairPlanning(planning) {
  if (!planning || !Array.isArray(planning.weeks) || planning.weeks.length === 0) {
    return createDefaultPlanning();
  }
  const currentWeek =
    planning.currentWeek >= 0 && planning.currentWeek < planning.weeks.length
      ? planning.currentWeek
      : 0;
  return { ...planning, currentWeek };
}

// Nombre de répétitions d'une case « Reps » :
// "8-10" -> 8 (bas de la fourchette), "5 km" ou "30-45 s" -> 0 (distance ou durée)
export function countReps(value) {
  const text = String(value).toLowerCase();
  if (/\d\s*(km|m|min|s|sec|h)\b/.test(text)) {
    return 0;
  }
  return toNumber(text);
}

// Résumé chiffré d'une semaine
export function getWeekTotals(week) {
  let sessions = 0;
  let sets = 0;
  let reps = 0;
  let tonnage = 0;

  week.days.forEach((day) => {
    if (day.exercises.length > 0) {
      sessions++;
    }
    day.exercises.forEach((exercise) => {
      const exerciseSets = toNumber(exercise.sets);
      const exerciseReps = exerciseSets * countReps(exercise.reps);
      sets += exerciseSets;
      reps += exerciseReps;
      tonnage += exerciseReps * toNumber(exercise.load);
    });
  });

  return { sessions, sets, reps, tonnage };
}

// Jours d'entraînement (avec au moins un exercice) déjà cochés « terminés »
export function countDoneDays(week) {
  return week.days.filter((day) => day.done && day.exercises.length > 0).length;
}

// Jour à afficher en priorité sur téléphone : la prochaine séance pas encore faite,
// en partant d'aujourd'hui. S'il n'y en a plus, on affiche aujourd'hui.
export function getFocusDay(week) {
  const today = (new Date().getDay() + 6) % 7; // getDay() : 0 = dimanche -> on veut 0 = lundi
  const todo = week.days
    .map((day, index) => (day.exercises.length > 0 && !day.done ? index : -1))
    .filter((index) => index >= 0);
  if (todo.length === 0) {
    return today;
  }
  return todo.find((index) => index >= today) ?? todo[0];
}

// Copie d'une semaine avec toutes les cases « terminé » décochées
export function resetDoneDays(week) {
  return { ...week, days: week.days.map((day) => ({ ...day, done: false })) };
}

export function weekHasData(week) {
  return week.days.some((day) => day.exercises.length > 0 || day.title);
}

// Remplace des semaines du planning par celles du tableur. Renvoie un NOUVEAU planning
// (en React, on ne modifie jamais l'état directement).
export function mergeWeeks(planning, sheetWeeks) {
  const numbers = Object.keys(sheetWeeks).map(Number);
  const weeks = [...planning.weeks];
  while (weeks.length < Math.max(...numbers)) {
    weeks.push(createEmptyWeek());
  }
  numbers.forEach((number) => {
    const oldWeek = planning.weeks[number - 1];
    // Les jours déjà cochés « terminés » le restent après l'import
    weeks[number - 1] = {
      ...sheetWeeks[number],
      days: sheetWeeks[number].days.map((day, index) =>
        oldWeek?.days[index]?.done ? { ...day, done: true } : day
      ),
    };
  });
  // On affiche la première semaine importée
  return { weeks, currentWeek: Math.min(...numbers) - 1 };
}
