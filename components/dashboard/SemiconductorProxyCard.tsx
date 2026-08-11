"use client";

import { useEffect, useState } from "react";

type ProxyData = {
  forwardPE: number | null;
  earningsYield: number | null;

  coverage: number;
  totalHoldings: number;

  coveredWeight: number;
  missingWeight: number;

  confidence:
    | "Low"
    | "Medium"
    | "High";

  confidenceScore: number;

  confidenceBreakdown: {
    coverage: number;
    verification: number;
    freshness: number;
    outlier: number;
  };
};

type QualityData = {
  verifiedWeight: number;
  manualWeight: number;
  verifiedCoverage: number;
  manualCoverage: number;
};

type SemiconductorProxyResponse = {
  proxy: ProxyData;
  quality: QualityData;
  methodology: string;
  warning: string;
  updatedAt: string;
};

export default function SemiconductorProxyCard() {
  const [data, setData] =
    useState<SemiconductorProxyResponse | null>(
      null
    );

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        setError(false);

        const response = await fetch(
          "/api/semiconductor-proxy",
          {
            cache: "no-store",
          }
        );

        if (!response.ok) {
          throw new Error(
            "Failed to load semiconductor proxy"
          );
        }

        const result =
          (await response.json()) as SemiconductorProxyResponse;

        setData(result);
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
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <p className="text-sm text-slate-400">
          Loading semiconductor valuation...
        </p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="rounded-2xl border border-red-900/50 bg-slate-900 p-6">
        <p className="text-sm text-red-400">
          Semiconductor valuation unavailable.
        </p>
      </div>
    );
  }

  const confidenceColor =
    data.proxy.confidence === "High"
      ? "text-emerald-400"
      : data.proxy.confidence === "Medium"
        ? "text-yellow-400"
        : "text-red-400";

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

      {/* HEADER */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-400">
            Semiconductor Valuation Proxy
          </p>

          <h2 className="mt-2 text-2xl font-bold text-white">
            {data.proxy.forwardPE !== null
              ? `${data.proxy.forwardPE.toFixed(1)}x`
              : "—"}
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Proxy Forward P/E
          </p>
        </div>

        <div className="text-right">
          <p className="text-xs text-slate-500">
            Confidence
          </p>

          <p
            className={`mt-1 font-semibold ${confidenceColor}`}
          >
            {data.proxy.confidence}
          </p>
        </div>
      </div>

      {/* MODEL METRICS */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-xl bg-slate-950/60 p-4">
          <p className="text-xs text-slate-500">
            Coverage
          </p>

          <p className="mt-2 text-lg font-semibold text-white">
            {data.proxy.coverage}
            {" / "}
            {data.proxy.totalHoldings}
          </p>
        </div>

        <div className="rounded-xl bg-slate-950/60 p-4">
          <p className="text-xs text-slate-500">
            Covered Weight
          </p>

          <p className="mt-2 text-lg font-semibold text-white">
            {data.proxy.coveredWeight.toFixed(1)}%
          </p>
        </div>

        <div className="rounded-xl bg-slate-950/60 p-4">
          <p className="text-xs text-slate-500">
            Earnings Yield
          </p>

          <p className="mt-2 text-lg font-semibold text-white">
            {data.proxy.earningsYield !== null
              ? `${data.proxy.earningsYield.toFixed(2)}%`
              : "—"}
          </p>
        </div>

        <div className="rounded-xl bg-slate-950/60 p-4">
          <p className="text-xs text-slate-500">
            Missing Weight
          </p>

          <p className="mt-2 text-lg font-semibold text-white">
            {data.proxy.missingWeight.toFixed(1)}%
          </p>
        </div>

      </div>

      {/* CONFIDENCE SCORE */}
      <div className="mt-6 border-t border-slate-800 pt-5">

        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-white">
              Confidence Score
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Composite score based on coverage,
              verification, freshness and outlier risk.
            </p>
          </div>

          <div className="text-right">
            <p
              className={`text-3xl font-bold ${confidenceColor}`}
            >
              {data.proxy.confidenceScore}
            </p>

            <p className="mt-1 text-xs text-slate-500">
              / 100
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <ConfidenceMetric
            label="Coverage"
            value={
              data.proxy.confidenceBreakdown
                .coverage
            }
          />

          <ConfidenceMetric
            label="Verification"
            value={
              data.proxy.confidenceBreakdown
                .verification
            }
          />

          <ConfidenceMetric
            label="Freshness"
            value={
              data.proxy.confidenceBreakdown
                .freshness
            }
          />

          <ConfidenceMetric
            label="Outlier Quality"
            value={
              data.proxy.confidenceBreakdown
                .outlier
            }
          />

        </div>
      </div>

      {/* DATA QUALITY */}
      <div className="mt-6 border-t border-slate-800 pt-5">

        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-white">
              Data Quality
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Distinguishes verified data from
              manual test inputs.
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <div className="rounded-xl bg-slate-950/60 p-4">
            <p className="text-xs text-slate-500">
              Verified Weight
            </p>

            <p className="mt-2 text-lg font-semibold text-emerald-400">
              {data.quality.verifiedWeight.toFixed(1)}%
            </p>
          </div>

          <div className="rounded-xl bg-slate-950/60 p-4">
            <p className="text-xs text-slate-500">
              Manual Weight
            </p>

            <p className="mt-2 text-lg font-semibold text-amber-400">
              {data.quality.manualWeight.toFixed(1)}%
            </p>
          </div>

          <div className="rounded-xl bg-slate-950/60 p-4">
            <p className="text-xs text-slate-500">
              Verified Holdings
            </p>

            <p className="mt-2 text-lg font-semibold text-white">
              {data.quality.verifiedCoverage}
              {" / "}
              {data.proxy.totalHoldings}
            </p>
          </div>

          <div className="rounded-xl bg-slate-950/60 p-4">
            <p className="text-xs text-slate-500">
              Manual Holdings
            </p>

            <p className="mt-2 text-lg font-semibold text-white">
              {data.quality.manualCoverage}
              {" / "}
              {data.proxy.totalHoldings}
            </p>
          </div>

        </div>
      </div>

      {/* WARNING */}
      <div className="mt-6 rounded-xl border border-amber-900/40 bg-amber-950/20 p-4">
        <p className="text-xs font-medium text-amber-400">
          Data Warning
        </p>

        <p className="mt-2 text-xs leading-5 text-amber-200/70">
          {data.warning}
        </p>
      </div>

      {/* METHODOLOGY */}
      <div className="mt-6 border-t border-slate-800 pt-4">
        <p className="text-xs text-slate-500">
          Methodology
        </p>

        <p className="mt-2 text-xs leading-5 text-slate-500">
          {data.methodology}
        </p>
      </div>

    </div>
  );
}

function ConfidenceMetric({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  const barColor =
    value >= 75
      ? "bg-emerald-500"
      : value >= 50
        ? "bg-yellow-500"
        : "bg-red-500";

  return (
    <div className="rounded-xl bg-slate-950/60 p-4">

      <div className="flex items-center justify-between">
        <p className="text-xs text-slate-500">
          {label}
        </p>

        <p className="text-sm font-semibold text-white">
          {value}
        </p>
      </div>

      <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">
        <div
          className={`h-full rounded-full ${barColor}`}
          style={{
            width: `${Math.min(
              Math.max(value, 0),
              100
            )}%`,
          }}
        />
      </div>

    </div>
  );
}