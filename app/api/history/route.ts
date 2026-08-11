import {
  NextRequest,
  NextResponse,
} from "next/server";

type TimeSeriesValue = {
  datetime: string;
  open?: string;
  high?: string;
  low?: string;
  close?: string;
  volume?: string;
};

type TimeSeriesResponse = {
  meta?: {
    symbol?: string;
    interval?: string;
    currency?: string;
    exchange_timezone?: string;
    exchange?: string;
    type?: string;
  };

  values?: TimeSeriesValue[];

  status?: string;
  code?: number;
  message?: string;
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

  const rawSymbol =
    request.nextUrl.searchParams.get(
      "symbol"
    ) || "QQQ";

  const symbol =
    rawSymbol
      .trim()
      .toUpperCase();

  if (!symbol) {
    return NextResponse.json(
      {
        error:
          "A valid symbol is required.",
      },
      {
        status: 400,
      }
    );
  }

  try {
    const url =
      "https://api.twelvedata.com/time_series" +
      `?symbol=${encodeURIComponent(
        symbol
      )}` +
      "&interval=1day" +
      "&outputsize=30" +
      "&order=DESC" +
      `&apikey=${encodeURIComponent(
        apiKey
      )}`;

    const response =
      await fetch(url, {
        next: {
          /*
            Historical daily data does not need
            to be requested every page refresh.

            1 hour cache helps avoid exhausting
            Twelve Data free API credits.
          */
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

    /*
      Twelve Data often returns HTTP 200
      even when the actual API response
      contains an error.
    */
    if (data.status === "error") {
      console.error(
        `Twelve Data error for ${symbol}:`,
        data
      );

      return NextResponse.json(
        {
          error:
            data.message ||
            "Historical data provider returned an error.",

          provider:
            "Twelve Data",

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
      data.values.length === 0
    ) {
      return NextResponse.json(
        {
          error:
            `No historical data was returned for ${symbol}.`,

          symbol,
        },
        {
          status: 404,
        }
      );
    }

    const history =
      data.values
        .map((item) => {
          const close =
            Number(item.close);

          if (
            !item.datetime ||
            !Number.isFinite(close)
          ) {
            return null;
          }

          return {
            date:
              item.datetime,

            close,
          };
        })
        .filter(
          (
            item
          ): item is {
            date: string;
            close: number;
          } =>
            item !== null
        )
        .reverse();

    if (history.length === 0) {
      return NextResponse.json(
        {
          error:
            `Historical data for ${symbol} contained no valid price points.`,

          symbol,
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      symbol:
        data.meta?.symbol ||
        symbol,

      history,

      meta: {
        interval:
          data.meta?.interval ??
          "1day",

        exchange:
          data.meta?.exchange ??
          null,

        type:
          data.meta?.type ??
          null,

        points:
          history.length,
      },

      updatedAt:
        new Date().toISOString(),
    });
  } catch (error) {
    console.error(
      `History API error for ${symbol}:`,
      error
    );

    return NextResponse.json(
      {
        error:
          "Unable to load historical market data.",

        symbol,
      },
      {
        status: 500,
      }
    );
  }
}