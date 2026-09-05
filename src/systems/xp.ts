/**
 * XP catalog and level math — see the "XP, Streaks e Quests — Comidinha" note
 * (03 Sistemas) for the design rationale behind every number here.
 */

export const XP_REWARDS = {
  WATER_CUP: 5,
  WATER_GOAL_MET: 30,
  MEAL_LOGGED: 10,
  CALORIE_GOAL_MET: 40,
  FOOD_VARIETY: 15,
  QUEST_DAILY_MIN: 25,
  QUEST_DAILY_MAX: 50,
  QUEST_WEEKLY_MIN: 150,
  QUEST_WEEKLY_MAX: 250,
  STREAK_WEEKLY_SEAL: 100,
} as const;

export const MAX_MEALS_COUNTED_PER_DAY = 4;
export const MIN_FOOD_GROUPS_FOR_VARIETY = 3;

/** XP required to go from level N to N+1 is 100 * N. */
function xpForLevelStep(level: number): number {
  return 100 * level;
}

/** Cumulative XP needed to *reach* `level` (level 1 = 0 XP). */
export function xpToReachLevel(level: number): number {
  let total = 0;
  for (let l = 1; l < level; l++) total += xpForLevelStep(l);
  return total;
}

export function levelFromXp(xp: number): number {
  let level = 1;
  while (xpToReachLevel(level + 1) <= xp) level++;
  return level;
}

export interface LevelProgress {
  level: number;
  currentInLevel: number;
  neededForLevel: number;
  totalXp: number;
}

export function levelProgress(xp: number): LevelProgress {
  const level = levelFromXp(xp);
  const base = xpToReachLevel(level);
  return {
    level,
    currentInLevel: xp - base,
    neededForLevel: xpForLevelStep(level),
    totalXp: xp,
  };
}
