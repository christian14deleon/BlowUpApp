import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';

/**
 * Simple circular score indicator (e.g. virality score 0-100).
 * Color shifts from warning -> success as the score rises.
 */
export default function ScoreBadge({ score = 0, label = 'Virality score' }) {
  const color =
    score >= 80 ? colors.success : score >= 60 ? colors.accentSoft : colors.warning;
  return (
    <View style={styles.wrap}>
      <View style={[styles.circle, { borderColor: color }]}>
        <Text style={[styles.score, { color }]}>{score}</Text>
        <Text style={styles.outOf}>/100</Text>
      </View>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center' },
  circle: {
    width: 92,
    height: 92,
    borderRadius: 46,
    borderWidth: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  score: { fontSize: 30, fontWeight: '800' },
  outOf: { ...typography.caption, color: colors.textMuted, marginTop: -2 },
  label: { ...typography.small, color: colors.textSecondary, marginTop: 10 },
});
