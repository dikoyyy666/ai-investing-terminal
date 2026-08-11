"use client";

import {
  useEffect,
  useState,
} from "react";

type MarketQuote = {
  symbol: string;
  marketOpen: boolean;
};

type QuoteResponse = {
  quotes: MarketQuote[];
};

export default function Navbar() {
  const [marketOpen, setMarketOpen] =
    useState<boolean | null>(null);

  useEffect(() => {
    async function loadStatus() {
      try {
        const response =
          await fetch("/api/quotes");

        if (!response.ok) {
          throw new Error();
        }

        const data: QuoteResponse =
          await response.json();

        const qqq =
          data.quotes.find(
            (quote) =>
              quote.symbol === "QQQ"
          );

        setMarketOpen(
          qqq?.marketOpen ?? false
        );
      } catch {
        setMarketOpen(null);
      }
    }

    loadStatus();
  }, []);

  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-800 bg-slate-950/80 px-8">

      <div>
        <h1 className="text-lg font-semibold text-white">
          AI Investing Terminal
        </h1>

        <p className="text-xs text-slate-500">
          Market Intelligence Platform
        </p>
      </div>

      <div className="flex items-center gap-4">

        <div className="hidden text-right md:block">
          <p className="text-xs text-slate-500">
            Market Status
          </p>

          {marketOpen === null ? (
            <p className="text-sm text-slate-500">
              Checking...
            </p>
          ) : marketOpen ? (
            <p className="text-sm font-medium text-emerald-400">
              ● Market Open
            </p>
          ) : (
            <p className="text-sm font-medium text-slate-400">
              ● Market Closed
            </p>
          )}
        </div>

        <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-slate-900">
          🔔
        </button>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-bold">
          K
        </div>

      </div>

    </header>
  );
}