import { NextResponse } from "next/server";

type Quote = {
  symbol: string;
  percentChange: number;
};

type QuotesResponse = {
  quotes: Quote[];
};

type MacroValue = {
  value: number;
};

type MacroResponse = {
  vix: MacroValue | null;
  us10y: MacroValue | null;
};

function clamp(value: number, min = 0, max = 100) {
  return Math.min(Math.max(value, min), max);
}

function momentumScore(percentChange: number) {
  // -3% => 0
  //  0% => 50
  // +3% => 100
  return clamp(50 + percentChange * (50 / 3));
}

function vixScore(vix: number) {
  // VIX 越低，风险环境越平稳
  if (vix <= 12) return 95;
  if (vix <= 15) return 85;
  if (vix <= 20) return 75;
  if (vix <= 25) return 60;
  if (vix <= 30) return 45;
  if (vix <= 40) return 25;

  return 10;
}

function yieldScore(yieldValue: number) {
  // 对成长股来说，长端利率越高压力越大
  if (yieldValue < 3.5) return 90;
  if (yieldValue < 4.0) return 75;
  if (yieldValue < 4.5) return 60;
  if (yieldValue < 5.0) return 40;

  return 20;
}

function getRating(score: number) {
  if (score >= 80) {
    return {
      label: "Strong Bullish",
      tone: "green",
    };
  }

  if (score >= 65) {
    return {
      label: "Bullish",
      tone: "green",
    };
  }

  if (score >= 50) {
    return {
      label: "Neutral",
      tone: "yellow",
    };
  }

  if (score >= 35) {
    return {
      label: "Bearish",
      tone: "red",
    };
  }

  return {
    label: "Strong Bearish",
    tone: "red",
  };
}

export async function GET(request: Request) {
  try {
    const origin = new URL(request.url).origin;

    const [quotesResponse, macroResponse] =
      await Promise.all([
        fetch(`${origin}/api/quotes`, {
          cache: "no-store",
        }),

        fetch(`${origin}/api/macro`, {
          cache: "no-store",
        }),
      ]);

    if (!quotesResponse.ok || !macroResponse.ok) {
      throw new Error(
        "Unable to load required market inputs."
      );
    }

    const quotesData: QuotesResponse =
      await quotesResponse.json();

    const macroData: MacroResponse =
      await macroResponse.json();

    const qqq =
      quotesData.quotes.find(
        (quote) => quote.symbol === "QQQ"
      );

    const spy =
      quotesData.quotes.find(
        (quote) => quote.symbol === "SPY"
      );

    const soxx =
      quotesData.quotes.find(
        (quote) => quote.symbol === "SOXX"
      );

    if (
      !qqq ||
      !spy ||
      !soxx ||
      !macroData.vix ||
      !macroData.us10y
    ) {
      throw new Error(
        "One or more score inputs are missing."
      );
    }

    const qqqScore =
      momentumScore(qqq.percentChange);

    const spyScore =
      momentumScore(spy.percentChange);

    const soxxScore =
      momentumScore(soxx.percentChange);

    const riskScore =
      vixScore(macroData.vix.value);

    const ratesScore =
      yieldScore(macroData.us10y.value);

    const marketScore =
      qqqScore * 0.25 +
      spyScore * 0.2 +
      soxxScore * 0.2 +
      riskScore * 0.2 +
      ratesScore * 0.15;

    const roundedScore =
      Math.round(marketScore);

    const rating =
      getRating(roundedScore);

    return NextResponse.json({
      score: roundedScore,

      rating,

      components: {
        qqq: Math.round(qqqScore),
        spy: Math.round(spyScore),
        soxx: Math.round(soxxScore),
        risk: Math.round(riskScore),
        rates: Math.round(ratesScore),
      },

      weights: {
        qqq: 25,
        spy: 20,
        soxx: 20,
        risk: 20,
        rates: 15,
      },

      updatedAt:
        new Date().toISOString(),
    });
  } catch (error) {
    console.error(
      "Market score error:",
      error
    );

    return NextResponse.json(
      {
        error:
          "Unable to calculate market score.",
      },
      {
        status: 500,
      }
    );
  }
}