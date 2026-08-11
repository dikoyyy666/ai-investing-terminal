import { NextResponse } from "next/server";

const SYMBOLS = ["QQQ", "SPY", "SOXX"];

type TwelveDataQuote = {
  symbol?: string;
  name?: string;
  exchange?: string;
  close?: string;
  previous_close?: string;
  change?: string;
  percent_change?: string;
  datetime?: string;
  is_market_open?: boolean;
  status?: string;
  message?: string;
};

export async function GET() {
  const apiKey = process.env.TWELVE_DATA_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      {
        error: "TWELVE_DATA_API_KEY is missing.",
      },
      {
        status: 500,
      }
    );
  }

  try {
    const quotes = await Promise.all(
      SYMBOLS.map(async (symbol) => {
        const url =
          `https://api.twelvedata.com/quote` +
          `?symbol=${symbol}` +
          `&apikey=${apiKey}`;

        const response = await fetch(url, {
          next: {
            revalidate: 300,
          },
        });

        if (!response.ok) {
          throw new Error(
            `Failed to fetch ${symbol}: ${response.status}`
          );
        }

        const data: TwelveDataQuote = await response.json();

        if (data.status === "error") {
          throw new Error(
            data.message || `API error for ${symbol}`
          );
        }

        return {
          symbol: data.symbol || symbol,
          name: data.name || symbol,

          price: Number(data.close || 0),

          previousClose: Number(
            data.previous_close || 0
          ),

          change: Number(data.change || 0),

          percentChange: Number(
            data.percent_change || 0
          ),

          marketOpen:
            data.is_market_open ?? false,

          datetime:
            data.datetime || null,
        };
      })
    );

    return NextResponse.json({
      quotes,
      updatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Quote API error:", error);

    return NextResponse.json(
      {
        error: "Unable to load market data.",
      },
      {
        status: 500,
      }
    );
  }
}