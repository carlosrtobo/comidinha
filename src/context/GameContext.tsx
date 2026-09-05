import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { GameState, FoodGroup } from '../systems/types';
import {
  createInitialState,
  logWaterCup as logWaterCupReducer,
  logMeal as logMealReducer,
  setCalorieGoalMet as setCalorieGoalMetReducer,
  completeQuest as completeQuestReducer,
  ensureQuestsForDate,
  catchUpStreak,
} from '../systems/gameState';
import { levelProgress } from '../systems/xp';
import { tierForLevel } from '../systems/tiers';
import { isoDate } from '../systems/dates';
import { loadJson, saveJson } from '../storage/storage';

const STORAGE_KEY = 'comidinha:gameState:v1';

interface GameContextValue {
  state: GameState;
  ready: boolean;
  todayIso: string;
  logWaterCup: () => void;
  logMeal: (foodGroups?: FoodGroup[]) => void;
  setCalorieGoalMet: (met: boolean) => void;
  completeQuest: (questId: string) => void;
}

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<GameState | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      const today = new Date();
      const loaded = (await loadJson<GameState>(STORAGE_KEY)) ?? createInitialState(today);
      const caughtUp = catchUpStreak(loaded, today);
      const withQuests = ensureQuestsForDate(caughtUp, today);
      setState(withQuests);
      setReady(true);
    })();
  }, []);

  useEffect(() => {
    if (state) saveJson(STORAGE_KEY, state);
  }, [state]);

  const todayIso = isoDate(new Date());

  const logWaterCup = useCallback(() => {
    setState((prev) => (prev ? logWaterCupReducer(prev, isoDate(new Date())) : prev));
  }, []);

  const logMeal = useCallback((foodGroups: FoodGroup[] = []) => {
    setState((prev) => (prev ? logMealReducer(prev, isoDate(new Date()), foodGroups) : prev));
  }, []);

  const setCalorieGoalMet = useCallback((met: boolean) => {
    setState((prev) => (prev ? setCalorieGoalMetReducer(prev, isoDate(new Date()), met) : prev));
  }, []);

  const completeQuest = useCallback((questId: string) => {
    setState((prev) => (prev ? completeQuestReducer(prev, questId, isoDate(new Date())) : prev));
  }, []);

  const value = useMemo<GameContextValue | null>(
    () =>
      state
        ? { state, ready, todayIso, logWaterCup, logMeal, setCalorieGoalMet, completeQuest }
        : null,
    [state, ready, todayIso, logWaterCup, logMeal, setCalorieGoalMet, completeQuest]
  );

  if (!value) return null;

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used inside <GameProvider>');
  return ctx;
}

export function useLevelAndTier() {
  const { state } = useGame();
  const progress = levelProgress(state.xp);
  const tier = tierForLevel(progress.level);
  return { progress, tier };
}
