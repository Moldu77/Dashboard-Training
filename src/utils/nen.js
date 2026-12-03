/* Stats inspirées du Nen de Hunter x Hunter
   - 6 types d'aura placés sur un hexagone. Chaque type correspond à une
     qualité de l'entraînement. Ton type = ton meilleur score.
   - Efficacité selon la place sur l'hexagone : 100 % dans ton type,
     80 % pour les deux voisins, 60 % pour les deux suivants, 40 % pour l'opposé.
   - Les 4 principes : Ten, Zetsu, Ren, Hatsu.
   - Les jauges des mouvements (PR ÷ objectif) ne changent pas.
   Les stats sont calculées sur une semaine (celle affichée). */

import {
  MOVEMENT_EXCLUSIONS,
  MOVEMENT_KEYWORDS,
  NEN_TYPES,
} from "../config.js";
import {
  getDiscipline,
  getGoal,
  normalize,
  toNumber,
  toPercent,
} from "./format.js";

const SPECIALIZATION = 3; // place de la Spécialisation dans NEN_TYPES

// Efficacité d'un type selon sa distance avec ton type sur l'hexagone
export function getAffinity(typeIndex, userTypeIndex) {
  if (typeIndex === SPECIALIZATION && userTypeIndex !== SPECIALIZATION) {
    return 0; // la Spécialisation est réservée aux spécialistes
  }
  const gap = Math.abs(typeIndex - userTypeIndex);
  const distance = Math.min(gap, 6 - gap); // 0, 1, 2 ou 3 cases d'écart
  return [100, 80, 60, 40][distance];
}

// "6-7" -> 6.5, "8" -> 8, "" -> null
export function readRpe(value) {
  const numbers = String(value)
    .replace(",", ".")
    .match(/\d+(\.\d+)?/g);
  if (!numbers) {
    return null;
  }
  const sum = numbers.reduce((total, number) => total + parseFloat(number), 0);
  return sum / numbers.length;
}

// Distance en km d'une case « Reps » : "5 km" -> 5, "400 m" -> 0.4, "8-10" -> 0
export function readDistance(value) {
  const text = String(value).toLowerCase().replace(",", ".");
  const km = text.match(/(\d+(\.\d+)?)\s*km\b/);
  if (km) {
    return parseFloat(km[1]);
  }
  const meters = text.match(/(\d+(\.\d+)?)\s*m\b/);
  return meters ? parseFloat(meters[1]) / 1000 : 0;
}

// Le mouvement principal correspondant à un nom d'exercice (ou "")
export function findMovement(exerciseName) {
  const name = normalize(exerciseName);
  if (MOVEMENT_EXCLUSIONS.some((word) => name.includes(word))) {
    return "";
  }
  for (const id in MOVEMENT_KEYWORDS) {
    if (MOVEMENT_KEYWORDS[id].some((word) => name.includes(word))) {
      return id;
    }
  }
  return "";
}

// Calcule toutes les stats Nen d'une semaine
export function computeNenStats(week, profile) {
  const discipline = getDiscipline(profile);

  // Jauges des mouvements (PR ÷ objectif) : la base qui ne change pas
  const lifts = discipline.movements.map((movement) => {
    const record = toNumber(profile.records[movement.id]);
    const goal = getGoal(profile, movement);
    return { movement, record, goal, percent: toPercent(record, goal) };
  });

  // On parcourt la semaine une seule fois pour tout compter
  let sessions = 0;
  let restDays = 0;
  let lightSessions = 0;
  let distance = 0;
  let exercises = 0;
  let planned = 0;
  let setsWithRpe = 0;
  let controlledSets = 0;
  const names = new Set();
  const heaviest = {}; // charge la plus lourde de la semaine par mouvement

  week.days.forEach((day) => {
    if (day.exercises.length === 0) {
      restDays++;
      return;
    }
    sessions++;
    let rpeSum = 0;
    let rpeCount = 0;

    day.exercises.forEach((exercise) => {
      const sets = toNumber(exercise.sets) || 1;
      const rpe = readRpe(exercise.rpe);
      const hasLoad = exercise.load !== "" && exercise.load !== null;
      exercises++;
      names.add(normalize(String(exercise.name).replace("★", "")));
      distance += sets * readDistance(exercise.reps);

      if (
        exercise.sets !== "" &&
        exercise.reps !== "" &&
        hasLoad &&
        rpe !== null
      ) {
        planned++;
      }
      if (rpe !== null) {
        rpeSum += rpe;
        rpeCount++;
        setsWithRpe += sets;
        if (rpe >= 6 && rpe <= 8) {
          controlledSets += sets;
        }
      }

      const movementId = findMovement(exercise.name);
      if (movementId && hasLoad) {
        heaviest[movementId] = Math.max(
          heaviest[movementId] || 0,
          toNumber(exercise.load),
        );
      }
    });

    if (rpeCount > 0 && rpeSum / rpeCount <= 6) {
      lightSessions++;
    }
  });

  // --- Les 6 types d'aura (scores sur 100)
  const liftSum = lifts.reduce((total, lift) => total + lift.percent, 0);
  const distanceGoal = toNumber(profile.distanceGoal) || 30;
  const scores = {
    enhancement: lifts.length ? Math.round(liftSum / lifts.length) : 0,
    transmutation: toPercent(names.size, 40),
    conjuration: toPercent(planned, exercises),
    manipulation: toPercent(controlledSets, setsWithRpe),
    emission: toPercent(distance, distanceGoal),
  };
  scores.specialization = Math.min(...Object.values(scores));

  // Ton type : Spécialisation si les 5 autres sont à 80 % ou plus,
  // sinon le meilleur score (en cas d'égalité, l'ordre de l'hexagone décide)
  let typeIndex = 0;
  if (scores.specialization >= 80) {
    typeIndex = SPECIALIZATION;
  } else {
    NEN_TYPES.forEach((type, index) => {
      if (
        index !== SPECIALIZATION &&
        scores[type.id] > scores[NEN_TYPES[typeIndex].id]
      ) {
        typeIndex = index;
      }
    });
  }

  // --- Les 4 principes
  const sessionsGoal = toNumber(profile.sessionsGoal) || 5;

  // Ren : charge la plus lourde de la semaine ÷ PR, pour chaque mouvement avec un PR
  const withRecord = lifts.filter((lift) => lift.record > 0);
  const renSum = withRecord.reduce(
    (total, lift) =>
      total + toPercent(heaviest[lift.movement.id] || 0, lift.record),
    0,
  );

  // Hatsu : ton meilleur mouvement (ta technique signature)
  const best = lifts.reduce(
    (top, lift) => (lift.percent > top.percent ? lift : top),
    lifts[0],
  );

  const principles = {
    ten: toPercent(sessions, sessionsGoal),
    zetsu: toPercent(restDays + lightSessions, 2),
    ren: withRecord.length ? Math.round(renSum / withRecord.length) : 0,
    hatsu: best ? best.percent : 0,
  };
  const aura = Math.round(
    (principles.ten + principles.zetsu + principles.ren + principles.hatsu) / 4,
  );

  return {
    lifts,
    scores,
    typeIndex,
    principles,
    aura,
    details: {
      sessions,
      sessionsGoal,
      restDays,
      lightSessions,
      distance,
      distanceGoal,
      heaviest,
      best,
    },
  };
}
