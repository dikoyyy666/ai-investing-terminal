import {
  NextRequest,
  NextResponse,
} from "next/server";

const SEC_COMPANIES: Record<
  string,
  string
> = {
  NVDA: "0001045810",

  // Later we will add:
  // AMD
  // MSFT
  // META
  // AMZN
  // GOOG
};

type SecFact = {
  start?: string;
  end?: string;

  val: number;

  accn?: string;

  fy?: number;

  fp?: string;

  form?: string;

  filed?: string;

  frame?: string;
};

type SecFactUnit = {
  units?: {
    USD?: SecFact[];

    "USD/shares"?: SecFact[];
  };
};

type CompanyFactsResponse = {
  entityName?: string;

  facts?: {
    "us-gaap"?: Record<
      string,
      SecFactUnit
    >;
  };
};

type QuarterlyMetric = {
  end: string;

  value: number;

  filed: string | null;

  frame: string | null;
};

export async function GET(
  request: NextRequest
) {
  const symbol =
    request.nextUrl.searchParams
      .get("symbol")
      ?.trim()
      .toUpperCase();

  if (!symbol) {
    return NextResponse.json(
      {
        error:
          "Symbol is required.",
      },
      {
        status: 400,
      }
    );
  }

  const cik =
    SEC_COMPANIES[
      symbol
    ];

  if (!cik) {
    return NextResponse.json(
      {
        error:
          `${symbol} is not yet configured for SEC fundamentals.`,
      },
      {
        status: 404,
      }
    );
  }

  try {
    const url =
      `https://data.sec.gov/api/xbrl/companyfacts/CIK${cik}.json`;

    const response =
      await fetch(url, {
        headers: {
          /*
            IMPORTANT

            Replace this later with your
            project name + contact email.
          */

          "User-Agent":
            "AI-Investing-Terminal research@example.com",

          "Accept-Encoding":
            "gzip, deflate",
        },

        next: {
          /*
            Financial statements do not
            require frequent refreshing.
          */

          revalidate: 21600,
        },
      });

    if (!response.ok) {
      throw new Error(
        `SEC request failed: ${response.status}`
      );
    }

    const data: CompanyFactsResponse =
      await response.json();

    const usGaap =
      data.facts?.[
        "us-gaap"
      ];

    if (!usGaap) {
      throw new Error(
        "US-GAAP facts unavailable."
      );
    }

    /*
      ===================================
      REVENUE
      ===================================
    */

    const revenueFacts =
      getUsdFacts(
        usGaap,
        [
          "RevenueFromContractWithCustomerExcludingAssessedTax",
          "Revenues",
          "SalesRevenueNet",
        ]
      );

    /*
      ===================================
      GROSS PROFIT
      ===================================
    */

    const grossProfitFacts =
      getUsdFacts(
        usGaap,
        [
          "GrossProfit",
        ]
      );

    /*
      ===================================
      OPERATING INCOME
      ===================================
    */

    const operatingIncomeFacts =
      getUsdFacts(
        usGaap,
        [
          "OperatingIncomeLoss",
        ]
      );

    /*
      ===================================
      NET INCOME
      ===================================
    */

    const netIncomeFacts =
      getUsdFacts(
        usGaap,
        [
          "NetIncomeLoss",
          "ProfitLoss",
        ]
      );

    /*
      ===================================
      EPS
      ===================================
    */

    const epsFacts =
      getPerShareFacts(
        usGaap,
        [
          "EarningsPerShareDiluted",
          "EarningsPerShareBasicAndDiluted",
          "EarningsPerShareBasic",
        ]
      );

    /*
      Convert raw SEC facts into
      quarterly data.
    */

    const quarterlyRevenue =
      extractQuarterlyFacts(
        revenueFacts
      );

    const quarterlyGrossProfit =
      extractQuarterlyFacts(
        grossProfitFacts
      );

    const quarterlyOperatingIncome =
      extractQuarterlyFacts(
        operatingIncomeFacts
      );

    const quarterlyNetIncome =
      extractQuarterlyFacts(
        netIncomeFacts
      );

    const quarterlyEPS =
      extractQuarterlyFacts(
        epsFacts
      );

    return NextResponse.json({
      symbol,

      companyName:
        data.entityName ??
        symbol,

      quarterlyRevenue,

      quarterlyGrossProfit,

      quarterlyOperatingIncome,

      quarterlyNetIncome,

      quarterlyEPS,

      source:
        "SEC EDGAR Company Facts",

      cik,

      verified:
        true,

      updatedAt:
        new Date().toISOString(),
    });
  } catch (error) {
    console.error(
      `SEC fundamentals error for ${symbol}:`,
      error
    );

    return NextResponse.json(
      {
        error:
          "Unable to load SEC fundamentals.",

        symbol,
      },
      {
        status: 500,
      }
    );
  }
}

/* =========================================
   USD FACTS
========================================= */

function getUsdFacts(
  usGaap: Record<
    string,
    SecFactUnit
  >,

  concepts: string[]
) {
  for (
    const concept of concepts
  ) {
    const facts =
      usGaap[
        concept
      ]?.units?.USD;

    if (
      Array.isArray(
        facts
      ) &&
      facts.length > 0
    ) {
      return facts;
    }
  }

  return [];
}

/* =========================================
   PER SHARE FACTS
========================================= */

function getPerShareFacts(
  usGaap: Record<
    string,
    SecFactUnit
  >,

  concepts: string[]
) {
  for (
    const concept of concepts
  ) {
    const facts =
      usGaap[
        concept
      ]?.units?.[
        "USD/shares"
      ];

    if (
      Array.isArray(
        facts
      ) &&
      facts.length > 0
    ) {
      return facts;
    }
  }

  return [];
}

/* =========================================
   QUARTER EXTRACTION
========================================= */

function extractQuarterlyFacts(
  facts: SecFact[]
): QuarterlyMetric[] {
  const valid =
    facts.filter(
      (fact) =>
        typeof fact.val ===
          "number" &&

        typeof fact.end ===
          "string" &&

        (
          fact.form ===
            "10-Q" ||

          fact.form ===
            "10-K"
        ) &&

        isQuarterFrame(
          fact.frame
        )
    );

  /*
    SEC may return the same historical
    quarter in several later filings.

    Keep the newest filed version.
  */

  const byFrame =
    new Map<
      string,
      SecFact
    >();

  for (
    const fact of valid
  ) {
    const key =
      fact.frame as string;

    const existing =
      byFrame.get(
        key
      );

    if (!existing) {
      byFrame.set(
        key,
        fact
      );

      continue;
    }

    const currentFiled =
      fact.filed ??
      "";

    const existingFiled =
      existing.filed ??
      "";

    if (
      currentFiled >
      existingFiled
    ) {
      byFrame.set(
        key,
        fact
      );
    }
  }

  return Array.from(
    byFrame.values()
  )
    .sort(
      (
        a,
        b
      ) =>
        new Date(
          a.end as string
        ).getTime() -
        new Date(
          b.end as string
        ).getTime()
    )

    /*
      Keep latest 12 quarters.
    */

    .slice(-12)

    .map(
      (
        fact
      ) => ({
        end:
          fact.end as string,

        value:
          fact.val,

        filed:
          fact.filed ??
          null,

        frame:
          fact.frame ??
          null,
      })
    );
}

/* =========================================
   QUARTER FRAME CHECK
========================================= */

function isQuarterFrame(
  frame?: string
) {
  if (!frame) {
    return false;
  }

  /*
    Examples accepted:

    CY2025Q1
    CY2025Q2
    CY2025Q3
    CY2025Q4

    Instantaneous facts such as
    CY2025Q1I are excluded.
  */

  return /^CY\d{4}Q[1-4]$/.test(
    frame
  );
}