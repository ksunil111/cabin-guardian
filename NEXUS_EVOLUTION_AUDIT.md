# NEXUS Evolution Audit

## Existing architecture

- FastAPI modular monolith
- SQLite local persistence
- React/Vite observatory
- Python SDK
- Execution, event, replay, dataset, and evaluation models
- Docker Compose and CI

## Feature status

| Area | Status | Evidence |
| --- | --- | --- |
| Projects | PARTIAL | Real create/list persistence; organization authorization absent |
| Execution ingestion | VERIFIED | Batch and live event API plus SDK smoke test |
| Observatory | PARTIAL | Real table and inspector; additional modules remain foundations |
| Execution graph | VERIFIED | Real nodes and sequence/parent edges generated from persisted events |
| Failure investigation | VERIFIED | Deterministic report generated from execution and event evidence |
| ReplayLab | PARTIAL | Recorded/deterministic replay and controlled-live rejection; no workflow engine |
| Evaluation Lab | PARTIAL | Dataset and run persistence; exact-match execution is not linked to actual outputs |
| Cost Intelligence | MISSING | No usage or pricing persistence |
| Authentication | MISSING | MVP is local-only and not network-authenticated |
| Provider gateway | MISSING | No provider adapters |
| Workflow Studio | MISSING | No execution engine |
| Global search | VERIFIED | Database-backed execution/event metadata search |
| Command palette | VERIFIED | Keyboard-accessible view navigation and execution search |

## Highest-priority weaknesses

1. Add authentication and project-level authorization before exposing network access.
2. Add migrations and PostgreSQL support while preserving SQLite local development.
3. Connect evaluation runs to real execution outputs.
4. Implement cost usage and historical pricing records.
5. Complete the workflow and replay engines with explicit operation policies.

## Security findings

- The local MVP has no authentication and must not be exposed as a public service.
- Controlled live replay is rejected.
- Replay, workflow, and plugin execution boundaries remain incomplete.
- Execution input/output retention has no configurable redaction policy.
