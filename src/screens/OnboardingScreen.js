import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  useWindowDimensions,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, gradients } from '../theme/colors';
import { typography } from '../theme/typography';
import { layout } from '../theme/layout';
import GradientText from '../components/GradientText';
import PrimaryButton from '../components/PrimaryButton';
import InsightRow from '../components/InsightRow';
import { useAuth } from '../context/AuthContext';

// Each slide renders a stylized in-app preview so no screenshot assets are needed.
const SLIDES = [
  {
    key: 'ideas',
    title: 'AI generates ideas\nfor your niche',
    preview: 'ideas',
  },
  {
    key: 'scripts',
    title: 'AI turns ideas into\nviral scripts instantly',
    preview: 'script',
  },
  {
    key: 'insights',
    title: 'AI gives you powerful\nvirality insights',
    preview: 'insights',
  },
];

function PreviewIdeas() {
  const sample = [
    'The Disgusting Secret of the Mongols',
    "NASA Engineers' Method for Working 15 Hours",
    'The Brutal Truth About Spartan Education',
    'How Egyptians Moved 80-Ton Blocks',
  ];
  return (
    <View style={styles.previewInner}>
      <Text style={styles.previewHeading}>Content Ideas</Text>
      <Text style={styles.previewSub}>AI-powered video ideas tailored to your profile.</Text>
      {sample.map((t, i) => (
        <View key={i} style={styles.miniRow}>
          <Ionicons name="videocam-outline" size={16} color={colors.accentSoft} />
          <Text style={styles.miniRowText} numberOfLines={1}>{t}</Text>
          <Ionicons name="chevron-forward" size={14} color={colors.textMuted} />
        </View>
      ))}
    </View>
  );
}

function PreviewScript() {
  const lines = [
    'The Mongols won battles...with poop.',
    'Yeah, you heard me right.',
    'Not magic swords, not futuristic cannons.',
    'No, just... poop.',
    'Imagine an entire army hurling that over the city walls.',
  ];
  return (
    <View style={styles.previewInner}>
      <GradientText style={styles.previewTitleGrad}>
        The Disgusting Secret of the Mongols
      </GradientText>
      <Text style={styles.previewHeadingSm}>Generated Script</Text>
      <View style={styles.scriptMini}>
        {lines.map((l, i) => (
          <Text key={i} style={styles.scriptMiniLine}>{l}</Text>
        ))}
      </View>
    </View>
  );
}

function PreviewInsights() {
  return (
    <View style={styles.previewInner}>
      <GradientText style={styles.previewTitleGrad}>Summary</GradientText>
      <Text style={styles.previewBody}>
        This video uses a punchy hook that immediately captures attention with a
        shocking revelation. The narrative blends history and science in an
        engaging, dramatic way.
      </Text>
      <Text style={styles.previewHeadingSm}>Key Strengths</Text>
      <InsightRow type="strength" text="Extremely strong hook" />
      <InsightRow type="strength" text="Unique blend of history & science" />
      <InsightRow type="improvement" text="Add more visual context" />
    </View>
  );
}

function Slide({ slide, width }) {
  return (
    <View style={[styles.slide, { width }]}>
      <Text style={styles.title}>{slide.title}</Text>
      <View style={styles.phone}>
        <LinearGradient colors={['#2A2140', '#14101C']} style={styles.phoneInner}>
          {slide.preview === 'ideas' && <PreviewIdeas />}
          {slide.preview === 'script' && <PreviewScript />}
          {slide.preview === 'insights' && <PreviewInsights />}
        </LinearGradient>
      </View>
    </View>
  );
}

export default function OnboardingScreen() {
  const { width } = useWindowDimensions();
  const { completeOnboarding } = useAuth();
  const [index, setIndex] = useState(0);
  const scrollRef = useRef(null);

  const onScroll = (e) => {
    const i = Math.round(e.nativeEvent.contentOffset.x / width);
    if (i !== index) setIndex(i);
  };

  const next = () => {
    if (index < SLIDES.length - 1) {
      scrollRef.current?.scrollTo({ x: (index + 1) * width, animated: true });
    } else {
      completeOnboarding();
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <StatusBar barStyle="light-content" />
      <View style={styles.logoRow}>
        <LinearGradient colors={gradients.brandHorizontal} style={styles.logo}>
          <Ionicons name="trending-up" size={18} color="#fff" />
        </LinearGradient>
        <Text style={styles.brand}>Blow Up</Text>
      </View>

      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onScroll}
        style={styles.flex}
      >
        {SLIDES.map((s) => (
          <Slide key={s.key} slide={s} width={width} />
        ))}
      </ScrollView>

      <View style={styles.dots}>
        {SLIDES.map((_, i) => (
          <View key={i} style={[styles.dot, i === index && styles.dotActive]} />
        ))}
      </View>

      <View style={styles.footer}>
        <PrimaryButton
          title={index === SLIDES.length - 1 ? 'Get Started' : 'Next'}
          onPress={next}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: layout.screenPadding,
    paddingTop: 8,
  },
  logo: {
    width: 30,
    height: 30,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  brand: { ...typography.h2, color: colors.textPrimary },
  slide: { paddingHorizontal: layout.screenPadding, paddingTop: 24, alignItems: 'center' },
  title: {
    ...typography.display,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: 28,
  },
  phone: {
    width: '88%',
    aspectRatio: 0.52,
    borderRadius: 34,
    padding: 8,
    backgroundColor: '#000',
    borderWidth: 2,
    borderColor: '#2A2535',
  },
  phoneInner: { flex: 1, borderRadius: 27, overflow: 'hidden', padding: 16 },
  previewInner: { flex: 1 },
  previewHeading: { ...typography.h2, color: colors.textPrimary, marginBottom: 4 },
  previewHeadingSm: { ...typography.h3, color: colors.textPrimary, marginTop: 14, marginBottom: 8 },
  previewSub: { ...typography.small, color: colors.textSecondary, marginBottom: 14 },
  previewTitleGrad: { ...typography.h2, marginBottom: 10 },
  previewBody: { ...typography.small, color: colors.textSecondary, marginBottom: 6 },
  miniRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardAlt,
    borderRadius: 12,
    padding: 10,
    marginBottom: 8,
    gap: 8,
  },
  miniRowText: { ...typography.small, color: colors.textPrimary, flex: 1 },
  scriptMini: { backgroundColor: colors.cardAlt, borderRadius: 12, padding: 12 },
  scriptMiniLine: { ...typography.small, color: colors.textPrimary, marginBottom: 8 },
  dots: { flexDirection: 'row', justifyContent: 'center', marginVertical: 18, gap: 8 },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.border },
  dotActive: { backgroundColor: colors.accent, width: 22 },
  footer: { paddingHorizontal: layout.screenPadding, paddingBottom: 8 },
});
