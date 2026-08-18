# Project Instructions

These instructions apply to this entire repository.

## General behavior

- Work from the root of the current project whenever possible.
- Inspect the existing project before making changes.
- Respect the existing architecture and conventions.
- Never delete user code or files unless explicitly requested.
- Never expose, print, commit, or push secrets.

## Sensitive files

Files containing credentials or sensitive configuration must never be committed.

Examples include:

- `.env`
- `.env.local`
- `.env.development`
- `.env.production`
- `.env.test`
- private keys
- API keys
- access tokens
- service account credentials
- database passwords
- certificates containing private keys

Before committing, always inspect the Git status and make sure sensitive files are not staged.

If an untracked sensitive file exists and is not ignored, add the appropriate rule to `.gitignore` without overwriting the existing `.gitignore`.

If a sensitive file is already tracked by Git, DO NOT push it automatically. Explain the problem to the user before continuing.

## Git workflow

When the user sends exactly:

`push`

or explicitly invokes:

`$push`

use the repository `push` skill located at:

`.agents/skills/push/SKILL.md`

The push workflow should inspect the repository, safely prepare the changes, create a meaningful commit if necessary, and push the current branch.

Do not run `git init` when the project is already a Git repository.

If Git is not initialized, initialize it.

Never invent a GitHub remote URL.

If the repository does not have an `origin` remote:

1. Ask the user for the GitHub repository remote URL.
2. Wait for the user to provide it.
3. Add it as `origin`.
4. Continue the push workflow from where it stopped.

A valid GitHub remote may look like:

`https://github.com/username/repository.git`

or:

`git@github.com:username/repository.git`

If `origin` already exists, use it and do not ask the user for the remote again.

Never perform a force push unless the user explicitly requests it.

Never use:

`git push --force`

or:

`git push -f`

without explicit user authorization.

## Commit messages

Generate commit messages automatically by analyzing the actual changes.

Prefer concise conventional commit messages when appropriate:

- `feat:` for features
- `fix:` for bug fixes
- `refactor:` for refactoring
- `docs:` for documentation
- `style:` for styling-only changes
- `test:` for tests
- `chore:` for maintenance
- `perf:` for performance improvements

Do not ask the user for a commit message unless the changes cannot reasonably be summarized.

Examples:

`feat: add user authentication`

`fix: resolve mobile navigation issue`

`refactor: simplify notification service`

`style: improve responsive navbar`

## Git safety

Before committing:

- inspect `git status`
- inspect relevant changes
- verify sensitive files
- verify the current branch
- verify the remote

Do not create empty commits.

If there are no new changes but local commits have not yet been pushed, push those commits.

If Git rejects the push because the remote contains conflicting history, do not force push automatically.

Explain the conflict to the user and wait for instructions.