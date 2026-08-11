"use client";

import { useEffect, useState } from "react";

type Quote = {
  symbol: string;
  price: number;
  percentChange: number;
  marketOpen: boolean;
};

type QuotesResponse = {
  quotes: Quote[];
};

type Sp500Valuation = {
  pe: number | null;
  score: number | null;
  status: string;

  data: {
    fiveYearAverage: number | null;
    tenYearAverage: number | null;
    vsFiveYearAverage: number | null;
    vsTenYearAverage: number | null;

    source: string;
    sourceUrl: string | null;

    dataDate: string | null;
    verified: boolean;
  };
};

type ValuationResponse = {
  markets: {
    sp500: Sp500Valuation;
  };
};

type ScoreResponse = {
  components: {
    spy: number;
  };
};

export default function Sp500ResearchPanel() {
  const [price, setPrice] =
    useState<Quote | null>(null);

  const [valuation, setValuation] =
    useState<Sp500Valuation | null>(null);

  const [momentum, setMomentum] =
    useState<number | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        const [
          quotesResponse,
          valuationResponse,
          scoreResponse,
        ] = await Promise.all([
          fetch("/api/quotes"),
          fetch("/api/valuation"),
          fetch("/api/score"),
        ]);

        if (
          !quotesResponse.ok ||
          !valuationResponse.ok ||
          !scoreResponse.ok
        ) {
          throw new Error(
            "Unable to load S&P 500 research data."
          );
        }

        const quotesData: QuotesResponse =
          await quotesResponse.json();

        const valuationData: ValuationResponse =
          await valuationResponse.json();

        const scoreData: ScoreResponse =
          await scoreResponse.json();

        const spy =
          quotesData.quotes.find(
            (quote) =>
              quote.symbol === "SPY"
          );

        setPrice(spy ?? null);

        setValuation(
          valuationData.markets.sp500
        );

        setMomentum(
          scoreData.components.spy
        );
      } catch (error) {
        console.error(error);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 text-sm text-slate-500">
        Loading S&P 500 research...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-900/40 bg-red-950/20 p-6 text-sm text-red-300">
        S&P 500 research is temporarily unavailable.
      </div>
    );
  }

  return (
    <section className="grid gap-4 xl:grid-cols-4">

      <ResearchCard
        label="SPY Price"
        value={
          price
            ? `$${price.price.toFixed(2)}`
            : "Unavailable"
        }
        detail={
          price
            ? `${price.percentChange > 0 ? "+" : ""}${price.percentChange.toFixed(2)}%`
            : ""
        }
      />

      <ResearchCard
        label="Forward P/E"
        value={
          valuation?.pe !== null &&
          valuation?.pe !== undefined
            ? `${valuation.pe.toFixed(1)}x`
            : "Unavailable"
        }
        detail={
          valuation?.status ??
          ""
        }
      />

      <ResearchCard
        label="SPY Momentum"
        value={
          momentum !== null
            ? `${momentum} / 100`
            : "Unavailable"
        }
        detail="Market Score component"
      />

      <ResearchCard
        label="vs 10Y Average"
        value={
          valuation?.data.vsTenYearAverage !==
            null &&
          valuation?.data.vsTenYearAverage !==
            undefined
            ? `${valuation.data.vsTenYearAverage > 0 ? "+" : ""}${valuation.data.vsTenYearAverage.toFixed(1)}%`
            : "Unavailable"
        }
        detail={
          valuation?.data.tenYearAverage !==
            null &&
          valuation?.data.tenYearAverage !==
            undefined
            ? `10Y average ${valuation.data.tenYearAverage.toFixed(1)}x`
            : ""
        }
      />

      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 xl:col-span-2">

        <p className="text-sm text-slate-400">
          Historical Valuation
        </p>

        <div className="mt-5 space-y-4">

          <ComparisonRow
            label="Current Forward P/E"
            value={
              valuation?.pe !== null &&
              valuation?.pe !== undefined
                ? `${valuation.pe.toFixed(1)}x`
                : "—"
            }
          />

          <ComparisonRow
            label="5Y Average"
            value={
              valuation?.data.fiveYearAverage !==
                null &&
              valuation?.data.fiveYearAverage !==
                undefined
                ? `${valuation.data.fiveYearAverage.toFixed(1)}x`
                : "—"
            }
          />

          <ComparisonRow
            label="vs 5Y Average"
            value={
              valuation?.data.vsFiveYearAverage !==
                null &&
              valuation?.data.vsFiveYearAverage !==
                undefined
                ? `${valuation.data.vsFiveYearAverage > 0 ? "+" : ""}${valuation.data.vsFiveYearAverage.toFixed(1)}%`
                : "—"
            }
          />

          <ComparisonRow
            label="10Y Average"
            value={
              valuation?.data.tenYearAverage !==
                null &&
              valuation?.data.tenYearAverage !==
                undefined
                ? `${valuation.data.tenYearAverage.toFixed(1)}x`
                : "—"
            }
          />

          <ComparisonRow
            label="vs 10Y Average"
            value={
              valuation?.data.vsTenYearAverage !==
                null &&
              valuation?.data.vsTenYearAverage !==
                undefined
                ? `${valuation.data.vsTenYearAverage > 0 ? "+" : ""}${valuation.data.vsTenYearAverage.toFixed(1)}%`
                : "—"
            }
          />

        </div>

      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 xl:col-span-2">

        <p className="text-sm text-slate-400">
          Data Source
        </p>

        {valuation?.data.sourceUrl ? (
          <a
            href={valuation.data.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 block text-lg font-semibold text-blue-400 hover:text-blue-300"
          >
            {valuation.data.source}
          </a>
        ) : (
          <p className="mt-4 text-lg font-semibold text-white">
            {valuation?.data.source ??
              "No source"}
          </p>
        )}

        <p className="mt-2 text-sm text-slate-500">
          Data date:
          {" "}
          {valuation?.data.dataDate ??
            "Unavailable"}
        </p>

        <p
          className={
            valuation?.data.verified
              ? "mt-4 text-sm text-emerald-400"
              : "mt-4 text-sm text-amber-400"
          }
        >
          {valuation?.data.verified
            ? "✓ Verified source"
            : "Unverified source"}
        </p>

      </div>

    </section>
  );
}

function ResearchCard({
  label,
  value,
  detail,
}: {
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

      <p className="text-sm text-slate-400">
        {label}
      </p>

      <p className="mt-3 text-2xl font-bold text-white">
        {value}
      </p>

      <p className="mt-2 text-sm text-slate-500">
        {detail}
      </p>

    </div>
  );
}

function ComparisonRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between border-b border-slate-800 pb-3 last:border-0">

      <span className="text-sm text-slate-400">
        {label}
      </span>

      <span className="font-medium text-white">
        {value}
      </span>

    </div>
  );
}