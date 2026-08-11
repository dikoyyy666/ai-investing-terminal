"use client";

import {
  useEffect,
  useState,
} from "react";

type ScoreResponse = {
  score: number;

  rating: {
    label: string;
    tone: string;
  };

  components: {
    qqq: number;
    spy: number;
    soxx: number;
    risk: number;
    rates: number;
  };
};

export default function ScoreCard() {
  const [data, setData] =
    useState<ScoreResponse | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  useEffect(() => {
    async function loadScore() {
      try {
        const response =
          await fetch("/api/score");

        if (!response.ok) {
          throw new Error();
        }

        const result: ScoreResponse =
          await response.json();

        setData(result);
      } catch {
        setError(
          "Score unavailable"
        );
      } finally {
        setLoading(false);
      }
    }

    loadScore();
  }, []);

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <p className="text-slate-400">
          Loading score...
        </p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="rounded-2xl border border-red-900/40 bg-red-950/20 p-6">
        <p className="text-red-300">
          {error}
        </p>
      </div>
    );
  }

  const scoreColor =
    data.score >= 65
      ? "text-emerald-400"
      : data.score >= 50
        ? "text-amber-400"
        : "text-red-400";

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

      <p className="text-sm text-slate-400">
        Market Score
      </p>

      <p
        className={`mt-4 text-5xl font-bold ${scoreColor}`}
      >
        {data.score}
      </p>

      <p className="mt-2 text-lg font-semibold text-white">
        {data.rating.label}
      </p>

      <div className="mt-6 space-y-4">

        <ScoreRow
          label="QQQ Momentum"
          value={data.components.qqq}
        />

        <ScoreRow
          label="SPY Momentum"
          value={data.components.spy}
        />

        <ScoreRow
          label="SOXX Momentum"
          value={data.components.soxx}
        />

        <ScoreRow
          label="Volatility"
          value={data.components.risk}
        />

        <ScoreRow
          label="Rates"
          value={data.components.rates}
        />

      </div>

    </div>
  );
}

function ScoreRow({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">

        <span className="text-sm text-slate-400">
          {label}
        </span>

        <span className="text-sm font-medium text-white">
          {value}
        </span>

      </div>

      <div className="h-2 overflow-hidden rounded-full bg-slate-800">

        <div
          className="h-full rounded-full bg-blue-500"
          style={{
            width: `${value}%`,
          }}
        />

      </div>
    </div>
  );
}