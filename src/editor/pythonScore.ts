import { DURATION_IN_BEATS, INITIAL_SCORE, isScoreDocument } from "./model";
import type { NoteDuration, ScoreDocument, ScoreElement } from "./model";

const PYTHON_TO_DURATION: Record<
  string,
  { duration: NoteDuration; rest: boolean }
> = {
  ronde: { duration: "whole", rest: false },
  pause_ronde: { duration: "whole", rest: true },
  blanche: { duration: "half", rest: false },
  pause_blanche: { duration: "half", rest: true },
  noire: { duration: "quarter", rest: false },
  pause_noire: { duration: "quarter", rest: true },
  croche: { duration: "eighth", rest: false },
  pause_croche: { duration: "eighth", rest: true },
  doubleCroche: { duration: "sixteenth", rest: false },
  quatrupleCroche: { duration: "thirtySecond", rest: false },
  sextupleCroche: { duration: "sixtyFourth", rest: false },
  septupleCroche: { duration: "oneTwentyEighth", rest: false },
};

const DURATION_TO_PYTHON: Record<NoteDuration, string> = {
  whole: "ronde",
  half: "blanche",
  quarter: "noire",
  eighth: "croche",
  sixteenth: "doubleCroche",
  thirtySecond: "quatrupleCroche",
  sixtyFourth: "sextupleCroche",
  oneTwentyEighth: "septupleCroche",
};

function pythonType(duration: NoteDuration, rest: boolean) {
  if (!rest) return DURATION_TO_PYTHON[duration];
  const rests: Partial<Record<NoteDuration, string>> = {
    whole: "pause_ronde",
    half: "pause_blanche",
    quarter: "pause_noire",
    eighth: "pause_croche",
  };
  const type = rests[duration];
  if (!type) {
    throw new Error(
      `Le format PyQt5 ne prend pas en charge les silences de durée ${duration}.`,
    );
  }
  return type;
}

type JsonRecord = Record<string, unknown>;

function record(value: unknown): JsonRecord | null {
  return typeof value === "object" && value !== null
    ? (value as JsonRecord)
    : null;
}

function position(value: unknown) {
  const candidate = record(value);
  if (
    !candidate ||
    typeof candidate.x !== "number" ||
    !Number.isFinite(candidate.x) ||
    typeof candidate.y !== "number" ||
    !Number.isFinite(candidate.y)
  ) {
    throw new Error("Une position Python doit contenir des coordonnées valides.");
  }
  return { x: candidate.x, y: candidate.y };
}

export function serializePythonScore(score: ScoreDocument) {
  const beatsPerMeasure =
    (score.timeNumerator * 4) / score.timeDenominator;
  const measures = Array.from({ length: score.measureCount }, (_, measure) => {
    const measureX = 50 + measure * 200;
    const inset = measure === 0 ? 50 : 12;
    const notes = score.elements
      .filter((element) => element.measure === measure)
      .map((element) => {
        const duration = DURATION_IN_BEATS[element.duration];
        const x =
          measureX +
          inset +
          Math.round(
            ((element.beat + duration / 2) / beatsPerMeasure) * (200 - inset),
          );
        return {
          position: { x, y: 90 - element.step * 5 },
          type: pythonType(element.duration, element.rest),
        };
      });

    return {
      position: { x: measureX, y: 50 },
      notes,
      symbols: [],
      time_signature: [score.timeNumerator, score.timeDenominator],
      key_signature: score.accidentals,
      clef: score.clef === "bass" ? "fa" : score.clef === "alto" ? "ut" : "sol",
    };
  });

  return JSON.stringify(
    {
      title: score.title,
      tempo: score.tempo,
      clef: score.clef === "bass" ? "fa" : score.clef === "alto" ? "ut" : "sol",
      accidentals: score.accidentals,
      measures,
      notes: measures.flatMap((measure) => measure.notes),
      time_signature: [score.timeNumerator, score.timeDenominator],
      symbols: score.symbols.map((symbol) => ({
        text: symbol.text,
        position: { x: symbol.x, y: symbol.y },
      })),
    },
    null,
    2,
  );
}

export function parsePythonScore(value: unknown): ScoreDocument | null {
  const data = record(value);
  if (!data || !Array.isArray(data.measures)) return null;
  const measures = data.measures;
  const signature = data.time_signature ?? [4, 4];
  if (
    !Array.isArray(signature) ||
    signature.length !== 2 ||
    !Number.isInteger(signature[0]) ||
    !Number.isInteger(signature[1]) ||
    Number(signature[0]) < 1 ||
    Number(signature[0]) > 12 ||
    ![2, 4, 8].includes(Number(signature[1])) ||
    measures.length < 1 ||
    measures.length > 32
  ) {
    throw new Error("La signature temporelle Python ou le nombre de mesures est invalide.");
  }

  const timeNumerator = Number(signature[0]);
  const timeDenominator = Number(signature[1]);
  const beatsPerMeasure = (timeNumerator * 4) / timeDenominator;
  const accidentalList = Array.isArray(data.accidentals)
    ? data.accidentals
    : [];
  if (
    accidentalList.length > 7 ||
    accidentalList.some((item) => !["#", "b", "♯", "♭"].includes(String(item)))
  ) {
    throw new Error("Les altérations Python ne sont pas valides.");
  }
  const accidentals = accidentalList.map(String);
  const elements: ScoreElement[] = [];

  for (const [measureIndex, rawMeasure] of measures.entries()) {
    const measure = record(rawMeasure);
    if (!measure || !Array.isArray(measure.notes)) {
      throw new Error("Une mesure Python ne contient pas une liste de notes.");
    }
    const measurePosition = position(
      measure.position ?? { x: 50 + measureIndex * 200, y: 50 },
    );
    const inset = measureIndex === 0 ? 50 : 12;
    for (const [noteIndex, rawNote] of measure.notes.entries()) {
      const note = record(rawNote);
      if (!note || typeof note.type !== "string") {
        throw new Error("Une note Python n’a pas de type valide.");
      }
      const mapped = PYTHON_TO_DURATION[note.type];
      if (!mapped) continue;
      const notePosition = position(note.position);
      const duration = DURATION_IN_BEATS[mapped.duration];
      const center =
        ((notePosition.x - measurePosition.x - inset) / (200 - inset)) *
        beatsPerMeasure;
      const beat =
        Math.round(
          Math.max(0, Math.min(beatsPerMeasure - duration, center - duration / 2)) *
            128,
        ) / 128;
      elements.push({
        id: `python-${measureIndex}-${noteIndex}`,
        measure: measureIndex,
        beat,
        step: Math.max(
          -14,
          Math.min(
            24,
            Math.round((measurePosition.y + 40 - notePosition.y) / 5),
          ),
        ),
        duration: mapped.duration,
        rest: mapped.rest,
      });
    }
  }
  if (elements.length > 4096) {
    throw new Error("La partition contient trop d’éléments.");
  }

  const rawSymbols = Array.isArray(data.symbols) ? data.symbols : [];
  if (rawSymbols.length > 1024) {
    throw new Error("La partition contient trop de symboles.");
  }
  const symbols = rawSymbols.map((rawSymbol) => {
    const symbol = record(rawSymbol);
    if (!symbol || typeof symbol.text !== "string" || symbol.text.length > 200) {
      throw new Error("Un symbole Python ne contient pas un texte valide.");
    }
    const symbolPosition = position(symbol.position);
    return {
      text: symbol.text,
      x: Math.round(symbolPosition.x),
      y: Math.round(symbolPosition.y),
    };
  });

  const sharps = accidentals.filter((item) => item === "#" || item === "♯").length;
  const flats = accidentals.filter((item) => item === "b" || item === "♭").length;
  const keySignature =
    sharps >= 4
      ? "Mi majeur"
      : sharps === 3
        ? "La majeur"
        : sharps === 2
          ? "Ré majeur"
          : sharps === 1
            ? "Sol majeur"
            : flats >= 2
              ? "Sib majeur"
              : flats === 1
                ? "Fa majeur"
                : "Do majeur";
  const tempo =
    Number.isInteger(data.tempo) &&
    Number(data.tempo) >= 30 &&
    Number(data.tempo) <= 300
      ? Number(data.tempo)
      : 100;
  const score: ScoreDocument = {
    ...INITIAL_SCORE,
    title:
      typeof data.title === "string" && data.title.length <= 100
        ? data.title
        : "Partition importée",
    tempo,
    timeNumerator,
    timeDenominator,
    clef:
      data.clef === "fa" ? "bass" : data.clef === "ut" ? "alto" : "treble",
    keySignature,
    measureCount: measures.length,
    elements,
    accidentals,
    symbols,
  };
  if (!isScoreDocument(score)) {
    throw new Error("Le contenu de la partition Python est invalide.");
  }
  return score;
}

export function parseConcatenatedPythonNotes(text: string): ScoreDocument {
  const objects: unknown[] = [];
  let start = -1;
  let depth = 0;
  let inString = false;
  let escaped = false;
  for (let index = 0; index < text.length; index++) {
    const character = text[index];
    if (inString) {
      if (escaped) escaped = false;
      else if (character === "\\") escaped = true;
      else if (character === '"') inString = false;
      continue;
    }
    if (character === '"') inString = true;
    else if (character === "{") {
      if (depth === 0) start = index;
      depth++;
    } else if (character === "}") {
      depth--;
      if (depth < 0) throw new Error("Le fichier JSON est invalide.");
      if (depth === 0 && start >= 0) {
        objects.push(JSON.parse(text.slice(start, index + 1)) as unknown);
        start = -1;
      }
    }
  }
  if (inString || depth !== 0 || objects.length === 0) {
    throw new Error("Le fichier JSON ne contient pas une partition valide.");
  }
  const score = parsePythonScore({
    measures: [{ position: { x: 50, y: 50 }, notes: objects }],
    clef: "sol",
    accidentals: [],
    time_signature: [4, 4],
  });
  if (!score) throw new Error("Le fichier JSON ne contient pas une partition valide.");
  return score;
}
