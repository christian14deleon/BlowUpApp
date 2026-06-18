import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { layout } from '../theme/layout';
import GradientText from '../components/GradientText';
import Badge from '../components/Badge';
import ScriptBlock from '../components/ScriptBlock';
import PrimaryButton from '../components/PrimaryButton';
import CloseButton from '../components/CloseButton';
import SectionTitle from '../components/SectionTitle';
import { generateScript } from '../services/aiService';
import { useContent } from '../context/ContentContext';

export default function VideoIdeaDetailScreen({ route, navigation }) {
  const { idea } = route.params;
  const { saveVideo } = useContent();
  const [script, setScript] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = useCallback(async () => {
    setLoading(true);
    try {
      const result = await generateScript(idea);
      setScript(result.lines);
      saveVideo({ ...idea, script: result.lines });
    } finally {
      setLoading(false);
    }
  }, [idea, saveVideo]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <LinearGradient colors={['#3A2A5C', 'rgba(58,42,92,0)']} style={styles.topGradient}>
        <View style={styles.topBar}>
          <CloseButton onPress={() => navigation.goBack()} />
        </View>
      </LinearGradient>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionLabel}>Video Idea</Text>
        <View style={styles.ideaCard}>
          <GradientText style={styles.ideaTitle}>{idea.title}</GradientText>
          <Text style={styles.ideaDesc}>{idea.description}</Text>
        </View>

        <View style={styles.scriptHeader}>
          <SectionTitle style={{ marginBottom: 0 }}>Generated Script</SectionTitle>
          {script ? <Badge label="AI Generated" icon="sparkles" /> : null}
        </View>

        {script ? (
          <>
            <ScriptBlock lines={script} />
            <View style={styles.actions}>
              <PrimaryButton
                title="Analyze virality"
                icon="bar-chart-outline"
                onPress={() => navigation.navigate('Analysis', { video: { ...idea, script } })}
              />
              <PrimaryButton
                title="Repost to platforms"
                icon="share-social-outline"
                variant="outline"
                style={{ marginTop: 12 }}
                onPress={() =>
                  navigation.navigate('Main', {
                    screen: 'Repost',
                    params: { preselect: { ...idea, script } },
                  })
                }
              />
            </View>
          </>
        ) : (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>
              Generate a ready-to-record short-form script from this idea.
            </Text>
            <PrimaryButton
              title="Generate script"
              icon="sparkles"
              loading={loading}
              onPress={handleGenerate}
            />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  topGradient: { paddingHorizontal: layout.screenPadding, paddingTop: 8, paddingBottom: 8 },
  topBar: { flexDirection: 'row', justifyContent: 'flex-end' },
  content: { paddingHorizontal: layout.screenPadding, paddingBottom: 60 },
  sectionLabel: { ...typography.h3, color: colors.textPrimary, marginBottom: 12 },
  ideaCard: {
    backgroundColor: colors.card,
    borderRadius: layout.radius,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 24,
  },
  ideaTitle: { ...typography.h2, marginBottom: 10 },
  ideaDesc: { ...typography.body, color: colors.textSecondary },
  scriptHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  actions: { marginTop: 20 },
  empty: { backgroundColor: colors.card, borderRadius: layout.radius, padding: 18 },
  emptyText: { ...typography.body, color: colors.textSecondary, marginBottom: 16 },
});
