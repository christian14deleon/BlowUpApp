import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { layout } from '../theme/layout';

// type: 'strength' | 'improvement'
export default function InsightRow({ text, type = 'strength' }) {
  const isStrength = type === 'strength';
  return (
    <View style={styles.row}>
      <View
        style={[
          styles.iconWrap,
          { backgroundColor: isStrength ? 'rgba(55,201,155,0.15)' : 'rgba(245,166,35,0.15)' },
        ]}
      >
        <Ionicons
          name={isStrength ? 'checkmark' : 'warning-outline'}
          size={14}
          color={isStrength ? colors.success : colors.warning}
        />
      </View>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.cardAlt,
    borderRadius: layout.radiusSm,
    padding: 14,
    marginBottom: 10,
  },
  iconWrap: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    marginTop: 1,
  },
  text: { ...typography.body, color: colors.textPrimary, flex: 1 },
});
