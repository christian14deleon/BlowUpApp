// Color tokens reverse-engineered from the Blow Up screenshots:
// near-black background, dark elevated cards, and a purple -> magenta accent.
export const colors = {
  // Surfaces
  background: '#08070C',
  backgroundElevated: '#100E16',
  card: '#17151F',
  cardAlt: '#1E1B28',
  border: '#272233',

  // Text
  textPrimary: '#FFFFFF',
  textSecondary: '#A8A2B5',
  textMuted: '#6E6979',

  // Brand accent (the pink/purple swirl + gradient headings)
  accent: '#B14FE0',
  accentSoft: '#C77DFF',
  accentPink: '#E15CC6',

  // Gradient stops used for headers, buttons and masked text
  gradientStart: '#6E37C9',
  gradientMid: '#A24FD8',
  gradientEnd: '#E15CC6',

  // Status / utility
  blue: '#0A84FF',
  success: '#37C99B',
  warning: '#F5A623',
  danger: '#FF5C5C',

  // Social platforms (for the repost feature)
  tiktok: '#FE2C55',
  youtube: '#FF0000',
  instagram: '#E1306C',
  facebook: '#1877F2',

  // Misc
  overlay: 'rgba(0,0,0,0.6)',
  transparent: 'transparent',
};

// Reusable gradient tuples
export const gradients = {
  brand: [colors.gradientStart, colors.gradientMid, colors.gradientEnd],
  brandHorizontal: [colors.gradientStart, colors.gradientEnd],
  heroBackground: ['#1A1430', '#0C0A14'],
  card: ['#221B33', '#15121D'],
};
