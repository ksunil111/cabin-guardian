# Project status

## Implemented

- FastAPI modular-monolith backend with SQLite
- Projects, executions, events, replay records, datasets, and evaluation runs
- Batch execution ingestion and portable execution export
- React/Vite observability interface
- Python SDK context manager
- Recorded and deterministic replay stubs that execute no external operations
- Controlled live replay explicitly rejected
- Automated API tests
- Frontend production build
- Evolved dense engineering overview
- Database-backed global execution search
- Ctrl/Cmd+K workspace command palette
- Execution Evidence Graph API
- Deterministic failure investigation API
- Evidence-driven execution inspector

## In progress

- Authentication and organization authorization
- PostgreSQL migration tooling
- Full evaluation execution linked to real executions
- Provider gateway
- Workflow Studio
- Plugin runtime

## Known limitations

- SQLite is the default and is intended for local development
- No authentication is enabled in the MVP
- Cost estimates are not yet implemented
- Evaluation currently records exact-match structure but not model/provider execution
- The workflow editor is not yet implemented
- Replay does not execute workflow logic and does not claim to reproduce external behavior

## Verification

Backend tests: `python -m pytest -q` — 3 passed.

Frontend build: `npm run build` — passed.

## Next priorities

1. Add API-key authentication and project authorization
2. Add dataset management UI
3. Link evaluation cases to execution outputs
4. Add provider adapters
5. Add migrations and PostgreSQL support
