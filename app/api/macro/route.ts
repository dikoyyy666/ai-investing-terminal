import { NextResponse } from "next/server";

type FredObservation = {
  date: string;
  value: string;
};

type FredResponse = {
  observations?: FredObservation[];
};

type MacroValue = {
  value: number;
  previousClose: number;
  change: number;
  percentChange: number;
  date: string;
};

async function getFredSeries(
  seriesId: string,
  apiKey: string
): Promise<MacroValue> {
  const url =
    "https://api.stlouisfed.org/fred/series/observations" +
    `?series_id=${seriesId}` +
    `&api_key=${apiKey}` +
    "&file_type=json" +
    "&sort_order=desc" +
    "&limit=10";

  const response = await fetch(url, {
    next: {
      revalidate: 3600,
    },
  });

  if (!response.ok) {
    throw new Error(
      `FRED request failed for ${seriesId}: ${response.status}`
    );
  }

  const data: FredResponse =
    await response.json();

  const validObservations =
    data.observations?.filter(
      (item) => item.value !== "."
    ) ?? [];

  if (validObservations.length === 0) {
    throw new Error(
      `No valid observations for ${seriesId}`
    );
  }

  const latest =
    validObservations[0];

  const previous =
    validObservations[1];

  const currentValue =
    Number(latest.value);

  const previousValue =
    previous
      ? Number(previous.value)
      : currentValue;

  const change =
    currentValue - previousValue;

  const percentChange =
    previousValue !== 0
      ? (change / previousValue) * 100
      : 0;

  return {
    value: currentValue,
    previousClose: previousValue,
    change,
    percentChange,
    date: latest.date,
  };
}

export async function GET() {
  const fredApiKey =
    process.env.FRED_API_KEY;

  if (!fredApiKey) {
    return NextResponse.json(
      {
        error: "FRED_API_KEY is missing.",
      },
      {
        status: 500,
      }
    );
  }

  try {
    const [
      us10yResult,
      vixResult,
    ] = await Promise.allSettled([
      getFredSeries(
        "DGS10",
        fredApiKey
      ),

      getFredSeries(
        "VIXCLS",
        fredApiKey
      ),
    ]);

    const us10y =
      us10yResult.status ===
      "fulfilled"
        ? us10yResult.value
        : null;

    const vix =
      vixResult.status ===
      "fulfilled"
        ? vixResult.value
        : null;

    return NextResponse.json({
      vix,
      us10y,

      fearGreed: null,

      updatedAt:
        new Date().toISOString(),
    });
  } catch (error) {
    console.error(
      "Macro API error:",
      error
    );

    return NextResponse.json(
      {
        error:
          "Unable to load macro data.",
      },
      {
        status: 500,
      }
    );
  }
}