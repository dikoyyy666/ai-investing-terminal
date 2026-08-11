import { NextResponse } from "next/server";

import {
  calculateValuation,
} from "@/lib/valuation";

import {
  valuationConfig,
} from "@/lib/valuation-config";

import {
  valuationData,
} from "@/data/valuations";

function calculatePremium(
  current: number | null,
  average: number | null
) {
  if (
    current === null ||
    average === null ||
    average === 0
  ) {
    return null;
  }

  return (
    ((current - average) / average) * 100
  );
}

export async function GET() {
  const qqqData =
    valuationData.QQQ;

  const sp500Data =
    valuationData.SP500;

  const soxData =
    valuationData.SOX;

  const qqq =
    calculateValuation(
      qqqData.forwardPE,
      valuationConfig.QQQ.cheap,
      valuationConfig.QQQ.fairLow,
      valuationConfig.QQQ.fairHigh,
      valuationConfig.QQQ.expensive
    );

  const sp500 =
    calculateValuation(
      sp500Data.forwardPE,
      valuationConfig.SP500.cheap,
      valuationConfig.SP500.fairLow,
      valuationConfig.SP500.fairHigh,
      valuationConfig.SP500.expensive
    );

  const sox =
    calculateValuation(
      soxData.forwardPE,
      valuationConfig.SOX.cheap,
      valuationConfig.SOX.fairLow,
      valuationConfig.SOX.fairHigh,
      valuationConfig.SOX.expensive
    );

  const validScores = [
    qqq.score,
    sp500.score,
    sox.score,
  ].filter(
    (score): score is number =>
      score !== null
  );

  const overallScore =
    validScores.length > 0
      ? Math.round(
          validScores.reduce(
            (total, score) =>
              total + score,
            0
          ) / validScores.length
        )
      : null;

  return NextResponse.json({
    overallScore,

    markets: {
      qqq: {
        ...qqq,

        config:
          valuationConfig.QQQ,

        data: {
          source:
            qqqData.source,

          sourceUrl:
            qqqData.sourceUrl ??
            null,

          dataDate:
            qqqData.dataDate,

          verified:
            qqqData.verified,

          updateMethod:
            qqqData.updateMethod,

          fiveYearAverage:
            qqqData.fiveYearAverage ??
            null,

          tenYearAverage:
            qqqData.tenYearAverage ??
            null,

          vsFiveYearAverage:
            calculatePremium(
              qqqData.forwardPE,
              qqqData.fiveYearAverage ??
                null
            ),

          vsTenYearAverage:
            calculatePremium(
              qqqData.forwardPE,
              qqqData.tenYearAverage ??
                null
            ),
        },
      },

      sp500: {
        ...sp500,

        config:
          valuationConfig.SP500,

        data: {
          source:
            sp500Data.source,

          sourceUrl:
            sp500Data.sourceUrl ??
            null,

          dataDate:
            sp500Data.dataDate,

          verified:
            sp500Data.verified,

          updateMethod:
            sp500Data.updateMethod,

          fiveYearAverage:
            sp500Data.fiveYearAverage ??
            null,

          tenYearAverage:
            sp500Data.tenYearAverage ??
            null,

          vsFiveYearAverage:
            calculatePremium(
              sp500Data.forwardPE,
              sp500Data.fiveYearAverage ??
                null
            ),

          vsTenYearAverage:
            calculatePremium(
              sp500Data.forwardPE,
              sp500Data.tenYearAverage ??
                null
            ),
        },
      },

      sox: {
        ...sox,

        config:
          valuationConfig.SOX,

        data: {
          source:
            soxData.source,

          sourceUrl:
            soxData.sourceUrl ??
            null,

          dataDate:
            soxData.dataDate,

          verified:
            soxData.verified,

          updateMethod:
            soxData.updateMethod,

          fiveYearAverage:
            soxData.fiveYearAverage ??
            null,

          tenYearAverage:
            soxData.tenYearAverage ??
            null,

          vsFiveYearAverage:
            calculatePremium(
              soxData.forwardPE,
              soxData.fiveYearAverage ??
                null
            ),

          vsTenYearAverage:
            calculatePremium(
              soxData.forwardPE,
              soxData.tenYearAverage ??
                null
            ),
        },
      },
    },

    updatedAt:
      new Date().toISOString(),
  });
}