# Changelog

All notable changes are listed here. Versions follow [semantic versioning](https://semver.org/).

## [0.1.0] - 2026-12-26

First open-source release.

### Added
- **IELTS Sprint**: sprint planner with Build, Push and Sharpen phases, longer weekend days and a dress rehearsal at your real test times; daily habits checklist with a streak; review routine and error log whose top 3 weak question types feed the plan; computer-delivered test tips; weekly practice set for the weakest skill.
- Offline **Toolkit**: band calculator with routes to a target overall band, Listening/Reading raw score converter, day-by-day study and mock planner with calendar (.ics) export, mock test log, Writing Task 1/Task 2 and Speaking self-checks.
- **Tips for Bangla speakers**: eleven common mistakes with fixes and short practices.
- Live automatic checks in the Writing Lab (length, paragraphs, repetition, linking words, contractions).
- Static demo mode and a GitHub Pages workflow, so anyone can try the app without installing it.
- Unit tests for all core logic and CI that tests, type-checks and builds every change.
- MIT licence, README, contributing guide, issue and pull request templates.

### Changed
- AI feedback and Firebase cloud backup are now optional and configured through environment variables.
- Every band shown is labelled as an estimate; unsupported "official" claims removed.
- The server limits request size and AI requests per visitor.

### Fixed
- `npm install` failed because of a conflicting esbuild version.
- Rule-based daily schedules could give tasks negative minutes.
