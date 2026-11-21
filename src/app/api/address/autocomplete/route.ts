import { NextResponse } from "next/server";

type Suggestion = { placeId: string; text: string };

export async function POST(request: Request) {
  const key = process.env.GOOGLE_MAPS_API_KEY;
  if (!key) return NextResponse.json({ ok: true, suggestions: [] as Suggestion[] });

  const { input, sessionToken } = (await request.json().catch(() => ({}))) as {
    input?: string;
    sessionToken?: string;
  };
  const query = (input || "").trim();
  if (query.length < 4 || query.length > 200) {
    return NextResponse.json({ ok: true, suggestions: [] as Suggestion[] });
  }

  const res = await fetch("https://places.googleapis.com/v1/places:autocomplete", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Goog-Api-Key": key },
    body: JSON.stringify({
      input: query,
      sessionToken,
      includedRegionCodes: ["us"],
      includedPrimaryTypes: ["street_address", "premise", "subpremise"],
      locationBias: {
        circle: { center: { latitude: 33.75, longitude: -117.85 }, radius: 50000 },
      },
    }),
  });
  if (!res.ok) {
    console.error("[address] autocomplete failed", res.status, await res.text());
    return NextResponse.json({ ok: true, suggestions: [] as Suggestion[] });
  }

  const data = (await res.json()) as {
    suggestions?: { placePrediction?: { placeId: string; text: { text: string } } }[];
  };
  const suggestions: Suggestion[] = (data.suggestions || [])
    .map((s) => s.placePrediction)
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 5)
    .map((p) => ({ placeId: p.placeId, text: p.text.text.replace(/, USA$/, "") }));

  return NextResponse.json({ ok: true, suggestions });
}
