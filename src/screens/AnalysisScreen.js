import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { layout } from '../theme/layout';
import GradientText from '../components/GradientText';
import InsightRow from '../components/InsightRow';
import CloseButton from '../components/CloseButton';
import SectionTitle from '../components/SectionTitle';
import ScoreBadge from '../components/ScoreBadge';
import Card from '../components/Card';
import { analyzeVideo } from '../services/aiService';

export default function AnalysisScreen({ route, navigation }) {
  const { video } = route.params;
  const [analysis, setAnalysis] = useState(null);

  useEffect(() => {
    let active = true;
    (async () => {
      const result = await analyzeVideo(video);
      if (active) setAnalysis(result);
    })();
    return () => {
      active = false;
    };
  }, [video]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <LinearGradient colors={['#3A2A5C', 'rgba(58,42,92,0)']} style={styles.topGradient}>
        <View style={styles.topBar}>
          <Text style={styles.heading}>AI Analysis</Text>
          <CloseButton onPress={() => navigation.goBack()} />
        </View>
      </LinearGradient>

      {!analysis ? (
        <View style={styles.center}>
          <ActivityIndicator color={colors.accent} />
          <Text style={styles.loadingText}>Analyzing your video…</Text>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.scoreWrap}>
            <ScoreBadge score={analysis.score} />
          </View>

          <Card style={styles.summaryCard}>
            <GradientText style={styles.summaryTitle}>Summary</GradientText>
            <Text style={styles.summaryText}>{analysis.summary}</Text>
          </Card>

          <SectionTitle>Key Strengths</SectionTitle>
          {analysis.strengths.map((s, i) => (
            <InsightRow key={i} text={s} type="strength" />
          ))}

          <SectionTitle style={{ marginTop: 18 }}>Areas to Improve</SectionTitle>
          {analysis.improvements.map((s, i) => (
            <InsightRow key={i} text={s} type="improvement" />
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  topGradient: { paddingHorizontal: layout.screenPadding, paddingTop: 8, paddingBottom: 8 },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  heading: { ...typography.h2, color: colors.textPrimary },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  loadingText: { ...typography.body, color: colors.textSecondary, marginTop: 12 },
  content: { paddingHorizontal: layout.screenPadding, paddingBottom: 60 },
  scoreWrap: { alignItems: 'center', marginVertical: 10 },
  summaryCard: { marginBottom: 24, marginTop: 8 },
  summaryTitle: { ...typography.h2, marginBottom: 8 },
  summaryText: { ...typography.body, color: colors.textSecondary },
});
