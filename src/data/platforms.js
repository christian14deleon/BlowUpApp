import { colors } from '../theme/colors';

// Platforms supported by the auto-repost feature. `icon` values are Ionicons
// glyph names available via @expo/vector-icons.
export const PLATFORMS = [
  { id: 'tiktok', name: 'TikTok', icon: 'musical-notes', color: colors.tiktok },
  { id: 'youtube', name: 'YouTube', icon: 'logo-youtube', color: colors.youtube },
  { id: 'instagram', name: 'Instagram', icon: 'logo-instagram', color: colors.instagram },
  { id: 'facebook', name: 'Facebook', icon: 'logo-facebook', color: colors.facebook },
];

export const getPlatform = (id) => PLATFORMS.find((p) => p.id === id);
