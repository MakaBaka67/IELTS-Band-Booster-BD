# Maintainer checklist

Small habits that keep the project alive and trusted.

## Every few days
- Reply to new issues and pull requests within two days, even if only to say "thanks, I'll look at this at the weekend".
- Thank every contributor by name when you merge.
- Label new issues: `bug`, `content`, `good first issue`, `help wanted`.

## Before merging a pull request
- CI is green (tests, type-check, build).
- No copied test material, no personal data, no keys.
- Content is original and in plain English.

## Releasing (every few weeks, or after a useful change)
1. Move the notes under a new version heading in `CHANGELOG.md`.
2. Update `version` in `package.json`.
3. Commit, then create a tag such as `v0.2.0` and a GitHub release with the changelog notes.
4. Share one short post about what changed, with the demo link.

## Keep a few good first issues open
New contributors need a clear, small first task. When one is taken, add another from the ideas in `docs/good-first-issues.md`.
