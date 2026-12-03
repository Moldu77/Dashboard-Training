/* Import d'un programme Google Sheets (lecture seule).
   Deux formats sont reconnus :
   A) un seul tableau avec les colonnes Week, Day, Exercise…
   B) un onglet par semaine (S1, S2…), avec des lignes « Lundi — … » */

import { COLUMN_ALIASES, DAY_ALIASES } from "../config.js";
import { createEmptyWeek } from "./planning.js";
import { normalize } from "./format.js";

// Lit le lien collé. Renvoie :
// - { id, gid } pour un lien Google Sheets (gid = onglet affiché, ou "" si absent)
// - { csv } pour un lien direct vers un fichier .csv
// - null si le lien n'est pas utilisable
export function parseSheetLink(link) {
  const match = link.match(/docs\.google\.com\/spreadsheets\/d\/([a-zA-Z0-9_-]+)/);
  if (match && match[1] !== "e") {
    const gidMatch = link.match(/[#&?]gid=(\d+)/);
    return { id: match[1], gid: gidMatch ? gidMatch[1] : "" };
  }
  if (/^https?:\/\/.+\.csv(\?.*)?$/i.test(link) || /^[\w./-]+\.csv$/i.test(link)) {
    return { csv: link };
  }
  return null;
}

// Adresse de téléchargement d'un onglet en CSV (sans gid = premier onglet)
function sheetCsvUrl(id, gid) {
  return (
    "https://docs.google.com/spreadsheets/d/" + id + "/export?format=csv" +
    (gid ? "&gid=" + gid : "")
  );
}

// Télécharge un texte CSV. Une page HTML à la place = tableur non partagé.
async function fetchCsv(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("http");
  }
  const text = await response.text();
  if (text.trim().startsWith("<")) {
    throw new Error("private");
  }
  return text;
}

// Liste les onglets du tableur : [{ name: "S5", gid: "316196660" }, …]
// (lue dans la page « htmlview » de Google). En cas d'échec : liste vide.
async function fetchTabs(id) {
  try {
    const response = await fetch("https://docs.google.com/spreadsheets/d/" + id + "/htmlview");
    const html = response.ok ? await response.text() : "";
    const regex = /\{name: "((?:[^"\\]|\\.)*)", pageUrl: "[^"]*", gid: "(\d+)"/g;
    return [...html.matchAll(regex)].map((found) => {
      let name = found[1];
      try {
        // Les noms sont écrits comme en JavaScript (\x27, é…)
        name = JSON.parse('"' + name.replace(/\\x/g, "\\u00") + '"');
      } catch {
        // on garde le nom tel quel
      }
      return { name, gid: found[2] };
    });
  } catch {
    return [];
  }
}

// Numéro de semaine d'après le nom d'un onglet : "S5", "Semaine 12", "W3"… sinon 0
function weekNumberFromTabName(name) {
  const match = normalize(name).match(/^(s|w|sem|semaine|week|wk)\s*-?\s*(\d{1,2})$/);
  const number = match ? parseInt(match[2], 10) : 0;
  return number >= 1 && number <= 52 ? number : 0;
}

// Transforme un CSV en texte séparé par des tabulations : collé dans Google Sheets
// (ordinateur ou téléphone), il se range tout seul dans les bonnes colonnes.
export function csvToTabs(text) {
  return parseCsv(text)
    .map((row) => row.join("\t"))
    .join("\n");
}

// Découpe un texte CSV en lignes, chaque ligne étant un tableau de cases.
// Gère les guillemets : "Squat, pause" reste une seule case.
export function parseCsv(text) {
  // Séparateur : la virgule, ou le point-virgule (export CSV d'Excel en français)
  const firstLine = text.split("\n")[0];
  const separator = firstLine.includes(";") && !firstLine.includes(",") ? ";" : ",";
  const rows = [];
  let row = [];
  let cell = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (inQuotes) {
      if (char === '"' && text[i + 1] === '"') {
        cell += '"'; // "" dans une case = un guillemet
        i++;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        cell += char;
      }
    } else if (char === '"') {
      inQuotes = true;
    } else if (char === separator) {
      row.push(cell);
      cell = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && text[i + 1] === "\n") i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }
  if (cell !== "" || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  // On enlève les lignes complètement vides
  return rows.filter((cells) => cells.some((value) => value.trim() !== ""));
}

// Trouve, pour chaque champ (week, day…), le numéro de sa colonne
function findColumns(headerRow) {
  const columns = {};
  headerRow.forEach((header, index) => {
    const key = normalize(header);
    for (const field in COLUMN_ALIASES) {
      if (columns[field] === undefined && COLUMN_ALIASES[field].includes(key)) {
        columns[field] = index;
      }
    }
  });
  return columns;
}

function parseDay(value) {
  const text = normalize(value);
  const number = parseInt(text, 10);
  if (number >= 1 && number <= 7) {
    return number - 1;
  }
  return DAY_ALIASES.findIndex((aliases) => aliases.includes(text));
}

// "7,5" -> 7.5, "+10 kg" -> 10, "" -> ""
function parseSheetNumber(value) {
  const cleaned = String(value).replace(",", ".").replace(/[^0-9.-]/g, "");
  const number = parseFloat(cleaned);
  return isNaN(number) ? "" : number;
}

// "7,5" -> 7.5, "8" -> 8, "8-10" ou "5 km" -> gardé tel quel, "-" -> ""
function parseSheetValue(value) {
  const text = String(value).trim();
  if (text === "" || text === "-") {
    return "";
  }
  if (/^[+-]?\d+([.,]\d+)?$/.test(text)) {
    return parseFloat(text.replace(",", "."));
  }
  return text;
}

// Commentaire = variante / commentaire + repos + charge réellement faite
function buildComment(read) {
  const parts = [];
  if (read("comment")) parts.push(read("comment"));
  if (read("rest") && read("rest") !== "-") parts.push("Rest " + read("rest"));
  if (read("actual")) {
    parts.push(
      "Done " + read("actual") + (read("minReps") ? " (min reps " + read("minReps") + ")" : "")
    );
  }
  return parts.join(" · ");
}

function createExerciseFromSheet(read) {
  return {
    name: read("name"),
    sets: parseSheetNumber(read("sets")),
    reps: parseSheetValue(read("reps")),
    load: parseSheetNumber(read("load")),
    rpe: parseSheetValue(read("rpe")),
    comment: buildComment(read),
  };
}

// Petit outil : lit la case d'un champ dans une ligne
function makeReader(columns, cells) {
  return (field) => (columns[field] === undefined ? "" : (cells[columns[field]] || "").trim());
}

// Format A : un seul tableau. Renvoie { weeks, exercises, ignored } ou { error }.
export function sheetToWeeks(rows) {
  if (rows.length < 2) {
    return { error: "The sheet is empty (it needs a header row and at least one line)." };
  }
  const columns = findColumns(rows[0]);
  const missing = ["week", "day", "name"].filter((field) => columns[field] === undefined);
  if (missing.length > 0) {
    return {
      error:
        "Missing column(s): " +
        missing.join(", ").replace("name", "exercise") +
        ". Check the first row of your sheet.",
    };
  }

  const weeks = {};
  let exercises = 0;
  let ignored = 0;

  // On lit les lignes à partir de la 2e (la 1re contient les titres)
  rows.slice(1).forEach((cells) => {
    const read = makeReader(columns, cells);
    const weekNumber = parseInt(read("week"), 10);
    const dayIndex = parseDay(read("day"));
    if (!(weekNumber >= 1 && weekNumber <= 52) || dayIndex === -1) {
      ignored++;
      return;
    }
    if (!weeks[weekNumber]) {
      weeks[weekNumber] = createEmptyWeek();
    }
    const day = weeks[weekNumber].days[dayIndex];

    // Le nom de séance s'écrit une fois par jour (la 1re valeur trouvée)
    if (read("title") && !day.title) {
      day.title = read("title");
    }
    // Une ligne sans exercice sert seulement à nommer la séance
    if (read("name")) {
      day.exercises.push(createExerciseFromSheet(read));
      exercises++;
    }
  });

  if (Object.keys(weeks).length === 0) {
    return { error: "No valid line found: check the Week and Day columns." };
  }
  return { weeks, exercises, ignored };
}

// Format B : un onglet = une semaine. Dans chaque onglet :
//   Lundi — Upper tirage            <- ligne de jour (+ nom de la séance)
//   Exercice | Series | Repetitions… <- ligne de titres des colonnes
//   Traction lestee | 4 | 6 | 30 kg… <- exercices
export function weekTabToWeek(rows) {
  const week = createEmptyWeek();
  let columns = null;
  let day = null;
  let exercises = 0;

  rows.forEach((cells) => {
    const first = (cells[0] || "").trim();

    // Ligne de jour : commence par un nom de jour, le reste de la ligne (presque) vide
    const dayMatch = normalize(first).match(/^([a-z]+)\s*(?:[—–:-]\s*(.*))?$/);
    const filled = cells.slice(1, -1).filter((value) => value.trim() !== "").length;
    if (dayMatch && parseDay(dayMatch[1]) !== -1 && filled === 0) {
      day = week.days[parseDay(dayMatch[1])];
      const separator = first.search(/[—–:-]/);
      day.title = separator === -1 ? "" : first.slice(separator + 1).trim();
      return;
    }

    // Ligne de titres : « Exercice | Series | … »
    if (COLUMN_ALIASES.name.includes(normalize(first))) {
      // Une case de titre vide garde la colonne connue (ex. « Charge » absente)
      columns = { ...columns, ...findColumns(cells) };
      return;
    }

    if (!day || !columns || !first) {
      return;
    }
    const read = makeReader(columns, cells);
    // Une note sans séries ni répétitions n'est pas un exercice
    if (read("sets") === "" && read("reps") === "") {
      return;
    }
    day.exercises.push(createExerciseFromSheet(read));
    exercises++;
  });

  return { week, exercises };
}

// Lit le programme : { weeks, exercises, ignored } ou { error }.
// 1) Format A sur l'onglet du lien. 2) Sinon, tous les onglets de semaine (format B).
export async function readProgram(link) {
  if (link.csv) {
    return sheetToWeeks(parseCsv(await fetchCsv(link.csv)));
  }

  const flat = sheetToWeeks(parseCsv(await fetchCsv(sheetCsvUrl(link.id, link.gid))));
  if (!flat.error) {
    return flat;
  }

  const tabs = await fetchTabs(link.id);
  const weekTabs = tabs.filter((tab) => weekNumberFromTabName(tab.name) > 0);
  if (weekTabs.length === 0) {
    return {
      error:
        "No program found. Use either columns Week, Day, Exercise… on one tab, " +
        "or one tab per week named S1, S2… (see the README).",
    };
  }

  // On télécharge tous les onglets de semaine en même temps
  const list = await Promise.all(
    weekTabs.map(async (tab) => ({
      number: weekNumberFromTabName(tab.name),
      result: weekTabToWeek(parseCsv(await fetchCsv(sheetCsvUrl(link.id, tab.gid)))),
    }))
  );

  const weeks = {};
  let exercises = 0;
  list.forEach((item) => {
    weeks[item.number] = item.result.week;
    exercises += item.result.exercises;
  });
  if (exercises === 0) {
    return {
      error:
        "Week tabs found, but no exercise was recognized. Each day needs a row like " +
        '"Lundi — Push" followed by a header row "Exercice, Series, Repetitions…".',
    };
  }
  return { weeks, exercises, ignored: 0 };
}
