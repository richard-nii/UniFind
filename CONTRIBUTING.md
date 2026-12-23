# Contributing to UniFind

These rules keep our Git history clean. The handbook uses Git history and issue assignments as evidence for peer evaluation, so follow them every time.

## 1. Branches

- `main` is protected. **Never push to it directly.**
- Create a branch from the latest `main` for every piece of work:

| Type | Pattern | Example |
|---|---|---|
| Feature or user story | `feature/US-<id>-short-name` | `feature/US-08-qr-finder-page` |
| Bug fix | `fix/<short-name>` | `fix/claim-form-validation` |
| Documentation | `docs/<short-name>` | `docs/m2-adrs` |
| Chores (tooling, config) | `chore/<short-name>` | `chore/add-linter` |

```bash
git checkout main
git pull
git checkout -b feature/US-08-qr-finder-page
```

## 2. Commits

Write short messages in the imperative, starting with a type:

```
feat: add privacy-safe QR finder page (US-08)
fix: reject claim without proof text
docs: add ADR-001 tech stack
test: add BDD scenario for disabled QR
```

## 3. Pull requests

1. Push your branch and open a pull request into `main`.
2. Fill in the pull-request template and link the issue or user story.
3. Request **at least one reviewer**. Richie reviews anything touching security or the pipeline; Nesta reviews architecture changes.
4. Fix review comments in the same branch.
5. Once approved and checks pass, **squash and merge**, then delete the branch.

## 4. Issues and the backlog

- Every user story in [`docs/requirements.md`](docs/requirements.md) becomes a GitHub issue titled `US-XX – Short title`.
- Assign yourself before you start, so the board shows who is doing what.
- Label with the MoSCoW priority: `must`, `should`, `could`.

## 5. Data and secrets

- Use mock or test data only. **No real student data** (handbook rule, and Ghana's Data Protection Act 843).
- Never commit passwords, API keys or `.env` files. Use `.env.example` with dummy values instead.

## 6. AI use

AI tools are allowed with disclosure. Add a line for your work to [`docs/ai-use.md`](docs/ai-use.md) for every milestone, and make sure you can explain everything you commit.
