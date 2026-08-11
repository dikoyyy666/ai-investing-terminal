import {
  NextRequest,
  NextResponse,
} from "next/server";

type QuarterlyMetric = {
  end: string;

  value: number;

  filed: string | null;

  frame: string | null;
};

type SecFundamentalsResponse = {
  symbol: string;

  companyName?: string;

  quarterlyRevenue?:
    QuarterlyMetric[];

  quarterlyGrossProfit?:
    QuarterlyMetric[];

  quarterlyOperatingIncome?:
    QuarterlyMetric[];

  quarterlyNetIncome?:
    QuarterlyMetric[];

  source?: string;

  verified?: boolean;

  error?: string;
};

type MarginResult = {
  margin:
    | number
    | null;

  numerator:
    | number
    | null;

  revenue:
    | number
    | null;

  period:
    | string
    | null;
};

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

  try {
    const origin =
      request.nextUrl.origin;

    const response =
      await fetch(
        `${origin}/api/sec-fundamentals?symbol=${encodeURIComponent(
          symbol
        )}`,
        {
          cache:
            "no-store",
        }
      );

    if (!response.ok) {
      const errorData:
        SecFundamentalsResponse =
        await response.json();

      return NextResponse.json(
        {
          symbol,

          grossMargin:
            null,

          operatingMargin:
            null,

          netMargin:
            null,

          qualityScore:
            null,

          qualityLabel:
            "Unavailable",

          verified:
            false,

          error:
            errorData.error ??
            "SEC fundamentals unavailable.",

          updatedAt:
            new Date().toISOString(),
        },
        {
          status:
            response.status,
        }
      );
    }

    const data:
      SecFundamentalsResponse =
      await response.json();

    const revenue =
      data.quarterlyRevenue ??
      [];

    const grossProfit =
      data.quarterlyGrossProfit ??
      [];

    const operatingIncome =
      data.quarterlyOperatingIncome ??
      [];

    const netIncome =
      data.quarterlyNetIncome ??
      [];

    const grossMarginResult =
      calculateLatestMargin(
        grossProfit,
        revenue
      );

    const operatingMarginResult =
      calculateLatestMargin(
        operatingIncome,
        revenue
      );

    const netMarginResult =
      calculateLatestMargin(
        netIncome,
        revenue
      );

    const grossMargin =
      grossMarginResult.margin;

    const operatingMargin =
      operatingMarginResult.margin;

    const netMargin =
      netMarginResult.margin;

    const grossMarginScore =
      grossMargin !== null
        ? scoreGrossMargin(
            grossMargin
          )
        : null;

    const operatingMarginScore =
      operatingMargin !== null
        ? scoreOperatingMargin(
            operatingMargin
          )
        : null;

    const netMarginScore =
      netMargin !== null
        ? scoreNetMargin(
            netMargin
          )
        : null;

    const qualityScore =
      calculateQualityScore({
        grossMarginScore,
        operatingMarginScore,
        netMarginScore,
      });

    return NextResponse.json({
      symbol,

      companyName:
        data.companyName ??
        symbol,

      grossMargin,

      operatingMargin,

      netMargin,

      grossMarginScore,

      operatingMarginScore,

      netMarginScore,

      qualityScore,

      qualityLabel:
        getQualityLabel(
          qualityScore
        ),

      latestQuarter: {
        revenue:
          grossMarginResult
            .revenue,

        grossProfit:
          grossMarginResult
            .numerator,

        operatingIncome:
          operatingMarginResult
            .numerator,

        netIncome:
          netMarginResult
            .numerator,

        period:
          grossMarginResult
            .period,
      },

      source:
        data.source ??
        "SEC EDGAR Company Facts",

      verified:
        data.verified ??
        true,

      methodology: {
        grossMarginWeight:
          40,

        operatingMarginWeight:
          35,

        netMarginWeight:
          25,

        description:
          "Quality Score combines gross margin, operating margin and net margin. Missing metrics are automatically reweighted.",
      },

      updatedAt:
        new Date().toISOString(),
    });
  } catch (error) {
    console.error(
      `Stock quality error for ${symbol}:`,
      error
    );

    return NextResponse.json(
      {
        error:
          "Unable to calculate stock quality.",

        symbol,
      },
      {
        status: 500,
      }
    );
  }
}

/* =========================================
   MATCH SAME QUARTER
========================================= */

function calculateLatestMargin(
  numeratorMetrics:
    QuarterlyMetric[],

  revenueMetrics:
    QuarterlyMetric[]
): MarginResult {
  if (
    numeratorMetrics.length ===
      0 ||

    revenueMetrics.length ===
      0
  ) {
    return {
      margin: null,
      numerator: null,
      revenue: null,
      period: null,
    };
  }

  /*
    Work newest -> oldest.

    Find the most recent period that
    exists in BOTH datasets.
  */

  const reversedNumerator =
    [
      ...numeratorMetrics,
    ].reverse();

  for (
    const numerator of
      reversedNumerator
  ) {
    const revenue =
      revenueMetrics.find(
        (
          item
        ) =>
          item.frame ===
            numerator.frame &&

          item.frame !==
            null
      );

    if (
      !revenue ||
      revenue.value === 0
    ) {
      continue;
    }

    const margin =
      (
        numerator.value /
        revenue.value
      ) *
      100;

    return {
      margin,

      numerator:
        numerator.value,

      revenue:
        revenue.value,

      period:
        numerator.end,
    };
  }

  return {
    margin: null,
    numerator: null,
    revenue: null,
    period: null,
  };
}

/* =========================================
   QUALITY SCORE
========================================= */

function calculateQualityScore({
  grossMarginScore,
  operatingMarginScore,
  netMarginScore,
}: {
  grossMarginScore:
    | number
    | null;

  operatingMarginScore:
    | number
    | null;

  netMarginScore:
    | number
    | null;
}) {
  const components = [
    {
      score:
        grossMarginScore,

      weight:
        0.4,
    },

    {
      score:
        operatingMarginScore,

      weight:
        0.35,
    },

    {
      score:
        netMarginScore,

      weight:
        0.25,
    },
  ];

  const valid =
    components.filter(
      (
        component
      ): component is {
        score: number;
        weight: number;
      } =>
        component.score !==
        null
    );

  if (
    valid.length === 0
  ) {
    return null;
  }

  const totalWeight =
    valid.reduce(
      (
        sum,
        component
      ) =>
        sum +
        component.weight,
      0
    );

  const weighted =
    valid.reduce(
      (
        sum,
        component
      ) =>
        sum +
        component.score *
          component.weight,
      0
    );

  return Math.round(
    weighted /
      totalWeight
  );
}

/* =========================================
   GROSS MARGIN SCORE
========================================= */

function scoreGrossMargin(
  margin: number
) {
  /*
    First quality model.

    This is intentionally generic.

    Later we will make it
    sector-specific.
  */

  if (margin >= 75) {
    return 100;
  }

  if (margin >= 65) {
    return 90;
  }

  if (margin >= 55) {
    return 80;
  }

  if (margin >= 45) {
    return 70;
  }

  if (margin >= 35) {
    return 55;
  }

  if (margin >= 25) {
    return 40;
  }

  return 25;
}

/* =========================================
   OPERATING MARGIN SCORE
========================================= */

function scoreOperatingMargin(
  margin: number
) {
  if (margin >= 45) {
    return 100;
  }

  if (margin >= 35) {
    return 90;
  }

  if (margin >= 25) {
    return 80;
  }

  if (margin >= 15) {
    return 65;
  }

  if (margin >= 10) {
    return 50;
  }

  if (margin >= 5) {
    return 35;
  }

  return 20;
}

/* =========================================
   NET MARGIN SCORE
========================================= */

function scoreNetMargin(
  margin: number
) {
  if (margin >= 40) {
    return 100;
  }

  if (margin >= 30) {
    return 90;
  }

  if (margin >= 20) {
    return 80;
  }

  if (margin >= 15) {
    return 70;
  }

  if (margin >= 10) {
    return 60;
  }

  if (margin >= 5) {
    return 45;
  }

  if (margin >= 0) {
    return 30;
  }

  return 10;
}

/* =========================================
   LABEL
========================================= */

function getQualityLabel(
  score:
    | number
    | null
) {
  if (score === null) {
    return "Unavailable";
  }

  if (score >= 85) {
    return "Exceptional Quality";
  }

  if (score >= 70) {
    return "High Quality";
  }

  if (score >= 55) {
    return "Good Quality";
  }

  if (score >= 40) {
    return "Average Quality";
  }

  return "Weak Quality";
}