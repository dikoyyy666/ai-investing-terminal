type ValuationCardProps = {
    note?: string;

  title: string;
  ticker: string;

  pe: number | null;
  score: number | null;
  status: string;

  fairLow: number;
  fairHigh: number;

  source?: string;
  sourceUrl?: string | null;

  dataDate?: string | null;

  verified?: boolean;

  fiveYearAverage?: number | null;
  tenYearAverage?: number | null;

  vsFiveYearAverage?: number | null;
  vsTenYearAverage?: number | null;
};

export default function ValuationCard({
  note,
  title,
  ticker,
  pe,
  score,
  status,
  fairLow,
  fairHigh,
  source,
  sourceUrl,
  dataDate,
  verified = false,
  fiveYearAverage = null,
  tenYearAverage = null,
  vsFiveYearAverage = null,
  vsTenYearAverage = null,
}: ValuationCardProps) {
  const statusColor =
    status === "Very Cheap" ||
    status === "Cheap"
      ? "text-emerald-400"
      : status === "Fair"
        ? "text-blue-400"
        : status === "Expensive" ||
            status === "Very Expensive"
          ? "text-red-400"
          : "text-slate-500";

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">

      {/* HEADER */}
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-400">
            {title}
          </p>

          <p className="mt-1 text-xs text-slate-600">
            {ticker}
          </p>
        </div>

        {score !== null && (
          <div className="text-right">
            <p className="text-xs text-slate-500">
              Valuation Score
            </p>

            <p className="font-semibold text-white">
              {score}
            </p>
          </div>
        )}
      </div>

      {/* FORWARD PE */}
      <div className="mt-5">
        <p className="text-xs text-slate-500">
          Forward P/E
        </p>

        <p className="mt-1 text-3xl font-bold text-white">
          {pe !== null
            ? `${pe.toFixed(1)}x`
            : "Awaiting data"}
        </p>
      </div>

      {/* FAIR RANGE */}
      <div className="mt-4 flex items-end justify-between">
        <div>
          <p className="text-xs text-slate-500">
            Fair Range
          </p>

          <p className="mt-1 text-sm text-slate-300">
            {fairLow}–{fairHigh}x
          </p>
        </div>

        <p
          className={`text-sm font-medium ${statusColor}`}
        >
          {status}
        </p>
      </div>

      {/* HISTORICAL COMPARISON */}
      {(fiveYearAverage !== null ||
        tenYearAverage !== null) && (
        <div className="mt-5 border-t border-slate-800 pt-4">

          <p className="text-xs text-slate-500">
            Historical Comparison
          </p>

          <div className="mt-3 space-y-3">

            {fiveYearAverage !== null && (
              <>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">
                    5Y Average
                  </span>

                  <span className="text-white">
                    {fiveYearAverage.toFixed(1)}x
                  </span>
                </div>

                {vsFiveYearAverage !== null && (
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">
                      vs 5Y Avg
                    </span>

                    <span
                      className={
                        vsFiveYearAverage > 0
                          ? "text-red-400"
                          : "text-emerald-400"
                      }
                    >
                      {vsFiveYearAverage > 0
                        ? "+"
                        : ""}
                      {vsFiveYearAverage.toFixed(1)}%
                    </span>
                  </div>
                )}
              </>
            )}

            {tenYearAverage !== null && (
              <>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">
                    10Y Average
                  </span>

                  <span className="text-white">
                    {tenYearAverage.toFixed(1)}x
                  </span>
                </div>

                {vsTenYearAverage !== null && (
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">
                      vs 10Y Avg
                    </span>

                    <span
                      className={
                        vsTenYearAverage > 0
                          ? "text-red-400"
                          : "text-emerald-400"
                      }
                    >
                      {vsTenYearAverage > 0
                        ? "+"
                        : ""}
                      {vsTenYearAverage.toFixed(1)}%
                    </span>
                  </div>
                )}
              </>
            )}

          </div>
        </div>
      )}

      {/* SOURCE */}
      {note && (
  <div className="mt-5 rounded-xl border border-slate-800 bg-slate-950/50 p-3">
    <p className="text-xs text-slate-500">
      Note
    </p>

    <p className="mt-1 text-xs leading-5 text-slate-400">
      {note}
    </p>
  </div>
)}
      <div className="mt-5 border-t border-slate-800 pt-4">
        <div className="flex items-center justify-between">

          <div>
            <p className="text-xs text-slate-600">
              Data Source
            </p>

            {sourceUrl ? (
              <a
                href={sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block text-xs text-blue-400 hover:text-blue-300"
              >
                {source ?? "View source"}
              </a>
            ) : (
              <p className="mt-1 text-xs text-slate-400">
                {source ?? "No source"}
              </p>
            )}
          </div>

          <div className="text-right">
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

            {dataDate && (
              <p className="mt-1 text-xs text-slate-600">
                {dataDate}
              </p>
            )}
          </div>

        </div>
      </div>

    </div>
  );
}