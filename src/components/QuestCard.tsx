import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Quest } from '../systems/types';

const ROLE_LABEL: Record<Quest['role'], string> = {
  onboarding: 'Primeiros passos',
  recovery: 'Recuperação',
  maintenance: 'Manutenção',
  bonus: 'Bônus',
};

export function QuestCard({
  quest,
  completed,
  onComplete,
}: {
  quest: Quest;
  completed: boolean;
  onComplete: () => void;
}) {
  return (
    <View style={[styles.card, completed && styles.cardDone]}>
      <View style={styles.header}>
        <Text style={styles.tag}>{ROLE_LABEL[quest.role]}</Text>
        <Text style={styles.xp}>+{quest.xpReward} XP</Text>
      </View>
      <Text style={styles.title}>{quest.title}</Text>
      <Text style={styles.description}>{quest.description}</Text>
      <Pressable
        disabled={completed}
        onPress={onComplete}
        style={[styles.button, completed && styles.buttonDone]}
      >
        <Text style={styles.buttonText}>{completed ? 'Concluída' : 'Marcar como concluída'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#F5F9F7',
    borderRadius: 14,
    padding: 16,
    gap: 8,
  },
  cardDone: { opacity: 0.6 },
  header: { flexDirection: 'row', justifyContent: 'space-between' },
  tag: { fontSize: 12, color: '#3FA37E', fontWeight: '600' },
  xp: { fontSize: 12, color: '#3A5A50' },
  title: { fontSize: 16, fontWeight: '700', color: '#1F2D27' },
  description: { fontSize: 13, color: '#4A5C55' },
  button: {
    marginTop: 4,
    backgroundColor: '#3FA37E',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
  },
  buttonDone: { backgroundColor: '#B9C9C2' },
  buttonText: { color: '#fff', fontWeight: '600' },
});
