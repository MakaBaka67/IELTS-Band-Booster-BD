export interface WritingPrompt {
  id: string;
  type: 'task1' | 'task2';
  title: string;
  category: 'Academic' | 'General' | 'Both';
  topic: string;
  promptText: string;
  minWords: number;
  timeLimitMinutes: number;
  modelOutline: string[];
}

export interface SpeakingCueCard {
  id: string;
  topic: string;
  title: string;
  cuePrompt: string;
  bullets: string[];
  followUpQuestions: string[];
  band8KeyVocab: string[];
}

export const SAMPLE_WRITING_PROMPTS: WritingPrompt[] = [
  {
    id: 'w1',
    type: 'task2',
    title: 'University Education: Practical Skills vs Pure Academic Theory',
    category: 'Both',
    topic: 'Education',
    promptText: "Some people believe that universities should focus on providing knowledge and skills related directly to students' future careers. Others think that the true function of a university is to provide access to knowledge for its own sake, regardless of whether the course is practical to an employer. Discuss both views and give your own opinion.",
    minWords: 250,
    timeLimitMinutes: 40,
    modelOutline: [
      "Introduction: Paraphrase topic + clear thesis statement (career readiness is vital, but intellectual rigor fosters lifelong adaptability).",
      "Body 1: Why career-oriented degrees matter (graduate employability, specialized industry demands, ROI on tuition fees).",
      "Body 2: Why pure academic theory is indispensable (critical thinking, scientific research, foundational philosophy).",
      "Conclusion: Synthesize both views with final balanced verdict."
    ]
  },
  {
    id: 'w2',
    type: 'task2',
    title: 'Environmental Protection vs Economic Growth',
    category: 'Both',
    topic: 'Environment',
    promptText: "Rapid industrial and economic expansion has generated unprecedented prosperity, but at the cost of catastrophic environmental degradation. Do the economic advantages of rapid development outweigh the ecological consequences?",
    minWords: 250,
    timeLimitMinutes: 40,
    modelOutline: [
      "Introduction: Contextualize industrial growth vs environmental degradation + explicit position (ecological damage far outweighs transient economic gains).",
      "Body 1: Acknowledging economic arguments (poverty reduction, technological funding, infrastructure modernization).",
      "Body 2: Demonstrating existential environmental impacts (biodiversity collapse, climate instability, long-term economic remediation costs).",
      "Conclusion: Reiterate that uncurbed expansion without sustainability is counterproductive."
    ]
  },
  {
    id: 'w3',
    type: 'task1',
    title: 'Renewable vs Non-Renewable Energy Trends (1990-2025)',
    category: 'Academic',
    topic: 'Energy Trends',
    promptText: "The line graph illustrates the consumption of four different energy sources (Petroleum, Natural Gas, Coal, and Solar/Wind) in an industrialized nation between 1990 and 2025. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.",
    minWords: 150,
    timeLimitMinutes: 20,
    modelOutline: [
      "Introduction: Paraphrase the graph title, time period, and unit of measurement.",
      "Overview: Highlight that fossil fuels maintained dominant overall shares despite declining post-2010, while renewables exhibited exponential growth.",
      "Body 1: Detailed comparison of fossil fuel trends (peak periods, subsequent plateaus or dips).",
      "Body 2: Renewables trajectory (modest start followed by steep late-stage ascension)."
    ]
  }
];

export const SAMPLE_SPEAKING_CUE_CARDS: SpeakingCueCard[] = [
  {
    id: 's1',
    topic: 'Technology & Adaptability',
    title: 'Describe an electronic device that transformed your daily routine',
    cuePrompt: "Describe an electronic device you bought or received that has significantly changed your day-to-day life.",
    bullets: [
      "What the device is and when you acquired it",
      "What specific tasks or activities you utilize it for",
      "How your daily routine functioned before you had it",
      "And explain why this device has had such a profound impact on your lifestyle"
    ],
    followUpQuestions: [
      "Do people rely excessively on smart technology in modern society?",
      "How might automated devices alter domestic life over the next decade?"
    ],
    band8KeyVocab: [
      "Indispensable asset",
      "Streamlined my workflow",
      "Substantially mitigated cognitive fatigue",
      "Ubiquitous in contemporary living",
      "A double-edged sword"
    ]
  },
  {
    id: 's2',
    topic: 'Environment & Urban Spaces',
    title: 'Describe a public park or green space you enjoy visiting',
    cuePrompt: "Describe a public park or natural area in your town or city that you frequent.",
    bullets: [
      "Where this park or green space is located",
      "What it looks like and what amenities it provides",
      "Who you usually go there with and what you do there",
      "And explain why this space is meaningful to you or the local community"
    ],
    followUpQuestions: [
      "Should municipal governments allocate prime urban real estate to recreational parks?",
      "How do green spaces contribute to urban mental wellness?"
    ],
    band8KeyVocab: [
      "Tranquil sanctuary amidst urban bustle",
      "Verdant canopy",
      "Fosters community cohesion",
      "Alleviates psychological distress",
      "Crucial buffer against urbanization"
    ]
  }
];
