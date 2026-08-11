import { NextResponse } from "next/server";

import {
  semiconductorProxyHoldings,
} from "@/data/semiconductor-proxy";

const OFFICIAL_SOXX_HOLDINGS_COUNT =
  semiconductorProxyHoldings.length;

type Confidence =
  | "Low"
  | "Medium"
  | "High";

function clamp(
  value: number,
  min = 0,
  max = 100
) {
  return Math.min(
    Math.max(value, min),
    max
  );
}

function calculateFreshnessScore() {
  const datedHoldings =
    semiconductorProxyHoldings.filter(
      (holding) =>
        holding.forwardPE !== null &&
        holding.dataDate !== null
    );

  if (datedHoldings.length === 0) {
    return 0;
  }

  const now = new Date();

  const scores =
    datedHoldings.map(
      (holding) => {
        const date =
          new Date(
            holding.dataDate as string
          );

        const diffMs =
          now.getTime() -
          date.getTime();

        const diffDays =
          diffMs /
          (1000 * 60 * 60 * 24);

        if (diffDays <= 7) {
          return 100;
        }

        if (diffDays <= 14) {
          return 90;
        }

        if (diffDays <= 30) {
          return 75;
        }

        if (diffDays <= 60) {
          return 55;
        }

        return 30;
      }
    );

  return Math.round(
    scores.reduce(
      (sum, score) =>
        sum + score,
      0
    ) / scores.length
  );
}

function calculateOutlierScore() {
  const peValues =
    semiconductorProxyHoldings
      .filter(
        (holding) =>
          holding.forwardPE !== null &&
          holding.forwardPE > 0
      )
      .map(
        (holding) =>
          holding.forwardPE as number
      );

  if (peValues.length === 0) {
    return 0;
  }

  const extremeCount =
    peValues.filter(
      (pe) =>
        pe > 80 ||
        pe < 5
    ).length;

  const extremeRatio =
    extremeCount /
    peValues.length;

  return Math.round(
    clamp(
      100 -
        extremeRatio * 100
    )
  );
}

function calculateProxy() {
  const validHoldings =
    semiconductorProxyHoldings.filter(
      (holding) =>
        holding.forwardPE !== null &&
        holding.forwardPE > 0 &&
        holding.weight > 0
    );

  const coveredWeight =
    validHoldings.reduce(
      (sum, holding) =>
        sum + holding.weight,
      0
    );

  if (
    validHoldings.length === 0 ||
    coveredWeight === 0
  ) {
    return {
      forwardPE: null,
      earningsYield: null,

      coverage: 0,

      totalHoldings:
        OFFICIAL_SOXX_HOLDINGS_COUNT,

      coveredWeight: 0,

      missingWeight: 100,

      confidence:
        "Low" as Confidence,

      confidenceScore: 0,

      confidenceBreakdown: {
        coverage: 0,
        verification: 0,
        freshness: 0,
        outlier: 0,
      },
    };
  }

  const weightedEarningsYield =
    validHoldings.reduce(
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
      100 - coveredWeight,
      0
    );

  const verifiedWeight =
    validHoldings
      .filter(
        (holding) =>
          holding.verified
      )
      .reduce(
        (sum, holding) =>
          sum + holding.weight,
        0
      );

  const coverageScore =
    Math.round(
      clamp(
        coveredWeight
      )
    );

  const verificationScore =
    coveredWeight > 0
      ? Math.round(
          clamp(
            (verifiedWeight /
              coveredWeight) *
              100
          )
        )
      : 0;

  const freshnessScore =
    calculateFreshnessScore();

  const outlierScore =
    calculateOutlierScore();

  const confidenceScore =
    Math.round(
      coverageScore * 0.4 +
      verificationScore *
        0.25 +
      freshnessScore * 0.2 +
      outlierScore * 0.15
    );

  let confidence: Confidence =
    "Low";

  if (confidenceScore >= 75) {
    confidence = "High";
  } else if (
    confidenceScore >= 50
  ) {
    confidence = "Medium";
  }

  return {
    forwardPE,
    earningsYield,

    coverage:
      validHoldings.length,

    totalHoldings:
      OFFICIAL_SOXX_HOLDINGS_COUNT,

    coveredWeight,

    missingWeight,

    confidence,

    confidenceScore,

    confidenceBreakdown: {
      coverage:
        coverageScore,

      verification:
        verificationScore,

      freshness:
        freshnessScore,

      outlier:
        outlierScore,
    },
  };
}

export async function GET() {
  const proxy =
    calculateProxy();

  const holdings =
    semiconductorProxyHoldings.map(
      (holding) => {
        const earningsYield =
          holding.forwardPE !== null &&
          holding.forwardPE > 0
            ? (1 /
                holding.forwardPE) *
              100
            : null;

        const yieldContribution =
          earningsYield !== null
            ? (holding.weight /
                100) *
              earningsYield
            : null;

        return {
          symbol:
            holding.ticker,

          name:
            holding.name,

          weight:
            holding.weight,

          forwardPE:
            holding.forwardPE,

          earningsYield,

          yieldContribution,

          source:
            holding.source,

          sourceUrl:
            holding.sourceUrl,

          dataDate:
            holding.dataDate,

          verified:
            holding.verified,

          updateMethod:
            holding.updateMethod,

          status:
            holding.status,
        };
      }
    );

  const verifiedWeight =
    semiconductorProxyHoldings
      .filter(
        (holding) =>
          holding.verified &&
          holding.forwardPE !== null
      )
      .reduce(
        (sum, holding) =>
          sum + holding.weight,
        0
      );

  const manualWeight =
    semiconductorProxyHoldings
      .filter(
        (holding) =>
          holding.status ===
            "MANUAL" &&
          holding.forwardPE !== null
      )
      .reduce(
        (sum, holding) =>
          sum + holding.weight,
        0
      );

  const verifiedCoverage =
    semiconductorProxyHoldings.filter(
      (holding) =>
        holding.verified &&
        holding.forwardPE !== null
    ).length;

  const manualCoverage =
    semiconductorProxyHoldings.filter(
      (holding) =>
        holding.status ===
          "MANUAL" &&
        holding.forwardPE !== null
    ).length;

  return NextResponse.json({
    proxy,

    holdings,

    quality: {
      verifiedWeight,
      manualWeight,
      verifiedCoverage,
      manualCoverage,

      officialHoldingsCount:
        OFFICIAL_SOXX_HOLDINGS_COUNT,
    },

    methodology:
      "Proxy Forward P/E is calculated from holdings-weighted forward earnings yields. Confidence combines weight coverage, verification, data freshness and outlier risk.",

    warning:
      "This is a holdings-based semiconductor valuation proxy, not an official SOX forward P/E.",

    updatedAt:
      new Date().toISOString(),
  });
}