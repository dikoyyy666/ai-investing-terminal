import {
  SemiconductorHolding,
} from "@/data/semiconductors";

export type SemiconductorProxyResult = {
  forwardPE: number | null;

  earningsYield: number | null;

  coverage: number;

  totalHoldings: number;

  coveredWeight: number;

  missingWeight: number;

  confidence:
    | "Low"
    | "Medium"
    | "High";
};

export function calculateSemiconductorProxy(
  holdings: SemiconductorHolding[]
): SemiconductorProxyResult {
  const valid = holdings.filter(
    (holding) =>
      holding.forwardPE !== null &&
      holding.forwardPE > 0 &&
      holding.weight > 0
  );

  const totalWeight =
    holdings.reduce(
      (sum, holding) =>
        sum + holding.weight,
      0
    );

  if (valid.length === 0) {
    return {
      forwardPE: null,

      earningsYield: null,

      coverage: 0,

      totalHoldings:
        holdings.length,

      coveredWeight: 0,

      missingWeight:
        totalWeight,

      confidence: "Low",
    };
  }

  const coveredWeight =
    valid.reduce(
      (sum, holding) =>
        sum + holding.weight,
      0
    );

  /*
    Each holding:

    Earnings Yield = 1 / Forward PE

    Example:
    Forward PE = 20
    Earnings Yield = 5%
  */

  const weightedEarningsYield =
    valid.reduce(
      (sum, holding) => {
        const forwardPE =
          holding.forwardPE as number;

        const earningsYield =
          1 / forwardPE;

        const normalizedWeight =
          holding.weight /
          coveredWeight;

        return (
          sum +
          normalizedWeight *
            earningsYield
        );
      },
      0
    );

  const forwardPE =
    weightedEarningsYield > 0
      ? 1 /
        weightedEarningsYield
      : null;

  const earningsYield =
    forwardPE !== null
      ? (1 / forwardPE) * 100
      : null;

  const missingWeight =
    Math.max(
      totalWeight -
        coveredWeight,
      0
    );

  let confidence:
    | "Low"
    | "Medium"
    | "High" = "Low";

  if (coveredWeight >= 70) {
    confidence = "High";
  } else if (
    coveredWeight >= 40
  ) {
    confidence = "Medium";
  }

  return {
    forwardPE,

    earningsYield,

    coverage:
      valid.length,

    totalHoldings:
      holdings.length,

    coveredWeight,

    missingWeight,

    confidence,
  };
}