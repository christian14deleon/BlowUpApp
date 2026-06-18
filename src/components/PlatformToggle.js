import React from 'react';
import { Pressable, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { layout } from '../theme/layout';

export default function PlatformToggle({ platform, selected, onToggle }) {
  return (
    <Pressable
      onPress={() => onToggle(platform.id)}
      style={({ pressed }) => [
        styles.row,
        selected && { borderColor: platform.color },
        pressed && { opacity: 0.8 },
      ]}
    >
      <View style={[styles.iconWrap, { backgroundColor: platform.color + '22' }]}>
        <Ionicons name={platform.icon} size={20} color={platform.color} />
      </View>
      <Text style={styles.name}>{platform.name}</Text>
      <View style={[styles.check, selected && { backgroundColor: platform.color, borderColor: platform.color }]}>
        {selected ? <Ionicons name="checkmark" size={14} color="#fff" /> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: layout.radius,
    borderWidth: 1.5,
    borderColor: colors.border,
    padding: 14,
    marginBottom: 12,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  name: { ...typography.h3, color: colors.textPrimary, flex: 1 },
  check: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: colors.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
