"use client";

import { useEffect, useState } from "react";

type HoldingStatus =
  | "LIVE"
  | "VERIFIED"
  | "MANUAL"
  | "UNAVAILABLE";

type Holding = {
  symbol: string;
  name: string;
  weight: number;

  forwardPE: number | null;

  earningsYield: number | null;

  yieldContribution: number | null;

  source: string;

  sourceUrl: string | null;

  dataDate: string | null;

  verified: boolean;

  updateMethod:
    | "automatic"
    | "manual"
    | "unavailable";

  status: HoldingStatus;
};

type ProxyResponse = {
  holdings: Holding[];
  updatedAt: string;
};

export default function SemiconductorProxyTable() {
  const [data, setData] =
    useState<ProxyResponse | null>(null);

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
            "Failed to load semiconductor holdings."
          );
        }

        const result =
          (await response.json()) as ProxyResponse;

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
        <p className="text-sm text-slate-500">
          Loading semiconductor holdings...
        </p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="rounded-2xl border border-red-900/40 bg-red-950/20 p-6">
        <p className="text-sm text-red-300">
          Semiconductor holdings are temporarily unavailable.
        </p>
      </div>
    );
  }

  const sortedHoldings =
    [...data.holdings].sort(
      (a, b) => b.weight - a.weight
    );

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">

      <div className="border-b border-slate-800 p-6">
        <p className="text-sm text-slate-400">
          Semiconductor Proxy Breakdown
        </p>

        <h3 className="mt-1 text-lg font-semibold text-white">
          Holdings & Forward P/E
        </h3>

        <p className="mt-2 text-xs text-slate-500">
          Each row includes source quality, data date and verification status.
        </p>
      </div>

      <div className="overflow-x-auto">

        <table className="min-w-[1200px] w-full text-left text-sm">

          <thead className="bg-slate-950/60 text-xs uppercase tracking-wide text-slate-500">

            <tr>
              <th className="px-5 py-4">
                Ticker
              </th>

              <th className="px-5 py-4">
                Company
              </th>

              <th className="px-5 py-4">
                Weight
              </th>

              <th className="px-5 py-4">
                Forward P/E
              </th>

              <th className="px-5 py-4">
                Earnings Yield
              </th>

              <th className="px-5 py-4">
                Yield Contribution
              </th>

              <th className="px-5 py-4">
                Status
              </th>

              <th className="px-5 py-4">
                Data Date
              </th>

              <th className="px-5 py-4">
                Source
              </th>
            </tr>

          </thead>

          <tbody className="divide-y divide-slate-800">

            {sortedHoldings.map(
              (holding) => (
                <tr
                  key={holding.symbol}
                  className="hover:bg-slate-800/40"
                >
                  <td className="px-5 py-4 font-semibold text-white">
                    {holding.symbol}
                  </td>

                  <td className="px-5 py-4 text-slate-400">
                    {holding.name}
                  </td>

                  <td className="px-5 py-4 text-slate-300">
                    {holding.weight.toFixed(
                      1
                    )}
                    %
                  </td>

                  <td className="px-5 py-4 text-slate-300">
                    {holding.forwardPE !==
                    null
                      ? `${holding.forwardPE.toFixed(
                          1
                        )}x`
                      : "Awaiting data"}
                  </td>

                  <td className="px-5 py-4 text-slate-300">
                    {holding.earningsYield !==
                    null
                      ? `${holding.earningsYield.toFixed(
                          2
                        )}%`
                      : "—"}
                  </td>

                  <td className="px-5 py-4 text-slate-300">
                    {holding.yieldContribution !==
                    null
                      ? `${holding.yieldContribution.toFixed(
                          3
                        )}%`
                      : "—"}
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge
                      status={
                        holding.status
                      }
                    />
                  </td>

                  <td className="px-5 py-4 text-slate-400">
                    {holding.dataDate ??
                      "—"}
                  </td>

                  <td className="px-5 py-4">
                    {holding.sourceUrl ? (
                      <a
                        href={
                          holding.sourceUrl
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:text-blue-300"
                      >
                        {holding.source}
                      </a>
                    ) : (
                      <span className="text-slate-400">
                        {holding.source}
                      </span>
                    )}
                  </td>
                </tr>
              )
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

function StatusBadge({
  status,
}: {
  status: HoldingStatus;
}) {
  const classes =
    status === "LIVE"
      ? "border-emerald-800 bg-emerald-950/40 text-emerald-400"
      : status === "VERIFIED"
        ? "border-blue-800 bg-blue-950/40 text-blue-400"
        : status === "MANUAL"
          ? "border-amber-800 bg-amber-950/40 text-amber-400"
          : "border-slate-700 bg-slate-800/60 text-slate-500";

  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-medium ${classes}`}
    >
      {status}
    </span>
  );
}