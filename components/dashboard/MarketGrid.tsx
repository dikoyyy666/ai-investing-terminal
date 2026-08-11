"use client";

import { useCallback, useEffect, useState } from "react";
import MarketCard from "./MarketCard";

type MarketQuote = {
  symbol: string;
  name: string;
  price: number;
  previousClose: number;
  change: number;
  percentChange: number;
  marketOpen: boolean;
  datetime: string | null;
};

type QuoteResponse = {
  quotes: MarketQuote[];
  updatedAt: string;
};

export default function MarketGrid() {
  const [quotes, setQuotes] = useState<MarketQuote[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadMarketData = useCallback(async () => {
    try {
      setError(null);

      const response = await fetch("/api/quotes");

      if (!response.ok) {
        throw new Error(
          "Market data request failed."
        );
      }

      const data: QuoteResponse =
        await response.json();

      setQuotes(data.quotes);
    } catch (error) {
      console.error(error);

      setError(
        "Market data is temporarily unavailable."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMarketData();

    const interval = setInterval(
      loadMarketData,
      5 * 60 * 1000
    );

    return () => clearInterval(interval);
  }, [loadMarketData]);

  const findQuote = (symbol: string) =>
    quotes.find(
      (quote) => quote.symbol === symbol
    );

  const qqq = findQuote("QQQ");
  const spy = findQuote("SPY");
  const soxx = findQuote("SOXX");

  if (error) {
    return (
      <div className="rounded-2xl border border-red-900/50 bg-red-950/20 p-5 text-sm text-red-300">
        {error}
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">

      <MarketCard
        title="NASDAQ 100"
        ticker="QQQ"
        value={
          qqq
            ? `$${qqq.price.toFixed(2)}`
            : "—"
        }
        change={qqq?.percentChange}
        status={
          qqq?.marketOpen
            ? "Market Open"
            : "Market Closed"
        }
        loading={loading}
      />

      <MarketCard
        title="S&P 500"
        ticker="SPY"
        value={
          spy
            ? `$${spy.price.toFixed(2)}`
            : "—"
        }
        change={spy?.percentChange}
        status={
          spy?.marketOpen
            ? "Market Open"
            : "Market Closed"
        }
        loading={loading}
      />

      <MarketCard
        title="Semiconductors"
        ticker="SOXX"
        value={
          soxx
            ? `$${soxx.price.toFixed(2)}`
            : "—"
        }
        change={soxx?.percentChange}
        status={
          soxx?.marketOpen
            ? "Market Open"
            : "Market Closed"
        }
        loading={loading}
      />



    </div>
  );
}