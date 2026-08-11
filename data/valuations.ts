export type ValuationDataItem = {
  symbol: string;
  name: string;

  forwardPE: number | null;

  fiveYearAverage: number | null;
  tenYearAverage: number | null;

  source: string;
  sourceUrl?: string;

  dataDate: string | null;

  verified: boolean;

  updateMethod:
    | "manual"
    | "automatic"
    | "unavailable";
};

export const valuationData: Record<
  "QQQ" | "SP500" | "SOX",
  ValuationDataItem
> = {
QQQ: {
  symbol: "QQQ",
  name: "NASDAQ 100",

  forwardPE: 21.47,

  fiveYearAverage: 24.34,
  tenYearAverage: 22.90,

  source: "Trendonify Nasdaq-100 Forward PE",

  sourceUrl:
    "https://trendonify.com/united-states/stock-market/nasdaq-100/forward-pe-ratio",

  dataDate: "2026-07-27",

  verified: true,

  updateMethod: "manual",
},

  SP500: {
    symbol: "SP500",
    name: "S&P 500",

    forwardPE: 20.1,

    fiveYearAverage: 19.9,
    tenYearAverage: 19.0,

    source: "FactSet Earnings Insight",

    sourceUrl:
      "https://insight.factset.com/sp-500-earnings-season-update-july-24-2026",

    dataDate: "2026-07-22",

    verified: true,

    updateMethod: "manual",
  },

SOX: {
  symbol: "SOX",
  name: "Semiconductors",

  forwardPE: null,

  fiveYearAverage: null,
  tenYearAverage: null,

  source: "Awaiting verified SOX Forward P/E source",

  sourceUrl:
    "https://www.ishares.com/us/products/239705/ishares-semiconductor-etf",

  dataDate: null,

  verified: false,

  updateMethod: "unavailable",
},
};