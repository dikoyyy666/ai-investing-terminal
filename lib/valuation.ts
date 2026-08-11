export type ValuationStatus =
  | "Very Cheap"
  | "Cheap"
  | "Fair"
  | "Expensive"
  | "Very Expensive"
  | "Unavailable";

export type ValuationResult = {
  pe: number | null;
  score: number | null;
  status: ValuationStatus;
};

export function calculateValuation(
  pe: number | null,
  cheap: number,
  fairLow: number,
  fairHigh: number,
  expensive: number
): ValuationResult {
  if (pe === null || !Number.isFinite(pe)) {
    return {
      pe: null,
      score: null,
      status: "Unavailable",
    };
  }

  let score: number;
  let status: ValuationStatus;

  if (pe <= cheap) {
    score = 90;
    status = "Very Cheap";
  } else if (pe < fairLow) {
    score = 75;
    status = "Cheap";
  } else if (pe <= fairHigh) {
    score = 60;
    status = "Fair";
  } else if (pe < expensive) {
    score = 40;
    status = "Expensive";
  } else {
    score = 20;
    status = "Very Expensive";
  }

  return {
    pe,
    score,
    status,
  };
}