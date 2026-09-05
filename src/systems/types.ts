export type FoodGroup =
  | 'proteina'
  | 'carboidrato'
  | 'gordura'
  | 'vegetal'
  | 'fruta'
  | 'laticinio';

export interface DailyLog {
  date: string; // YYYY-MM-DD
  waterCups: number;
  mealsLogged: number;
  foodGroupsLogged: FoodGroup[];
  calorieGoalMet: boolean;
  questsCompletedIds: string[];
}

export type QuestRole = 'onboarding' | 'recovery' | 'maintenance' | 'bonus';
export type QuestKind = 'daily' | 'weekly';

export interface Quest {
  id: string;
  title: string;
  description: string;
  kind: QuestKind;
  role: QuestRole;
  xpReward: number;
  /** date (YYYY-MM-DD) the quest was assigned, used to expire/rotate it */
  assignedOn: string;
}

export interface Profile {
  waterGoalCups: number;
  calorieGoalMin: number;
  calorieGoalMax: number;
}

export interface StreakState {
  streak: number;
  shieldsAvailable: number;
  /** ISO date (Monday) of the week the shields were last refreshed */
  shieldsWeekStart: string;
  lastCheckedDate: string | null;
}

export interface GameState {
  createdAt: string;
  profile: Profile;
  xp: number;
  streakState: StreakState;
  dailyLogs: Record<string, DailyLog>;
  activeQuests: Quest[];
  completedQuestIds: string[];
}
