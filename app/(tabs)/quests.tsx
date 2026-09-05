import { ScrollView, StyleSheet, Text } from 'react-native';

import { useGame } from '../../src/context/GameContext';
import { QuestCard } from '../../src/components/QuestCard';

export default function QuestsScreen() {
  const { state, completeQuest } = useGame();

  if (state.activeQuests.length === 0) {
    return (
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.empty}>Nenhuma quest ativa no momento — volte amanhã.</Text>
      </ScrollView>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {state.activeQuests.map((quest) => (
        <QuestCard
          key={quest.id}
          quest={quest}
          completed={state.completedQuestIds.includes(quest.id)}
          onComplete={() => completeQuest(quest.id)}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 12 },
  empty: { textAlign: 'center', color: '#4A5C55', marginTop: 40 },
});
