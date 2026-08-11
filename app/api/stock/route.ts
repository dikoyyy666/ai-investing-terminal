import {
  NextRequest,
  NextResponse,
} from "next/server";

type TwelveDataQuote = {
  symbol?: string;
  name?: string;
  close?: string;
  previous_close?: string;
  change?: string;
  percent_change?: string;
  is_market_open?: boolean;

  fifty_two_week?: {
    high?: string;
    low?: string;
  };

  status?: string;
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
    const url =
      "https://api.twelvedata.com/quote" +
      `?symbol=${encodeURIComponent(
        symbol
      )}` +
      `&apikey=${encodeURIComponent(
        apiKey
      )}`;

    const response = await fetch(
      url,
      {
        next: {
          revalidate: 300,
        },
      }
    );

    if (!response.ok) {
      throw new Error(
        `Failed to fetch ${symbol}`
      );
    }

    const data: TwelveDataQuote =
      await response.json();

    if (data.status === "error") {
      throw new Error(
        data.message ||
          `API error for ${symbol}`
      );
    }

    const price =
      Number(
        data.close || 0
      );

    const week52High =
      Number(
        data.fifty_two_week?.high ||
          0
      );

    const week52Low =
      Number(
        data.fifty_two_week?.low ||
          0
      );

    const distanceFrom52WeekHigh =
      week52High > 0
        ? ((price -
            week52High) /
            week52High) *
          100
        : null;

    const quote = {
      symbol:
        data.symbol || symbol,

      name:
        data.name || symbol,

      price,

      previousClose:
        Number(
          data.previous_close ||
            0
        ),

      change:
        Number(
          data.change || 0
        ),

      percentChange:
        Number(
          data.percent_change ||
            0
        ),

      marketOpen:
        data.is_market_open ??
        false,

      week52High:
        week52High > 0
          ? week52High
          : null,

      week52Low:
        week52Low > 0
          ? week52Low
          : null,

      distanceFrom52WeekHigh,
    };

    return NextResponse.json({
      quote,

      updatedAt:
        new Date().toISOString(),
    });
  } catch (error) {
    console.error(
      "Stock API error:",
      error
    );

    return NextResponse.json(
      {
        quote: null,
        error:
          "Unable to load stock data.",
      },
      {
        status: 500,
      }
    );
  }
}