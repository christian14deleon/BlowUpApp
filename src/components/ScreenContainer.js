import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme/colors';
import { layout } from '../theme/layout';

/**
 * Wraps every screen with the dark background + safe-area insets.
 * Pass scroll={false} for screens that manage their own list/scroll.
 */
export default function ScreenContainer({
  children,
  scroll = true,
  padded = true,
  edges = ['top'],
  contentContainerStyle,
  style,
}) {
  return (
    <SafeAreaView style={styles.safe} edges={edges}>
      {scroll ? (
        <ScrollView
          style={styles.flex}
          contentContainerStyle={[
            padded && styles.padded,
            styles.scrollContent,
            contentContainerStyle,
          ]}
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.flex, padded && styles.padded, style]}>{children}</View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  padded: { paddingHorizontal: layout.screenPadding },
  scrollContent: { paddingBottom: 120 }, // clear the floating tab bar
});
