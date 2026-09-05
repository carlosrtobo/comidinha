import { DailyLog, Profile, Quest } from './types';
import { compoundQuestsUnlocked } from './tiers';

export const ONBOARDING_DAYS = 14;

const ONBOARDING_TEMPLATES: Array<Omit<Quest, 'id' | 'assignedOn'>> = [
  {
    title: 'Primeiro gole',
    description: 'Registre pelo menos 1 copo de água hoje.',
    kind: 'daily',
    role: 'onboarding',
    xpReward: 25,
  },
  {
    title: 'Prato à vista',
    description: 'Registre 1 refeição hoje.',
    kind: 'daily',
    role: 'onboarding',
    xpReward: 25,
  },
  {
    title: 'Meta de água',
    description: 'Bata sua meta de copos de água hoje.',
    kind: 'daily',
    role: 'onboarding',
    xpReward: 40,
  },
  {
    title: 'Prato colorido',
    description: 'Registre uma refeição com pelo menos 2 grupos alimentares diferentes.',
    kind: 'daily',
    role: 'onboarding',
    xpReward: 30,
  },
  {
    title: 'Dia completo',
    description: 'Registre café da manhã, almoço e jantar hoje.',
    kind: 'daily',
    role: 'onboarding',
    xpReward: 50,
  },
];

/** Fixed cold-start quest for a given day index (0-based) since the person started. */
export function getOnboardingQuest(dayIndex: number, dateIso: string): Quest {
  const template = ONBOARDING_TEMPLATES[dayIndex % ONBOARDING_TEMPLATES.length];
  return { ...template, id: `onboarding-${dateIso}`, assignedOn: dateIso };
}

export type WeakPointCategory = 'agua' | 'refeicoes' | 'variedade' | 'fim_de_semana';

/**
 * Heuristic weak-point detector over the last 7 daily logs. It only sees what
 * DailyLog tracks today (cup counts, meal counts, food groups, weekday) — no
 * time-of-day signal yet. Extend DailyLog with timestamps to get sharper
 * detection (e.g. "esquece a água à tarde") without changing this contract.
 */
export function analyzeWeakPoint(logs: DailyLog[], profile: Profile): WeakPointCategory {
  if (logs.length === 0) return 'agua';

  const avgWaterRatio =
    logs.reduce((sum, l) => sum + Math.min(l.waterCups / profile.waterGoalCups, 1), 0) / logs.length;
  const avgMeals = logs.reduce((sum, l) => sum + l.mealsLogged, 0) / logs.length;
  const avgVariety = logs.reduce((sum, l) => sum + l.foodGroupsLogged.length, 0) / logs.length;

  const weekendLogs = logs.filter((l) => {
    const day = new Date(l.date).getDay();
    return day === 0 || day === 6;
  });
  const weekdayLogs = logs.filter((l) => !weekendLogs.includes(l));
  const weekendPresence = weekendLogs.length
    ? weekendLogs.filter((l) => l.questsCompletedIds.length > 0).length / weekendLogs.length
    : 1;
  const weekdayPresence = weekdayLogs.length
    ? weekdayLogs.filter((l) => l.questsCompletedIds.length > 0).length / weekdayLogs.length
    : 1;

  const scores: Record<WeakPointCategory, number> = {
    agua: avgWaterRatio,
    refeicoes: Math.min(avgMeals / 3, 1),
    variedade: Math.min(avgVariety / 3, 1),
    fim_de_semana: weekdayPresence > 0 ? weekendPresence / weekdayPresence : weekendPresence,
  };

  return (Object.keys(scores) as WeakPointCategory[]).reduce((weakest, key) =>
    scores[key] < scores[weakest] ? key : weakest
  , 'agua');
}

const RECOVERY_BY_CATEGORY: Record<WeakPointCategory, Omit<Quest, 'id' | 'assignedOn'>> = {
  agua: {
    title: 'Reforço de hidratação',
    description: 'Beba 2 copos de água extras por dia, cedo, nesta semana.',
    kind: 'weekly',
    role: 'recovery',
    xpReward: 45,
  },
  refeicoes: {
    title: 'Prato completo',
    description: 'Registre as 3 refeições principais em pelo menos 4 dias desta semana.',
    kind: 'weekly',
    role: 'recovery',
    xpReward: 45,
  },
  variedade: {
    title: 'Explorador do prato',
    description: 'Inclua um grupo alimentar que você raramente registra em 3 refeições desta semana.',
    kind: 'weekly',
    role: 'recovery',
    xpReward: 40,
  },
  fim_de_semana: {
    title: 'Fim de semana também conta',
    description: 'Cumpra ao menos 1 quest diária no sábado e no domingo desta semana.',
    kind: 'weekly',
    role: 'recovery',
    xpReward: 45,
  },
};

const MAINTENANCE_QUEST: Omit<Quest, 'id' | 'assignedOn'> = {
  title: 'Mantendo o ritmo',
  description: 'Continue repetindo o que já vem funcionando desde a semana passada.',
  kind: 'weekly',
  role: 'maintenance',
  xpReward: 25,
};

const BONUS_QUEST_SIMPLE: Omit<Quest, 'id' | 'assignedOn'> = {
  title: 'Desafio extra',
  description: 'Bata a meta de água e a meta calórica no mesmo dia, 3 vezes esta semana.',
  kind: 'weekly',
  role: 'bonus',
  xpReward: 150,
};

const BONUS_QUEST_COMPOUND: Omit<Quest, 'id' | 'assignedOn'> = {
  title: 'Desafio composto',
  description: 'Registre o café da manhã em pelo menos 4 dos 5 dias úteis desta semana.',
  kind: 'weekly',
  role: 'bonus',
  xpReward: 200,
};

/** Weekly quest set (recovery + maintenance + optional bonus), from day 15 onward. */
export function generateWeeklyQuests(
  category: WeakPointCategory,
  level: number,
  weekStartIso: string
): Quest[] {
  const bonusTemplate = compoundQuestsUnlocked(level) ? BONUS_QUEST_COMPOUND : BONUS_QUEST_SIMPLE;
  return [
    { ...RECOVERY_BY_CATEGORY[category], id: `weekly-${weekStartIso}-recovery`, assignedOn: weekStartIso },
    { ...MAINTENANCE_QUEST, id: `weekly-${weekStartIso}-maintenance`, assignedOn: weekStartIso },
    { ...bonusTemplate, id: `weekly-${weekStartIso}-bonus`, assignedOn: weekStartIso },
  ];
}
