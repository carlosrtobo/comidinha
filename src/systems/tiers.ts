/**
 * Narrative tiers — jornada da fonte ao oceano.
 * Purely cosmetic over the level number from xp.ts; never gates mechanics.
 */

export interface TierDef {
  name: string;
  minLevel: number;
  maxLevel: number;
}

export const TIERS: TierDef[] = [
  { name: 'Broto', minLevel: 1, maxLevel: 5 },
  { name: 'Regador', minLevel: 6, maxLevel: 10 },
  { name: 'Guardião da Fonte', minLevel: 11, maxLevel: 20 },
  { name: 'Cultivador do Ritmo', minLevel: 21, maxLevel: 30 },
  { name: 'Mestre do Corpo', minLevel: 31, maxLevel: 45 },
  { name: 'Oráculo do Hábito', minLevel: 46, maxLevel: 60 },
  { name: 'Rio Constante', minLevel: 61, maxLevel: 80 },
  { name: 'Oceano', minLevel: 81, maxLevel: Infinity },
];

export function tierForLevel(level: number): TierDef {
  return TIERS.find((t) => level >= t.minLevel && level <= t.maxLevel) ?? TIERS[TIERS.length - 1];
}

/** Quest difficulty vocabulary unlocks starting at "Guardião da Fonte" (level 11). */
export function compoundQuestsUnlocked(level: number): boolean {
  return level >= 11;
}
