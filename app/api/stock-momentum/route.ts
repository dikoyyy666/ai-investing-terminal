import {
  NextRequest,
  NextResponse,
} from "next/server";

type TimeSeriesValue = {
  datetime: string;
  close: string;
};

type TimeSeriesResponse = {
  values?: TimeSeriesValue[];
  status?: string;
  code?: number;
  message?: string;
};

type HistoryPoint = {
  date: string;
  close: number;
};

type PeriodResult = {
  returnPercent: number | null;
  score: number | null;
};

export async function GET(
  request: NextRequest
) {
  const apiKey =
    process.env.TWELVE_DATA_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "TWELVE_DATA_API_KEY is missing.",
      },
      {
        status: 500,
      }
    );
  }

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
    /*
      About 260 trading sessions gives us
      roughly one full trading year.
    */

    const url =
      "https://api.twelvedata.com/time_series" +
      `?symbol=${encodeURIComponent(
        symbol
      )}` +
      "&interval=1day" +
      "&outputsize=270" +
      "&order=DESC" +
      `&apikey=${encodeURIComponent(
        apiKey
      )}`;

    const response =
      await fetch(url, {
        next: {
          revalidate: 3600,
        },
      });

    if (!response.ok) {
      throw new Error(
        `Twelve Data HTTP error: ${response.status}`
      );
    }

    const data: TimeSeriesResponse =
      await response.json();

    if (data.status === "error") {
      return NextResponse.json(
        {
          error:
            data.message ||
            "Momentum data provider returned an error.",

          symbol,

          providerCode:
            data.code ?? null,
        },
        {
          status:
            data.code === 429
              ? 429
              : 502,
        }
      );
    }

    if (
      !Array.isArray(data.values) ||
      data.values.length < 2
    ) {
      return NextResponse.json(
        {
          error:
            `Not enough historical data for ${symbol}.`,
        },
        {
          status: 404,
        }
      );
    }

    /*
      Twelve Data returns newest first.

      Reverse it so that:

      history[0] = oldest
      history[last] = newest
    */

    const history: HistoryPoint[] =
      data.values
        .map((item) => ({
          date: item.datetime,
          close: Number(item.close),
        }))
        .filter(
          (item) =>
            Number.isFinite(
              item.close
            ) &&
            item.close > 0
        )
        .reverse();

    const oneMonth =
      calculatePeriod(
        history,
        21
      );

    const threeMonth =
      calculatePeriod(
        history,
        63
      );

    const sixMonth =
      calculatePeriod(
        history,
        126
      );

    const twelveMonth =
      calculatePeriod(
        history,
        252
      );

    const technicalScore =
      calculateTechnicalScore({
        oneMonth,
        threeMonth,
        sixMonth,
        twelveMonth,
      });

    return NextResponse.json({
      symbol,

      periods: {
        oneMonth,
        threeMonth,
        sixMonth,
        twelveMonth,
      },

      technicalScore,

      methodology: {
        oneMonthWeight: 20,
        threeMonthWeight: 30,
        sixMonthWeight: 30,
        twelveMonthWeight: 20,
      },

      points:
        history.length,

      updatedAt:
        new Date().toISOString(),
    });
  } catch (error) {
    console.error(
      `Momentum API error for ${symbol}:`,
      error
    );

    return NextResponse.json(
      {
        error:
          "Unable to calculate stock momentum.",

        symbol,
      },
      {
        status: 500,
      }
    );
  }
}

function calculatePeriod(
  history: HistoryPoint[],
  tradingDays: number
): PeriodResult {
  if (history.length < 2) {
      if (
    history.length <= tradingDays
  ) {
    return {
      returnPercent: null,
      score: null,
    };
  }
    return {
      returnPercent: null,
      score: null,
    };
  }

  const latest =
    history[
      history.length - 1
    ];

  /*
    Example:

    latest index = 269

    1M:
    269 - 21 = 248

    3M:
    269 - 63 = 206
  */

  const targetIndex =
    Math.max(
      history.length -
        1 -
        tradingDays,
      0
    );

  const startingPoint =
    history[targetIndex];

  if (
    !startingPoint ||
    startingPoint.close <= 0 ||
    latest.close <= 0
  ) {
    return {
      returnPercent: null,
      score: null,
    };
  }

  const returnPercent =
    ((latest.close -
      startingPoint.close) /
      startingPoint.close) *
    100;

  return {
    returnPercent,
    score:
      calculateMomentumScore(
        returnPercent
      ),
  };
}

function calculateMomentumScore(
  returnPercent: number
) {
  /*
    First version of the model:

     0% = 50
    +5% = 60
    +10% = 70
    +20% = 90
    +25% = 100

    Negative returns lower the score
    using the same scale.
  */

  const rawScore =
    50 +
    returnPercent * 2;

  return Math.round(
    Math.min(
      Math.max(
        rawScore,
        0
      ),
      100
    )
  );
}

function calculateTechnicalScore({
  oneMonth,
  threeMonth,
  sixMonth,
  twelveMonth,
}: {
  oneMonth: PeriodResult;
  threeMonth: PeriodResult;
  sixMonth: PeriodResult;
  twelveMonth: PeriodResult;
}) {
  const components = [
    {
      score:
        oneMonth.score,
      weight: 0.2,
    },

    {
      score:
        threeMonth.score,
      weight: 0.3,
    },

    {
      score:
        sixMonth.score,
      weight: 0.3,
    },

    {
      score:
        twelveMonth.score,
      weight: 0.2,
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
        component.score !== null
    );

  if (valid.length === 0) {
    return null;
  }

  /*
    Important:

    If a stock does not yet have
    12 months of history, normalize
    the available weights.
  */

  const totalWeight =
    valid.reduce(
      (sum, component) =>
        sum +
        component.weight,
      0
    );

  const weightedScore =
    valid.reduce(
      (sum, component) =>
        sum +
        component.score *
          component.weight,
      0
    );

  return Math.round(
    weightedScore /
      totalWeight
  );
}