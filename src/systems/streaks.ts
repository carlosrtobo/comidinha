import { StreakState } from './types';
import { isoDate, mondayOf } from './dates';

export const SHIELDS_PER_WEEK = 2;
export const STREAK_SEAL_INTERVAL_DAYS = 7;

export function initialStreakState(today: Date): StreakState {
  return {
    streak: 0,
    shieldsAvailable: SHIELDS_PER_WEEK,
    shieldsWeekStart: mondayOf(today),
    lastCheckedDate: null,
  };
}

function refreshShieldsIfNewWeek(state: StreakState, today: Date): StreakState {
  const currentMonday = mondayOf(today);
  if (state.shieldsWeekStart !== currentMonday) {
    return { ...state, shieldsAvailable: SHIELDS_PER_WEEK, shieldsWeekStart: currentMonday };
  }
  return state;
}

export interface DayResolution {
  state: StreakState;
  usedShield: boolean;
  streakBroken: boolean;
  streakSealEarned: boolean;
}

/**
 * Resolves one calendar day against the streak: call once per day, after the
 * day is over, with whether the person hit "presença mínima" (>=1 quest done).
 */
export function resolveDay(state: StreakState, dayHadMinPresence: boolean, today: Date): DayResolution {
  const refreshed = refreshShieldsIfNewWeek(state, today);
  const todayIso = isoDate(today);

  if (dayHadMinPresence) {
    const streak = refreshed.streak + 1;
    return {
      state: { ...refreshed, streak, lastCheckedDate: todayIso },
      usedShield: false,
      streakBroken: false,
      streakSealEarned: streak > 0 && streak % STREAK_SEAL_INTERVAL_DAYS === 0,
    };
  }

  if (refreshed.shieldsAvailable > 0) {
    return {
      state: {
        ...refreshed,
        shieldsAvailable: refreshed.shieldsAvailable - 1,
        lastCheckedDate: todayIso,
      },
      usedShield: true,
      streakBroken: false,
      streakSealEarned: false,
    };
  }

  return {
    state: { ...refreshed, streak: 0, lastCheckedDate: todayIso },
    usedShield: false,
    streakBroken: refreshed.streak > 0,
    streakSealEarned: false,
  };
}
