import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';

export default function Badge({ label, icon, color = colors.accentSoft }) {
  return (
    <View style={[styles.badge, { borderColor: color }]}>
      {icon ? <Ionicons name={icon} size={12} color={color} style={styles.icon} /> : null}
      <Text style={[styles.text, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  icon: { marginRight: 4 },
  text: { ...typography.caption },
});
