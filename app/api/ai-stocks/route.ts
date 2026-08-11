import { NextResponse } from "next/server";

const SYMBOLS = [
  "NVDA",
  "AMD",
  "AVGO",
  "MSFT",
  "META",
  "AMZN",
  "GOOG",
  "TSM",
];

type TwelveDataQuote = {
  symbol?: string;
  name?: string;
  close?: string;
  previous_close?: string;
  change?: string;
  percent_change?: string;
  is_market_open?: boolean;
  status?: string;
  message?: string;
};

async function getQuote(
  symbol: string,
  apiKey: string
) {
  const url =
    "https://api.twelvedata.com/quote" +
    `?symbol=${encodeURIComponent(
      symbol
    )}` +
    `&apikey=${apiKey}`;

  const response = await fetch(url, {
    next: {
      revalidate: 300,
    },
  });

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

  return {
    symbol:
      data.symbol || symbol,

    name:
      data.name || symbol,

    price:
      Number(data.close || 0),

    previousClose:
      Number(
        data.previous_close || 0
      ),

    change:
      Number(data.change || 0),

    percentChange:
      Number(
        data.percent_change || 0
      ),

    marketOpen:
      data.is_market_open ??
      false,
  };
}

export async function GET() {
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

  try {
    const results =
      await Promise.allSettled(
        SYMBOLS.map(
          (symbol) =>
            getQuote(
              symbol,
              apiKey
            )
        )
      );

    const quotes =
      results.flatMap(
        (result) =>
          result.status ===
          "fulfilled"
            ? [result.value]
            : []
      );

    return NextResponse.json({
      quotes,

      requested:
        SYMBOLS.length,

      returned:
        quotes.length,

      updatedAt:
        new Date().toISOString(),
    });
  } catch (error) {
    console.error(
      "AI Stocks API error:",
      error
    );

    return NextResponse.json(
      {
        error:
          "Unable to load AI stock data.",
      },
      {
        status: 500,
      }
    );
  }
}