"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  useCallback,
  useEffect,
  useState,
} from "react";

type HistoryPoint = {
  date: string;
  close: number;
};

type HistoryResponse = {
  symbol: string;

  history: HistoryPoint[];

  meta?: {
    interval?: string;
    exchange?: string | null;
    type?: string | null;
    points?: number;
  };

  updatedAt: string;
};

type ErrorResponse = {
  error?: string;
  symbol?: string;
};

type MarketChartProps = {
  symbol?: string;
  height?: number;
};

export default function MarketChart({
  symbol = "QQQ",
  height = 256,
}: MarketChartProps) {
  const normalizedSymbol =
    symbol.trim().toUpperCase();

  const [data, setData] =
    useState<HistoryPoint[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  const loadHistory =
    useCallback(async () => {
      try {
        setLoading(true);
        setError(null);
        setData([]);

        const response =
          await fetch(
            `/api/history?symbol=${encodeURIComponent(
              normalizedSymbol
            )}`,
            {
              cache: "no-store",
            }
          );

        if (!response.ok) {
          let message =
            "Historical data request failed.";

          try {
            const errorData: ErrorResponse =
              await response.json();

            if (errorData.error) {
              message =
                errorData.error;
            }
          } catch {
            // Ignore JSON parsing error.
          }

          throw new Error(message);
        }

        const result: HistoryResponse =
          await response.json();

        if (
          !Array.isArray(
            result.history
          )
        ) {
          throw new Error(
            "Invalid historical data format."
          );
        }

        const validHistory =
          result.history.filter(
            (item) =>
              typeof item.date ===
                "string" &&
              typeof item.close ===
                "number" &&
              Number.isFinite(
                item.close
              )
          );

        if (
          validHistory.length === 0
        ) {
          throw new Error(
            `No historical data available for ${normalizedSymbol}.`
          );
        }

        setData(validHistory);
      } catch (error) {
        console.error(
          `MarketChart error for ${normalizedSymbol}:`,
          error
        );

        if (
          error instanceof Error
        ) {
          setError(
            error.message
          );
        } else {
          setError(
            "Chart data is temporarily unavailable."
          );
        }
      } finally {
        setLoading(false);
      }
    }, [normalizedSymbol]);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  if (loading) {
    return (
      <div
        className="flex items-center justify-center text-sm text-slate-500"
        style={{
          height,
        }}
      >
        Loading {normalizedSymbol} chart...
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="flex flex-col items-center justify-center gap-3 text-center"
        style={{
          height,
        }}
      >
        <p className="text-sm text-red-400">
          {error}
        </p>

        <button
          type="button"
          onClick={loadHistory}
          className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs text-slate-300 transition hover:bg-slate-700 hover:text-white"
        >
          Retry
        </button>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div
        className="flex items-center justify-center text-sm text-slate-500"
        style={{
          height,
        }}
      >
        No chart data available.
      </div>
    );
  }

  return (
    <div
      className="w-full"
      style={{
        height,
      }}
    >
      <ResponsiveContainer
        width="100%"
        height="100%"
      >
        <AreaChart
          data={data}
          margin={{
            top: 10,
            right: 10,
            left: 0,
            bottom: 0,
          }}
        >
          <defs>
            <linearGradient
              id={`gradient-${normalizedSymbol}`}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="5%"
                stopColor="#3b82f6"
                stopOpacity={0.35}
              />

              <stop
                offset="95%"
                stopColor="#3b82f6"
                stopOpacity={0}
              />
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#1e293b"
            vertical={false}
          />

          <XAxis
            dataKey="date"
            tick={{
              fill: "#64748b",
              fontSize: 11,
            }}
            axisLine={false}
            tickLine={false}
            minTickGap={30}
          />

          <YAxis
            domain={[
              "dataMin - 5",
              "dataMax + 5",
            ]}
            tick={{
              fill: "#64748b",
              fontSize: 11,
            }}
            axisLine={false}
            tickLine={false}
            width={65}
            tickFormatter={(
              value: number
            ) =>
              `$${value.toFixed(
                0
              )}`
            }
          />

          <Tooltip
            contentStyle={{
              backgroundColor:
                "#0f172a",
              border:
                "1px solid #334155",
              borderRadius:
                "10px",
            }}
            labelStyle={{
              color: "#94a3b8",
            }}
            itemStyle={{
              color: "#ffffff",
            }}
            formatter={(value) => [
              typeof value ===
              "number"
                ? `$${value.toFixed(
                    2
                  )}`
                : value,
              normalizedSymbol,
            ]}
          />

          <Area
            type="monotone"
            dataKey="close"
            stroke="#3b82f6"
            strokeWidth={2}
            fill={`url(#gradient-${normalizedSymbol})`}
            dot={false}
            activeDot={{
              r: 4,
            }}
          />

        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}