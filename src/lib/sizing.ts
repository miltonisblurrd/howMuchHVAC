export const TONS = [1.5, 2, 2.5, 3, 3.5, 4, 5] as const;
export const FURNACE_BTU = [40, 60, 80, 100, 120] as const;
export const CABINETS = ['14.5"', '17.5"', '21"', '24.5"'] as const;

export type Tons = (typeof TONS)[number];
export type FurnaceBtu = (typeof FURNACE_BTU)[number];
export type Cabinet = (typeof CABINETS)[number];
export type Climate = "coastal" | "inland" | "hot";

export type SystemPick = {
  tons: Tons | null;
  furnace: FurnaceBtu | null;
  cabinet: Cabinet;
};

const COASTAL = new Set(
  [
    "huntington beach", "newport beach", "seal beach", "laguna niguel", "laguna beach",
    "san clemente", "dana point", "costa mesa", "aliso viejo", "long beach", "santa monica",
    "redondo beach", "manhattan beach", "hermosa beach", "torrance", "culver city",
    "oceanside", "carlsbad", "encinitas", "coronado", "san diego", "national city",
    "chula vista", "los alamitos",
  ],
);

const HOT = new Set(
  [
    "santa clarita", "pomona", "glendora", "arcadia", "pasadena", "burbank", "glendale",
    "west covina", "el monte", "el cajon", "santee", "escondido", "poway", "vista",
    "san marcos", "yorba linda", "brea", "la habra", "placentia", "rancho santa margarita",
  ],
);

const SQFT_PER_TON: Record<Climate, number> = { coastal: 600, inland: 525, hot: 450 };
const BTU_PER_SQFT: Record<Climate, number> = { coastal: 30, inland: 35, hot: 40 };

export function climateFor(city: string | null | undefined): Climate {
  const key = (city || "").trim().toLowerCase();
  if (COASTAL.has(key)) return "coastal";
  if (HOT.has(key)) return "hot";
  return "inland";
}

function roundUpTo<T extends number>(value: number, steps: readonly T[]): T {
  return steps.find((s) => s >= value) ?? steps[steps.length - 1];
}

export function cabinetFor(furnace: FurnaceBtu | null, tons: Tons | null): Cabinet {
  const byFurnace: Cabinet =
    furnace == null ? '17.5"' : furnace <= 60 ? '14.5"' : furnace === 80 ? '17.5"' : furnace === 100 ? '21"' : '24.5"';
  const byCoil: Cabinet = tons == null ? '14.5"' : tons <= 2 ? '14.5"' : tons <= 3 ? '17.5"' : '21"';
  return CABINETS[Math.max(CABINETS.indexOf(byFurnace), CABINETS.indexOf(byCoil))];
}

/** Rule-of-thumb sizing for Southern California. Andy confirms with a load calc on site. */
export function recommendSystem(input: {
  squareFeet: number;
  yearBuilt?: number | null;
  city?: string | null;
}): SystemPick & { climate: Climate } {
  const climate = climateFor(input.city);
  const older = input.yearBuilt != null && input.yearBuilt < 1980 ? 1.1 : 1;
  const tons = roundUpTo((input.squareFeet / SQFT_PER_TON[climate]) * older, TONS);
  const furnace = roundUpTo((input.squareFeet * BTU_PER_SQFT[climate] * older) / 1000, FURNACE_BTU);
  return { tons, furnace, cabinet: cabinetFor(furnace, tons), climate };
}

export function describeSystem(pick: SystemPick) {
  const parts = [
    pick.tons ? `${pick.tons} ton AC` : "No AC",
    pick.furnace ? `${pick.furnace}K BTU furnace` : "no furnace",
  ];
  return parts.join(" + ");
}
