export type StockGrowthData = {
  symbol: string;

  revenueGrowth: number | null;
  epsGrowth: number | null;

  revenueGrowthType:
    | "YoY"
    | "TTM"
    | null;

  epsGrowthType:
    | "YoY"
    | "TTM"
    | null;

  fiscalPeriod: string | null;

  source: string;

  sourceUrl:
    | string
    | null;

  dataDate:
    | string
    | null;

  verified: boolean;

  updateMethod:
    | "MANUAL"
    | "API"
    | "AUTO";
};

export const stockGrowthData: Record<
  string,
  StockGrowthData
> = {
  NVDA: {
    symbol: "NVDA",

    revenueGrowth: null,
    epsGrowth: null,

    revenueGrowthType: null,
    epsGrowthType: null,

    fiscalPeriod: null,

    source:
      "Awaiting verified earnings data",

    sourceUrl: null,

    dataDate: null,

    verified: false,

    updateMethod:
      "MANUAL",
  },

  AMD: {
    symbol: "AMD",

    revenueGrowth: null,
    epsGrowth: null,

    revenueGrowthType: null,
    epsGrowthType: null,

    fiscalPeriod: null,

    source:
      "Awaiting verified earnings data",

    sourceUrl: null,

    dataDate: null,

    verified: false,

    updateMethod:
      "MANUAL",
  },

  AVGO: {
    symbol: "AVGO",

    revenueGrowth: null,
    epsGrowth: null,

    revenueGrowthType: null,
    epsGrowthType: null,

    fiscalPeriod: null,

    source:
      "Awaiting verified earnings data",

    sourceUrl: null,

    dataDate: null,

    verified: false,

    updateMethod:
      "MANUAL",
  },

  MSFT: {
    symbol: "MSFT",

    revenueGrowth: null,
    epsGrowth: null,

    revenueGrowthType: null,
    epsGrowthType: null,

    fiscalPeriod: null,

    source:
      "Awaiting verified earnings data",

    sourceUrl: null,

    dataDate: null,

    verified: false,

    updateMethod:
      "MANUAL",
  },

  META: {
    symbol: "META",

    revenueGrowth: null,
    epsGrowth: null,

    revenueGrowthType: null,
    epsGrowthType: null,

    fiscalPeriod: null,

    source:
      "Awaiting verified earnings data",

    sourceUrl: null,

    dataDate: null,

    verified: false,

    updateMethod:
      "MANUAL",
  },

  AMZN: {
    symbol: "AMZN",

    revenueGrowth: null,
    epsGrowth: null,

    revenueGrowthType: null,
    epsGrowthType: null,

    fiscalPeriod: null,

    source:
      "Awaiting verified earnings data",

    sourceUrl: null,

    dataDate: null,

    verified: false,

    updateMethod:
      "MANUAL",
  },

  GOOG: {
    symbol: "GOOG",

    revenueGrowth: null,
    epsGrowth: null,

    revenueGrowthType: null,
    epsGrowthType: null,

    fiscalPeriod: null,

    source:
      "Awaiting verified earnings data",

    sourceUrl: null,

    dataDate: null,

    verified: false,

    updateMethod:
      "MANUAL",
  },

  TSM: {
    symbol: "TSM",

    revenueGrowth: null,
    epsGrowth: null,

    revenueGrowthType: null,
    epsGrowthType: null,

    fiscalPeriod: null,

    source:
      "Awaiting verified earnings data",

    sourceUrl: null,

    dataDate: null,

    verified: false,

    updateMethod:
      "MANUAL",
  },
};