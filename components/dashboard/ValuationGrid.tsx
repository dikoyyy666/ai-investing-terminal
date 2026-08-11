"use client";

import { useEffect, useState } from "react";
import ValuationCard from "./ValuationCard";

type MarketValuation = {
  pe: number | null;
  score: number | null;
  status: string;

  config: {
    name: string;
    cheap: number;
    fairLow: number;
    fairHigh: number;
    expensive: number;
  };

  data: {
    fiveYearAverage: number | null;
tenYearAverage: number | null;
vsFiveYearAverage: number | null;
vsTenYearAverage: number | null;
    source: string;
    sourceUrl: string | null;
    dataDate: string | null;
    verified: boolean;
    updateMethod:
      | "manual"
      | "automatic"
      | "unavailable";
  };
};

type ValuationResponse = {
  overallScore: number | null;

  markets: {
    qqq: MarketValuation;
    sp500: MarketValuation;
    sox: MarketValuation;
  };

  updatedAt: string;
};

export default function ValuationGrid() {
  const [data, setData] =
    useState<ValuationResponse | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  useEffect(() => {
    async function loadValuation() {
      try {
        const response =
          await fetch("/api/valuation");

        if (!response.ok) {
          throw new Error(
            "Valuation API request failed."
          );
        }

        const result: ValuationResponse =
          await response.json();

        setData(result);
      } catch (error) {
        console.error(error);

        setError(
          "Valuation data is temporarily unavailable."
        );
      } finally {
        setLoading(false);
      }
    }

    loadValuation();
  }, []);

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 text-sm text-slate-500">
        Loading valuation data...
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="rounded-2xl border border-red-900/40 bg-red-950/20 p-5 text-sm text-red-300">
        {error}
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-3">

      <ValuationCard
        title="NASDAQ 100"
        ticker="QQQ"
        fiveYearAverage={
  data.markets.qqq.data.fiveYearAverage
}

tenYearAverage={
  data.markets.qqq.data.tenYearAverage
}

vsFiveYearAverage={
  data.markets.qqq.data.vsFiveYearAverage
}

vsTenYearAverage={
  data.markets.qqq.data.vsTenYearAverage
}
        pe={data.markets.qqq.pe}
        score={data.markets.qqq.score}
        status={data.markets.qqq.status}
        fairLow={
          data.markets.qqq.config.fairLow
        }
        fairHigh={
          data.markets.qqq.config.fairHigh
        }
        source={
          data.markets.qqq.data.source
        }
        sourceUrl={
  data.markets.qqq.data.sourceUrl
}
        dataDate={
          data.markets.qqq.data.dataDate
        }
        verified={
          data.markets.qqq.data.verified
        }
      />

<ValuationCard
  title="S&P 500"
  ticker="SPX"

  fiveYearAverage={
  data.markets.sp500.data.fiveYearAverage
}

tenYearAverage={
  data.markets.sp500.data.tenYearAverage
}

vsFiveYearAverage={
  data.markets.sp500.data.vsFiveYearAverage
}

vsTenYearAverage={
  data.markets.sp500.data.vsTenYearAverage
}
  pe={
    data.markets.sp500.pe
  }

  score={
    data.markets.sp500.score
  }

  status={
    data.markets.sp500.status
  }

  fairLow={
    data.markets.sp500.config.fairLow
  }

  fairHigh={
    data.markets.sp500.config.fairHigh
  }

  source={
    data.markets.sp500.data.source
  }

  sourceUrl={
    data.markets.sp500.data.sourceUrl
  }

  dataDate={
    data.markets.sp500.data.dataDate
  }

  verified={
    data.markets.sp500.data.verified
  }
/>

<ValuationCard
  title="Semiconductors"
  ticker="SOX"

  pe={
    data.markets.sox.pe
  }

  score={
    data.markets.sox.score
  }

  status={
    data.markets.sox.status
  }

  fairLow={
    data.markets.sox.config.fairLow
  }

  fairHigh={
    data.markets.sox.config.fairHigh
  }

  source={
    data.markets.sox.data.source
  }

  sourceUrl={
    data.markets.sox.data.sourceUrl
  }

  dataDate={
    data.markets.sox.data.dataDate
  }

  verified={
    data.markets.sox.data.verified
  }

  fiveYearAverage={
    data.markets.sox.data.fiveYearAverage
  }

  tenYearAverage={
    data.markets.sox.data.tenYearAverage
  }

  vsFiveYearAverage={
    data.markets.sox.data.vsFiveYearAverage
  }

  vsTenYearAverage={
    data.markets.sox.data.vsTenYearAverage
  }

  note="No verified public SOX Forward P/E feed is currently connected. A holdings-based semiconductor valuation proxy will be added next."
/>

    </div>
  );
}