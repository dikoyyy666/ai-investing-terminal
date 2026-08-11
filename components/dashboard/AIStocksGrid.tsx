"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

type Quote = {
  symbol: string;
  name: string;
  price: number;
  previousClose: number;
  change: number;
  percentChange: number;
  marketOpen: boolean;
};

type QuotesResponse = {
  quotes: Quote[];
};

const AI_SYMBOLS = [
  "NVDA",
  "AMD",
  "AVGO",
  "MSFT",
  "META",
  "AMZN",
  "GOOG",
  "TSM",
];

export default function AIStocksGrid() {
  const [quotes, setQuotes] =
    useState<Quote[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState(false);

  useEffect(() => {
    async function loadQuotes() {
      try {
        const response =
          await fetch("/api/ai-stocks");

        if (!response.ok) {
          throw new Error(
            "Unable to load AI stocks."
          );
        }

        const data: QuotesResponse =
          await response.json();

        setQuotes(data.quotes);
      } catch (error) {
        console.error(error);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    loadQuotes();
  }, []);

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 text-sm text-slate-500">
        Loading AI stocks...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-900/40 bg-red-950/20 p-6 text-sm text-red-300">
        AI stock data is temporarily unavailable.
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

      {AI_SYMBOLS.map((symbol) => {
        const quote =
          quotes.find(
            (item) =>
              item.symbol === symbol
          );

        return (
          <AIStockCard
            key={symbol}
            symbol={symbol}
            quote={quote ?? null}
          />
        );
      })}

    </div>
  );
}

function AIStockCard({
  symbol,
  quote,
}: {
  symbol: string;
  quote: Quote | null;
}) {
  const changePositive =
    quote &&
    quote.percentChange > 0;

  const changeNegative =
    quote &&
    quote.percentChange < 0;

  const changeColor =
    changePositive
      ? "text-emerald-400"
      : changeNegative
        ? "text-red-400"
        : "text-slate-400";

  return (
    <Link
  href={`/ai-stocks/${symbol.toLowerCase()}`}
  className="block rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:border-slate-700 hover:bg-slate-800/60"
>

      <div className="flex items-start justify-between">

        <div>
          <p className="text-xl font-bold text-white">
            {symbol}
          </p>

          <p className="mt-1 text-xs text-slate-500">
            {quote?.name ?? "AI Leader"}
          </p>
        </div>

        {quote && (
          <p
            className={`text-sm font-medium ${changeColor}`}
          >
            {quote.percentChange > 0
              ? "+"
              : ""}
            {quote.percentChange.toFixed(
              2
            )}
            %
          </p>
        )}

      </div>

      <p className="mt-6 text-3xl font-bold text-white">
        {quote
          ? `$${quote.price.toFixed(2)}`
          : "—"}
      </p>

      <div className="mt-5 flex items-center justify-between border-t border-slate-800 pt-4">

        <span className="text-xs text-slate-500">
          Status
        </span>

        <span
          className={
            quote?.marketOpen
              ? "text-xs text-emerald-400"
              : "text-xs text-slate-400"
          }
        >
          {quote?.marketOpen
            ? "Market Open"
            : "Market Closed"}
        </span>

      </div>

    </Link>
  );
}