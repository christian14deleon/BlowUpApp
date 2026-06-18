// =============================================================================
// aiService — LOCAL MOCK of the "AI" features.
//
// There are NO external or paid API calls here. Everything is generated locally
// from the seed data in /src/data so the app runs offline and free.
//
// Each function returns a Promise and uses a short artificial delay so the UI
// can show realistic loading states (spinners, skeletons, etc.).
//
// To plug in a real model later, replace the body of each function with a fetch
// to your own backend. Keep the same return shapes and the UI keeps working.
// =============================================================================

import {
  SEED_IDEAS,
  IDEA_TEMPLATES,
  IDEA_SUBJECTS,
} from '../data/ideas';
import {
  SCRIPTS,
  SCRIPT_HOOKS,
  SCRIPT_BODIES,
  SCRIPT_PAYOFFS,
} from '../data/scripts';
import {
  VIDEO_ANALYSIS,
  SUMMARY_POOL,
  STRENGTH_POOL,
  IMPROVEMENT_POOL,
  PROFILE_ANALYSIS,
} from '../data/analysis';

const delay = (ms) => new Promise((res) => setTimeout(res, ms));
const rand = (arr) => arr[Math.floor(Math.random() * arr.length)];
const sample = (arr, n) => [...arr].sort(() => Math.random() - 0.5).slice(0, n);
const uid = () => `gen-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

/**
 * Return the seed list of content ideas (initial load).
 */
export async function getInitialIdeas() {
  await delay(400);
  return SEED_IDEAS;
}

/**
 * Generate a fresh batch of ideas "tailored to the niche".
 * @param {string} niche
 * @param {number} count
 */
export async function generateIdeas(niche = 'history', count = 3) {
  await delay(1100);
  return Array.from({ length: count }).map(() => {
    const template = rand(IDEA_TEMPLATES);
    const subject = rand(IDEA_SUBJECTS);
    return {
      id: uid(),
      title: `${template.prefix} ${subject}`,
      category: template.category,
      description: `An AI-tailored video idea for your ${niche} niche about ${subject.toLowerCase()}. It opens with a curiosity-driven hook and builds toward a surprising payoff designed for retention and shares.`,
    };
  });
}

/**
 * Turn an idea into a ready-to-record short-form script.
 * @param {{id:string,title:string,description:string}} idea
 */
export async function generateScript(idea) {
  await delay(1300);
  if (SCRIPTS[idea.id]) {
    return { ideaId: idea.id, lines: SCRIPTS[idea.id] };
  }
  const lines = [
    rand(SCRIPT_HOOKS),
    `Here's the story of ${idea.title.replace(/^The\s+/i, '').toLowerCase()}.`,
    rand(SCRIPT_BODIES),
    rand(SCRIPT_BODIES),
    'But there was a twist nobody expected.',
    rand(SCRIPT_PAYOFFS),
  ];
  return { ideaId: idea.id, lines };
}

/**
 * Analyze a video for "virality insights".
 * @param {{id:string,title:string}} video
 */
export async function analyzeVideo(video) {
  await delay(1500);
  if (VIDEO_ANALYSIS[video.id]) {
    return VIDEO_ANALYSIS[video.id];
  }
  return {
    score: 70 + Math.floor(Math.random() * 25),
    summary: rand(SUMMARY_POOL),
    strengths: sample(STRENGTH_POOL, 3),
    improvements: sample(IMPROVEMENT_POOL, 3),
  };
}

/**
 * Audit the connected profile for strengths + growth opportunities.
 */
export async function analyzeProfile() {
  await delay(1600);
  return PROFILE_ANALYSIS;
}
