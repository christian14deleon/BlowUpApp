import React from 'react';
import { View, Text, StyleSheet, Pressable, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, gradients } from '../theme/colors';
import { typography } from '../theme/typography';
import { layout } from '../theme/layout';
import { useAuth } from '../context/AuthContext';

export default function LoginScreen() {
  const { signInWithTikTok, continueAsGuest, authLoading } = useAuth();

  const handleTikTok = async () => {
    try {
      await signInWithTikTok();
    } catch (e) {
      // In a real app, surface an inline error here.
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.hero}>
        <LinearGradient colors={gradients.brandHorizontal} style={styles.logo}>
          <Ionicons name="trending-up" size={34} color="#fff" />
        </LinearGradient>
        <Text style={styles.brand}>Blow Up</Text>
        <Text style={styles.tagline}>
          Grow smarter and faster on social media with AI.
        </Text>
      </View>

      <View style={styles.actions}>
        <Pressable
          onPress={handleTikTok}
          disabled={authLoading}
          style={({ pressed }) => [styles.tiktokBtn, pressed && { opacity: 0.85 }]}
        >
          {authLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Ionicons name="musical-notes" size={20} color="#fff" style={{ marginRight: 10 }} />
              <Text style={styles.tiktokText}>Continue with TikTok</Text>
            </>
          )}
        </Pressable>

        <Pressable
          onPress={continueAsGuest}
          disabled={authLoading}
          style={({ pressed }) => [styles.guestBtn, pressed && { opacity: 0.7 }]}
        >
          <Text style={styles.guestText}>Continue as guest</Text>
        </Pressable>

        <Text style={styles.legal}>
          By continuing you agree to the Terms of Service and Privacy Policy.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background, justifyContent: 'space-between' },
  hero: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 },
  logo: {
    width: 76,
    height: 76,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  brand: { ...typography.display, color: colors.textPrimary, marginBottom: 10 },
  tagline: { ...typography.bodyLg, color: colors.textSecondary, textAlign: 'center' },
  actions: { paddingHorizontal: layout.screenPadding, paddingBottom: 12 },
  tiktokBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.tiktok,
    borderRadius: layout.radius,
    paddingVertical: 16,
    marginBottom: 12,
  },
  tiktokText: { ...typography.button, color: '#fff' },
  guestBtn: { alignItems: 'center', paddingVertical: 14 },
  guestText: { ...typography.body, color: colors.textSecondary, fontWeight: '600' },
  legal: { ...typography.caption, color: colors.textMuted, textAlign: 'center', marginTop: 8 },
});
