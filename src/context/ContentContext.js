import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  getInitialIdeas,
  generateIdeas as aiGenerateIdeas,
} from '../services/aiService';

const SAVED_KEY = '@blowup/savedVideos';

const ContentContext = createContext(null);

export function ContentProvider({ children }) {
  const [ideas, setIdeas] = useState([]);
  const [ideasLoading, setIdeasLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [savedVideos, setSavedVideos] = useState([]); // analyzed/used items

  // Load seed ideas + persisted saved videos on mount.
  useEffect(() => {
    (async () => {
      try {
        const seed = await getInitialIdeas();
        setIdeas(seed);
        const raw = await AsyncStorage.getItem(SAVED_KEY);
        if (raw) setSavedVideos(JSON.parse(raw));
      } catch (e) {
        // ignore
      } finally {
        setIdeasLoading(false);
      }
    })();
  }, []);

  // Persist saved videos.
  useEffect(() => {
    AsyncStorage.setItem(SAVED_KEY, JSON.stringify(savedVideos)).catch(() => {});
  }, [savedVideos]);

  const generateMoreIdeas = useCallback(async (niche) => {
    setGenerating(true);
    try {
      const fresh = await aiGenerateIdeas(niche, 3);
      setIdeas((prev) => [...fresh, ...prev]);
      return fresh;
    } finally {
      setGenerating(false);
    }
  }, []);

  // Save (or update) a video into the library, e.g. after analysis or scripting.
  const saveVideo = useCallback((video) => {
    setSavedVideos((prev) => {
      const exists = prev.find((v) => v.id === video.id);
      if (exists) {
        return prev.map((v) => (v.id === video.id ? { ...v, ...video } : v));
      }
      return [{ ...video, savedAt: Date.now() }, ...prev];
    });
  }, []);

  const removeVideo = useCallback((id) => {
    setSavedVideos((prev) => prev.filter((v) => v.id !== id));
  }, []);

  const value = {
    ideas,
    ideasLoading,
    generating,
    savedVideos,
    generateMoreIdeas,
    saveVideo,
    removeVideo,
  };

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error('useContent must be used inside <ContentProvider>');
  return ctx;
}
