import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, gradients } from '../theme/colors';
import { typography } from '../theme/typography';
import { layout } from '../theme/layout';
import IdeaListItem from '../components/IdeaListItem';
import { useContent } from '../context/ContentContext';
import { useAuth } from '../context/AuthContext';

export default function ContentIdeasScreen({ navigation }) {
  const { ideas, ideasLoading, generating, generateMoreIdeas } = useContent();
  const { user } = useAuth();

  const handleGenerate = () => {
    generateMoreIdeas(user?.niche || 'history');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <LinearGradient colors={['#3A2A5C', 'rgba(58,42,92,0)']} style={styles.headerGradient}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>Content Ideas</Text>
          <Pressable hitSlop={10} style={styles.help}>
            <Ionicons name="help-circle-outline" size={24} color={colors.textSecondary} />
          </Pressable>
        </View>
        <Text style={styles.subtitle}>AI-powered video ideas tailored to your profile.</Text>
      </LinearGradient>

      {ideasLoading ? (
        <View style={styles.center}>
          <ActivityIndicator color={colors.accent} />
        </View>
      ) : (
        <FlatList
          data={ideas}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <IdeaListItem
              idea={item}
              onPress={() => navigation.navigate('VideoIdeaDetail', { idea: item })}
            />
          )}
          ListHeaderComponent={
            generating ? (
              <View style={styles.generatingRow}>
                <ActivityIndicator color={colors.accent} size="small" />
                <Text style={styles.generatingText}>Generating fresh ideas…</Text>
              </View>
            ) : null
          }
        />
      )}

      <Pressable
        onPress={handleGenerate}
        disabled={generating}
        style={({ pressed }) => [styles.fab, pressed && { opacity: 0.85 }]}
      >
        <LinearGradient colors={gradients.brandHorizontal} style={styles.fabInner}>
          <Ionicons name="add" size={28} color="#fff" />
        </LinearGradient>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  headerGradient: {
    paddingHorizontal: layout.screenPadding,
    paddingBottom: 16,
    paddingTop: 8,
  },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { ...typography.h1, color: colors.textPrimary },
  help: {},
  subtitle: { ...typography.small, color: colors.textSecondary, marginTop: 6 },
  list: { paddingHorizontal: layout.screenPadding, paddingTop: 12, paddingBottom: 140 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  generatingRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 14, gap: 8 },
  generatingText: { ...typography.small, color: colors.accentSoft },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: layout.tabBarHeight + layout.tabBarMargin + 24,
  },
  fabInner: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.accent,
    shadowOpacity: 0.5,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },
});
