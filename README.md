# IELTS Band Booster

**Free IELTS study toolkit for students in Bangladesh and everywhere.** Find the easiest route to your target band, plan every day until your test, track your mock tests and fix the mistakes Bangla speakers make most.

**[Try the live demo](https://ar-amitabh.github.io/IELTS-Band-Booster-BD/)** · no sign-up · works offline · free forever

[![CI](https://github.com/ar-amitabh/IELTS-Band-Booster-BD/actions/workflows/ci.yml/badge.svg)](https://github.com/ar-amitabh/IELTS-Band-Booster-BD/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-1d3fd0.svg)](LICENSE)
[![Good first issues](https://img.shields.io/badge/contributions-welcome-brightgreen.svg)](CONTRIBUTING.md)

> বাংলায় সংক্ষেপে: IELTS Band Booster একটি ফ্রি ও ওপেন-সোর্স অ্যাপ। টার্গেট ব্যান্ডে পৌঁছাতে কোন স্কিলে কতটা বাড়াতে হবে, পরীক্ষার দিন পর্যন্ত প্রতিদিন কী পড়বেন, আর বাংলাভাষীদের সাধারণ ভুলগুলো কীভাবে ঠিক করবেন, সব এক জায়গায়। কোনো অ্যাকাউন্ট লাগে না, আপনার তথ্য আপনার ব্রাউজারেই থাকে।

> Not affiliated with or endorsed by the British Council, IDP or Cambridge University Press & Assessment. IELTS is their registered trademark. All scores shown by this app are estimates for practice.

## Why this exists

Most students preparing for IELTS hit the same problems:

| Problem | What Band Booster does |
| --- | --- |
| "I need overall 7.5. Which skills do I actually have to raise?" | **Band calculator** shows the minimum sum you need and the easiest routes to it, with optional "no skill below X" rules from universities. |
| "I got 29 out of 40 in Listening. What band is that?" | **Score converter** for Listening, Academic Reading and General Training Reading, plus how many correct answers you need for a band. |
| "My test is in 3 weeks. What do I study each day?" | **Study planner** builds a day-by-day plan: full mocks spaced out, a review day after each, a dress rehearsal before the test, more time on your weakest skill. Export key days to any calendar (.ics). |
| "Am I improving?" | **Mock log** turns raw scores into bands, shows the change since your first mock and names the skill to work on next. |
| "Is my essay any good?" | **Self-check lists** for Writing Task 1, Task 2 and Speaking, written in plain words, plus automatic checks for length, paragraphs, repetition and linking words. |
| "Why do I keep losing marks on small things?" | **Tips for Bangla speakers:** articles, plurals after numbers, he/she mix-ups, dropped "is/are", v/bh and z/j sounds, each with a fix and a short practice. More languages welcome. |
| "I need the best tips and templates in one place." | **Sprint Guide:** 60 tips from British Council, IDP and examiner advice, band 7 Writing frames with annotated model answers, Speaking phrase banks and models, traps for each skill, a 12-day countdown, a test-day checklist and what's new in IELTS. |
| "I want quick practice with instant answers." | **Practice zone:** test-timed Speaking and Writing timer with fresh questions, read-aloud Listening drills (numbers, phone numbers, spelled names, dates, prices, a Part 1 form), a Reading passage, a True/False/Not Given quiz and spot-the-mistake. |
| "I need feedback but cannot afford a tutor." | **Optional AI feedback** with your own Gemini key: personalised plans, daily schedules and essay feedback. Without a key, honest rule-based fallbacks are used. |

Everything in the toolkit runs on your device. Nothing is uploaded unless you turn on AI feedback or cloud backup.

## Features

- **Toolkit tab (offline):** band calculator, raw score converter, study and mock planner with calendar export, mock log, Writing/Speaking self-check, tips for Bangla speakers.
- **Sprint Guide tab (offline):** expert tips for all four skills, band 7 Writing templates and model answers, Speaking models and phrase banks, Listening and Reading playbooks, a practice zone with read-aloud drills and quizzes, a 12-day countdown, test-day checklist and IELTS news.
- **Today's Mission and Roadmap:** a personalised plan from your current and target bands, with a 10-minute fallback mission for busy days.
- **Writing Lab:** sample prompts, live automatic checks while you type, AI feedback by criterion when a key is set.
- **Speaking Lab:** timed long-turn practice with follow-up questions.
- **Weakness tracker, streaks and daily practice drops** to keep a habit going.
- **Optional cloud backup** with your own Firebase project.
- Cobalt and coral theme from IELTS Sprint, dark mode, works on phones.

## Quick start

You need [Node.js](https://nodejs.org/) 22.18 or newer.

```bash
git clone https://github.com/ar-amitabh/IELTS-Band-Booster-BD.git
cd IELTS-Band-Booster-BD
npm install
npm run dev
```

Open http://localhost:3000. That is all you need for the offline toolkit.

To turn on AI feedback or cloud backup, copy `.env.example` to `.env.local` and fill in what you need:

- `GEMINI_API_KEY` for AI plans and writing feedback (free keys are available from Google AI Studio).
- `VITE_FIREBASE_*` for Google sign-in and Firestore backup, using **your own** Firebase project. Deploy `firestore.rules` so each user can only read their own data.

### Useful commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the app with hot reload on port 3000 |
| `npm test` | Run the unit tests for the offline toolkit (no install needed beyond Node) |
| `npm run lint` | Type-check the whole project |
| `npm run build` | Build the front end into `dist/` |
| `npm run build:demo` | Build a static copy with no server, as used for the live demo |
| `NODE_ENV=production npm start` | Serve the built app and the API |

## How the band maths works

The overall band is the mean of Listening, Reading, Writing and Speaking, rounded to the nearest half band. A mean ending in .25 rounds up to .5, and a mean ending in .75 rounds up to the next whole band.

So an overall band `T` needs the four bands to add up to at least `4 × T − 1`.

Example: from 6.0 in every skill, overall 7.5 needs a sum of 29, so you need 5 more half-band steps in total. One route is Listening 7.5, Reading 7.5, Writing 7.0, Speaking 7.0. The calculator ranks routes with a simple effort heuristic (Listening and Reading usually rise faster than Writing and Speaking, and every step is harder higher up). You can tune it in `src/core/bands.ts`.

Raw-score conversion tables follow widely published guidance and are approximate, because the exact conversion varies slightly from test to test.

## Project structure

```
src/
  core/            Dependency-free logic, fully unit-tested (start here to contribute)
    bands.ts         Overall band rounding, sums, routes to a target
    rawScores.ts     Listening/Reading raw score to band
    planner.ts       Offline day-by-day plan and mock scheduling
    drills.ts        Practice drill library (original content)
    rubrics.ts       Writing/Speaking self-check lists
    textChecks.ts    Automatic checks on an essay
    mockLog.ts       Mock results and trends
    ics.ts           Calendar export
    languageTips.ts  Common mistakes by first language (Bangla first)
    fallbacks.ts     Rule-based answers used when there is no AI or no server
    core.test.ts     Tests (node --test)
  components/      React UI (BandToolkit.tsx is the offline toolkit)
  lib/api.ts       Calls the server, falls back to offline answers
  context/, hooks/ State, weakness tracker, optional auth
  data/            Sample prompts, strategies, diagnostic questions (original content)
server.ts          Express API: optional Gemini calls with rule-based fallbacks
```

## Contributing

Contributions are very welcome, especially from students and teachers. Good first contributions:

- Add tips for your first language to `src/core/languageTips.ts`.
- Add a practice drill to `src/core/drills.ts`.
- Write a new sample Writing prompt or Speaking topic in `src/data/`.
- Improve a self-check item in `src/core/rubrics.ts`.
- Translate the interface.
- Report a wrong band conversion with a source.

Look for issues labelled **good first issue**, and read [CONTRIBUTING.md](CONTRIBUTING.md) first. The one rule that matters most: **never copy real IELTS test material** (questions, passages, audio scripts or official descriptor text). Write original content.

## Privacy

- The toolkit, planner, mock log and self-checks keep data in your browser's local storage only.
- Essays are sent to the server, and from there to Google's Gemini API, only when the person running the app has set a `GEMINI_API_KEY` and you ask for feedback.
- Cloud backup only exists if the person running the app connects their own Firebase project and you choose to sign in.

## Changelog

See [CHANGELOG.md](CHANGELOG.md).

## License

[MIT](LICENSE). Free to use, change and share, including in schools and commercial projects.
