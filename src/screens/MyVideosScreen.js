import React from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { layout } from '../theme/layout';
import Badge from '../components/Badge';
import { useContent } from '../context/ContentContext';

export default function MyVideosScreen({ navigation }) {
  const { savedVideos, removeVideo } = useContent();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <LinearGradient colors={['#3A2A5C', 'rgba(58,42,92,0)']} style={styles.header}>
        <Text style={styles.title}>My Videos</Text>
        <Text style={styles.subtitle}>Scripts and analyses you have created.</Text>
      </LinearGradient>

      {savedVideos.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="albums-outline" size={48} color={colors.textMuted} />
          <Text style={styles.emptyTitle}>No videos yet</Text>
          <Text style={styles.emptyText}>
            Generate a script from a content idea and it will show up here.
          </Text>
          <Pressable
            onPress={() => navigation.navigate('Ideas')}
            style={({ pressed }) => [styles.cta, pressed && { opacity: 0.8 }]}
          >
            <Text style={styles.ctaText}>Browse content ideas</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={savedVideos}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => navigation.navigate('VideoIdeaDetail', { idea: item })}
              style={({ pressed }) => [styles.card, pressed && { opacity: 0.8 }]}
            >
              <View style={styles.cardHead}>
                <Text style={styles.cardTitle} numberOfLines={2}>{item.title}</Text>
                <Pressable hitSlop={10} onPress={() => removeVideo(item.id)}>
                  <Ionicons name="trash-outline" size={18} color={colors.textMuted} />
                </Pressable>
              </View>
              <View style={styles.badges}>
                {item.script ? <Badge label="Script ready" icon="document-text-outline" color={colors.success} /> : null}
                <Badge label={item.category || 'Idea'} icon="pricetag-outline" />
              </View>
            </Pressable>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: layout.screenPadding, paddingTop: 8, paddingBottom: 16 },
  title: { ...typography.h1, color: colors.textPrimary },
  subtitle: { ...typography.small, color: colors.textSecondary, marginTop: 6 },
  list: { paddingHorizontal: layout.screenPadding, paddingTop: 12, paddingBottom: 140 },
  card: {
    backgroundColor: colors.card,
    borderRadius: layout.radius,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 12,
  },
  cardHead: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  cardTitle: { ...typography.h3, color: colors.textPrimary, flex: 1, marginRight: 12 },
  badges: { flexDirection: 'row', gap: 8, marginTop: 12, flexWrap: 'wrap' },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 40 },
  emptyTitle: { ...typography.h2, color: colors.textPrimary, marginTop: 16 },
  emptyText: { ...typography.body, color: colors.textSecondary, textAlign: 'center', marginTop: 8 },
  cta: { marginTop: 20, paddingVertical: 12, paddingHorizontal: 20, backgroundColor: colors.cardAlt, borderRadius: layout.radius },
  ctaText: { ...typography.button, color: colors.accentSoft },
});
