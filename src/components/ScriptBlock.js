import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { layout } from '../theme/layout';

export default function ScriptBlock({ lines = [] }) {
  return (
    <View style={styles.block}>
      {lines.map((line, i) => (
        <Text key={i} style={[styles.line, i === lines.length - 1 && styles.lastLine]}>
          {line}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  block: {
    backgroundColor: colors.cardAlt,
    borderRadius: layout.radius,
    padding: 16,
  },
  line: { ...typography.body, color: colors.textPrimary, marginBottom: 14 },
  lastLine: { marginBottom: 0 },
});
