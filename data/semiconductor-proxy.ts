export type ProxyDataStatus =
  | "LIVE"
  | "VERIFIED"
  | "MANUAL"
  | "UNAVAILABLE";

export type SemiconductorProxyHolding = {
  ticker: string;
  name: string;
  weight: number;
  forwardPE: number | null;
  source: string;
  sourceUrl: string | null;
  dataDate: string | null;
  verified: boolean;

  updateMethod:
    | "automatic"
    | "manual"
    | "unavailable";

  status: ProxyDataStatus;
};

export const semiconductorProxyHoldings: SemiconductorProxyHolding[] = [
  {
    ticker: "NVDA",
    name: "NVIDIA",
    weight: 8.87,
    forwardPE: 21.28,
    source: "StockAnalysis - NVIDIA",
    sourceUrl: null,
    dataDate: "2026-07-23",
    verified: true,
    updateMethod: "manual",
    status: "VERIFIED",
  },

  {
    ticker: "AMD",
    name: "AMD",
    weight: 8.51,
    forwardPE: 62.24,
    source: "StockAnalysis - AMD",
    sourceUrl: null,
    dataDate: "2026-07-10",
    verified: true,
    updateMethod: "manual",
    status: "VERIFIED",
  },

  {
    ticker: "AVGO",
    name: "Broadcom",
    weight: 7.96,
    forwardPE: 24.32,
    source: "StockAnalysis - Broadcom",
    sourceUrl: null,
    dataDate: "2026-07-27",
    verified: true,
    updateMethod: "manual",
    status: "VERIFIED",
  },

  {
    ticker: "MU",
    name: "Micron",
    weight: 7.74,
    forwardPE: 6.69,
    source: "StockAnalysis - Micron",
    sourceUrl: null,
    dataDate: "2026-07-23",
    verified: true,
    updateMethod: "manual",
    status: "VERIFIED",
  },

  {
    ticker: "AMAT",
    name: "Applied Materials",
    weight: 5.22,
    forwardPE: 39.88,
    source: "StockAnalysis - Applied Materials",
    sourceUrl: null,
    dataDate: "2026-07-15",
    verified: true,
    updateMethod: "manual",
    status: "VERIFIED",
  },

  {
    ticker: "INTC",
    name: "Intel",
    weight: 5.20,
    forwardPE: 55.42,
    source: "StockAnalysis - Intel",
    sourceUrl: null,
    dataDate: "2026-07-27",
    verified: true,
    updateMethod: "manual",
    status: "VERIFIED",
  },

  {
    ticker: "TSM",
    name: "Taiwan Semiconductor",
    weight: 4.57,
    forwardPE: 18.92,
    source: "StockAnalysis - TSM",
    sourceUrl: null,
    dataDate: "2026-07-27",
    verified: true,
    updateMethod: "manual",
    status: "VERIFIED",
  },

  {
    ticker: "KLAC",
    name: "KLA",
    weight: 4.31,
    forwardPE: 47.97,
    source: "StockAnalysis - KLA",
    sourceUrl: null,
    dataDate: "2026-07-10",
    verified: true,
    updateMethod: "manual",
    status: "VERIFIED",
  },

  {
    ticker: "MRVL",
    name: "Marvell",
    weight: 4.28,
    forwardPE: 46.10,
    source: "StockAnalysis - Marvell",
    sourceUrl: null,
    dataDate: "2026-07-23",
    verified: true,
    updateMethod: "manual",
    status: "VERIFIED",
  },

  {
    ticker: "LRCX",
    name: "Lam Research",
    weight: 4.20,
    forwardPE: 45.70,
    source: "StockAnalysis - Lam Research",
    sourceUrl: null,
    dataDate: "2026-07-15",
    verified: true,
    updateMethod: "manual",
    status: "VERIFIED",
  },

  {
    ticker: "TXN",
    name: "Texas Instruments",
    weight: 3.99,
    forwardPE: 28.88,
    source: "StockAnalysis - Texas Instruments",
    sourceUrl: null,
    dataDate: "2026-07-27",
    verified: true,
    updateMethod: "manual",
    status: "VERIFIED",
  },

  {
    ticker: "ADI",
    name: "Analog Devices",
    weight: 3.96,
    forwardPE: 26.41,
    source: "StockAnalysis - Analog Devices",
    sourceUrl: null,
    dataDate: "2026-07-28",
    verified: true,
    updateMethod: "manual",
    status: "VERIFIED",
  },

  {
    ticker: "MPWR",
    name: "Monolithic Power Systems",
    weight: 3.59,
    forwardPE: 50.29,
    source: "StockAnalysis - MPWR",
    sourceUrl: null,
    dataDate: "2026-07-28",
    verified: true,
    updateMethod: "manual",
    status: "VERIFIED",
  },

  {
    ticker: "TER",
    name: "Teradyne",
    weight: 3.21,
    forwardPE: 41.03,
    source: "StockAnalysis - Teradyne",
    sourceUrl: null,
    dataDate: "2026-07-28",
    verified: true,
    updateMethod: "manual",
    status: "VERIFIED",
  },

  {
    ticker: "NXPI",
    name: "NXP Semiconductors",
    weight: 3.16,
    forwardPE: 17.04,
    source: "StockAnalysis - NXP",
    sourceUrl: null,
    dataDate: "2026-07-28",
    verified: true,
    updateMethod: "manual",
    status: "VERIFIED",
  },

  {
    ticker: "QCOM",
    name: "Qualcomm",
    weight: 2.74,
    forwardPE: 17.82,
    source: "StockAnalysis - Qualcomm",
    sourceUrl: null,
    dataDate: "2026-07-23",
    verified: true,
    updateMethod: "manual",
    status: "VERIFIED",
  },

  {
    ticker: "ALAB",
    name: "Astera Labs",
    weight: 2.53,
    forwardPE: null,
    source: "Awaiting verified data",
    sourceUrl: null,
    dataDate: null,
    verified: false,
    updateMethod: "unavailable",
    status: "UNAVAILABLE",
  },

  {
    ticker: "ASML",
    name: "ASML",
    weight: 2.40,
    forwardPE: null,
    source: "Awaiting verified data",
    sourceUrl: null,
    dataDate: null,
    verified: false,
    updateMethod: "unavailable",
    status: "UNAVAILABLE",
  },

  {
    ticker: "MCHP",
    name: "Microchip Technology",
    weight: 2.25,
    forwardPE: null,
    source: "Awaiting verified data",
    sourceUrl: null,
    dataDate: null,
    verified: false,
    updateMethod: "unavailable",
    status: "UNAVAILABLE",
  },

  {
    ticker: "CRDO",
    name: "Credo Technology",
    weight: 2.04,
    forwardPE: null,
    source: "Awaiting verified data",
    sourceUrl: null,
    dataDate: null,
    verified: false,
    updateMethod: "unavailable",
    status: "UNAVAILABLE",
  },

  {
    ticker: "ON",
    name: "ON Semiconductor",
    weight: 1.77,
    forwardPE: null,
    source: "Awaiting verified data",
    sourceUrl: null,
    dataDate: null,
    verified: false,
    updateMethod: "unavailable",
    status: "UNAVAILABLE",
  },

  {
    ticker: "ASX",
    name: "ASE Technology",
    weight: 1.25,
    forwardPE: null,
    source: "Awaiting verified data",
    sourceUrl: null,
    dataDate: null,
    verified: false,
    updateMethod: "unavailable",
    status: "UNAVAILABLE",
  },

  {
    ticker: "ENTG",
    name: "Entegris",
    weight: 1.07,
    forwardPE: null,
    source: "Awaiting verified data",
    sourceUrl: null,
    dataDate: null,
    verified: false,
    updateMethod: "unavailable",
    status: "UNAVAILABLE",
  },

  {
    ticker: "MTSI",
    name: "MACOM Technology Solutions",
    weight: 1.00,
    forwardPE: null,
    source: "Awaiting verified data",
    sourceUrl: null,
    dataDate: null,
    verified: false,
    updateMethod: "unavailable",
    status: "UNAVAILABLE",
  },

  {
    ticker: "UMC",
    name: "United Microelectronics",
    weight: 0.88,
    forwardPE: null,
    source: "Awaiting verified data",
    sourceUrl: null,
    dataDate: null,
    verified: false,
    updateMethod: "unavailable",
    status: "UNAVAILABLE",
  },

  {
    ticker: "NVMI",
    name: "Nova",
    weight: 0.70,
    forwardPE: null,
    source: "Awaiting verified data",
    sourceUrl: null,
    dataDate: null,
    verified: false,
    updateMethod: "unavailable",
    status: "UNAVAILABLE",
  },

  {
    ticker: "STM",
    name: "STMicroelectronics",
    weight: 0.69,
    forwardPE: null,
    source: "Awaiting verified data",
    sourceUrl: null,
    dataDate: null,
    verified: false,
    updateMethod: "unavailable",
    status: "UNAVAILABLE",
  },

  {
    ticker: "ARM",
    name: "Arm Holdings",
    weight: 0.67,
    forwardPE: null,
    source: "Awaiting verified data",
    sourceUrl: null,
    dataDate: null,
    verified: false,
    updateMethod: "unavailable",
    status: "UNAVAILABLE",
  },

  {
    ticker: "RMBS",
    name: "Rambus",
    weight: 0.56,
    forwardPE: null,
    source: "Awaiting verified data",
    sourceUrl: null,
    dataDate: null,
    verified: false,
    updateMethod: "unavailable",
    status: "UNAVAILABLE",
  },

  {
    ticker: "SWKS",
    name: "Skyworks Solutions",
    weight: 0.52,
    forwardPE: null,
    source: "Awaiting verified data",
    sourceUrl: null,
    dataDate: null,
    verified: false,
    updateMethod: "unavailable",
    status: "UNAVAILABLE",
  },
];