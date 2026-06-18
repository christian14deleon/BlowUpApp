// Seed content ideas. These mirror the list shown in the reference app and act
// as the "AI generated" suggestions. In a real build these would come from an
// LLM; here they are local so the app runs with zero external/paid APIs.

export const SEED_IDEAS = [
  {
    id: 'idea-mongols',
    title: 'The Disgusting Secret of the Mongols',
    category: 'History',
    description:
      'This video reveals how the Mongols invented, long before their time, a primitive form of biological warfare. Catapulting feces and infected corpses at their enemies. Between brilliant military strategy and environmental consequences, discover how such an unexpected weapon helped trigger the Black Death across Europe.',
  },
  {
    id: 'idea-nasa',
    title: "NASA Engineers' Method for Working 15 Hours a Day",
    category: 'Productivity',
    description:
      'A breakdown of the focus systems NASA engineers reportedly use to sustain long, high-stakes work sessions without burning out — and how you can borrow the parts that actually work.',
  },
  {
    id: 'idea-spartan',
    title: 'The Brutal Truth About Spartan Education',
    category: 'History',
    description:
      'Spartan children were raised in a system designed to produce warriors at any cost. Explore the agoge, its shocking methods, and what it reveals about the society behind the legend.',
  },
  {
    id: 'idea-egypt',
    title: 'How Egyptians Moved 80-Ton Blocks',
    category: 'Engineering',
    description:
      'No cranes, no trucks — yet the pyramids stand. Unpack the leading theories on how ancient Egyptians transported massive stone blocks across the desert.',
  },
  {
    id: 'idea-viking',
    title: 'The Secret Viking Trade That Changed Europe',
    category: 'History',
    description:
      'Vikings were far more than raiders. Follow the trade routes that connected Scandinavia to the Middle East and reshaped the European economy.',
  },
  {
    id: 'idea-roman-concrete',
    title: 'The Secret Ingredient of Roman Concrete Rediscovered in 2023',
    category: 'Science',
    description:
      'Roman structures have outlasted modern ones by two thousand years. Researchers finally figured out the self-healing chemistry behind it — and what it means for construction today.',
  },
  {
    id: 'idea-samurai',
    title: 'The Forbidden Samurai Technique for Forging the Best Steel',
    category: 'History',
    description:
      'The legendary process behind Japanese sword steel was guarded for centuries. Break down the folding, tempering and craftsmanship that made katanas iconic.',
  },
];

// Pools the mock "AI" pulls from when the user taps "Generate".
export const IDEA_TEMPLATES = [
  { prefix: 'The Hidden History of', category: 'History' },
  { prefix: 'What Nobody Tells You About', category: 'Education' },
  { prefix: 'The Science Behind', category: 'Science' },
  { prefix: 'How Ancient Civilizations Built', category: 'Engineering' },
  { prefix: 'The Forgotten Story of', category: 'History' },
  { prefix: 'The Surprising Truth About', category: 'Education' },
  { prefix: 'The Secret Method Behind', category: 'Productivity' },
];

export const IDEA_SUBJECTS = [
  'the Roman Legions',
  'Medieval Castles',
  'the Silk Road',
  'Greek Philosophers',
  'the Great Library of Alexandria',
  'Viking Navigation',
  'the Aztec Calendar',
  'Renaissance Inventors',
  'the Industrial Revolution',
  'Ancient Trade Routes',
  'the First Computers',
  'Deep Ocean Exploration',
];
