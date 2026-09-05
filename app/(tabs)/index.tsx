import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { useGame, useLevelAndTier } from '../../src/context/GameContext';
import { XPBar } from '../../src/components/XPBar';

export default function HomeScreen() {
  const { state, todayIso } = useGame();
  const { progress, tier } = useLevelAndTier();
  const today = state.dailyLogs[todayIso];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.tier}>{tier.name}</Text>
        <XPBar progress={progress} />
      </View>

      <View style={styles.row}>
        <StatBox label="Streak" value={`${state.streakState.streak} dias`} />
        <StatBox label="Escudos" value={`${state.streakState.shieldsAvailable}/2`} />
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Hoje</Text>
        <Text style={styles.statLine}>
          Água: {today?.waterCups ?? 0}/{state.profile.waterGoalCups} copos
        </Text>
        <Text style={styles.statLine}>Refeições registradas: {today?.mealsLogged ?? 0}</Text>
        <Text style={styles.statLine}>
          Meta calórica: {today?.calorieGoalMet ? 'batida ✅' : 'em aberto'}
        </Text>
      </View>
    </ScrollView>
  );
}

function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.statBox}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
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
  tier: { fontSize: 20, fontWeight: '700', color: '#1F2D27' },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: '#1F2D27' },
  statLine: { fontSize: 14, color: '#3A5A50' },
  row: { flexDirection: 'row', gap: 12 },
  statBox: {
    flex: 1,
    backgroundColor: '#F5F9F7',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    gap: 4,
  },
  statValue: { fontSize: 18, fontWeight: '700', color: '#1F2D27' },
  statLabel: { fontSize: 12, color: '#3A5A50' },
});
