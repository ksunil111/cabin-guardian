# Architecture

NEXUS starts as a modular monolith. The backend owns persistence and API boundaries; logical modules remain separated in routes and models.

## Runtime

- `frontend/`: React/Vite observability interface
- `backend/`: FastAPI API and SQLite database
- `sdk/`: Python instrumentation SDK
- `docs/`: architecture and product documentation

## Execution data model

Project -> Execution -> Event

Executions store lifecycle, input, output, error, timing, and metadata. Events store parent relationships, sequence order, timestamps, event type, input, output, status, and timing.

## Replay boundary

Recorded and deterministic replay modes return stored behavior and perform no external operations. Controlled live replay is rejected until an operation allowlist and explicit approval model exist.
