import { DiagnosticQuestion } from '../types/ielts';

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: 1,
    module: 'Reading',
    question: "Passage extract: 'Although solar power adoption has surged by 40% in Europe, commercial grid capacity limits have hindered broader deployment in rural agricultural sectors.'\n\nAccording to the passage, why has rural solar power deployment been restricted?",
    options: [
      "Rural agricultural communities refuse to adopt new renewable technologies.",
      "Commercial electrical grids lack the capacity to support broader deployment.",
      "European governments have suspended funding for solar installations.",
      "The surge in solar adoption only occurred in urban metropolitan areas."
    ],
    correctIndex: 1,
    explanation: "The passage explicitly states that 'commercial grid capacity limits have hindered broader deployment in rural agricultural sectors'."
  },
  {
    id: 2,
    module: 'Vocabulary',
    question: "Which of the following sentences uses the most academic, Band 7+ collocation for describing an increase in public expenditure?",
    options: [
      "The government gave a lot of extra money to build new hospitals.",
      "Authorities allocated substantial fiscal resources toward upgrading public healthcare infrastructure.",
      "State leaders put heavy cash into making hospital buildings look nicer.",
      "The administration pushed money upward for medical things in towns."
    ],
    correctIndex: 1,
    explanation: "'Allocated substantial fiscal resources toward upgrading public healthcare infrastructure' employs precise formal register and academic collocations."
  },
  {
    id: 3,
    module: 'Grammar',
    question: "Select the sentence with impeccable grammatical accuracy and advanced conditional inversion (Band 8+ structure):",
    options: [
      "If governments will tax carbon emissions, businesses would immediately cut pollution.",
      "Had regulatory agencies intervened earlier, the irreversible degradation of marine ecosystems might have been averted.",
      "Unless countries do not sign the treaty, international agreements can't work well.",
      "Were authorities taking action now, the global temperature had already dropped."
    ],
    correctIndex: 1,
    explanation: "'Had regulatory agencies intervened earlier, ... might have been averted' is a flawless third conditional inversion."
  },
  {
    id: 4,
    module: 'Cohesion',
    question: "Which cohesive device best establishes an analytical concession in an IELTS Task 2 body paragraph?",
    options: [
      "Besides, both things are equally interesting to think about.",
      "While opponents argue that automation threatens manual employment, evidence suggests it simultaneously catalyzes technological innovation.",
      "And another point is that robots will take jobs away from normal people.",
      "In contrast, machines are completely different from humans in every way."
    ],
    correctIndex: 1,
    explanation: "Subordinating with 'While opponents argue..., evidence suggests...' demonstrates sophisticated concession and counter-argument progression."
  },
  {
    id: 5,
    module: 'Reading',
    question: "In IELTS Reading, what is the exact difference between 'FALSE' and 'NOT GIVEN'?",
    options: [
      "FALSE means the passage says nothing about the statement; NOT GIVEN means the author disagreed.",
      "FALSE means the passage explicitly contradicts or disproves the statement; NOT GIVEN means the information is neither confirmed nor contradicted in the text.",
      "FALSE and NOT GIVEN are interchangeable and marked identically by examiners.",
      "FALSE applies only to historical dates; NOT GIVEN applies only to scientific theories."
    ],
    correctIndex: 1,
    explanation: "A statement is FALSE only when it directly contradicts the text. If the claim cannot be verified from the text, it is NOT GIVEN."
  },
  {
    id: 6,
    module: 'Grammar',
    question: "Identify the grammatically correct sentence featuring an accurate complex relative clause and subject-verb agreement:",
    options: [
      "The collection of archaeological artifacts that were discovered in the valley represents a watershed in prehistoric studies.",
      "The collection of archaeological artifacts that was discovered in the valley represent a watershed in prehistoric studies.",
      "The collection of archaeological artifacts that were discovered in the valley represent a watershed in prehistoric studies.",
      "The collection of archaeological artifacts which was discovered in the valley are representing a watershed."
    ],
    correctIndex: 0,
    explanation: "'The collection [singular subject] ... represents [singular verb]', while 'that were discovered' correctly modifies plural 'artifacts'."
  },
  {
    id: 7,
    module: 'Vocabulary',
    question: "Which phrase best paraphrases 'problems caused by modern urban overcrowding' for an IELTS Academic essay?",
    options: [
      "Bad stuff happening when too many citizens live closely",
      "The acute socio-environmental strains stemming from high population density",
      "Difficulties that are really harsh in cities today",
      "Too many crowded people having issues in big streets"
    ],
    correctIndex: 1,
    explanation: "'Acute socio-environmental strains stemming from high population density' provides high lexical resource and band 8+ precision."
  },
  {
    id: 8,
    module: 'Cohesion',
    question: "In IELTS Writing Task 1, what is the single most critical structural element required for Band 7+ in Task Achievement?",
    options: [
      "Listing every individual data point and year recorded in the graph.",
      "A clear, well-developed Overview summarizing the main trends, stages, or standout features without subjective commentary.",
      "Giving personal opinions explaining why the statistics changed over time.",
      "Writing at least 350 words to prove vocabulary depth."
    ],
    correctIndex: 1,
    explanation: "Without a clear overview highlighting main trends/differences, Task 1 cannot score above Band 5 for Task Achievement according to official descriptors."
  }
];
