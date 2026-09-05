import { StyleSheet, Text, View } from 'react-native';

import { LevelProgress } from '../systems/xp';

export function XPBar({ progress }: { progress: LevelProgress }) {
  const ratio = progress.neededForLevel > 0 ? progress.currentInLevel / progress.neededForLevel : 0;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        Nível {progress.level} · {progress.currentInLevel}/{progress.neededForLevel} XP
      </Text>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${Math.min(ratio, 1) * 100}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 6 },
  label: { fontSize: 13, color: '#3A5A50' },
  track: {
    height: 10,
    borderRadius: 5,
    backgroundColor: '#E3EFE9',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: '#3FA37E',
  },
});
