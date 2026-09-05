import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { useGame, useLevelAndTier } from '../../src/context/GameContext';
import { TIERS } from '../../src/systems/tiers';
import {
  requestNotificationPermission,
  scheduleWaterReminders,
  cancelWaterReminders,
} from '../../src/notifications/waterReminders';

export default function PerfilScreen() {
  const { state } = useGame();
  const { progress, tier } = useLevelAndTier();
  const [remindersOn, setRemindersOn] = useState(false);

  async function toggleReminders() {
    if (remindersOn) {
      await cancelWaterReminders();
      setRemindersOn(false);
      return;
    }
    const granted = await requestNotificationPermission();
    if (!granted) {
      Alert.alert('Permissão negada', 'Ative as notificações nas configurações do celular para receber lembretes.');
      return;
    }
    await scheduleWaterReminders();
    setRemindersOn(true);
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Progresso</Text>
        <Text style={styles.statLine}>XP total: {progress.totalXp}</Text>
        <Text style={styles.statLine}>Nível: {progress.level}</Text>
        <Text style={styles.statLine}>Streak atual: {state.streakState.streak} dias</Text>
        <Text style={styles.statLine}>Escudos disponíveis: {state.streakState.shieldsAvailable}/2</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Lembretes de água</Text>
        <Pressable style={styles.primaryButton} onPress={toggleReminders}>
          <Text style={styles.primaryButtonText}>
            {remindersOn ? 'Desativar lembretes' : 'Ativar lembretes de água'}
          </Text>
        </Pressable>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Jornada da fonte ao oceano</Text>
        {TIERS.map((t) => (
          <Text key={t.name} style={[styles.tierLine, t.name === tier.name && styles.tierLineActive]}>
            {t.name === tier.name ? '➜ ' : '  '}
            {t.name} (nível {t.minLevel}
            {Number.isFinite(t.maxLevel) ? `–${t.maxLevel}` : '+'})
          </Text>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 16 },
  card: {
    backgroundColor: '#F5F9F7',
    borderRadius: 14,
    padding: 16,
    gap: 8,
  },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: '#1F2D27' },
  statLine: { fontSize: 14, color: '#3A5A50' },
  tierLine: { fontSize: 13, color: '#4A5C55' },
  tierLineActive: { color: '#1F2D27', fontWeight: '700' },
  primaryButton: {
    backgroundColor: '#3FA37E',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  primaryButtonText: { color: '#fff', fontWeight: '700' },
});
