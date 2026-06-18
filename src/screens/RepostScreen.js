import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { layout } from '../theme/layout';
import PlatformToggle from '../components/PlatformToggle';
import PrimaryButton from '../components/PrimaryButton';
import Card from '../components/Card';
import SectionTitle from '../components/SectionTitle';
import { PLATFORMS } from '../data/platforms';
import { repostToAll, openTikTokApp } from '../services/tiktokShare';
import { useContent } from '../context/ContentContext';
import { useAuth } from '../context/AuthContext';

export default function RepostScreen({ route, navigation }) {
  const { savedVideos } = useContent();
  const { connectedPlatforms } = useAuth();
  const preselect = route.params?.preselect;

  const [selectedVideoId, setSelectedVideoId] = useState(preselect?.id || null);
  const [selectedPlatforms, setSelectedPlatforms] = useState(
    connectedPlatforms.length ? connectedPlatforms : ['tiktok']
  );
  const [posting, setPosting] = useState(false);
  const [results, setResults] = useState(null);

  // If a video was passed in (from the idea detail screen), surface it.
  const library = preselect
    ? [preselect, ...savedVideos.filter((v) => v.id !== preselect.id)]
    : savedVideos;

  useEffect(() => {
    if (preselect?.id) setSelectedVideoId(preselect.id);
  }, [preselect?.id]);

  const togglePlatform = (id) =>
    setSelectedPlatforms((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );

  const selectedVideo = library.find((v) => v.id === selectedVideoId);

  const handleRepost = async () => {
    if (!selectedVideo) {
      Alert.alert('Select a video', 'Pick a video to repost first.');
      return;
    }
    if (selectedPlatforms.length === 0) {
      Alert.alert('Select platforms', 'Choose at least one platform.');
      return;
    }
    setPosting(true);
    setResults(null);
    try {
      // Best-effort: open TikTok app if it is the only/primary target.
      if (selectedPlatforms.includes('tiktok')) {
        await openTikTokApp();
      }
      const res = await repostToAll(selectedPlatforms, selectedVideo);
      setResults(res);
    } finally {
      setPosting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <LinearGradient colors={['#3A2A5C', 'rgba(58,42,92,0)']} style={styles.header}>
        <Text style={styles.title}>Auto-Repost</Text>
        <Text style={styles.subtitle}>
          Share one video everywhere — TikTok, YouTube, Instagram & Facebook.
        </Text>
      </LinearGradient>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <SectionTitle>1. Choose a video</SectionTitle>
        {library.length === 0 ? (
          <Card>
            <Text style={styles.emptyText}>
              You have no videos yet. Generate a script from a content idea first.
            </Text>
          </Card>
        ) : (
          library.map((v) => {
            const active = v.id === selectedVideoId;
            return (
              <Card
                key={v.id}
                style={[styles.videoRow, active && { borderColor: colors.accent }]}
              >
                <Text
                  style={styles.videoTitle}
                  numberOfLines={2}
                  onPress={() => setSelectedVideoId(v.id)}
                >
                  {v.title}
                </Text>
                <Ionicons
                  name={active ? 'radio-button-on' : 'radio-button-off'}
                  size={20}
                  color={active ? colors.accent : colors.textMuted}
                  onPress={() => setSelectedVideoId(v.id)}
                />
              </Card>
            );
          })
        )}

        <SectionTitle style={{ marginTop: 22 }}>2. Choose platforms</SectionTitle>
        {PLATFORMS.map((p) => (
          <PlatformToggle
            key={p.id}
            platform={p}
            selected={selectedPlatforms.includes(p.id)}
            onToggle={togglePlatform}
          />
        ))}

        <PrimaryButton
          title={posting ? 'Reposting…' : 'Repost now'}
          icon="share-social-outline"
          loading={posting}
          onPress={handleRepost}
          style={{ marginTop: 10 }}
        />

        {results ? (
          <Card style={styles.resultsCard}>
            <Text style={styles.resultsTitle}>Done!</Text>
            {results.map((r) => (
              <View key={r.platform} style={styles.resultRow}>
                <Ionicons name="checkmark-circle" size={18} color={colors.success} />
                <Text style={styles.resultText}>
                  Shared to {PLATFORMS.find((p) => p.id === r.platform)?.name}
                </Text>
              </View>
            ))}
            <Text style={styles.resultsNote}>
              (Simulated — connect the real APIs in services/tiktokShare.js)
            </Text>
          </Card>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: layout.screenPadding, paddingTop: 8, paddingBottom: 16 },
  title: { ...typography.h1, color: colors.textPrimary },
  subtitle: { ...typography.small, color: colors.textSecondary, marginTop: 6 },
  content: { paddingHorizontal: layout.screenPadding, paddingTop: 12, paddingBottom: 140 },
  videoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  videoTitle: { ...typography.body, color: colors.textPrimary, flex: 1, marginRight: 12 },
  emptyText: { ...typography.body, color: colors.textSecondary },
  resultsCard: { marginTop: 18 },
  resultsTitle: { ...typography.h3, color: colors.textPrimary, marginBottom: 10 },
  resultRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  resultText: { ...typography.body, color: colors.textPrimary },
  resultsNote: { ...typography.caption, color: colors.textMuted, marginTop: 6 },
});
