# Contributing to IELTS Band Booster

Thank you for helping other students. This guide keeps contributions easy to review.

## Ground rules

1. **Original content only.** Do not paste questions, reading passages, audio transcripts, model answers or band descriptor text from official IELTS materials, Cambridge practice books or any other copyrighted source. Describe *how* to practise, and let students bring their own practice material. Short factual data (for example a score conversion range) is fine with a source in the pull request.
2. **No personal data.** Use made-up examples. Never commit real names, test dates, scores, emails, API keys or Firebase configs.
3. **Honest about accuracy.** Anything that shows a band is an estimate. Say so in the interface.
4. **Be kind.** Many contributors are students writing in their second language.

## Getting set up

```bash
npm install
npm run dev     # app on http://localhost:3000
npm test        # core unit tests
npm run lint    # type-check
```

Node.js 22.18 or newer runs the tests directly from TypeScript, with no extra packages.

## Where things live

- `src/core/` holds all logic that does not need React. Keep it dependency-free, pure and covered by tests in `src/core/core.test.ts`. Use `.ts` extensions in imports inside this folder so Node can run the tests directly.
- `src/components/` holds the React UI. Prefer calling into `src/core` over putting logic in components.
- `server.ts` holds the optional AI endpoints. Every endpoint must keep working without `GEMINI_API_KEY`.

## Adding a practice drill

Add an object to `DRILLS` in `src/core/drills.ts`:

```ts
{
  id: 'R-example',            // skill letter + short name, unique
  skill: 'reading',
  title: 'Short, clear title',
  minutes: 20,
  focus: 'The mistake this drill fixes',
  steps: ['Step one.', 'Step two.', 'Step three.'],
}
```

The planner picks it up automatically.

## Pull requests

- Keep each pull request to one change.
- Run `npm test` and `npm run lint` before opening it.
- Describe what a student would notice before and after the change.
- For band conversions or rules, link the public source you used.

## Reporting problems

Open an issue with what you did, what you expected and what happened. Screenshots help. Do not include personal details or real test scores you would not want public.
