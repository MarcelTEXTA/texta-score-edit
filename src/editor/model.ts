export type Clef = "treble" | "bass" | "alto";
export type NoteDuration =
  | "whole"
  | "half"
  | "quarter"
  | "eighth"
  | "sixteenth"
  | "thirtySecond"
  | "sixtyFourth"
  | "oneTwentyEighth";
export type PageSize = "A4" | "A3" | "A5";
export type SidebarTab = "property" | "page" | "view" | "elements";
export type EditorTool = "select" | "edit" | "eraser" | "scissors" | "duplicate";

export interface ScoreElement {
  id: string;
  measure: number;
  beat: number;
  step: number;
  duration: NoteDuration;
  rest: boolean;
  accidental?: "sharp" | "flat" | "natural";
}

export interface ScoreText {
  text: string;
  x: number;
  y: number;
}

export interface ScoreDocument {
  title: string;
  tempo: number;
  timeNumerator: number;
  timeDenominator: number;
  clef: Clef;
  keySignature: string;
  measureCount: number;
  pageSize: PageSize;
  orientation: "portrait" | "landscape";
  elements: ScoreElement[];
  accidentals: string[];
  symbols: ScoreText[];
  referenceImage?: string;
}

export const MAX_MEASURES = 32;

export const INITIAL_SCORE: ScoreDocument = {
  title: "Nouvelle partition",
  tempo: 100,
  timeNumerator: 4,
  timeDenominator: 4,
  clef: "treble",
  keySignature: "Do majeur",
  measureCount: 1,
  pageSize: "A4",
  orientation: "portrait",
  elements: [],
  accidentals: [],
  symbols: [],
};

const VALID_KEYS = [
  "Do majeur",
  "Sol majeur",
  "Ré majeur",
  "La majeur",
  "Mi majeur",
  "Fa majeur",
  "Sib majeur",
  "La mineur",
  "Mi mineur",
  "Ré mineur",
];
export const DURATION_IN_BEATS: Record<NoteDuration, number> = {
  whole: 4,
  half: 2,
  quarter: 1,
  eighth: 0.5,
  sixteenth: 0.25,
  thirtySecond: 0.125,
  sixtyFourth: 0.0625,
  oneTwentyEighth: 0.03125,
};
const SAFE_IMAGE_DATA_URL =
  /^data:image\/(?:png|jpeg|webp|gif|bmp|avif);base64,/i;

export function isScoreDocument(value: unknown): value is ScoreDocument {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Partial<ScoreDocument>;
  if (
    typeof candidate.title !== "string" ||
    candidate.title.length > 100 ||
    typeof candidate.tempo !== "number" ||
    !Number.isFinite(candidate.tempo) ||
    candidate.tempo < 30 ||
    candidate.tempo > 300 ||
    !Number.isInteger(candidate.timeNumerator) ||
    Number(candidate.timeNumerator) < 1 ||
    Number(candidate.timeNumerator) > 12 ||
    ![2, 4, 8].includes(Number(candidate.timeDenominator)) ||
    !["treble", "bass", "alto"].includes(String(candidate.clef)) ||
    !VALID_KEYS.includes(String(candidate.keySignature)) ||
    !Number.isInteger(candidate.measureCount) ||
    Number(candidate.measureCount) < 1 ||
    Number(candidate.measureCount) > MAX_MEASURES ||
    !["A4", "A3", "A5"].includes(String(candidate.pageSize)) ||
    (candidate.orientation !== "portrait" &&
      candidate.orientation !== "landscape") ||
    !Array.isArray(candidate.elements) ||
    candidate.elements.length > 4096 ||
    (candidate.referenceImage !== undefined &&
      (typeof candidate.referenceImage !== "string" ||
        candidate.referenceImage.length > 8_000_000 ||
        !SAFE_IMAGE_DATA_URL.test(candidate.referenceImage))) ||
    (candidate.accidentals !== undefined &&
      (!Array.isArray(candidate.accidentals) ||
        candidate.accidentals.length > 7 ||
        candidate.accidentals.some(
          (accidental) => !["#", "b", "♯", "♭"].includes(String(accidental)),
        ))) ||
    (candidate.symbols !== undefined &&
      (!Array.isArray(candidate.symbols) ||
        candidate.symbols.length > 1024 ||
        candidate.symbols.some(
          (symbol) =>
            typeof symbol !== "object" ||
            symbol === null ||
            typeof symbol.text !== "string" ||
            symbol.text.length > 200 ||
            !Number.isInteger(symbol.x) ||
            !Number.isInteger(symbol.y),
        )))
  ) {
    return false;
  }

  const beatsPerMeasure =
    (Number(candidate.timeNumerator) * 4) /
    Number(candidate.timeDenominator);
  const ids = new Set<string>();

  return candidate.elements.every((element) => {
    if (
      !isScoreElement(element) ||
      element.measure >= Number(candidate.measureCount) ||
      element.beat * 128 !== Math.round(element.beat * 128) ||
      element.beat + DURATION_IN_BEATS[element.duration] > beatsPerMeasure
    ) {
      return false;
    }

    if (ids.has(element.id)) return false;
    ids.add(element.id);
    return true;
  });
}

function isScoreElement(value: unknown): value is ScoreElement {
  if (typeof value !== "object" || value === null) return false;
  const element = value as Partial<ScoreElement>;

  return (
    typeof element.id === "string" &&
    element.id.length > 0 &&
    element.id.length <= 100 &&
    Number.isInteger(element.measure) &&
    Number(element.measure) >= 0 &&
    Number.isFinite(element.beat) &&
    Number(element.beat) >= 0 &&
    Number.isInteger(element.step) &&
    Number(element.step) >= -14 &&
    Number(element.step) <= 24 &&
    [
      "whole",
      "half",
      "quarter",
      "eighth",
      "sixteenth",
      "thirtySecond",
      "sixtyFourth",
      "oneTwentyEighth",
    ].includes(
      String(element.duration),
    ) &&
    typeof element.rest === "boolean" &&
    (element.accidental === undefined ||
      ["sharp", "flat", "natural"].includes(element.accidental))
  );
}
