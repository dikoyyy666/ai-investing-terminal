"use client";

import {
  useEffect,
  useState,
} from "react";

type Quote = {
  symbol: string;
  name: string;

  price: number;
  previousClose: number;

  change: number;
  percentChange: number;

  marketOpen: boolean;

  week52High: number | null;
  week52Low: number | null;

  distanceFrom52WeekHigh:
    | number
    | null;
};

type QuoteResponse = {
  quote: Quote | null;
};

type ValuationResponse = {
  symbol: string;

  forwardPE: number | null;
  earningsYield: number | null;

  valuationScore:
    | number
    | null;

  valuationLabel: string;

  source: string;
  sourceUrl: string | null;

  dataDate: string | null;

  verified: boolean;
};

type MomentumPeriod = {
  returnPercent: number | null;
  score: number | null;
};

type MomentumResponse = {
  symbol: string;

  periods: {
    oneMonth: MomentumPeriod;
    threeMonth: MomentumPeriod;
    sixMonth: MomentumPeriod;
    twelveMonth: MomentumPeriod;
  };

  technicalScore:
    | number
    | null;

  updatedAt: string;
};

type GrowthResponse = {
  symbol: string;

  latestQuarter?: {
    revenue: number | null;
    revenueEnd: string | null;

    eps: number | null;
    epsEnd: string | null;
  };

  priorYearQuarter?: {
    revenue: number | null;
    revenueEnd: string | null;

    eps: number | null;
    epsEnd: string | null;
  };

  revenueGrowth: number | null;
  epsGrowth: number | null;

  revenueScore: number | null;
  epsScore: number | null;

  growthScore: number | null;
  growthLabel: string;

  source?: string;

  verified?: boolean;

  updatedAt?: string;
};

type QualityResponse = {
  symbol: string;

  grossMargin: number | null;
  operatingMargin: number | null;
  netMargin: number | null;

  grossMarginScore:
    | number
    | null;

  operatingMarginScore:
    | number
    | null;

  netMarginScore:
    | number
    | null;

  qualityScore:
    | number
    | null;

  qualityLabel: string;

  latestQuarter?: {
    revenue:
      | number
      | null;

    grossProfit:
      | number
      | null;

    operatingIncome:
      | number
      | null;

    netIncome:
      | number
      | null;

    period:
      | string
      | null;
  };

  source?: string;

  verified?: boolean;

  updatedAt?: string;
};

type StockScoreResponse = {
  symbol: string;

  score: number | null;

  rating: {
    label: string;
    tone: string;
  } | null;

  components: {
    valuation: number | null;
    momentum: number | null;
    growth: number | null;
    quality: number | null;
  };

  weights: {
    valuation: number;
    momentum: number;
    growth: number;
    quality: number;
  };

  modelCoverage: {
    available: number;
    total: number;
  };
};

type StockResearchPanelProps = {
  symbol: string;
};

export default function StockResearchPanel({
  symbol,
}: StockResearchPanelProps) {
  const [quote, setQuote] =
    useState<Quote | null>(null);

  const [
    valuation,
    setValuation,
  ] =
    useState<ValuationResponse | null>(
      null
    );

  const [
    momentum,
    setMomentum,
  ] =
    useState<MomentumResponse | null>(
      null
    );

  const [
    growth,
    setGrowth,
  ] =
    useState<GrowthResponse | null>(
      null
    );

  const [
    quality,
    setQuality,
  ] =
    useState<QualityResponse | null>(
      null
    );

  const [
    stockScore,
    setStockScore,
  ] =
    useState<StockScoreResponse | null>(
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

        const [
          quoteResponse,
          valuationResponse,
          momentumResponse,
          growthResponse,
          qualityResponse,
          stockScoreResponse,
        ] = await Promise.all([
          fetch(
            `/api/stock?symbol=${encodeURIComponent(
              symbol
            )}`
          ),

          fetch(
            `/api/stock-valuation?symbol=${encodeURIComponent(
              symbol
            )}`
          ),

          fetch(
            `/api/stock-momentum?symbol=${encodeURIComponent(
              symbol
            )}`
          ),

          fetch(
            `/api/stock-growth?symbol=${encodeURIComponent(
              symbol
            )}`
          ),

          fetch(
            `/api/stock-quality?symbol=${encodeURIComponent(
              symbol
            )}`
          ),

          fetch(
            `/api/stock-score?symbol=${encodeURIComponent(
              symbol
            )}`
          ),
        ]);

        if (!quoteResponse.ok) {
          throw new Error(
            "Stock quote request failed."
          );
        }

        const quoteData: QuoteResponse =
          await quoteResponse.json();

        if (!quoteData.quote) {
          throw new Error(
            "Stock quote unavailable."
          );
        }

        setQuote(
          quoteData.quote
        );

        if (
          valuationResponse.ok
        ) {
          const data: ValuationResponse =
            await valuationResponse.json();

          setValuation(data);
        } else {
          setValuation(null);
        }

        if (
          momentumResponse.ok
        ) {
          const data: MomentumResponse =
            await momentumResponse.json();

          setMomentum(data);
        } else {
          setMomentum(null);
        }

        if (
          growthResponse.ok
        ) {
          const data: GrowthResponse =
            await growthResponse.json();

          setGrowth(data);
        } else {
          setGrowth(null);
        }

        if (
          qualityResponse.ok
        ) {
          const data: QualityResponse =
            await qualityResponse.json();

          setQuality(data);
        } else {
          setQuality(null);
        }

        if (
          stockScoreResponse.ok
        ) {
          const data: StockScoreResponse =
            await stockScoreResponse.json();

          setStockScore(data);
        } else {
          setStockScore(null);
        }
      } catch (error) {
        console.error(
          "Stock research error:",
          error
        );

        setError(true);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [symbol]);

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 text-sm text-slate-500">
        Loading {symbol} research...
      </div>
    );
  }

  if (error || !quote) {
    return (
      <div className="rounded-2xl border border-red-900/40 bg-red-950/20 p-6 text-sm text-red-300">
        {symbol} data is temporarily unavailable.
      </div>
    );
  }

  const positive =
    quote.percentChange > 0;

  const negative =
    quote.percentChange < 0;

  const changeColor =
    positive
      ? "text-emerald-400"
      : negative
        ? "text-red-400"
        : "text-slate-400";

  const distanceColor =
    quote.distanceFrom52WeekHigh !==
      null &&
    quote.distanceFrom52WeekHigh >=
      -5
      ? "text-emerald-400"
      : quote.distanceFrom52WeekHigh !==
            null &&
          quote.distanceFrom52WeekHigh >=
            -15
        ? "text-yellow-400"
        : "text-slate-300";

  return (
    <div className="space-y-8">

      {/* MARKET */}
      <section>
        <SectionHeader
          label="MARKET"
          title="Market Snapshot"
        />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <ResearchCard
            label="Price"
            value={`$${quote.price.toFixed(
              2
            )}`}
            detail={quote.name}
          />

          <ResearchCard
            label="Day Change"
            value={`${positive ? "+" : ""}${quote.percentChange.toFixed(
              2
            )}%`}
            detail={`${
              quote.change > 0
                ? "+"
                : ""
            }${quote.change.toFixed(
              2
            )}`}
            valueClassName={
              changeColor
            }
          />

          <ResearchCard
            label="Previous Close"
            value={`$${quote.previousClose.toFixed(
              2
            )}`}
            detail="Previous trading session"
          />

          <ResearchCard
            label="Market Status"
            value={
              quote.marketOpen
                ? "Open"
                : "Closed"
            }
            detail={quote.symbol}
            valueClassName={
              quote.marketOpen
                ? "text-emerald-400"
                : "text-slate-300"
            }
          />

        </div>
      </section>

      {/* VALUATION */}
      <section>
        <SectionHeader
          label="VALUATION"
          title="Valuation Snapshot"
        />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">

          <ResearchCard
            label="Forward P/E"
            value={
              valuation?.forwardPE !==
                null &&
              valuation?.forwardPE !==
                undefined
                ? `${valuation.forwardPE.toFixed(
                    1
                  )}x`
                : "Unavailable"
            }
            detail={
              valuation?.valuationLabel ??
              "No valuation data"
            }
          />

          <ResearchCard
            label="Earnings Yield"
            value={
              valuation?.earningsYield !==
                null &&
              valuation?.earningsYield !==
                undefined
                ? `${valuation.earningsYield.toFixed(
                    2
                  )}%`
                : "Unavailable"
            }
            detail="Forward earnings yield"
          />

          <ResearchCard
            label="Valuation Score"
            value={
              valuation?.valuationScore !==
                null &&
              valuation?.valuationScore !==
                undefined
                ? `${valuation.valuationScore} / 100`
                : "Unavailable"
            }
            detail={
              valuation?.valuationLabel ??
              "No valuation score"
            }
            valueClassName={
              getScoreColor(
                valuation?.valuationScore ??
                  null
              )
            }
          />

        </div>
      </section>

      {/* GROWTH */}
      <section>
        <SectionHeader
          label="GROWTH"
          title="Fundamental Growth"
        />

        <div className="grid gap-6 xl:grid-cols-3">

          <ScoreSummaryCard
            label="Growth Score"
            score={
              growth?.growthScore ??
              null
            }
            rating={
              growth?.growthLabel ??
              "Unavailable"
            }
          />

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 xl:col-span-2">

            <p className="text-sm font-medium text-white">
              Growth Breakdown
            </p>

            <div className="mt-6 space-y-5">

              <GrowthRow
                label="Revenue YoY"
                growth={
                  growth?.revenueGrowth ??
                  null
                }
                score={
                  growth?.revenueScore ??
                  null
                }
                weight="55%"
              />

              <GrowthRow
                label="EPS YoY"
                growth={
                  growth?.epsGrowth ??
                  null
                }
                score={
                  growth?.epsScore ??
                  null
                }
                weight="45%"
              />

            </div>

          </div>

        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <ResearchCard
            label="Latest Revenue"
            value={
              growth?.latestQuarter
                ?.revenue !==
                null &&
              growth?.latestQuarter
                ?.revenue !==
                undefined
                ? formatBillions(
                    growth.latestQuarter
                      .revenue
                  )
                : "Unavailable"
            }
            detail={
              growth?.latestQuarter
                ?.revenueEnd ??
              "Latest quarter"
            }
          />

          <ResearchCard
            label="Prior-Year Revenue"
            value={
              growth?.priorYearQuarter
                ?.revenue !==
                null &&
              growth?.priorYearQuarter
                ?.revenue !==
                undefined
                ? formatBillions(
                    growth
                      .priorYearQuarter
                      .revenue
                  )
                : "Unavailable"
            }
            detail={
              growth?.priorYearQuarter
                ?.revenueEnd ??
              "Prior-year quarter"
            }
          />

          <ResearchCard
            label="Latest EPS"
            value={
              growth?.latestQuarter
                ?.eps !==
                null &&
              growth?.latestQuarter
                ?.eps !==
                undefined
                ? `$${growth.latestQuarter.eps.toFixed(
                    2
                  )}`
                : "Unavailable"
            }
            detail={
              growth?.latestQuarter
                ?.epsEnd ??
              "Latest quarter"
            }
          />

          <ResearchCard
            label="Prior-Year EPS"
            value={
              growth?.priorYearQuarter
                ?.eps !==
                null &&
              growth?.priorYearQuarter
                ?.eps !==
                undefined
                ? `$${growth.priorYearQuarter.eps.toFixed(
                    2
                  )}`
                : "Unavailable"
            }
            detail={
              growth?.priorYearQuarter
                ?.epsEnd ??
              "Prior-year quarter"
            }
          />

        </div>
      </section>

      {/* QUALITY */}
      <section>
        <SectionHeader
          label="QUALITY"
          title="Profitability Quality"
        />

        <div className="grid gap-6 xl:grid-cols-3">

          <ScoreSummaryCard
            label="Quality Score"
            score={
              quality?.qualityScore ??
              null
            }
            rating={
              quality?.qualityLabel ??
              "Unavailable"
            }
          />

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 xl:col-span-2">

            <p className="text-sm font-medium text-white">
              Margin Breakdown
            </p>

            <div className="mt-6 space-y-5">

              <QualityRow
                label="Gross Margin"
                margin={
                  quality?.grossMargin ??
                  null
                }
                score={
                  quality?.grossMarginScore ??
                  null
                }
                weight="40%"
              />

              <QualityRow
                label="Operating Margin"
                margin={
                  quality?.operatingMargin ??
                  null
                }
                score={
                  quality?.operatingMarginScore ??
                  null
                }
                weight="35%"
              />

              <QualityRow
                label="Net Margin"
                margin={
                  quality?.netMargin ??
                  null
                }
                score={
                  quality?.netMarginScore ??
                  null
                }
                weight="25%"
              />

            </div>

          </div>

        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <ResearchCard
            label="Revenue"
            value={
              quality?.latestQuarter
                ?.revenue !==
                null &&
              quality?.latestQuarter
                ?.revenue !==
                undefined
                ? formatBillions(
                    quality
                      .latestQuarter
                      .revenue
                  )
                : "Unavailable"
            }
            detail={
              quality?.latestQuarter
                ?.period ??
              "Latest quarter"
            }
          />

          <ResearchCard
            label="Gross Profit"
            value={
              quality?.latestQuarter
                ?.grossProfit !==
                null &&
              quality?.latestQuarter
                ?.grossProfit !==
                undefined
                ? formatBillions(
                    quality
                      .latestQuarter
                      .grossProfit
                  )
                : "Unavailable"
            }
            detail="Latest quarter"
          />

          <ResearchCard
            label="Operating Income"
            value={
              quality?.latestQuarter
                ?.operatingIncome !==
                null &&
              quality?.latestQuarter
                ?.operatingIncome !==
                undefined
                ? formatBillions(
                    quality
                      .latestQuarter
                      .operatingIncome
                  )
                : "Unavailable"
            }
            detail="Latest quarter"
          />

          <ResearchCard
            label="Net Income"
            value={
              quality?.latestQuarter
                ?.netIncome !==
                null &&
              quality?.latestQuarter
                ?.netIncome !==
                undefined
                ? formatBillions(
                    quality
                      .latestQuarter
                      .netIncome
                  )
                : "Unavailable"
            }
            detail="Latest quarter"
          />

        </div>
      </section>

      {/* MOMENTUM */}
      <section>
        <SectionHeader
          label="MOMENTUM"
          title="Multi-Period Momentum"
        />

        <div className="grid gap-6 xl:grid-cols-3">

          <ScoreSummaryCard
            label="Technical Score"
            score={
              momentum?.technicalScore ??
              null
            }
            rating={
              getMomentumLabel(
                momentum?.technicalScore ??
                  null
              )
            }
          />

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 xl:col-span-2">

            <p className="text-sm font-medium text-white">
              Momentum Breakdown
            </p>

            <div className="mt-6 space-y-1">

              <MomentumRow
                label="1 Month"
                period={
                  momentum?.periods
                    .oneMonth ??
                  null
                }
                weight="20%"
              />

              <MomentumRow
                label="3 Months"
                period={
                  momentum?.periods
                    .threeMonth ??
                  null
                }
                weight="30%"
              />

              <MomentumRow
                label="6 Months"
                period={
                  momentum?.periods
                    .sixMonth ??
                  null
                }
                weight="30%"
              />

              <MomentumRow
                label="12 Months"
                period={
                  momentum?.periods
                    .twelveMonth ??
                  null
                }
                weight="20%"
              />

            </div>

          </div>

        </div>
      </section>

      {/* OVERALL SCORE */}
      <section>
        <SectionHeader
          label="OVERALL SCORE"
          title={`${symbol} Investment Score`}
        />

        <div className="grid gap-6 xl:grid-cols-3">

          <ScoreSummaryCard
            label="Overall Score"
            score={
              stockScore?.score ??
              null
            }
            rating={
              stockScore?.rating?.label ??
              "Unavailable"
            }
            large
          />

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 xl:col-span-2">

            <p className="text-sm font-medium text-white">
              Score Components
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Stock Score V1.0
            </p>

            <div className="mt-6 space-y-5">

              <ScoreComponentRow
                label="Valuation"
                score={
                  stockScore?.components
                    .valuation ??
                  null
                }
                weight={
                  stockScore?.weights
                    .valuation ??
                  0
                }
              />

              <ScoreComponentRow
                label="Growth"
                score={
                  stockScore?.components
                    .growth ??
                  null
                }
                weight={
                  stockScore?.weights
                    .growth ??
                  0
                }
              />

              <ScoreComponentRow
                label="Momentum"
                score={
                  stockScore?.components
                    .momentum ??
                  null
                }
                weight={
                  stockScore?.weights
                    .momentum ??
                  0
                }
              />

              <ScoreComponentRow
                label="Quality"
                score={
                  stockScore?.components
                    .quality ??
                  null
                }
                weight={
                  stockScore?.weights
                    .quality ??
                  0
                }
              />

            </div>

            <div className="mt-6 border-t border-slate-800 pt-4">

              <p className="text-xs text-slate-500">
                Model Coverage
              </p>

              <p className="mt-2 text-sm font-medium text-white">
                {stockScore
                  ? `${stockScore.modelCoverage.available} / ${stockScore.modelCoverage.total} components`
                  : "Unavailable"}
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* PRICE POSITION */}
      <section>
        <SectionHeader
          label="PRICE POSITION"
          title="52-Week Range"
        />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <ResearchCard
            label="52W High"
            value={
              quote.week52High !==
              null
                ? `$${quote.week52High.toFixed(
                    2
                  )}`
                : "Unavailable"
            }
            detail="52-week high"
          />

          <ResearchCard
            label="52W Low"
            value={
              quote.week52Low !==
              null
                ? `$${quote.week52Low.toFixed(
                    2
                  )}`
                : "Unavailable"
            }
            detail="52-week low"
          />

          <ResearchCard
            label="Distance to 52W High"
            value={
              quote.distanceFrom52WeekHigh !==
              null
                ? `${quote.distanceFrom52WeekHigh.toFixed(
                    1
                  )}%`
                : "Unavailable"
            }
            detail="Current price vs 52W high"
            valueClassName={
              distanceColor
            }
          />

          <ResearchCard
            label="52W Position"
            value={
              calculate52WeekPosition(
                quote.price,
                quote.week52Low,
                quote.week52High
              )
            }
            detail="Position inside 52W range"
          />

        </div>
      </section>

      {/* SOURCES */}
      <section className="grid gap-4 md:grid-cols-3">

        {valuation && (
          <SourceCard
            title="Valuation Source"
            source={
              valuation.source
            }
            sourceUrl={
              valuation.sourceUrl
            }
            verified={
              valuation.verified
            }
            date={
              valuation.dataDate
            }
          />
        )}

        {growth && (
          <SourceCard
            title="Growth Source"
            source={
              growth.source ??
              "SEC EDGAR Company Facts"
            }
            sourceUrl={null}
            verified={
              growth.verified ??
              false
            }
            date={
              growth.updatedAt ??
              null
            }
          />
        )}

        {quality && (
          <SourceCard
            title="Quality Source"
            source={
              quality.source ??
              "SEC EDGAR Company Facts"
            }
            sourceUrl={null}
            verified={
              quality.verified ??
              false
            }
            date={
              quality.updatedAt ??
              null
            }
          />
        )}

      </section>

    </div>
  );
}

function ScoreSummaryCard({
  label,
  score,
  rating,
  large = false,
}: {
  label: string;
  score: number | null;
  rating: string;
  large?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

      <p className="text-sm text-slate-400">
        {label}
      </p>

      <div className="mt-4 flex items-end gap-2">

        <p
          className={`${
            large
              ? "text-5xl"
              : "text-4xl"
          } font-bold ${getScoreColor(
            score
          )}`}
        >
          {score !== null
            ? score
            : "—"}
        </p>

        <p className="pb-1 text-sm text-slate-500">
          / 100
        </p>

      </div>

      <p className="mt-3 text-sm font-medium text-slate-300">
        {rating}
      </p>

      <ScoreBar
        score={score}
      />

    </div>
  );
}

function GrowthRow({
  label,
  growth,
  score,
  weight,
}: {
  label: string;
  growth: number | null;
  score: number | null;
  weight: string;
}) {
  const growthColor =
    growth === null
      ? "text-slate-500"
      : growth > 0
        ? "text-emerald-400"
        : growth < 0
          ? "text-red-400"
          : "text-slate-300";

  return (
    <div className="grid grid-cols-3 items-center gap-4 border-b border-slate-800 pb-4 last:border-0">

      <div>
        <p className="text-sm text-slate-300">
          {label}
        </p>

        <p className="mt-1 text-xs text-slate-600">
          Weight {weight}
        </p>
      </div>

      <div className="text-right">

        <p className="text-xs text-slate-500">
          Growth
        </p>

        <p
          className={`mt-1 font-semibold ${growthColor}`}
        >
          {growth !== null
            ? `${growth > 0 ? "+" : ""}${growth.toFixed(
                1
              )}%`
            : "—"}
        </p>

      </div>

      <div className="text-right">

        <p className="text-xs text-slate-500">
          Score
        </p>

        <p
          className={`mt-1 font-semibold ${getScoreColor(
            score
          )}`}
        >
          {score !== null
            ? `${score} / 100`
            : "—"}
        </p>

      </div>

    </div>
  );
}

function QualityRow({
  label,
  margin,
  score,
  weight,
}: {
  label: string;
  margin: number | null;
  score: number | null;
  weight: string;
}) {
  const marginColor =
    margin === null
      ? "text-slate-500"
      : margin >= 20
        ? "text-emerald-400"
        : margin >= 10
          ? "text-yellow-400"
          : margin >= 0
            ? "text-orange-400"
            : "text-red-400";

  return (
    <div className="grid grid-cols-3 items-center gap-4 border-b border-slate-800 pb-4 last:border-0">

      <div>
        <p className="text-sm text-slate-300">
          {label}
        </p>

        <p className="mt-1 text-xs text-slate-600">
          Weight {weight}
        </p>
      </div>

      <div className="text-right">

        <p className="text-xs text-slate-500">
          Margin
        </p>

        <p
          className={`mt-1 font-semibold ${marginColor}`}
        >
          {margin !== null
            ? `${margin.toFixed(
                1
              )}%`
            : "—"}
        </p>

      </div>

      <div className="text-right">

        <p className="text-xs text-slate-500">
          Score
        </p>

        <p
          className={`mt-1 font-semibold ${getScoreColor(
            score
          )}`}
        >
          {score !== null
            ? `${score} / 100`
            : "—"}
        </p>

      </div>

    </div>
  );
}

function MomentumRow({
  label,
  period,
  weight,
}: {
  label: string;
  period: MomentumPeriod | null;
  weight: string;
}) {
  const returnPercent =
    period?.returnPercent ??
    null;

  const score =
    period?.score ??
    null;

  const returnColor =
    returnPercent === null
      ? "text-slate-500"
      : returnPercent > 0
        ? "text-emerald-400"
        : returnPercent < 0
          ? "text-red-400"
          : "text-slate-300";

  return (
    <div className="grid grid-cols-4 items-center gap-3 border-b border-slate-800 py-4 last:border-0">

      <div>
        <p className="text-sm font-medium text-slate-300">
          {label}
        </p>

        <p className="mt-1 text-xs text-slate-600">
          Weight {weight}
        </p>
      </div>

      <div className="text-right">

        <p className="text-xs text-slate-500">
          Return
        </p>

        <p
          className={`mt-1 text-sm font-semibold ${returnColor}`}
        >
          {returnPercent !== null
            ? `${returnPercent > 0 ? "+" : ""}${returnPercent.toFixed(
                1
              )}%`
            : "—"}
        </p>

      </div>

      <div className="text-right">

        <p className="text-xs text-slate-500">
          Score
        </p>

        <p
          className={`mt-1 text-sm font-semibold ${getScoreColor(
            score
          )}`}
        >
          {score !== null
            ? `${score} / 100`
            : "—"}
        </p>

      </div>

      <div className="pl-2">
        <MiniScoreBar
          score={score}
        />
      </div>

    </div>
  );
}

function ScoreComponentRow({
  label,
  score,
  weight,
}: {
  label: string;
  score: number | null;
  weight: number;
}) {
  return (
    <div>

      <div className="flex items-center justify-between">

        <div>
          <p className="text-sm text-slate-300">
            {label}
          </p>

          <p className="mt-1 text-xs text-slate-600">
            Weight {weight}%
          </p>
        </div>

        <p
          className={`text-sm font-semibold ${getScoreColor(
            score
          )}`}
        >
          {score !== null
            ? `${score} / 100`
            : "Unavailable"}
        </p>

      </div>

      <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-800">

        <div
          className="h-full rounded-full bg-blue-500"
          style={{
            width: `${
              score !== null
                ? Math.min(
                    Math.max(
                      score,
                      0
                    ),
                    100
                  )
                : 0
            }%`,
          }}
        />

      </div>

    </div>
  );
}

function SourceCard({
  title,
  source,
  sourceUrl,
  verified,
  date,
}: {
  title: string;
  source: string;
  sourceUrl: string | null;
  verified: boolean;
  date: string | null;
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">

      <p className="text-xs text-slate-500">
        {title}
      </p>

      {sourceUrl ? (
        <a
          href={sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 block text-sm text-blue-400 hover:text-blue-300"
        >
          {source}
        </a>
      ) : (
        <p className="mt-2 text-sm text-slate-300">
          {source}
        </p>
      )}

      <div className="mt-4 flex items-center justify-between">

        <p
          className={
            verified
              ? "text-xs text-emerald-400"
              : "text-xs text-amber-400"
          }
        >
          {verified
            ? "✓ Verified"
            : "Unverified"}
        </p>

        <p className="text-xs text-slate-600">
          {date ??
            "No date"}
        </p>

      </div>

    </div>
  );
}

function SectionHeader({
  label,
  title,
}: {
  label: string;
  title: string;
}) {
  return (
    <div className="mb-4">

      <p className="text-sm font-medium text-blue-400">
        {label}
      </p>

      <h2 className="mt-1 text-xl font-semibold text-white">
        {title}
      </h2>

    </div>
  );
}

function ResearchCard({
  label,
  value,
  detail,
  valueClassName = "text-white",
}: {
  label: string;
  value: string;
  detail: string;
  valueClassName?: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

      <p className="text-sm text-slate-400">
        {label}
      </p>

      <p
        className={`mt-3 text-2xl font-bold ${valueClassName}`}
      >
        {value}
      </p>

      <p className="mt-2 text-sm text-slate-500">
        {detail}
      </p>

    </div>
  );
}

function ScoreBar({
  score,
}: {
  score: number | null;
}) {
  const safeScore =
    score === null
      ? 0
      : Math.min(
          Math.max(
            score,
            0
          ),
          100
        );

  return (
    <div className="mt-5">

      <div className="h-2 overflow-hidden rounded-full bg-slate-800">

        <div
          className="h-full rounded-full bg-blue-500"
          style={{
            width: `${safeScore}%`,
          }}
        />

      </div>

    </div>
  );
}

function MiniScoreBar({
  score,
}: {
  score: number | null;
}) {
  const safeScore =
    score === null
      ? 0
      : Math.min(
          Math.max(
            score,
            0
          ),
          100
        );

  return (
    <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">

      <div
        className="h-full rounded-full bg-blue-500"
        style={{
          width: `${safeScore}%`,
        }}
      />

    </div>
  );
}

function formatBillions(
  value: number
) {
  if (
    Math.abs(value) >=
    1_000_000_000
  ) {
    return `$${(
      value /
      1_000_000_000
    ).toFixed(2)}B`;
  }

  if (
    Math.abs(value) >=
    1_000_000
  ) {
    return `$${(
      value /
      1_000_000
    ).toFixed(2)}M`;
  }

  return `$${value.toLocaleString()}`;
}

function calculate52WeekPosition(
  price: number,
  low: number | null,
  high: number | null
) {
  if (
    low === null ||
    high === null ||
    high <= low
  ) {
    return "Unavailable";
  }

  const position =
    ((price - low) /
      (high - low)) *
    100;

  return `${Math.min(
    Math.max(
      position,
      0
    ),
    100
  ).toFixed(0)}%`;
}

function getMomentumLabel(
  score: number | null
) {
  if (score === null) {
    return "Momentum unavailable";
  }

  if (score >= 80) {
    return "Strong Momentum";
  }

  if (score >= 65) {
    return "Positive Momentum";
  }

  if (score >= 45) {
    return "Neutral Momentum";
  }

  if (score >= 30) {
    return "Weak Momentum";
  }

  return "Negative Momentum";
}

function getScoreColor(
  score: number | null
) {
  if (score === null) {
    return "text-slate-400";
  }

  if (score >= 80) {
    return "text-emerald-400";
  }

  if (score >= 65) {
    return "text-green-400";
  }

  if (score >= 45) {
    return "text-yellow-400";
  }

  if (score >= 30) {
    return "text-orange-400";
  }

  return "text-red-400";
}