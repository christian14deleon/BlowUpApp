import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { layout } from '../theme/layout';
import Avatar from '../components/Avatar';
import Card from '../components/Card';
import SectionTitle from '../components/SectionTitle';
import { PLATFORMS } from '../data/platforms';
import { useAuth } from '../context/AuthContext';

function Row({ icon, label, value, onPress, danger }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => [styles.row, pressed && onPress && { opacity: 0.7 }]}
    >
      <Ionicons name={icon} size={20} color={danger ? colors.danger : colors.accentSoft} />
      <Text style={[styles.rowLabel, danger && { color: colors.danger }]}>{label}</Text>
      {value ? <Text style={styles.rowValue}>{value}</Text> : null}
      {onPress && !value ? (
        <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
      ) : null}
    </Pressable>
  );
}

export default function ProfileScreen({ navigation }) {
  const { user, connectedPlatforms, togglePlatform, signOut } = useAuth();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <LinearGradient colors={['#3A2A5C', 'rgba(58,42,92,0)']} style={styles.header}>
          <Avatar name={user?.displayName} uri={user?.avatarUrl} size={72} />
          <Text style={styles.name}>{user?.displayName || 'Creator'}</Text>
          <Text style={styles.handle}>{user?.username || '@creator'}</Text>
          {user?.followerCount ? (
            <Text style={styles.followers}>
              {user.followerCount.toLocaleString()} followers · {user.niche}
            </Text>
          ) : null}
        </LinearGradient>

        <Pressable
          onPress={() => navigation.navigate('ProfileAnalysis')}
          style={({ pressed }) => [styles.analyzeBtn, pressed && { opacity: 0.9 }]}
        >
          <LinearGradient
            colors={[colors.gradientStart, colors.gradientEnd]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.analyzeInner}
          >
            <Ionicons name="analytics-outline" size={22} color="#fff" />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.analyzeTitle}>Analyze my profile</Text>
              <Text style={styles.analyzeSub}>Detect strengths & growth opportunities</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#fff" />
          </LinearGradient>
        </Pressable>

        <SectionTitle style={styles.section}>Connected platforms</SectionTitle>
        <Card padded={false} style={styles.card}>
          {PLATFORMS.map((p, i) => {
            const connected = connectedPlatforms.includes(p.id);
            return (
              <View key={p.id} style={[styles.platformRow, i > 0 && styles.divider]}>
                <Ionicons name={p.icon} size={20} color={p.color} />
                <Text style={styles.platformName}>{p.name}</Text>
                <Pressable
                  onPress={() => togglePlatform(p.id)}
                  style={[
                    styles.connectBtn,
                    connected && { backgroundColor: colors.cardAlt },
                  ]}
                >
                  <Text
                    style={[
                      styles.connectText,
                      { color: connected ? colors.textSecondary : colors.accentSoft },
                    ]}
                  >
                    {connected ? 'Connected' : 'Connect'}
                  </Text>
                </Pressable>
              </View>
            );
          })}
        </Card>

        <SectionTitle style={styles.section}>Settings</SectionTitle>
        <Card padded={false} style={styles.card}>
          <Row icon="notifications-outline" label="Notifications" onPress={() => {}} />
          <View style={styles.divider} />
          <Row icon="card-outline" label="Subscription" value="Free" onPress={() => {}} />
          <View style={styles.divider} />
          <Row icon="document-text-outline" label="Terms of Service" onPress={() => {}} />
        </Card>

        <Card padded={false} style={[styles.card, { marginTop: 16 }]}>
          <Row icon="log-out-outline" label="Sign out" danger onPress={signOut} />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { paddingBottom: 140 },
  header: { alignItems: 'center', paddingTop: 16, paddingBottom: 24, paddingHorizontal: 20 },
  name: { ...typography.h1, color: colors.textPrimary, marginTop: 12 },
  handle: { ...typography.body, color: colors.textSecondary, marginTop: 2 },
  followers: { ...typography.small, color: colors.textMuted, marginTop: 6 },
  analyzeBtn: { marginHorizontal: layout.screenPadding, borderRadius: layout.radius, overflow: 'hidden' },
  analyzeInner: { flexDirection: 'row', alignItems: 'center', padding: 16 },
  analyzeTitle: { ...typography.h3, color: '#fff' },
  analyzeSub: { ...typography.small, color: 'rgba(255,255,255,0.85)', marginTop: 2 },
  section: { marginTop: 24, marginHorizontal: layout.screenPadding },
  card: { marginHorizontal: layout.screenPadding, overflow: 'hidden' },
  platformRow: { flexDirection: 'row', alignItems: 'center', padding: 16 },
  platformName: { ...typography.body, color: colors.textPrimary, flex: 1, marginLeft: 12 },
  connectBtn: { paddingVertical: 6, paddingHorizontal: 14, borderRadius: 999, backgroundColor: 'rgba(177,79,224,0.15)' },
  connectText: { ...typography.caption },
  divider: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border },
  row: { flexDirection: 'row', alignItems: 'center', padding: 16 },
  rowLabel: { ...typography.body, color: colors.textPrimary, flex: 1, marginLeft: 12 },
  rowValue: { ...typography.body, color: colors.textMuted, marginRight: 6 },
});
