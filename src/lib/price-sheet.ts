import type { FurnaceBtu, SystemPick, Tons } from "@/lib/sizing";

export type Tier = "good" | "better" | "best";

/**
 * Installed prices Andy quotes. Each row is AC + coil + an 80K furnace, installed.
 * Set `isSample` to false once these are Andy's real numbers; while true, the
 * booking page labels every price as a sample.
 */
export const priceSheet = {
  isSample: true,
  financeMonths: 60,
  system: {
    1.5: { good: 9800, better: 11600, best: 13900 },
    2: { good: 10400, better: 12300, best: 14800 },
    2.5: { good: 11200, better: 13200, best: 15900 },
    3: { good: 12100, better: 14300, best: 17200 },
    3.5: { good: 13100, better: 15500, best: 18600 },
    4: { good: 14300, better: 16900, best: 20300 },
    5: { good: 16900, better: 19900, best: 23900 },
  } satisfies Record<Tons, Record<Tier, number>>,
  furnaceAdjust: { 40: -700, 60: -350, 80: 0, 100: 450, 120: 900 } satisfies Record<FurnaceBtu, number>,
  noFurnace: { good: -3400, better: -3900, best: -4600 } satisfies Record<Tier, number>,
  furnaceOnly: {
    40: { good: 4600, better: 5600, best: 7200 },
    60: { good: 4900, better: 5900, best: 7600 },
    80: { good: 5200, better: 6300, best: 8100 },
    100: { good: 5700, better: 6900, best: 8800 },
    120: { good: 6200, better: 7500, best: 9500 },
  } satisfies Record<FurnaceBtu, Record<Tier, number>>,
};

export const tiers: {
  id: Tier;
  label: string;
  blurb: string;
  features: string[];
  warranty: string;
  popular?: boolean;
}[] = [
  {
    id: "good",
    label: "Good",
    blurb: "A straight replacement that cools and heats the house.",
    features: ["Single-stage equipment", "Standard efficiency", "Standard thermostat"],
    warranty: "10-year parts",
  },
  {
    id: "better",
    label: "Better",
    blurb: "What most homes land on. Quieter, and cheaper to run.",
    features: ["Two-stage equipment", "Higher efficiency", "Smart thermostat"],
    warranty: "10-year parts ? 2-year labor",
    popular: true,
  },
  {
    id: "best",
    label: "Best",
    blurb: "Top of the line. Built for long summers.",
    features: ["Variable-speed equipment", "Highest efficiency", "Smart thermostat"],
    warranty: "10-year parts ? 10-year labor",
  },
];

export function priceFor(pick: SystemPick, tier: Tier): number | null {
  if (pick.tons == null && pick.furnace == null) return null;
  if (pick.tons == null) return priceSheet.furnaceOnly[pick.furnace!][tier];
  const base = priceSheet.system[pick.tons][tier];
  return pick.furnace == null
    ? base + priceSheet.noFurnace[tier]
    : base + priceSheet.furnaceAdjust[pick.furnace];
}

export function monthly(total: number) {
  return Math.round(total / priceSheet.financeMonths);
}

export function money(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}
