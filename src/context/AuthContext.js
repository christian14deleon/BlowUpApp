import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { loginWithTikTok, logoutFromTikTok } from '../services/tiktokAuth';

const STORAGE_KEY = '@blowup/auth';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [onboardingDone, setOnboardingDone] = useState(false);
  const [connectedPlatforms, setConnectedPlatforms] = useState([]); // e.g. ['tiktok']
  const [hydrating, setHydrating] = useState(true); // loading persisted state
  const [authLoading, setAuthLoading] = useState(false); // login in progress

  // Restore persisted session on launch.
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const data = JSON.parse(raw);
          setUser(data.user || null);
          setOnboardingDone(!!data.onboardingDone);
          setConnectedPlatforms(data.connectedPlatforms || []);
        }
      } catch (e) {
        // ignore corrupt storage
      } finally {
        setHydrating(false);
      }
    })();
  }, []);

  // Persist whenever relevant state changes.
  useEffect(() => {
    if (hydrating) return;
    AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ user, onboardingDone, connectedPlatforms })
    ).catch(() => {});
  }, [user, onboardingDone, connectedPlatforms, hydrating]);

  const completeOnboarding = () => setOnboardingDone(true);

  const signInWithTikTok = async () => {
    setAuthLoading(true);
    try {
      const session = await loginWithTikTok();
      setUser(session.user);
      setConnectedPlatforms((prev) =>
        prev.includes('tiktok') ? prev : [...prev, 'tiktok']
      );
      return session;
    } finally {
      setAuthLoading(false);
    }
  };

  // Lightweight "continue as guest" used by the secondary login button.
  const continueAsGuest = () => {
    setUser({
      id: 'guest',
      displayName: 'Guest Creator',
      username: '@guest',
      avatarUrl: null,
      followerCount: 0,
      niche: 'History & Education',
    });
  };

  const signOut = async () => {
    await logoutFromTikTok();
    setUser(null);
    setConnectedPlatforms([]);
  };

  const togglePlatform = (id) => {
    setConnectedPlatforms((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const value = {
    user,
    onboardingDone,
    connectedPlatforms,
    hydrating,
    authLoading,
    isAuthenticated: !!user,
    completeOnboarding,
    signInWithTikTok,
    continueAsGuest,
    signOut,
    togglePlatform,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
