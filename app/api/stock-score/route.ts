import {
  NextRequest,
  NextResponse,
} from "next/server";

type StockValuationResponse = {
  valuationScore: number | null;
};

type StockMomentumResponse = {
  technicalScore: number | null;
};

type StockGrowthResponse = {
  growthScore: number | null;
};

type StockQualityResponse = {
  qualityScore: number | null;
};

type ScoreComponent = {
  name: string;
  score: number | null;
  weight: number;
};

function getRating(score: number) {
  if (score >= 85) {
    return {
      label: "Strong",
      tone: "green",
    };
  }

  if (score >= 70) {
    return {
      label: "Attractive",
      tone: "green",
    };
  }

  if (score >= 55) {
    return {
      label: "Neutral",
      tone: "yellow",
    };
  }

  if (score >= 40) {
    return {
      label: "Weak",
      tone: "orange",
    };
  }

  return {
    label: "Poor",
    tone: "red",
  };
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
        error: "Symbol is required.",
      },
      {
        status: 400,
      }
    );
  }

  try {
    const origin =
      request.nextUrl.origin;

    const [
      valuationResponse,
      momentumResponse,
      growthResponse,
      qualityResponse,
    ] = await Promise.all([
      fetch(
        `${origin}/api/stock-valuation?symbol=${encodeURIComponent(
          symbol
        )}`,
        {
          cache: "no-store",
        }
      ),

      fetch(
        `${origin}/api/stock-momentum?symbol=${encodeURIComponent(
          symbol
        )}`,
        {
          cache: "no-store",
        }
      ),

      fetch(
        `${origin}/api/stock-growth?symbol=${encodeURIComponent(
          symbol
        )}`,
        {
          cache: "no-store",
        }
      ),

      fetch(
        `${origin}/api/stock-quality?symbol=${encodeURIComponent(
          symbol
        )}`,
        {
          cache: "no-store",
        }
      ),
    ]);

    let valuationScore:
      | number
      | null = null;

    let momentumScore:
      | number
      | null = null;

    let growthScore:
      | number
      | null = null;

    let qualityScore:
      | number
      | null = null;

    if (valuationResponse.ok) {
      const data: StockValuationResponse =
        await valuationResponse.json();

      valuationScore =
        data.valuationScore;
    }

    if (momentumResponse.ok) {
      const data: StockMomentumResponse =
        await momentumResponse.json();

      momentumScore =
        data.technicalScore;
    }

    if (growthResponse.ok) {
      const data: StockGrowthResponse =
        await growthResponse.json();

      growthScore =
        data.growthScore;
    }

    if (qualityResponse.ok) {
      const data: StockQualityResponse =
        await qualityResponse.json();

      qualityScore =
        data.qualityScore;
    }

    const components: ScoreComponent[] = [
      {
        name: "Valuation",
        score: valuationScore,
        weight: 0.25,
      },

      {
        name: "Growth",
        score: growthScore,
        weight: 0.30,
      },

      {
        name: "Momentum",
        score: momentumScore,
        weight: 0.25,
      },

      {
        name: "Quality",
        score: qualityScore,
        weight: 0.20,
      },
    ];

    const available =
      components.filter(
        (
          component
        ): component is {
          name: string;
          score: number;
          weight: number;
        } =>
          component.score !== null
      );

    if (available.length === 0) {
      return NextResponse.json({
        symbol,

        score: null,

        rating: null,

        components: {
          valuation: null,
          momentum: null,
          growth: null,
          quality: null,
        },

        weights: {
          valuation: 0,
          momentum: 0,
          growth: 0,
          quality: 0,
        },

        modelCoverage: {
          available: 0,
          total: 4,
        },

        methodology: {
          valuationWeight: 25,
          growthWeight: 30,
          momentumWeight: 25,
          qualityWeight: 20,
        },

        updatedAt:
          new Date().toISOString(),
      });
    }

    const availableWeight =
      available.reduce(
        (sum, component) =>
          sum + component.weight,
        0
      );

    const weightedScore =
      available.reduce(
        (sum, component) =>
          sum +
          component.score *
            component.weight,
        0
      );

    const overallScore =
      Math.round(
        weightedScore /
          availableWeight
      );

    return NextResponse.json({
      symbol,

      score:
        overallScore,

      rating:
        getRating(
          overallScore
        ),

      components: {
        valuation:
          valuationScore,

        momentum:
          momentumScore,

        growth:
          growthScore,

        quality:
          qualityScore,
      },

      weights: {
        valuation:
          valuationScore !== null
            ? 25
            : 0,

        momentum:
          momentumScore !== null
            ? 25
            : 0,

        growth:
          growthScore !== null
            ? 30
            : 0,

        quality:
          qualityScore !== null
            ? 20
            : 0,
      },

      modelCoverage: {
        available:
          available.length,

        total:
          4,
      },

      methodology: {
        model:
          "Stock Score V1.0",

        valuationWeight:
          25,

        growthWeight:
          30,

        momentumWeight:
          25,

        qualityWeight:
          20,

        description:
          "Overall Score combines valuation, growth, momentum and quality. Missing components are automatically reweighted.",
      },

      updatedAt:
        new Date().toISOString(),
    });
  } catch (error) {
    console.error(
      `Stock score error for ${symbol}:`,
      error
    );

    return NextResponse.json(
      {
        error:
          "Unable to calculate stock score.",
      },
      {
        status: 500,
      }
    );
  }
}