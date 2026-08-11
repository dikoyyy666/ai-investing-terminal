import {
  NextRequest,
  NextResponse,
} from "next/server";

import {
  semiconductorProxyHoldings,
} from "@/data/semiconductor-proxy";

function calculateValuationScore(
  forwardPE: number | null
) {
  if (
    forwardPE === null ||
    forwardPE <= 0
  ) {
    return null;
  }

  // Temporary cross-stock valuation heuristic.
  // Later we will replace this with
  // sector-specific historical valuation ranges.

  if (forwardPE < 15) {
    return 90;
  }

  if (forwardPE < 20) {
    return 80;
  }

  if (forwardPE < 30) {
    return 70;
  }

  if (forwardPE < 40) {
    return 55;
  }

  if (forwardPE < 60) {
    return 40;
  }

  return 25;
}

function getValuationLabel(
  score: number | null
) {
  if (score === null) {
    return "Unavailable";
  }

  if (score >= 80) {
    return "Attractive";
  }

  if (score >= 65) {
    return "Fair";
  }

  if (score >= 50) {
    return "Elevated";
  }

  return "Expensive";
}

export async function GET(
  request: NextRequest
) {
  const symbol =
    request.nextUrl.searchParams
      .get("symbol")
      ?.trim()
      .toUpperCase();

  if (!symbol) {
    return NextResponse.json(
      {
        error:
          "Symbol is required.",
      },
      {
        status: 400,
      }
    );
  }

  const holding =
    semiconductorProxyHoldings.find(
      (item) =>
        item.ticker === symbol
    );

  if (!holding) {
    return NextResponse.json({
      symbol,

      forwardPE: null,

      earningsYield: null,

      valuationScore: null,

      valuationLabel:
        "Unavailable",

      source:
        "No verified valuation source connected",

      sourceUrl: null,

      dataDate: null,

      verified: false,

      updatedAt:
        new Date().toISOString(),
    });
  }

  const forwardPE =
    holding.forwardPE;

  const earningsYield =
    forwardPE !== null &&
    forwardPE > 0
      ? (1 / forwardPE) * 100
      : null;

  const valuationScore =
    calculateValuationScore(
      forwardPE
    );

  return NextResponse.json({
    symbol,

    forwardPE,

    earningsYield,

    valuationScore,

    valuationLabel:
      getValuationLabel(
        valuationScore
      ),

    source:
      holding.source,

    sourceUrl:
      holding.sourceUrl,

    dataDate:
      holding.dataDate,

    verified:
      holding.verified,

    updatedAt:
      new Date().toISOString(),
  });
}