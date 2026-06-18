// Content used by the mock analysis features (virality insights + profile audit).

export const VIDEO_ANALYSIS = {
  'idea-mongols': {
    score: 87,
    summary:
      'This video uses a punchy hook that immediately captures attention with a shocking revelation about the Mongols. The narrative format blends history and science in an engaging way, with a dramatic tone that maintains interest. The structure is clear and progressive, gradually revealing details while maintaining suspense.',
    strengths: [
      'Extremely strong hook that immediately creates curiosity',
      'Unique blend of history and surprising scientific facts',
      'Dramatic tone that maintains engagement throughout',
    ],
    improvements: [
      'The subject may be off-putting for some sensitive audiences',
      'Lack of visual context (illustrations or footage) to support the narration',
      'Consider a stronger call-to-action at the end to boost follows',
    ],
  },
};

// Generic pools for any video that does not have a hand-written analysis.
export const SUMMARY_POOL = [
  'This video opens with a strong, curiosity-driven hook and keeps a steady narrative pace. The tone matches the subject well, and the structure reveals information progressively to hold attention.',
  'The concept is clear and the storytelling is tight. The hook lands quickly and the payoff is satisfying, which should help retention and shares.',
  'A focused, single-idea video with a confident delivery. The pacing is good and the topic has strong shareability potential.',
];

export const STRENGTH_POOL = [
  'Strong opening hook that earns the first three seconds',
  'Clear, single-idea structure that is easy to follow',
  'Tone and pacing matched to the subject matter',
  'High curiosity factor that encourages watch-through',
  'Topic has strong shareability and comment potential',
];

export const IMPROVEMENT_POOL = [
  'Add stronger visual support to reinforce the narration',
  'Tighten the middle section to improve retention',
  'End with a clearer call-to-action to convert views into follows',
  'Front-load the most surprising fact even earlier',
  'Consider on-screen captions for sound-off viewing',
];

// Profile-level audit content.
export const PROFILE_ANALYSIS = {
  score: 72,
  summary:
    'Your profile has a clear niche and a consistent visual identity, which builds trust with returning viewers. Posting cadence is solid, but there is room to sharpen your hooks and tighten the first few seconds of each video to improve retention.',
  strengths: [
    'Clear, recognizable niche (history & education)',
    'Consistent visual identity across posts',
    'Solid, reliable posting cadence',
  ],
  opportunities: [
    'Sharpen the first three seconds of each video',
    'Experiment with series-based content to boost return viewers',
    'Cross-post top videos to TikTok, YouTube and Instagram',
    'Reply to top comments to lift engagement signals',
  ],
};
