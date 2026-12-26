/**
 * IELTS Sprint guide content.
 *
 * Everything here is original writing. Tips are paraphrased from public advice
 * by the British Council, IDP and former examiners (sources in SPRINT_SOURCES),
 * never copied. Practice passages, questions and model answers were written
 * for this app. Keep it that way: see CONTRIBUTING.md.
 */

export type SkillName = 'Listening' | 'Reading' | 'Writing' | 'Speaking';

/* ------------------------------------------------------------ expert tips */

export interface ExpertTip {
  text: string;
  /** Where the tip comes from: BC = British Council, IDP = IDP IELTS, Examiner = a former IELTS examiner. */
  source: string;
}

export const GOLDEN_RULES: string[] = [
  'Know every question type before the test.',
  'Practise under real timing.',
  'Never leave a blank: wrong answers lose no marks.',
  'Obey word limits.',
  'Answer every part of every question.',
  "Don't memorise answers.",
  'Use simple words correctly before fancy ones.',
  'Review every mistake and keep a mistake notebook.',
];

export const EXPERT_TIPS: Record<SkillName, ExpertTip[]> = {
  Listening: [
    { text: 'Use the time before each part to read the questions; underline key nouns and verbs and predict the kind of answer.', source: 'BC' },
    { text: 'Follow the meaning, not matching words: speakers change their minds and use negatives.', source: 'BC' },
    { text: 'Go over the word limit and the answer is wrong, even if the meaning is right.', source: 'BC' },
    { text: "Spelling counts but capital letters don't. Write plurals as plurals and add currency signs where needed.", source: 'BC' },
    { text: 'Aim for every question in Parts 1 and 2. Careless slips on the easy parts cost the most.', source: 'BC' },
    { text: "Matching: read the options first, because they may not follow the recording's order, and hear the whole item before choosing.", source: 'BC' },
    { text: "Multiple choice: cross out wrong options, and don't choose one just because it repeats words you heard.", source: 'BC' },
    { text: 'Table completion: listen to the whole section; extra details are often there to distract you.', source: 'BC' },
    { text: 'Map questions: quick sketches and notes help you follow the directions.', source: 'BC' },
    { text: 'Train your ear with British, Australian, North American and New Zealand accents: podcasts, radio, lectures.', source: 'BC' },
    { text: 'Practise staying focused for the full 30 minutes, under test conditions.', source: 'BC' },
    { text: 'On paper, use the 10 minutes at the end to copy answers carefully. On computer you get 2 minutes to check.', source: 'BC, IDP' },
    { text: 'Band 7 is roughly 30–32 correct; aim for 32–34 to reach 7.5.', source: 'IDP' },
  ],
  Reading: [
    { text: 'Learn every question type before test day.', source: 'IDP' },
    { text: 'Look over the whole test first and start with what you find easiest. Every question is worth one mark.', source: 'IDP' },
    { text: 'Use three speeds: skim for the main idea, scan for names, dates and numbers, and read slowly only where the answer is.', source: 'IDP' },
    { text: 'Underline key words, names and numbers in questions and text, and make tiny margin notes.', source: 'BC, IDP' },
    { text: 'Write answers on the answer sheet as you go: there is no extra transfer time.', source: 'BC' },
    { text: 'Mark a hard question, move on, and come back if time allows.', source: 'IDP' },
    { text: 'Questions usually get harder through the test, so protect your time for the last passage.', source: 'BC' },
    { text: 'You need no special knowledge: every answer is in the text. Use the glossary for technical words.', source: 'BC' },
    { text: 'No means the text says the opposite; Not Given means the text has no information on it.', source: 'BC' },
    { text: 'Answer words come from the passage. Copy them exactly and check the spelling.', source: 'BC' },
    { text: "Don't overthink or read extra meaning into a question.", source: 'BC' },
    { text: 'Read something in English every day and sum up each paragraph in one sentence. This trains matching headings.', source: 'IDP' },
    { text: 'Band 7 is roughly 30–33 correct in Academic Reading; aim for 33–34 to reach 7.5.', source: 'IDP' },
  ],
  Writing: [
    { text: 'Answer every part of the question. Examiners check each point.', source: 'IDP, Examiner' },
    { text: 'Take one clear position and keep it. Switching sides to sound neutral weakens the essay.', source: 'IDP' },
    { text: 'Give each paragraph one central idea, and make sure it makes sense on its own.', source: 'IDP, BC' },
    { text: 'Answer directly, then expand with specific details: who, where, when and a real example.', source: 'IDP' },
    { text: 'Avoid vague, general statements.', source: 'IDP' },
    { text: 'Use complex structures such as conditionals, relative clauses and cause and effect, but only where they are natural and correct.', source: 'IDP' },
    { text: 'Find your top 5 repeated grammar mistakes and look for them every time you check.', source: 'IDP, BC' },
    { text: 'Linking words help, but examiners notice when they are overused.', source: 'Examiner, IDP' },
    { text: 'Only use words and structures you fully understand.', source: 'Examiner' },
    { text: 'Task 2 at about 260–290 words is enough. Longer essays take more time and usually contain more mistakes.', source: 'Examiner' },
    { text: 'Always plan for a few minutes. One suggested split: 10 planning, 15 Task 1, 30 Task 2, 5 checking.', source: 'BC' },
    { text: "Don't memorise model answers; they won't fit your question.", source: 'BC, IDP' },
    { text: 'A complete answer beats a perfect half-finished one.', source: 'BC' },
    { text: "Avoid informal language, and don't repeat the same idea in different words.", source: 'BC' },
    { text: 'Read band 7, 8 and 9 sample answers with the band descriptors next to them.', source: 'IDP' },
    { text: 'Get feedback from a teacher or strong writer instead of practising alone.', source: 'IDP' },
  ],
  Speaking: [
    { text: 'Part 1: give 2–3 full sentences, never just yes or no.', source: 'BC' },
    { text: 'Extend every answer with why, how or an example, without waiting to be asked.', source: 'IDP' },
    { text: 'Part 2: write key words, not sentences, in time order: who, when, where, what happened, why it mattered.', source: 'BC' },
    { text: "Part 2: use the tense the card asks for. In any answer, start with the question's tense, then move to others.", source: 'IDP' },
    { text: 'Keep talking until the examiner stops you. An interruption only means time is up.', source: 'Examiner, IDP' },
    { text: 'Part 3: give reasoned arguments with linking phrases, not only personal stories.', source: 'BC' },
    { text: "Don't memorise answers. Examiners are trained to notice and will change the question.", source: 'BC, IDP' },
    { text: "Don't repeat the examiner's exact words; say it your way.", source: 'IDP' },
    { text: 'Need time to think? Use a short phrase like "Let me think about that", not "umm", "like" or "you know".', source: 'IDP, BC' },
    { text: 'Vary how you give opinions; use the phrase bank.', source: 'BC' },
    { text: "Simple words used correctly beat big words you're unsure of. For 7+, add a few less common words you know well.", source: 'IDP' },
    { text: "Your accent is fine. Work on clear sounds, word stress and varied intonation so you don't sound flat.", source: 'BC, IDP' },
    { text: 'Speak at a natural pace and say numbers like 13 and 30 clearly.', source: 'IDP' },
    { text: "Don't know the topic? Say so briefly, then talk about what you do know.", source: 'Examiner, IDP' },
    { text: 'Correct yourself now and then. It shows control.', source: 'IDP' },
    { text: 'Real examples from your life are easiest to talk about.', source: 'IDP' },
    { text: "Smile and imagine you're chatting with a friend. You're marked on your English, not your opinions.", source: 'IDP' },
    { text: 'Record answers, listen for how clearly you communicate, then record again.', source: 'BC, IDP' },
  ],
};

/* ------------------------------------------------------- test-room templates */

export interface Template {
  title: string;
  steps: Array<{ label: string; text: string }>;
  note?: string;
}

export const TEST_ROOM_TEMPLATES: Template[] = [
  {
    title: 'Listening: the 4-step loop for every part',
    steps: [
      { label: 'Read', text: 'Instructions first. Circle the word limit.' },
      { label: 'Predict', text: 'Next to each gap, write the type: number, name, place, noun, plural?' },
      { label: 'Listen for meaning', text: 'Wait for the final answer after "actually", "sorry" or "no, wait".' },
      { label: 'Check form', text: 'Spelling, plural s, currency sign, within the word limit.' },
    ],
  },
  {
    title: 'Reading: one passage in 20 minutes',
    steps: [
      { label: '0–2 min', text: 'Title, first line of each paragraph, names and numbers.' },
      { label: '2–15 min', text: 'Questions in text order first; underline key words; find, then read closely.' },
      { label: '15–18 min', text: 'Headings and matching questions; go back to marked ones.' },
      { label: '18–20 min', text: 'Guess every blank; check spelling and word limits.' },
    ],
  },
  {
    title: 'Speaking Part 2: one-minute note grid',
    steps: [
      { label: 'Who / what', text: '2 key words' },
      { label: 'When / where', text: '2 key words' },
      { label: 'What happened', text: '3 key words, in time order' },
      { label: 'One detail', text: 'a colour, sound or number' },
      { label: 'Feeling', text: '1–2 words' },
      { label: 'Why it matters', text: '1 key word' },
    ],
    note: "Talk through the boxes in order. Still time left? Say what you'd do differently next time.",
  },
];

/* --------------------------------------------------------- writing templates */

export interface Frame {
  type: string;
  /** Lines of the frame. Text inside [square brackets] is a slot the student fills. */
  lines: Array<{ part: string; text: string }>;
  note?: string;
}

export const TASK2_FRAMES: Frame[] = [
  {
    type: 'Agree or disagree',
    lines: [
      { part: 'Intro', text: 'It is often argued that [question idea in your own words]. I [completely / largely] agree with this view because [reason 1] and [reason 2].' },
      { part: 'Body 1', text: 'The main reason I support this view is that [reason 1]. This is because [explain why]. For example, [specific example]. Therefore, [link back to the question].' },
      { part: 'Body 2', text: 'Another important point is that [reason 2]. [Explain]. A clear example of this is [example].' },
      { part: 'If you "largely" agree', text: 'Admittedly, [the other side]. However, [why your view still wins].' },
      { part: 'Conclusion', text: 'In conclusion, I believe [your position again], mainly because [reason 1] and [reason 2].' },
    ],
  },
  {
    type: 'Discuss both views + your opinion',
    lines: [
      { part: 'Intro', text: 'People disagree about whether [view A] or [view B]. While both sides have merit, I believe [your view].' },
      { part: 'Body 1', text: 'Those who believe [view A] argue that [reason]. [Explain + example].' },
      { part: 'Body 2', text: 'On the other hand, I would argue that [view B] is more convincing because [reason]. [Explain + example].' },
      { part: 'Conclusion', text: 'In conclusion, although [view A] has some value, I believe [your view] because [main reason].' },
    ],
    note: 'Your opinion must appear in the intro and the conclusion, not only at the end.',
  },
  {
    type: 'Advantages and disadvantages',
    lines: [
      { part: 'Intro', text: '[Topic] has become increasingly common. In my view, its [advantages / disadvantages] clearly outweigh its [disadvantages / advantages].' },
      { part: 'Body 1 (weaker side)', text: 'Admittedly, [topic] has some drawbacks. The most obvious is that [point + example].' },
      { part: 'Body 2 (stronger side)', text: 'However, these problems are outweighed by [main benefit]. [Explain + example]. Furthermore, [second benefit].' },
      { part: 'Conclusion', text: 'Overall, although [weaker side], I believe [stronger side].' },
    ],
    note: 'If the question only asks "What are the advantages and disadvantages?", give both sides fairly; no "outweigh" verdict is needed.',
  },
  {
    type: 'Problem (or cause) and solution',
    lines: [
      { part: 'Intro', text: '[Problem] is a growing concern in many countries. This essay will look at the main [causes / problems] and suggest some practical solutions.' },
      { part: 'Body 1', text: 'The main cause is [cause 1], which leads to [result]. In addition, [cause 2 + example].' },
      { part: 'Body 2', text: 'One effective solution would be to [solution 1], which would [how it fixes cause 1]. Governments could also [solution 2].' },
      { part: 'Conclusion', text: 'In conclusion, [problem] is mainly caused by [causes], but it can be reduced if [solutions].' },
    ],
    note: 'Match each solution to a cause you gave. Unlinked solutions lower your Task Response score.',
  },
  {
    type: 'Two direct questions',
    lines: [
      { part: 'Intro', text: 'Nowadays, [topic]. I believe this is mainly because [answer to question 1], and I think it is a [positive / negative] development.' },
      { part: 'Body 1 = question 1', text: 'There are several reasons why [topic]. Firstly, [reason + example]. Secondly, [reason].' },
      { part: 'Body 2 = question 2', text: 'In my view, this trend is largely [positive / negative] because [reason + example].' },
      { part: 'Conclusion', text: 'To sum up, [answer to question 1], and I believe [answer to question 2].' },
    ],
    note: 'Answer both questions. Missing one can pull Task Response down to band 5.',
  },
];

export const PLAN_STEPS: string[] = [
  'Underline every part of the question. Count them.',
  'Pick the question type and the frame.',
  'Write your position in 6–8 words.',
  'Note 2 reasons, each with one specific example (a place, a group of people, a result).',
  'Check the plan answers every underlined part. Then write.',
];

export interface AnnotatedParagraph {
  text: string;
  note: string;
}

export const MODEL_ESSAY = {
  question:
    'Some people think university students should study whatever they like. Others believe they should only study subjects that will be useful in the future, such as science and technology. Discuss both views and give your own opinion.',
  paragraphs: [
    {
      text: 'Choosing a university subject is one of the biggest decisions young people make, and opinions differ on whether it should be driven by personal interest or by future job prospects. While I understand the case for practical subjects, I believe students should generally be free to choose what they study.',
      note: 'Topic in new words + clear position',
    },
    {
      text: 'Those who favour useful subjects argue that higher education is an investment, both for the student and for the country. Degrees in fields such as engineering, medicine or computer science tend to lead to secure, well-paid jobs, and economies need skilled workers in these areas to stay competitive. In countries where many graduates struggle to find work, steering students towards high-demand subjects may seem a sensible way to reduce unemployment.',
      note: 'View A explained fairly, with careful language ("tend to", "may seem")',
    },
    {
      text: 'However, I would argue that interest is the stronger foundation for success. Students who are genuinely curious about their subject are more likely to stay motivated, achieve higher grades and keep learning after graduation. A talented history student forced into an engineering course may simply drop out or perform poorly. Moreover, society depends on more than technology: teachers, writers, lawyers and urban planners all contribute to a well-functioning community, and many employers value the communication and critical-thinking skills that humanities degrees develop.',
      note: 'Your view: reason, explanation, specific example, second reason',
    },
    {
      text: 'In conclusion, although science and technology are clearly valuable, I believe students should be allowed to follow their own interests, since motivated graduates are likely to benefit both themselves and society in the long run.',
      note: 'Position repeated in new words, no new idea',
    },
  ] as AnnotatedParagraph[],
};

export const BAND_COMPARISON = {
  question: '"Governments should spend more on public transport than on roads." Do you agree?',
  band6:
    'Nowadays many people use cars and this make a lot of traffic. I think government should spend more money on public transport because it is good for environment. For example buses and trains is cheaper and also they make less pollution. In addition, many people can not buy a car so public transport is very important for them. So, government must give more money to public transport.',
  band75:
    'The main reason governments should prioritise public transport is that it moves far more people with far less pollution. A single crowded bus can take dozens of cars off the road, which cuts both congestion and emissions in busy cities such as Dhaka. Moreover, reliable trains and buses widen access to jobs and education for people who cannot afford a car, so the benefit is social as well as environmental. While some road building is still necessary, investing mainly in public transport is likely to deliver greater long-term returns.',
  changes: [
    'A clear topic sentence, not "Nowadays…"',
    'A specific example instead of a general one',
    'Grammar errors fixed: "this makes", "buses are", "the environment"',
    'Stronger word partners: cut congestion, widen access, long-term returns',
    'A balanced last line: "While…, … is likely to…"',
  ],
};

export const TASK1_FRAME: Frame = {
  type: 'Task 1 Academic: the 4-paragraph frame',
  lines: [
    { part: 'Intro', text: 'The [line graph / bar chart / table] [shows / compares / illustrates] [what] in [place] between [year] and [year].' },
    { part: 'Overview', text: 'Overall, [biggest trend or difference], while [second main feature].' },
    { part: 'Body 1', text: '[Group 1 with key numbers and comparisons].' },
    { part: 'Body 2', text: '[Group 2 with key numbers and comparisons].' },
  ],
  note: 'The overview has no numbers and no opinion. Without a clear overview, Task Achievement usually stays at 5 or 6.',
};

export const CHART_TYPES: Array<{ type: string; overview: string; language: string }> = [
  { type: 'Line graph', overview: 'The main direction of each line and which was highest', language: 'Past tense; rose, fell, fluctuated, levelled off, peaked' },
  { type: 'Bar chart', overview: 'Largest and smallest categories; any clear pattern', language: 'Comparatives: higher than, twice as many as, the lowest' },
  { type: 'Table', overview: 'The two or three biggest differences, not every cell', language: 'Group rows or columns; whereas, while, compared with' },
  { type: 'Pie charts', overview: 'The biggest share and the biggest change between charts', language: 'accounted for, made up, a quarter, just over half' },
  { type: 'Process', overview: 'How many stages, where it starts and ends', language: 'Passive voice: is heated, is then transported; first, next, once, finally' },
  { type: 'Maps', overview: 'The main changes, such as more buildings or fewer trees', language: 'was replaced by, was converted into, to the north of, was demolished' },
];

/** Invented practice data for the Task 1 model: hours online per day, by age group. */
export const TASK1_MODEL = {
  title: 'Average hours a day spent online, by age group (invented practice data)',
  data: [
    { group: '16–24', a: 3.5, b: 6 },
    { group: '25–44', a: 2.5, b: 4.5 },
    { group: '45–64', a: 1.5, b: 3 },
    { group: '65+', a: 0.5, b: 1.5 },
  ],
  years: ['2015', '2025'] as [string, string],
  paragraphs: [
    { text: 'The bar chart compares the average number of hours people in four age groups spent online each day in 2015 and 2025.', note: 'Intro: chart described in new words' },
    { text: 'Overall, time spent online increased in every age group over the decade, and younger people remained by far the heaviest users in both years. The oldest group, although still the lowest, saw the largest relative rise.', note: 'Overview: two main features, no numbers' },
    { text: 'In 2015, 16- to 24-year-olds spent an average of 3.5 hours a day online, compared with 2.5 hours for those aged 25 to 44. By 2025, these figures had risen to 6 and 4.5 hours respectively, so the youngest group still spent a third more time online than the next group.', note: 'Body 1: younger groups compared' },
    { text: 'Among older users, daily use doubled from 1.5 to 3 hours for people aged 45 to 64. The most dramatic change, however, was among those aged 65 and over, whose online time tripled from just half an hour to 1.5 hours a day, although this remained the lowest figure overall.', note: 'Body 2: older groups, biggest change' },
  ] as AnnotatedParagraph[],
};

export const LETTER_FRAMES: Frame[] = [
  {
    type: 'Formal (a company, a stranger)',
    lines: [
      { part: 'Open', text: 'Dear Sir or Madam,' },
      { part: 'Purpose', text: 'I am writing to [complain about / ask about / request] [what].' },
      { part: 'Bullet 1', text: '[What happened, with date and detail].' },
      { part: 'Bullet 2', text: '[The problem it caused you].' },
      { part: 'Bullet 3', text: 'I would be grateful if you could [what you want them to do].' },
      { part: 'Close', text: 'I look forward to hearing from you. Yours faithfully, [full name]' },
    ],
  },
  {
    type: 'Semi-formal (a manager, a neighbour you know)',
    lines: [
      { part: 'Open', text: 'Dear Mr / Ms [surname],' },
      { part: 'Purpose', text: 'I am writing to let you know that [reason].' },
      { part: 'Bullets', text: '[One paragraph for each bullet point].' },
      { part: 'Close', text: 'Thank you for your understanding. Yours sincerely, [full name]' },
    ],
  },
  {
    type: 'Informal (a friend)',
    lines: [
      { part: 'Open', text: 'Dear [first name],' },
      { part: 'Purpose', text: "Thanks so much for your last letter, it was great to hear from you. The reason I'm writing is [purpose]." },
      { part: 'Bullets', text: '[One chatty paragraph for each bullet point].' },
      { part: 'Close', text: "Can't wait to see you soon. Best wishes, [first name]" },
    ],
  },
];

export const LETTER_MODEL = {
  task: 'You bought a desk online and it arrived damaged. Write to the company: say what you ordered and when it arrived, explain what was wrong, and say what you want them to do.',
  paragraphs: [
    'Dear Sir or Madam,',
    'I am writing to complain about a desk I ordered from your website, which arrived in poor condition.',
    'On 2 December, I ordered a white study desk, and it was delivered eight days later. Unfortunately, when I opened the box, I found that one of the legs was cracked and the top had a deep scratch across the middle.',
    'As a result, the desk is unstable and I cannot use it for my work, which has been very inconvenient, especially as I paid extra for express delivery.',
    'I would be grateful if you could deliver a replacement as soon as possible and collect the damaged desk at no extra cost. Alternatively, I would accept a full refund.',
    'I look forward to hearing from you.',
    'Yours faithfully,\nRahim Ahmed',
  ],
  note: 'Sample name. One paragraph per bullet point, formal tone, about 150 words.',
};

export const WRITING_CHECKLIST: string[] = [
  'Did I answer every part of the question?',
  'Is my position clear in the intro and conclusion?',
  'Does Task 1 have an overview?',
  'One main idea per paragraph?',
  'Plurals, he/she/it + s, a/the, past tenses',
  'Over 150 and 250 words?',
];

export const PARAPHRASE_WAYS: Array<{ title: string; example: string }> = [
  { title: 'Swap in synonyms', example: 'young people → teenagers and young adults; too much time → an excessive amount of time' },
  { title: 'Change the word form', example: 'spend too much time on social media → the excessive use of social media' },
  { title: 'Change the structure', example: "Social media now takes up an excessive amount of many young people's time." },
  { title: 'Combine all three', example: 'The amount of time teenagers and young adults devote to social media has become a common concern.' },
];

export const GRAMMAR_PATTERNS: Array<{ pattern: string; example: string }> = [
  { pattern: 'Relative clause', example: 'Cities that invest in cycle lanes tend to have cleaner air.' },
  { pattern: 'Concession', example: 'Although online courses are cheaper, many students miss face-to-face contact.' },
  { pattern: 'Conditional', example: 'If governments taxed sugary drinks, fewer children would consume them.' },
  { pattern: '-ing opening', example: 'Having grown up with smartphones, young people adapt quickly to new apps.' },
  { pattern: 'Passive', example: 'Plastic waste is often shipped abroad rather than recycled locally.' },
  { pattern: 'Not only… but also', example: 'Remote work not only saves time but also reduces traffic.' },
  { pattern: 'The more… the more', example: 'The more time children spend outdoors, the healthier they tend to be.' },
  { pattern: 'What-clause', example: 'What worries many parents is the amount of time children spend on screens.' },
  { pattern: 'Noun phrase', example: 'The rapid growth of online shopping has hurt many small local shops.' },
];

export const COMMON_MISTAKES: Array<{ wrong: string; right: string }> = [
  { wrong: 'People is busy.', right: 'People are busy.' },
  { wrong: 'It make life easier.', right: 'It makes life easier.' },
  { wrong: 'informations, advices, researches', right: 'information, advice, research (no s)' },
  { wrong: 'a lot of peoples', right: 'a lot of people' },
  { wrong: 'The technology has changed our lives.', right: 'Technology has changed our lives. (general idea, no "the")' },
  { wrong: 'It is good for environment.', right: 'It is good for the environment.' },
  { wrong: 'In nowadays', right: 'Nowadays' },
  { wrong: 'Despite of the cost', right: 'Despite the cost / Although it is costly' },
  { wrong: 'Although it is cheap, but…', right: 'Although it is cheap, many people… (no "but")' },
  { wrong: 'discuss about, depend of', right: 'discuss the issue, depend on' },
  { wrong: 'more better, most biggest', right: 'better, biggest' },
  { wrong: 'Since 2010 the number increased.', right: 'Since 2010 the number has increased.' },
  { wrong: 'Prices rose, people bought less.', right: 'Prices rose, so people bought less.' },
];

export const IDEA_BANK: Array<{ topic: string; question: string; oneSide: string; otherSide: string }> = [
  { topic: 'Education', question: 'Should university be free?', oneSide: 'Opens higher education to talented students from poorer families.', otherSide: 'Costs taxpayers a great deal and may lower the value people place on a degree.' },
  { topic: 'Technology', question: 'Has technology made life better?', oneSide: 'Faster communication and easy access to services such as online banking.', otherSide: 'Screen addiction and less face-to-face contact.' },
  { topic: 'Environment', question: 'Who should protect the environment, governments or individuals?', oneSide: 'Only laws and investment can change how industry and energy work.', otherSide: 'Everyday choices, like using less plastic, add up and push companies to change.' },
  { topic: 'Health', question: 'Should junk food be taxed?', oneSide: 'Higher prices reduce consumption and can fund health care.', otherSide: 'It hits poorer families hardest; education may work better.' },
  { topic: 'Work', question: 'Is working from home a good thing?', oneSide: 'No commute and more flexible time with family.', otherSide: 'Isolation and weaker teamwork.' },
  { topic: 'Cities', question: 'Should cars be banned from city centres?', oneSide: 'Cleaner air and safer streets for walking and cycling.', otherSide: 'Harder for older or disabled people and for deliveries.' },
  { topic: 'Crime', question: 'Prison or rehabilitation?', oneSide: 'Education and job training reduce reoffending.', otherSide: 'Prison protects the public and punishes serious crimes.' },
  { topic: 'Globalisation', question: 'Is globalisation harming local culture?', oneSide: 'The same brands and films everywhere can push out local traditions.', otherSide: 'People can now share and promote their own culture worldwide.' },
  { topic: 'Tourism', question: 'Is mass tourism good for a country?', oneSide: 'Creates jobs and brings in foreign income.', otherSide: 'Pollution, crowding and higher prices for local people.' },
  { topic: 'Government spending', question: 'Arts or public services?', oneSide: "Health and transport meet people's basic needs first.", otherSide: 'Museums and festivals build identity and attract visitors.' },
];

export const WORD_BANK: Array<{ title: string; items: string[] }> = [
  { title: 'Adding and contrasting', items: ['moreover, in addition, furthermore', 'however, whereas, although, on the other hand', 'admittedly, while it is true that…'] },
  { title: 'Cause and result', items: ['due to, owing to, as a result, consequently', 'this leads to, this means that', 'for instance, such as, a clear example is'] },
  { title: 'Careful claims (very band 7)', items: ['tends to, is likely to, to some extent', 'in many cases, arguably, it could be said that'] },
  { title: 'Task 1 trends', items: ['rose steadily, a sharp fall, peaked at, levelled off', 'fluctuated around, roughly doubled, accounted for', 'the figure for X was higher than that for Y'] },
  { title: 'Topic word partners', items: ['Environment: reduce emissions, renewable energy', 'Education: access to education, academic performance', 'Work: work–life balance, job security', 'Cities: traffic congestion, affordable housing', 'Health: a sedentary lifestyle, preventive care'] },
  { title: 'Easy upgrades', items: ['good → beneficial', 'bad → harmful', 'big → significant', 'show → indicate, illustrate', 'think → believe, argue', 'important → crucial, essential'] },
];

/* --------------------------------------------------------------- speaking */

export const SPEAKING_PARTS: Array<{ part: string; time: string; how: string; example: string }> = [
  { part: 'Part 1', time: '4–5 min, everyday questions', how: 'Give 2–3 sentences: answer + reason + a small detail.', example: '"Do you like cooking?" → "Yes, quite a lot, mostly on weekends. It helps me relax after a busy week, and I\'ve recently started trying recipes from my grandmother\'s notebook."' },
  { part: 'Part 2', time: '1 min to plan, up to 2 min to talk', how: 'Key words, not sentences. Set the scene, tell it like a short story, end with how you felt and why it matters. Keep going until you are stopped.', example: 'Use the one-minute note grid in Expert tips.' },
  { part: 'Part 3', time: '4–5 min, bigger ideas', how: 'Opinion → reason → example → other side.', example: '"I\'d say online learning works well for adults, mainly because they can fit it around a job. My cousin finished a whole course that way. That said, younger students probably need a teacher in the room to stay focused."' },
];

export const EXTEND_ANSWER: Array<{ title: string; phrase: string }> = [
  { title: 'Compare past and now', phrase: '"When I was younger…, but these days…"' },
  { title: 'Give the other side', phrase: '"Having said that…", "On the other hand…"' },
  { title: 'Say it depends', phrase: '"It really depends on… For example…"' },
  { title: 'Look ahead', phrase: '"In the future, I think we\'ll probably…"' },
  { title: 'Buy thinking time', phrase: '"That\'s an interesting one. I haven\'t really thought about it, but…"' },
  { title: 'Correct yourself smoothly', phrase: '"…or rather…", "…what I mean is…"' },
];

export const PHRASE_BANK: Array<{ title: string; phrases: string }> = [
  { title: 'Giving your opinion', phrases: "I'd say… / Personally, I think… / As far as I'm concerned… / I'm fairly convinced that… / My view is that…" },
  { title: 'Agreeing in part', phrases: "To some extent, yes, but… / That's true for…, although… / I partly agree, because…" },
  { title: "Guessing about things you don't know", phrases: "I'd imagine that… / It's probably because… / I'm not an expert, but I suppose…" },
  { title: 'Past and present', phrases: 'Back when I was at school… / These days, though… / Things have changed a lot since…' },
  { title: 'The future', phrases: "I expect that… / In ten years' time, we'll probably… / It's likely that…" },
  { title: 'A topic you know little about', phrases: "Honestly, I don't know much about…, but from what I've seen… / It's not something I've thought about much, but…" },
];

export const SPEAKING_MODEL = {
  cueCard: 'Describe a place you visited that you would like to go back to. You should say: where it is, when you went there, what you did there, and explain why you would like to return.',
  paragraphs: [
    { text: "I'd like to talk about Srimangal, a small town in the north-east of Bangladesh that's famous for its tea gardens. I went there about two years ago with three friends from university, right after our final exams, so we were in a really good mood.", note: 'Where, when, who: scene set in 3 sentences' },
    { text: 'We stayed for three days in a simple guesthouse surrounded by tea bushes. In the mornings we walked through the gardens while the workers were picking leaves, and one afternoon we hired bicycles and rode to a nearby forest, where we were lucky enough to spot a few monkeys. I also tried the famous seven-layer tea, which honestly looked more impressive than it tasted, but it was still a fun experience.', note: 'The story: past simple + past continuous, small details, a little humour' },
    { text: "The reason I'd love to go back is that it was the most peaceful place I've ever been. Everything was green, the air felt fresh, and there was hardly any traffic noise, which is a huge contrast to city life. Looking back, I don't think I fully appreciated it at the time because we were rushing to see everything. If I went again, I'd slow down, maybe stay in one of the eco-resorts, and spend a whole morning just reading on a hill with a cup of tea.", note: 'Why: feeling, comparison, reflection, a conditional to finish' },
  ] as AnnotatedParagraph[],
  part3: [
    { q: 'Why do people like to visit quiet places?', a: "I'd say it's mainly about escaping stress. Most people in big cities deal with noise and crowds every day, so a quiet place gives them a chance to recharge. For example, a lot of my colleagues take short trips to the countryside after a busy project. That said, some people actually find complete silence a bit boring, so it really depends on personality.", note: 'Opinion → reason → example → other side' },
    { q: 'Does tourism do more harm than good to the environment?', a: "It can do both, to be honest. On the one hand, large numbers of visitors often lead to litter and damage to fragile areas, which we've seen at some popular beaches. On the other hand, tourism money can pay for conservation if it's managed well, for instance through entry fees for national parks. So I'd argue the problem isn't tourism itself but how carefully it's controlled.", note: 'Both sides, then a clear final view' },
  ],
  part1Topics: 'work or studies, your hometown, your home, weather, food and cooking, music, reading, sport and exercise, your phone and apps, travel, friends, shopping, sleep, transport, weekends, festivals, the internet',
};

/* -------------------------------------------------- listening and reading */

export const LISTENING_PARTS: Array<{ part: string; hear: string; questions: string; watch: string }> = [
  { part: 'Part 1', hear: 'Two people, an everyday situation such as a booking or an enquiry', questions: 'Form or note completion: names, numbers, dates, addresses', watch: 'Spelled names, phone numbers, corrections' },
  { part: 'Part 2', hear: 'One speaker giving information, such as a tour or a new facility', questions: 'Multiple choice, map or plan labelling, matching', watch: 'Options that are all mentioned; directions on maps' },
  { part: 'Part 3', hear: 'Two to four people discussing a study topic, such as a project', questions: 'Multiple choice, matching opinions', watch: 'One speaker suggests, another disagrees; wait for the final decision' },
  { part: 'Part 4', hear: 'One lecture on an academic topic, no pause in the middle', questions: 'Note, summary or table completion', watch: 'Fast speech; follow signposts like "Turning now to…"' },
];

export const SPELLING_LIST =
  'accommodation, environment, government, necessary, restaurant, library, Wednesday, February, temperature, equipment, recommend, business, schedule, questionnaire, appointment, receipt, guarantee, vegetable, beginning, colleague';

export const LISTENING_PHRASES: Array<{ title: string; text: string; note: string }> = [
  { title: 'Signposts that start the next answer', text: 'First of all… / Moving on to… / Another thing to mention is… / Turning now to… / Finally… / To sum up…', note: 'Part 4 has no pause, so these words are your map.' },
  { title: 'Words that warn of a change', text: "Actually… / Sorry, I meant… / No, wait… / That was last year's price… / It used to be…, but now… / Let me check… oh, it's…", note: 'The answer after these words is usually the right one.' },
  { title: 'Map and direction language', text: 'opposite / next to / just past / at the far end / on the corner of / to the north of / go straight ahead / take the first left / behind / in between', note: 'Find "You are here" and the entrance first.' },
];

export const READING_PLAYBOOK: Array<{ type: string; how: string; trap: string }> = [
  { type: 'Multiple choice', how: 'Read the question part first, find the place in the text, then cross out wrong options one by one', trap: 'An option that is only half true' },
  { type: 'True / False / Not Given', how: 'True = same meaning; False = the text says the opposite; Not Given = the topic is there but not this point. Answers follow the text order', trap: 'Using your own knowledge' },
  { type: 'Yes / No / Not Given', how: "Same method, but about the writer's opinion", trap: "Confusing a fact in the text with the writer's view" },
  { type: 'Matching headings', how: 'Main idea of the whole paragraph in your own words, then match', trap: 'A heading that matches one detail or one word' },
  { type: 'Matching information', how: 'Decide what kind of information you need: an example, a reason, a comparison, a date. Do it last', trap: 'Answers are not in order, and a paragraph can be used twice' },
  { type: 'Matching features', how: 'Scan for each name and circle every place it appears', trap: 'The same name appears several times with different ideas' },
  { type: 'Matching sentence endings', how: 'The ending must fit the grammar and the meaning', trap: "Endings that are true but don't finish this sentence" },
  { type: 'Sentence, summary, note, table, flow-chart completion', how: 'Check the word limit, predict the word type, copy exact words from the text', trap: 'Wrong word form or spelling; too many words' },
  { type: 'Diagram labels', how: 'Find the paragraph that describes the object or process and follow it step by step', trap: 'Labels near each other in the diagram can be far apart in the text' },
  { type: 'Short answers', how: 'Answers follow the text order; keep to the word limit', trap: 'Writing a full sentence instead of a few words' },
];

export const PARAPHRASE_PAIRS: Array<[string, string]> = [
  ['increase', 'rise, grow, go up'], ['decrease', 'decline, drop, fall'], ['important', 'significant, crucial, vital'],
  ['cause', 'lead to, result in, trigger'], ['because of', 'due to, owing to, as a result of'], ['problem', 'issue, difficulty, challenge'],
  ['benefit', 'advantage, upside, gain'], ['difficult', 'challenging, demanding, tough'], ['cheap', 'inexpensive, affordable, low-cost'],
  ['expensive', 'costly, pricey, high-cost'], ['start', 'launch, introduce, set up'], ['stop', 'end, abolish, phase out'],
  ['show', 'reveal, demonstrate, indicate'], ['research', 'study, investigation, survey'], ['expert', 'specialist, researcher, authority'],
  ['worldwide', 'global, international'], ['enough', 'sufficient, adequate'], ['similar', 'alike, comparable'],
  ['change', 'alter, modify, shift'], ['prevent', 'avoid, stop, reduce the risk of'], ['help', 'assist, aid, support'],
  ['job', 'occupation, profession, career'], ['fast', 'rapid, swift, quick'], ['rare', 'uncommon, scarce, unusual'],
  ['build', 'construct, develop, erect'], ['old people', 'the elderly, senior citizens'], ['children', 'youngsters, young people, minors'],
  ['most', 'the majority of'], ['a few', 'a small number of, a minority of'], ['about', 'approximately, roughly, around'],
];

/* --------------------------------------------------------------- traps */

export const TRAPS: Record<SkillName, Array<{ trap: string; fix: string }>> = {
  Listening: [
    { trap: 'Breaking the word limit.', fix: '"NO MORE THAN TWO WORDS" and you write three: wrong, even if the meaning is right.' },
    { trap: 'Writing the first thing you hear.', fix: 'Speakers correct themselves. Wait for the final answer.' },
    { trap: '13 or 30, 15 or 50.', fix: 'Listen for stress: thir-TEEN vs THIR-ty.' },
    { trap: 'Multiple choice where every option is mentioned.', fix: 'Only one answers the exact question.' },
    { trap: 'Repeating words already in the sentence.', fix: 'Write only the missing words.' },
    { trap: 'Missing signposts.', fix: '"Now, moving on to…" tells you the next question has started.' },
    { trap: 'Map questions.', fix: 'Find "You are here" and the entrance first, then follow directions from the speaker\'s position.' },
    { trap: "Grammar that doesn't fit.", fix: 'A gap after "a" needs a singular noun.' },
    { trap: 'Copying errors on paper.', fix: 'When transferring, check each number lines up with its question.' },
    { trap: 'Panic after one missed answer.', fix: 'It costs you the next three. Move on at once.' },
  ],
  Reading: [
    { trap: 'Word matching.', fix: 'The option that repeats words from the text is often wrong; the right one uses synonyms.' },
    { trap: 'False vs Not Given.', fix: "False needs the text to say the opposite. If it just doesn't say, it's Not Given." },
    { trap: 'Yes / No / Not Given.', fix: "It's about the writer's opinion, not facts." },
    { trap: 'Using your own knowledge.', fix: "Only the text counts, even if you know it's wrong." },
    { trap: 'Spelling or form changes.', fix: 'Copy words exactly from the text, and make sure they fit the grammar of the gap.' },
    { trap: 'Summary with a word box.', fix: "The box often has synonyms, not the text's words. Check meaning, not shape." },
    { trap: 'Partly true options.', fix: 'In multiple choice, half-right is wrong. Every part must match.' },
    { trap: 'Headings that match one detail.', fix: 'Pick the main idea of the whole paragraph.' },
    { trap: 'No time for passage 3.', fix: "It's usually the hardest; protect its 23 minutes." },
    { trap: 'Leaving blanks.', fix: 'No marks are taken off for wrong answers. Fill every gap.' },
  ],
  Writing: [
    { trap: 'Answering only half the question.', fix: 'Two parts asked means two parts answered.' },
    { trap: 'A position that changes', fix: 'between intro, body and conclusion.' },
    { trap: 'No overview in Task 1', fix: 'or an overview full of numbers.' },
    { trap: 'Opinions in Task 1 Academic.', fix: 'Describe only what the chart shows.' },
    { trap: 'Memorised phrases', fix: 'like "In this modern era" or "a double-edged sword". They earn nothing.' },
    { trap: 'Big claims.', fix: '"Everyone", "always", "never" make ideas weaker. Use "many", "often", "tends to".' },
    { trap: 'Informal style in essays:', fix: 'contractions, "lots of", "kids", "stuff".' },
    { trap: 'Bullet points or one huge block.', fix: 'Write full paragraphs with a clear gap between them.' },
    { trap: 'Under the word count,', fix: 'or so far over it that you run out of time to check.' },
    { trap: 'Copying the question word for word.', fix: "Paraphrase it; copied words don't show your language." },
  ],
  Speaking: [
    { trap: 'One-word answers.', fix: '"Yes." gives the examiner nothing to score.' },
    { trap: 'Recited answers.', fix: 'Examiners recognise them and may move to another question.' },
    { trap: 'Stopping early in Part 2.', fix: "Keep talking: add a detail, a feeling, or what you'd do next time." },
    { trap: 'Silence when stuck.', fix: 'Use a thinking phrase instead: "Let me think about that for a second…"' },
    { trap: 'Worrying about the truth.', fix: "Real examples are easiest, but you're marked on your English, not on facts, so a simple example is fine." },
    { trap: 'Idioms used wrongly.', fix: 'One natural phrase beats three forced ones.' },
    { trap: 'Speaking too fast.', fix: 'Rushed speech hurts pronunciation and grammar. Slow down a little.' },
    { trap: 'Correcting every small slip.', fix: 'Fix only what changes the meaning, then carry on.' },
    { trap: 'Going off the topic in Part 3.', fix: 'Answer the question first, then extend.' },
    { trap: 'Not asking.', fix: '"Could you repeat the question, please?" is allowed and costs nothing.' },
  ],
};

/* ------------------------------------------------------------ practice */

export const TFNG_PASSAGE =
  'The Lantern Festival in the town of Ardley began in 1972, when a group of schoolteachers organised a small evening walk to raise money for a new library. Fewer than a hundred people took part in the first year. Today the event attracts around 15,000 visitors and is run by a local charity rather than the school. Although the festival still takes place in October, organisers moved it from a Friday to a Saturday in 2010 to reduce traffic problems on working days. Paper lanterns were originally used, but most are now made from recycled plastic because of fire safety rules.';

export type TfngAnswer = 'True' | 'False' | 'Not Given';

export const TFNG_QUESTIONS: Array<{ statement: string; answer: TfngAnswer; why: string }> = [
  { statement: 'The first festival was organised to raise money for a library.', answer: 'True', why: 'The text says the walk was to raise money for a new library.' },
  { statement: 'More than 100 people joined the first walk.', answer: 'False', why: 'Fewer than a hundred took part: the opposite.' },
  { statement: 'The school still runs the festival today.', answer: 'False', why: 'It is now run by a local charity rather than the school.' },
  { statement: 'Visitor numbers have risen every year since 1972.', answer: 'Not Given', why: "The text gives today's number, not the trend for every year." },
  { statement: 'The date changed to avoid traffic problems on weekdays.', answer: 'True', why: 'It moved to Saturday to reduce traffic on working days.' },
  { statement: 'Plastic lanterns are cheaper than paper ones.', answer: 'Not Given', why: 'The reason given is fire safety; cost is never mentioned.' },
];

export const SPOT_THE_MISTAKE: Array<{ wrong: string; right: string }> = [
  { wrong: 'The number of students have increased.', right: 'The number of students has increased. ("The number" is singular.)' },
  { wrong: 'She is good in mathematics.', right: 'She is good at mathematics.' },
  { wrong: 'I am agree with this view.', right: 'I agree with this view.' },
  { wrong: 'Children should be taught how to managing money.', right: 'Children should be taught how to manage money.' },
  { wrong: 'This problem can be solve by better planning.', right: 'This problem can be solved by better planning.' },
  { wrong: 'Many people prefer to live in city because of jobs.', right: 'Many people prefer to live in cities (or the city) because of jobs.' },
  { wrong: 'The government should spend more money for education.', right: 'The government should spend more money on education.' },
  { wrong: 'Even the internet is useful, it has drawbacks.', right: 'Even though the internet is useful, it has drawbacks.' },
];

export const CUE_CARDS: Array<{ title: string; bullets: string[]; explain: string }> = [
  { title: 'Describe a skill you learned that took a long time.', bullets: ['what the skill is', 'when and how you learned it', 'what was difficult'], explain: 'and explain how you feel about it now.' },
  { title: 'Describe a person who has helped you with your studies or work.', bullets: ['who this person is', 'how you know them', 'what they did to help'], explain: 'and explain why their help mattered to you.' },
  { title: 'Describe a time you had to wait for something important.', bullets: ['what you were waiting for', 'how long you waited', 'what you did while waiting'], explain: 'and explain how you felt when it finally happened.' },
  { title: 'Describe a useful app on your phone.', bullets: ['what the app is', 'how you found it', 'how often you use it'], explain: 'and explain why it is useful to you.' },
  { title: 'Describe a book or film that changed how you think.', bullets: ['what it was', 'when you read or watched it', 'what it was about'], explain: 'and explain how it changed your thinking.' },
  { title: 'Describe a time you helped someone.', bullets: ['who you helped', 'what the situation was', 'what you did'], explain: 'and explain how you felt afterwards.' },
  { title: 'Describe a goal you hope to achieve in the next five years.', bullets: ['what the goal is', 'why you chose it', 'what you are doing to reach it'], explain: 'and explain how your life would change.' },
  { title: 'Describe a traditional festival in your country.', bullets: ['what the festival is', 'when it happens', 'what people do'], explain: 'and explain why it is important to people.' },
  { title: 'Describe a time you were very busy.', bullets: ['when it was', 'why you were busy', 'what you had to do'], explain: 'and explain how you managed.' },
  { title: 'Describe a piece of advice you received.', bullets: ['who gave it to you', 'what the advice was', 'whether you followed it'], explain: 'and explain why it was useful or not.' },
];

export const ESSAY_QUESTIONS: Array<{ type: string; text: string }> = [
  { type: 'Agree or disagree', text: 'Some people think all young people should do a year of unpaid community work before starting university. To what extent do you agree or disagree?' },
  { type: 'Discuss both views', text: 'Some believe children learn most at school, while others think parents play a more important role. Discuss both views and give your opinion.' },
  { type: 'Advantages and disadvantages', text: 'More people are choosing to shop online rather than in stores. Do the advantages of this outweigh the disadvantages?' },
  { type: 'Problem and solution', text: 'Traffic congestion is getting worse in many cities. What are the causes, and what can be done to solve this problem?' },
  { type: 'Two questions', text: 'Many people now work longer hours than in the past. Why is this happening? Is it a positive or negative development?' },
  { type: 'Agree or disagree', text: 'Museums and art galleries should be free for everyone. To what extent do you agree or disagree?' },
  { type: 'Discuss both views', text: 'Some people think longer prison sentences are the best way to reduce crime. Others believe there are better ways. Discuss both views and give your opinion.' },
  { type: 'Advantages and disadvantages', text: 'In some countries, young adults are living with their parents for longer. What are the advantages and disadvantages of this?' },
  { type: 'Problem and solution', text: 'More children today are overweight than in the past. What are the main reasons, and what can be done?' },
  { type: 'Two questions', text: 'People are spending less time reading books. Why is this? Is it a problem?' },
  { type: 'Agree or disagree', text: 'Technology has made it unnecessary for students to memorise information. To what extent do you agree or disagree?' },
  { type: 'Discuss both views', text: 'Some say international tourism brings people from different cultures closer together, while others say it damages local cultures. Discuss both views and give your opinion.' },
];

export const TASK1_PROMPTS: string[] = [
  'Describe a line graph of how three types of energy were used in one country over 30 years.',
  'Describe a bar chart comparing how much time men and women spend on five daily activities.',
  "Describe two pie charts showing how a family's spending changed between 2000 and 2020.",
  'Describe a process diagram showing how rainwater is collected and cleaned for drinking.',
  'Describe two maps showing how a town centre changed over 20 years.',
];

/** Short scripted call for a Part 1 form drill. Speaker 0 = receptionist, 1 = caller. */
export const FORM_CONVERSATION: Array<[0 | 1, string]> = [
  [0, 'Good morning, Riverside Community Centre. How can I help?'],
  [1, "Hi. I'd like to book a place on the beginners' photography course."],
  [0, 'Of course. Can I take your name?'],
  [1, "Yes, it's Daniel Fairbrook. That's F, A, I, R, B, R, double O, K."],
  [0, 'Thank you. And a contact number?'],
  [1, "It's oh seven nine double four, two six one, three eight five."],
  [0, 'Lovely. The course runs on Tuesday evenings, from seven to nine.'],
  [1, 'Oh, actually, I work late on Tuesdays. Is there another group?'],
  [0, "Yes, there's also a Thursday group at the same time."],
  [1, 'Thursday is perfect, thanks.'],
  [0, 'The fee is forty-five pounds, but students pay thirty-five.'],
  [1, "I'm a student, so that's great."],
  [0, "Please bring your own camera. We'll give you a notebook on the first night."],
  [1, 'And when does it start?'],
  [0, 'The first class is on the fourteenth of January.'],
];

export const FORM_QUESTIONS: Array<{ label: string; kind: 'text' | 'digits' | 'price' | 'date'; answer: string; explain: string }> = [
  { label: 'Surname', kind: 'text', answer: 'Fairbrook', explain: 'Fairbrook (double O)' },
  { label: 'Phone number', kind: 'digits', answer: '07944261385', explain: '07944261385' },
  { label: 'Day of class', kind: 'text', answer: 'Thursday', explain: 'Thursday (Tuesday was the trap)' },
  { label: 'Fee to pay (£)', kind: 'price', answer: '35', explain: '35, the student price' },
  { label: 'Bring your own', kind: 'text', answer: 'camera', explain: 'camera (the notebook is given to you)' },
  { label: 'First class (date)', kind: 'date', answer: '14 January', explain: '14 January' },
];

export const DICTATION_SURNAMES: string[] = [
  'Whitfield', 'Mackenzie', 'Harrington', 'Jarvis', 'Gallagher', 'Pemberton', 'Ashworth', 'Fitzgerald',
  'Okafor', 'Quayle', 'Yardley', 'Hollis', 'Bayliss', 'Thornbury', 'Kettering',
];

export const NUMBER_PAIRS: number[] = [13, 30, 14, 40, 15, 50, 16, 60, 17, 70, 18, 80, 19, 90];

export const READING_PASSAGE = {
  title: 'Farming above the streets',
  paragraphs: [
    { letter: 'A', text: 'On the flat roofs of many crowded cities, an unexpected kind of farming is taking root. In the past decade, rooftop gardens have spread from a handful of experimental projects to thousands of sites across Asia, Europe and North America. Some are small vegetable plots tended by residents; others are commercial farms supplying restaurants and supermarkets.' },
    { letter: 'B', text: 'Supporters point to several environmental benefits. A layer of soil and plants acts as insulation, keeping buildings cooler in summer and reducing the need for air conditioning. Plants also absorb rainwater that would otherwise rush into overloaded drains during storms. In one study of a district with many green roofs, researchers recorded surface temperatures several degrees lower than on nearby conventional roofs.' },
    { letter: 'C', text: 'However, the idea is not without problems. Soil becomes extremely heavy when wet, and older buildings may need expensive structural reinforcement before a garden can be installed. Access is another obstacle: carrying tools, compost and harvested crops up several flights of stairs quickly becomes tiring, particularly where there is no lift. As a result, many early projects were abandoned within a few years.' },
    { letter: 'D', text: 'Planners now believe the future lies in designing new buildings with gardens in mind from the start. Several cities already offer tax reductions to developers who include green roofs, and some require them on large commercial buildings. If this trend continues, rooftop farming may move from a fashionable hobby to an ordinary part of urban infrastructure.' },
  ],
  headings: [
    'Why some early projects failed',
    'The rapid growth of farming above the streets',
    'How rooftop gardens can keep cities cooler and drier',
    'The high cost of food in modern cities',
    'Building gardens into the plans of tomorrow',
    'Residents who refuse to share their crops',
  ],
  /** Index into headings for paragraphs A–D. */
  headingAnswers: [1, 2, 0, 4],
  headingWhy: [
    'A describes rapid spread to thousands of sites.',
    'B is about insulation, cooling and rainwater.',
    'C explains weight, cost and access problems, and projects being abandoned.',
    'D is about designing new buildings with gardens from the start.',
  ],
  completion: [
    { q: 'The soil and plants on a roof work as ______, keeping buildings cooler.', a: 'insulation' },
    { q: 'Plants take in ______ that might otherwise overload drains.', a: 'rainwater' },
    { q: 'Older buildings may need structural ______ before a garden is added.', a: 'reinforcement' },
    { q: 'Some cities offer ______ to developers who include green roofs.', a: 'tax reductions' },
  ],
  multipleChoice: [
    { q: 'According to paragraph C, carrying equipment upstairs is especially tiring when', options: ['the garden is very large', 'there is no lift', 'the crops are heavy', 'it has been raining'], answer: 1 },
    { q: 'The writer suggests that in the future rooftop farming will probably', options: ['disappear from most cities', 'replace supermarkets', 'become a normal part of city life', 'remain a fashionable hobby'], answer: 2 },
  ],
};

/* ------------------------------------------------------ test day and news */

export const TWELVE_DAY_PLAN: Array<{ day: string; focus: string; todo: string; mock?: boolean }> = [
  { day: 'Day 1', focus: 'Find your weak spots', todo: 'Timed Listening and Reading test, one essay, speaking recordings. Log the scores in the mock log in the IELTS Sprint tab.' },
  { day: 'Day 2', focus: 'Listening and Reading method', todo: 'Learn the traps; try the read-aloud listening drills and the True/False/Not Given quiz.' },
  { day: 'Day 3', focus: 'Writing structure', todo: 'Learn the band 7 frames; write two Task 1 overviews and one Task 2 essay.' },
  { day: 'Day 4', focus: 'Writing and Speaking', todo: 'One timed Task 2 and one Task 1, typed. Four Part 2 cue cards with the timer.' },
  { day: 'Day 5', focus: 'Reading and Listening', todo: 'Reading workout passage, paraphrase pairs, one timed Listening test.' },
  { day: 'Day 6', focus: 'Get ready for Mock 1', todo: 'Light practice, re-read your mistake notebook, sleep early.' },
  { day: 'Day 7', focus: 'Mock 1', todo: 'Full test in real order and timing, then 2 hours of mistake review.', mock: true },
  { day: 'Day 8', focus: 'Fix Mock 1 weak spots', todo: 'An extra hour on the lowest skill.' },
  { day: 'Day 9', focus: 'Timed writing', todo: 'Task 2 and Task 1 typed in 60 minutes, then check against the checklist. Speaking Part 3 practice.' },
  { day: 'Day 10', focus: 'Mock 2: final check', todo: 'Second full mock. Compare each skill with Mock 1 and note the 3 fixes for test day.', mock: true },
  { day: 'Day 11', focus: 'Easy day', todo: 'One Listening part, one Reading passage, one relaxed Part 2. No new material.' },
  { day: 'Day 12', focus: 'Rest', todo: 'Read the last-night list. Sleep early.' },
  { day: 'Test day', focus: 'Show what you know', todo: 'Follow the test-day checklist.', mock: true },
];

export const TEST_DAY: Array<{ title: string; items: string[] }> = [
  { title: 'Last night', items: ['No new tests. Read your mistake notebook once.', 'Read the word bank and your two best essays.', 'Record one relaxed Part 2 answer, then stop.', 'Put out the same ID you used to book, your confirmation and a clear water bottle.', 'Check the time and address of the centre and how long it takes to get there.', 'Sleep 7–8 hours.'] },
  { title: 'Test morning', items: ['Eat a proper breakfast.', 'Listen to 10 minutes of English to warm up your ears.', "Arrive early; the centre's instructions say how early.", 'Use the toilet before you start: Listening, Reading and Writing run with no breaks.'] },
  { title: 'In the room', items: ['Listening: read ahead, never leave a blank.', 'Reading: watch the clock, write answers straight on the sheet.', 'Writing: start Task 2, keep 5 minutes to check.', 'Speaking: smile, breathe, give full answers. "Could you repeat that, please?" is fine.'] },
  { title: 'On the computer test', items: ['Your confirmation gives your written test time and your Speaking time; check both.', 'Listening: type answers as you go; you get 2 minutes at the end to check.', 'Writing: the screen shows a word count. Keep 3 minutes to read your essay for typing slips.', 'Reading: use the highlight tool to mark key words.'] },
];

export const WHATS_NEW = {
  checked: '23 December 2026',
  summary:
    'IELTS has announced no change to the test format, question types, timing or scoring for 2027. Posts saying "IELTS is changing in 2027" (a longer Listening test, new Reading rules, a new format) don\'t come from IELTS.',
  items: [
    { date: '3 May 2023', title: 'Writing marking criteria reviewed', text: 'IELTS published its reviewed Writing band descriptors and key assessment criteria.' },
    { date: 'Jul 2024', title: 'Faster computer results', text: 'IELTS said most computer test results are now issued within about two days.' },
    { date: '31 Jan 2026', title: 'Paper test ends in Bangladesh', text: 'IDP Bangladesh stopped offering IELTS on paper after this date. Tests there are now taken on computer.' },
    { date: '5 Mar 2026', title: 'Paper IELTS retired worldwide', text: 'From mid-2026 all IELTS tests are delivered on computer, with dates varying by country. In selected countries you can choose to handwrite only the Writing part. What is tested and how it is scored stay the same, and older paper results stay valid for the usual two years.' },
    { date: '17 Mar 2026', title: 'UK immigration test tender', text: "The IELTS partners chose not to bid for the UK Home Office's planned new remote immigration test. This only matters for UK visas." },
    { date: '15 Jul 2026', title: 'New-look Test Report Forms', text: 'Result forms now carry the Ofqual logo and qualification title. Older forms stay valid, and results from June 2024 to 14 July 2026 can get an updated form for free.' },
    { date: 'Now', title: 'One Skill Retake', text: 'At centres that offer it, you can retake one skill (Listening, Reading, Writing or Speaking) within 60 days, once per test. You get a new result form and choose which one to use.' },
  ],
  advice: [
    { title: 'Practise on a computer', text: 'Type your essays, practise reading on screen and type Listening answers as you go.' },
    { title: 'Keep One Skill Retake in mind', text: 'If one skill falls short, you may be able to retake just that skill. Ask your centre before you book.' },
    { title: 'Plan for fast results', text: 'Most computer results arrive within about two days.' },
    { title: 'Check rumours at the source', text: "If a post about new IELTS rules isn't on ielts.org, the British Council or IDP, it isn't official." },
  ],
};

export const SPRINT_SOURCES: Array<{ label: string; url: string }> = [
  { label: 'IELTS: how IELTS is scored', url: 'https://ielts.org/for-test-takers/how-ielts-is-scored' },
  { label: 'IELTS: Writing band descriptors (PDF)', url: 'https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-guides/ielts-writing-band-descriptors.pdf' },
  { label: 'IELTS: Speaking band descriptors (PDF)', url: 'https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-guides/ielts-speaking-band-descriptors.pdf' },
  { label: 'IELTS: updates to test delivery', url: 'https://ielts.org/news-and-insights/updates-to-ielts-test-delivery' },
  { label: 'IELTS: One Skill Retake', url: 'https://ielts.org/take-a-test/booking-your-test/one-skill-retake' },
  { label: 'IELTS: changes to Test Report Forms', url: 'https://ielts.org/news-and-insights/changes-to-test-report-forms' },
  { label: 'IELTS: faster results', url: 'https://ielts.org/news-and-insights/results-are-now-faster' },
  { label: 'IELTS: UK Home Office tender', url: 'https://ielts.org/news-and-insights/ielts-withdraws-from-uk-home-office-english-language-test-tender' },
  { label: 'IELTS: Writing assessment criteria', url: 'https://ielts.org/news-and-insights/ielts-writing-band-descriptors-and-key-assessment-criteria' },
  { label: 'British Council: Listening preparation', url: 'https://takeielts.britishcouncil.org/prepare/listening' },
  { label: 'British Council: Speaking test tips', url: 'https://takeielts.britishcouncil.org/tips-speaking-test' },
  { label: 'British Council: free practice tests', url: 'https://takeielts.britishcouncil.org/take-ielts/prepare/free-ielts-practice-tests' },
  { label: 'IDP: Band 7 and above in Writing', url: 'https://idp.com/blog/band-seven-and-above-ielts-written-test' },
  { label: 'IDP: Pacing in IELTS Reading', url: 'https://ielts.com.au/australia/about/news-and-articles/article-mastering-pacing-in-ielts-reading' },
  { label: 'IDP: Examiner-approved Speaking tips', url: 'https://ielts.com.au/australia/prepare/article-examiner-approved-tips-for-the-ielts-speaking-test' },
  { label: 'IDP Bangladesh: IELTS on paper', url: 'https://ielts.idp.com/bangladesh/about/which-test-do-i-take/paper-based-ielts' },
  { label: 'Cambridge English: IELTS test format', url: 'https://www.cambridgeenglish.org/exams-and-tests/ielts/test-format/' },
];
