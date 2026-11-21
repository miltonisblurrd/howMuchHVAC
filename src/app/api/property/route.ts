import { NextResponse } from "next/server";

export type HomeFacts = {
  address: string;
  city: string | null;
  zip: string | null;
  squareFeet: number | null;
  yearBuilt: number | null;
  bedrooms: number | null;
  bathrooms: number | null;
  propertyType: string | null;
  found: boolean;
};

const cache = new Map<string, HomeFacts>();

async function resolvePlace(placeId: string, sessionToken: string | undefined, key: string) {
  const url = new URL(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`);
  if (sessionToken) url.searchParams.set("sessionToken", sessionToken);
  const res = await fetch(url, {
    headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": "formattedAddress,addressComponents" },
  });
  if (!res.ok) return null;
  const data = (await res.json()) as {
    formattedAddress?: string;
    addressComponents?: { longText: string; types: string[] }[];
  };
  const part = (type: string) =>
    data.addressComponents?.find((c) => c.types.includes(type))?.longText ?? null;
  return {
    address: (data.formattedAddress || "").replace(/, USA$/, ""),
    city: part("locality"),
    zip: part("postal_code"),
  };
}

function parseLoose(address: string) {
  const zip = address.match(/\b(9\d{4})\b/)?.[1] ?? null;
  const parts = address.split(",").map((p) => p.trim());
  return { address, city: parts.length >= 3 ? parts[parts.length - 2] : parts[1] ?? null, zip };
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as {
    placeId?: string;
    address?: string;
    sessionToken?: string;
  };

  const googleKey = process.env.GOOGLE_MAPS_API_KEY;
  let place =
    body.placeId && googleKey ? await resolvePlace(body.placeId, body.sessionToken, googleKey) : null;
  if (!place) {
    const typed = (body.address || "").trim();
    if (typed.length < 6 || typed.length > 200) {
      return NextResponse.json({ ok: false, error: "Enter your full street address." }, { status: 400 });
    }
    place = parseLoose(typed);
  }

  const cacheKey = place.address.toLowerCase();
  const cached = cache.get(cacheKey);
  if (cached) return NextResponse.json({ ok: true, home: cached });

  const home: HomeFacts = {
    ...place,
    squareFeet: null,
    yearBuilt: null,
    bedrooms: null,
    bathrooms: null,
    propertyType: null,
    found: false,
  };

  const rentcastKey = process.env.RENTCAST_API_KEY;
  if (rentcastKey) {
    const url = new URL("https://api.rentcast.io/v1/properties");
    url.searchParams.set("address", place.address);
    const res = await fetch(url, { headers: { "X-Api-Key": rentcastKey, Accept: "application/json" } });
    if (res.ok) {
      const rows = (await res.json()) as {
        squareFootage?: number;
        yearBuilt?: number;
        bedrooms?: number;
        bathrooms?: number;
        propertyType?: string;
        city?: string;
        zipCode?: string;
      }[];
      const row = rows[0];
      if (row) {
        home.squareFeet = row.squareFootage ?? null;
        home.yearBuilt = row.yearBuilt ?? null;
        home.bedrooms = row.bedrooms ?? null;
        home.bathrooms = row.bathrooms ?? null;
        home.propertyType = row.propertyType ?? null;
        home.city = home.city ?? row.city ?? null;
        home.zip = home.zip ?? row.zipCode ?? null;
        home.found = Boolean(row.squareFootage);
      }
    } else if (res.status !== 404) {
      console.error("[property] rentcast failed", res.status, await res.text());
    }
  }

  if (cache.size > 500) cache.clear();
  cache.set(cacheKey, home);
  return NextResponse.json({ ok: true, home });
}
