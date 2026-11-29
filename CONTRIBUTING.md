# Contributing

NEXUS welcomes contributions that improve real functionality, documentation, testing,
security, accessibility, or developer experience. Contributions should solve an
identified problem and include verification that does not depend on invented data,
artificial GitHub activity, or live paid provider calls.

## Setup

Create the backend virtual environment and install `backend/requirements.txt`. Install frontend dependencies with npm.

## Checks

- Backend: `cd backend && python -m pytest -q`
- Frontend: `cd frontend && npm run build`
- SDK: install with `python -m pip install -e sdk`

## Pull requests

Keep changes focused, add tests for behavior changes, document public interfaces, and do not submit generated data or fabricated benchmark results.

## Making your first contribution

1. Fork `ksunil111/nexus-ai-infrastructure` on GitHub.
2. Clone your fork and create a descriptive branch.
3. Make one focused change.
4. Run the relevant backend tests or frontend build.
5. Update documentation when behavior or public interfaces change.
6. Push the branch and open a pull request against `master`.

Before a pull request is opened, verify locally:

- `cd backend && python -m pytest -q`
- `cd frontend && npm run build`
- `git diff --check`

For a documentation-only change, run a link or Markdown check when one is available.
Do not open a pull request that claims to fix provider support, replay safety,
security, or production readiness without tests and a documented verification result.

## Commit identity

Use the verified GitHub noreply address associated with the account making the
contribution. This connects the commit author to the GitHub profile and allows the
repository's contribution graph to reflect genuine work.
