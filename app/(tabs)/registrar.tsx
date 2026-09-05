import { useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { useGame } from '../../src/context/GameContext';
import { FoodGroup } from '../../src/systems/types';

const FOOD_GROUPS: { key: FoodGroup; label: string }[] = [
  { key: 'proteina', label: 'Proteína' },
  { key: 'carboidrato', label: 'Carboidrato' },
  { key: 'gordura', label: 'Gordura' },
  { key: 'vegetal', label: 'Vegetal' },
  { key: 'fruta', label: 'Fruta' },
  { key: 'laticinio', label: 'Laticínio' },
];

export default function RegistrarScreen() {
  const { logWaterCup, logMeal, setCalorieGoalMet, state, todayIso } = useGame();
  const today = state.dailyLogs[todayIso];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Section title="Água">
        <Text style={styles.hint}>
          {today?.waterCups ?? 0}/{state.profile.waterGoalCups} copos hoje
        </Text>
        <Pressable style={styles.primaryButton} onPress={logWaterCup}>
          <Text style={styles.primaryButtonText}>+ 1 copo de água</Text>
        </Pressable>
      </Section>

      <Section title="Refeição">
        <Text style={styles.hint}>Toque nos grupos alimentares presentes no prato (opcional) e registre.</Text>
        <FoodGroupPicker onLog={logMeal} />
      </Section>

      <Section title="Meta calórica do dia">
        <Pressable
          style={[styles.primaryButton, today?.calorieGoalMet && styles.primaryButtonDone]}
          onPress={() => setCalorieGoalMet(!today?.calorieGoalMet)}
        >
          <Text style={styles.primaryButtonText}>
            {today?.calorieGoalMet ? 'Meta calórica batida ✅' : 'Marcar meta calórica como batida'}
          </Text>
        </Pressable>
      </Section>
    </ScrollView>
  );
}

function FoodGroupPicker({ onLog }: { onLog: (groups: FoodGroup[]) => void }) {
  const [selected, setSelected] = useState<FoodGroup[]>([]);

  function toggle(group: FoodGroup) {
    setSelected((prev) => (prev.includes(group) ? prev.filter((g) => g !== group) : [...prev, group]));
  }

  return (
    <View style={{ gap: 12 }}>
      <View style={styles.chipsRow}>
        {FOOD_GROUPS.map(({ key, label }) => (
          <Pressable
            key={key}
            onPress={() => toggle(key)}
            style={[styles.chip, selected.includes(key) && styles.chipSelected]}
          >
            <Text style={[styles.chipText, selected.includes(key) && styles.chipTextSelected]}>
              {label}
            </Text>
          </Pressable>
        ))}
      </View>
      <Pressable
        style={styles.primaryButton}
        onPress={() => {
          onLog(selected);
          setSelected([]);
        }}
      >
        <Text style={styles.primaryButtonText}>Registrar refeição</Text>
      </Pressable>
    </View>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 16 },
  card: {
    backgroundColor: '#F5F9F7',
    borderRadius: 14,
    padding: 16,
    gap: 10,
  },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: '#1F2D27' },
  hint: { fontSize: 13, color: '#4A5C55' },
  primaryButton: {
    backgroundColor: '#3FA37E',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  primaryButtonDone: { backgroundColor: '#B9C9C2' },
  primaryButtonText: { color: '#fff', fontWeight: '700' },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    borderWidth: 1,
    borderColor: '#3FA37E',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  chipSelected: { backgroundColor: '#3FA37E' },
  chipText: { color: '#3FA37E', fontSize: 13 },
  chipTextSelected: { color: '#fff' },
});
