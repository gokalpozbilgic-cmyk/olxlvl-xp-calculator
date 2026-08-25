export const packs = [
  {
    id: "small",
    name: "Small",
    xp: 125_000,
    priceWL: 800,
    minutes: 5,
    accent: "amber",
  },
  {
    id: "huge",
    name: "Huge",
    xp: 1_100_000,
    priceWL: 3_500,
    minutes: 30,
    accent: "blue",
  },
  {
    id: "prime",
    name: "Prime",
    xp: 2_000_000,
    priceWL: 8_000,
    minutes: 30,
    accent: "purple",
  },
] as const;

export type PackId = (typeof packs)[number]["id"];
export type Pack = (typeof packs)[number];

export const packById = Object.fromEntries(
  packs.map((pack) => [pack.id, pack]),
) as Record<PackId, Pack>;
