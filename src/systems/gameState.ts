import { DailyLog, FoodGroup, GameState, Profile } from './types';
import { XP_REWARDS, MAX_MEALS_COUNTED_PER_DAY, MIN_FOOD_GROUPS_FOR_VARIETY, levelFromXp } from './xp';
import { initialStreakState, resolveDay } from './streaks';
import { ONBOARDING_DAYS, analyzeWeakPoint, generateWeeklyQuests, getOnboardingQuest } from './quests';
import { isoDate, mondayOf, daysBetween, addDays, parseIsoDate } from './dates';

const DEFAULT_PROFILE: Profile = {
  waterGoalCups: 8,
  calorieGoalMin: 1800,
  calorieGoalMax: 2200,
};

export function createInitialState(today: Date, profile?: Partial<Profile>): GameState {
  return {
    createdAt: isoDate(today),
    profile: { ...DEFAULT_PROFILE, ...profile },
    xp: 0,
    streakState: initialStreakState(today),
    dailyLogs: {},
    activeQuests: [],
    completedQuestIds: [],
  };
}

function emptyLog(dateIso: string): DailyLog {
  return {
    date: dateIso,
    waterCups: 0,
    mealsLogged: 0,
    foodGroupsLogged: [],
    calorieGoalMet: false,
    questsCompletedIds: [],
  };
}

function getLog(state: GameState, dateIso: string): DailyLog {
  return state.dailyLogs[dateIso] ?? emptyLog(dateIso);
}

function withLog(state: GameState, dateIso: string, log: DailyLog): GameState {
  return { ...state, dailyLogs: { ...state.dailyLogs, [dateIso]: log } };
}

export function logWaterCup(state: GameState, dateIso: string): GameState {
  const log = getLog(state, dateIso);
  const goal = state.profile.waterGoalCups;
  const newCups = log.waterCups + 1;

  let xpGain = log.waterCups < goal ? XP_REWARDS.WATER_CUP : 0;
  if (newCups === goal) xpGain += XP_REWARDS.WATER_GOAL_MET;

  const updated = withLog(state, dateIso, { ...log, waterCups: newCups });
  return { ...updated, xp: updated.xp + xpGain };
}

export function logMeal(state: GameState, dateIso: string, foodGroups: FoodGroup[] = []): GameState {
  const log = getLog(state, dateIso);
  const mealsBefore = log.mealsLogged;
  const varietyBefore = new Set(log.foodGroupsLogged).size >= MIN_FOOD_GROUPS_FOR_VARIETY;

  const newFoodGroups = Array.from(new Set([...log.foodGroupsLogged, ...foodGroups]));
  const varietyAfter = new Set(newFoodGroups).size >= MIN_FOOD_GROUPS_FOR_VARIETY;

  let xpGain = mealsBefore < MAX_MEALS_COUNTED_PER_DAY ? XP_REWARDS.MEAL_LOGGED : 0;
  if (!varietyBefore && varietyAfter) xpGain += XP_REWARDS.FOOD_VARIETY;

  const updated = withLog(state, dateIso, {
    ...log,
    mealsLogged: mealsBefore + 1,
    foodGroupsLogged: newFoodGroups,
  });
  return { ...updated, xp: updated.xp + xpGain };
}

export function setCalorieGoalMet(state: GameState, dateIso: string, met: boolean): GameState {
  const log = getLog(state, dateIso);
  const xpGain = met && !log.calorieGoalMet ? XP_REWARDS.CALORIE_GOAL_MET : 0;
  const updated = withLog(state, dateIso, { ...log, calorieGoalMet: met });
  return { ...updated, xp: updated.xp + xpGain };
}

export function completeQuest(state: GameState, questId: string, dateIso: string): GameState {
  if (state.completedQuestIds.includes(questId)) return state;
  const quest = state.activeQuests.find((q) => q.id === questId);
  if (!quest) return state;

  const log = getLog(state, dateIso);
  const updated = withLog(state, dateIso, {
    ...log,
    questsCompletedIds: [...log.questsCompletedIds, questId],
  });

  return {
    ...updated,
    xp: updated.xp + quest.xpReward,
    completedQuestIds: [...updated.completedQuestIds, questId],
  };
}

/** Call when opening the app for `today` to make sure quests exist for it. */
export function ensureQuestsForDate(state: GameState, today: Date): GameState {
  const dateIso = isoDate(today);
  const daysSinceStart = daysBetween(state.createdAt, dateIso);

  if (daysSinceStart < ONBOARDING_DAYS) {
    const already = state.activeQuests.some((q) => q.assignedOn === dateIso);
    if (already) return state;
    return { ...state, activeQuests: [getOnboardingQuest(daysSinceStart, dateIso)] };
  }

  const weekStart = mondayOf(today);
  const already = state.activeQuests.some((q) => q.assignedOn === weekStart);
  if (already) return state;

  const last7 = Object.values(state.dailyLogs)
    .filter((log) => daysBetween(log.date, weekStart) > 0 && daysBetween(log.date, weekStart) <= 7)
    .sort((a, b) => (a.date < b.date ? -1 : 1));

  const category = analyzeWeakPoint(last7, state.profile);
  const level = levelFromXp(state.xp);
  return { ...state, activeQuests: generateWeeklyQuests(category, level, weekStart) };
}

/** Call once for a day that has fully ended, to settle its streak. */
export function resolveEndOfDay(state: GameState, dateIso: string, today: Date): GameState {
  const log = getLog(state, dateIso);
  const dayHadMinPresence = log.questsCompletedIds.length > 0;
  const resolution = resolveDay(state.streakState, dayHadMinPresence, today);

  const xpGain = resolution.streakSealEarned ? XP_REWARDS.STREAK_WEEKLY_SEAL : 0;
  return { ...state, streakState: resolution.state, xp: state.xp + xpGain };
}

/**
 * Resolves every day between the last checked one and yesterday, in case the
 * app wasn't opened daily. Call once on load, before `ensureQuestsForDate`.
 */
export function catchUpStreak(state: GameState, today: Date): GameState {
  const todayIso = isoDate(today);
  let cursor = state.streakState.lastCheckedDate
    ? addDays(state.streakState.lastCheckedDate, 1)
    : state.createdAt;
  let next = state;

  while (cursor < todayIso) {
    next = resolveEndOfDay(next, cursor, parseIsoDate(cursor));
    cursor = addDays(cursor, 1);
  }

  return next;
}
