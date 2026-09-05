# Comidinha

Treinador de hábitos alimentares para celular: lembretes de água, registro de
refeições/calorias e gamificação (XP, streaks, quests). React Native + Expo
(expo-router) + TypeScript.

A especificação completa das regras de XP/streaks/quests está na nota
`XP, Streaks e Quests — Comidinha` (pasta `03 Sistemas` do vault) — o código
em `src/systems/` implementa exatamente essas regras.

## Rodando

```
npm install
npm run android   # ou npm run ios / npm run web
```

## Estrutura

```
app/                        rotas (expo-router)
  (tabs)/
    index.tsx                Início — nível, tier, streak, resumo do dia
    registrar.tsx             registrar água, refeição, meta calórica
    quests.tsx                quests ativas
    perfil.tsx                progresso, tiers, lembretes de água

src/
  systems/                   motor de gamificação, puro TS, sem dependência de UI
    types.ts                  tipos compartilhados (GameState, Quest, DailyLog...)
    xp.ts                     catálogo de XP e matemática de nível
    tiers.ts                  tiers narrativos (Broto → Oceano)
    streaks.ts                escudos semanais, resolução de streak dia a dia
    quests.ts                 quests fixas (onboarding) e adaptativas (heurística)
    gameState.ts               reducers puros que juntam tudo (logWaterCup, logMeal, ...)
    dates.ts                  helpers de data (ISO, semana, diferença de dias)

  context/
    GameContext.tsx           carrega/salva o estado (AsyncStorage) e expõe ações

  notifications/
    waterReminders.ts          agendamento de lembretes locais de água

  components/
    XPBar.tsx, QuestCard.tsx   componentes de UI reutilizados nas telas
```

## O que já funciona

- XP híbrido (ação + meta batida), níveis e tiers narrativos calculados a partir do XP total.
- Streaks com 2 escudos semanais (renovam toda segunda), sem resetar XP/nível ao quebrar.
- Quests fixas nos primeiros 14 dias; a partir daí, geradas por semana a partir de uma heurística simples sobre os últimos 7 dias (água, refeições, variedade, fim de semana).
- Estado persistido localmente (AsyncStorage) — funciona offline.
- Lembretes de água agendados localmente (`expo-notifications`), sem depender de servidor.

## Próximos passos sugeridos

- Banco de alimentos / busca de calorias (hoje a meta calórica é só um toggle manual).
- Refinar a heurística de quests adaptativas com sinais de horário (hoje `DailyLog` não guarda timestamp por copo/refeição).
- Avatar/selo visual por tier.
- Sincronização em nuvem (hoje é só local).
