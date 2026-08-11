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

  quarterlyRevenue?: QuarterlyMetric[];
  quarterlyEPS?: QuarterlyMetric[];

  source?: string;

  error?: string;
};

function calculateMetricScore(
  growth: number
) {
  /*
    Growth scoring model:

    <= -20%  = 10
       0%    = 40
      10%    = 55
      20%    = 70
      30%    = 85
      40%+   = 100
  */

  if (growth <= -20) {
    return 10;
  }

  if (growth <= 0) {
    return Math.round(
      10 +
        ((growth + 20) / 20) *
          30
    );
  }

  if (growth <= 40) {
    return Math.round(
      40 +
        (growth / 40) *
          60
    );
  }

  return 100;
}

function calculateGrowthScore(
  revenueGrowth: number | null,
  epsGrowth: number | null
) {
  const components = [
    {
      value:
        revenueGrowth,

      weight:
        0.55,
    },

    {
      value:
        epsGrowth,

      weight:
        0.45,
    },
  ];

  const available =
    components.filter(
      (
        component
      ): component is {
        value: number;
        weight: number;
      } =>
        component.value !==
        null
    );

  if (
    available.length === 0
  ) {
    return null;
  }

  const totalWeight =
    available.reduce(
      (
        sum,
        component
      ) =>
        sum +
        component.weight,
      0
    );

  const weightedScore =
    available.reduce(
      (
        sum,
        component
      ) =>
        sum +
        calculateMetricScore(
          component.value
        ) *
          component.weight,
      0
    );

  return Math.round(
    weightedScore /
      totalWeight
  );
}

function getGrowthLabel(
  score: number | null
) {
  if (score === null) {
    return "Unavailable";
  }

  if (score >= 85) {
    return "Exceptional Growth";
  }

  if (score >= 70) {
    return "Strong Growth";
  }

  if (score >= 55) {
    return "Moderate Growth";
  }

  if (score >= 40) {
    return "Slow Growth";
  }

  return "Contracting";
}

function getQuarterNumber(
  frame: string | null
) {
  if (!frame) {
    return null;
  }

  const match =
    frame.match(
      /Q([1-4])$/
    );

  if (!match) {
    return null;
  }

  return Number(
    match[1]
  );
}

function getFrameYear(
  frame: string | null
) {
  if (!frame) {
    return null;
  }

  const match =
    frame.match(
      /CY(\d{4})Q[1-4]$/
    );

  if (!match) {
    return null;
  }

  return Number(
    match[1]
  );
}

function calculateYoY(
  metrics: QuarterlyMetric[]
) {
  if (
    !Array.isArray(metrics) ||
    metrics.length < 2
  ) {
    return {
      latest:
        null,

      previousYear:
        null,

      growth:
        null,
    };
  }

  /*
    Newest quarter is last because
    SEC endpoint sorted values
    oldest -> newest.
  */

  const latest =
    metrics[
      metrics.length - 1
    ];

  const latestQuarter =
    getQuarterNumber(
      latest.frame
    );

  const latestYear =
    getFrameYear(
      latest.frame
    );

  if (
    latestQuarter === null ||
    latestYear === null
  ) {
    return {
      latest,
      previousYear:
        null,
      growth:
        null,
    };
  }

  const previousYear =
    metrics.find(
      (metric) =>
        getQuarterNumber(
          metric.frame
        ) === latestQuarter &&
        getFrameYear(
          metric.frame
        ) ===
          latestYear - 1
    ) ?? null;

  if (
    !previousYear ||
    previousYear.value === 0
  ) {
    return {
      latest,
      previousYear,
      growth:
        null,
    };
  }

  const growth =
    ((latest.value -
      previousYear.value) /
      Math.abs(
        previousYear.value
      )) *
    100;

  return {
    latest,
    previousYear,
    growth,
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

          revenueGrowth:
            null,

          epsGrowth:
            null,

          revenueScore:
            null,

          epsScore:
            null,

          growthScore:
            null,

          growthLabel:
            "Unavailable",

          source:
            "SEC EDGAR",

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

    const revenueResult =
      calculateYoY(
        data.quarterlyRevenue ??
          []
      );

    const epsResult =
      calculateYoY(
        data.quarterlyEPS ??
          []
      );

    const revenueGrowth =
      revenueResult.growth;

    const epsGrowth =
      epsResult.growth;

    const revenueScore =
      revenueGrowth !== null
        ? calculateMetricScore(
            revenueGrowth
          )
        : null;

    const epsScore =
      epsGrowth !== null
        ? calculateMetricScore(
            epsGrowth
          )
        : null;

    const growthScore =
      calculateGrowthScore(
        revenueGrowth,
        epsGrowth
      );

    return NextResponse.json({
      symbol,

      companyName:
        data.companyName ??
        symbol,

      latestQuarter: {
        revenue:
          revenueResult.latest
            ?.value ??
          null,

        revenueEnd:
          revenueResult.latest
            ?.end ??
          null,

        eps:
          epsResult.latest
            ?.value ??
          null,

        epsEnd:
          epsResult.latest
            ?.end ??
          null,
      },

      priorYearQuarter: {
        revenue:
          revenueResult
            .previousYear
            ?.value ??
          null,

        revenueEnd:
          revenueResult
            .previousYear
            ?.end ??
          null,

        eps:
          epsResult
            .previousYear
            ?.value ??
          null,

        epsEnd:
          epsResult
            .previousYear
            ?.end ??
          null,
      },

      revenueGrowth,

      epsGrowth,

      revenueScore,

      epsScore,

      growthScore,

      growthLabel:
        getGrowthLabel(
          growthScore
        ),

      source:
        data.source ??
        "SEC EDGAR Company Facts",

      verified:
        true,

      methodology: {
        revenue:
          "Latest quarter revenue compared with the same calendar quarter one year earlier.",

        eps:
          "Latest diluted EPS compared with the same calendar quarter one year earlier.",

        growthScore:
          "Revenue Growth 55% + EPS Growth 45%. Available weights are normalized when one metric is unavailable.",
      },

      updatedAt:
        new Date().toISOString(),
    });
  } catch (error) {
    console.error(
      `Stock growth error for ${symbol}:`,
      error
    );

    return NextResponse.json(
      {
        error:
          "Unable to calculate stock growth.",

        symbol,
      },
      {
        status: 500,
      }
    );
  }
}