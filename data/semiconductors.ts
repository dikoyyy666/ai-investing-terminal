export type SemiconductorHolding = {
  symbol: string;
  name: string;
  weight: number;
  forwardPE: number | null;
  source: string;
  verified: boolean;
};

export const semiconductorHoldings: SemiconductorHolding[] = [
  {
    symbol: "NVDA",
    name: "NVIDIA",
    weight: 9.0,
    forwardPE: 22,
    source: "Awaiting data",
    verified: false,
  },
  {
    symbol: "AVGO",
    name: "Broadcom",
    weight: 8.5,
    forwardPE: 27,
    source: "Awaiting data",
    verified: false,
  },
  {
    symbol: "AMD",
    name: "AMD",
    weight: 7.5,
    forwardPE: 40,
    source: "Awaiting data",
    verified: false,
  },
  {
    symbol: "MU",
    name: "Micron",
    weight: 6.5,
    forwardPE: 16,
    source: "Awaiting data",
    verified: false,
  },
  {
    symbol: "AMAT",
    name: "Applied Materials",
    weight: 5.5,
    forwardPE: 20,
    source: "Awaiting data",
    verified: false,
  },
  {
    symbol: "LRCX",
    name: "Lam Research",
    weight: 5.0,
    forwardPE: null,
    source: "Awaiting data",
    verified: false,
  },
  {
    symbol: "KLAC",
    name: "KLA",
    weight: 5.0,
    forwardPE: null,
    source: "Awaiting data",
    verified: false,
  },
  {
    symbol: "MRVL",
    name: "Marvell",
    weight: 4.5,
    forwardPE: null,
    source: "Awaiting data",
    verified: false,
  },
  {
    symbol: "INTC",
    name: "Intel",
    weight: 4.0,
    forwardPE: null,
    source: "Awaiting data",
    verified: false,
  },
  {
    symbol: "QCOM",
    name: "Qualcomm",
    weight: 4.0,
    forwardPE: null,
    source: "Awaiting data",
    verified: false,
  },
];