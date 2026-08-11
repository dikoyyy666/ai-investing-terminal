"use client";

import { useEffect, useState } from "react";
import MacroCard from "./MacroCard";

type MacroResponse = {
  vix: {
    value: number;
    percentChange: number;
  } | null;

  us10y: {
    value: number;
    percentChange: number;
  } | null;

  fearGreed: number | null;

  updatedAt: string;
};

function getVixStatus(value: number) {
  if (value >= 30) {
    return {
      label: "High Fear",
      color: "red" as const,
    };
  }

  if (value >= 20) {
    return {
      label: "Elevated",
      color: "yellow" as const,
    };
  }

  return {
    label: "Calm",
    color: "green" as const,
  };
}

function getYieldStatus(value: number) {
  if (value >= 4.5) {
    return {
      label: "Pressure on Growth",
      color: "red" as const,
    };
  }

  if (value >= 4) {
    return {
      label: "Watch",
      color: "yellow" as const,
    };
  }

  return {
    label: "Supportive",
    color: "green" as const,
  };
}

export default function MacroGrid() {
  const [data, setData] =
    useState<MacroResponse | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  useEffect(() => {
    async function loadMacro() {
      try {
        const response =
          await fetch("/api/macro");

        if (!response.ok) {
          throw new Error();
        }

        const result: MacroResponse =
          await response.json();

        setData(result);
      } catch {
        setError(
          "Macro data is temporarily unavailable."
        );
      } finally {
        setLoading(false);
      }
    }

    loadMacro();
  }, []);

  if (loading) {
    return (
      <div className="text-sm text-slate-500">
        Loading macro data...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-900/40 bg-red-950/20 p-4 text-sm text-red-300">
        {error}
      </div>
    );
  }

  const vixValue =
    data?.vix?.value ?? null;

  const us10yValue =
    data?.us10y?.value ?? null;

  const vixStatus =
    vixValue !== null
      ? getVixStatus(vixValue)
      : null;

  const yieldStatus =
    us10yValue !== null
      ? getYieldStatus(us10yValue)
      : null;

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">

      <MacroCard
        title="VIX"
        value={
          vixValue !== null
            ? vixValue.toFixed(2)
            : "Unavailable"
        }
        subtitle="Market volatility"
        status={vixStatus?.label}
        statusColor={vixStatus?.color}
      />

      <MacroCard
        title="US 10Y Yield"
        value={
          us10yValue !== null
            ? `${us10yValue.toFixed(2)}%`
            : "Unavailable"
        }
        subtitle="10-year Treasury"
        status={yieldStatus?.label}
        statusColor={yieldStatus?.color}
      />

      <MacroCard
        title="Fear & Greed"
        value="Coming soon"
        subtitle="Market sentiment"
        status="Sprint 1.4"
        statusColor="neutral"
      />

    </div>
  );
}