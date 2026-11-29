# NEXUS

**Understand every action. Reproduce every result. Improve every workflow.**

NEXUS is a local-first, open-source intelligence infrastructure project for observing, investigating, replaying, and evaluating AI-powered software workflows. It provides a FastAPI backend, an evolved React observatory, a Python SDK, persistent execution records, deterministic replay guards, execution graph data, global search, and a deterministic failure investigator.

> NEXUS is a developing open-source MVP, not a production-ready managed service. Authentication, migrations, provider integrations, workflow execution, cost pricing, and plugin isolation are explicitly tracked in the project roadmap.

The source is maintained publicly at
[github.com/ksunil111/nexus-ai-infrastructure](https://github.com/ksunil111/nexus-ai-infrastructure).

## Why NEXUS

AI applications distribute behavior across models, tools, APIs, agents, databases, and external services. A developer should not have to reconstruct an execution from unrelated logs.

NEXUS records observable execution evidence and connects:

- Project and execution identity.
- Ordered trace events.
- Parent and child relationships.
- Tool invocations and responses.
- Execution status and timing.
- Error evidence.
- Replay boundaries.
- Dataset and evaluation records.
- Portable execution exports.

NEXUS never presents provider-private reasoning or unsupported telemetry as a recorded fact.

## What works today

- Real project, execution, event, replay, dataset, and evaluation persistence.
- Batch execution ingestion from the API or Python SDK.
- Dense execution observatory with real metrics and status distributions.
- Execution timeline, event inspector, and evidence graph.
- Database-backed global search.
- Ctrl/Cmd+K workspace command palette.
- Deterministic execution investigation from recorded evidence.
- Recorded and deterministic replay guards that perform no external operations.
- Controlled live replay rejection until explicit operation approval exists.
- SQLite local development and Docker Compose setup.
- Pytest API coverage and a Vite production build.

## Interface

The primary interface is a dark, dense engineering environment inspired by modern developer tools rather than a generic AI dashboard.

![NEXUS dashboard](docs/screenshots/dashboard.png)

The screenshot shows the real local application. It does not contain fabricated dashboard activity.

## Architecture

```text
Python application / SDK
          |
          v
FastAPI v1 API --> SQLAlchemy --> SQLite (local) / PostgreSQL roadmap
          |
          v
React/Vite observatory
```

- `backend/app/main.py` - application setup and route registration.
- `backend/app/models.py` - execution, event, replay, dataset, and evaluation persistence.
- `backend/app/api/routes/core.py` - versioned API and deterministic analysis.
- `frontend/src/main.jsx` - workspace, search, inspector, graph, and dashboard.
- `frontend/src/styles.css` - NEXUS design system.
- `sdk/nexus/` - typed Python SDK.
- `examples/instrumented_app.py` - SDK example application.

See [ARCHITECTURE.md](ARCHITECTURE.md), [API.md](API.md), and [NEXUS_EVOLUTION_AUDIT.md](NEXUS_EVOLUTION_AUDIT.md).

For the complete five-level engineering evolution specification, including architecture, data, replay, evaluation, intelligence, security, testing, and research frontier, see [NEXUS_MASTER_BLUEPRINT.md](NEXUS_MASTER_BLUEPRINT.md).

## Quick start

### Backend

Windows PowerShell:

```powershell
cd backend
python -m venv .venv
.\\.venv\\Scripts\\Activate.ps1
python -m pip install -r requirements.txt
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Linux/macOS:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

API documentation is available at `http://127.0.0.1:8000/docs`.

### Frontend

```bash
cd frontend
npm install
npm run dev -- --host 127.0.0.1
```

Open `http://127.0.0.1:5173`.

### Docker Compose

```bash
docker compose up --build
```

## Python SDK

Install the SDK from the repository:

```bash
python -m pip install -e sdk
```

Instrument an application:

```python
from nexus import Nexus

with Nexus(endpoint="http://localhost:8000") as nexus:
    project = nexus.create_project("Customer Support Agent")

    with nexus.trace(
        project["id"],
        "customer-support-agent",
        input={"message": "Where is my order?"},
    ) as trace:
        trace.event(
            "user_input",
            input={"message": "Where is my order?"},
        )
        trace.tool_call(
            "search_database",
            input={"query": "customer history"},
            output={"orders": 1},
            duration_ms=42,
        )
        trace.event(
            "response_generated",
            output={"status": "completed"},
        )
```

The SDK:

- Uses real HTTP ingestion.
- Captures exceptions.
- Supports nested event metadata.
- Finishes executions on successful and failed context exits.
- Has no dependency on a hosted NEXUS account.

## API overview

```text
GET  /api/v1/health
GET  /api/v1/projects
POST /api/v1/projects
GET  /api/v1/projects/{project_id}/dashboard
GET  /api/v1/projects/{project_id}/executions
POST /api/v1/projects/{project_id}/executions
POST /api/v1/projects/{project_id}/executions/batch
GET  /api/v1/executions/{execution_id}
PATCH /api/v1/executions/{execution_id}
POST /api/v1/executions/{execution_id}/events
GET  /api/v1/executions/{execution_id}/graph
GET  /api/v1/executions/{execution_id}/investigation
GET  /api/v1/executions/{execution_id}/export
GET  /api/v1/search
```

See [API.md](API.md) for request and response behavior.

## Testing

Backend:

```bash
cd backend
python -m pytest -q
```

Frontend:

```bash
cd frontend
npm run build
```

The standard suite mocks no external provider because provider calls are not part of the MVP test suite.

## Security

NEXUS is currently intended for local development and has no authentication boundary. Do not expose it directly to untrusted networks.

See [SECURITY.md](SECURITY.md). Report vulnerabilities through GitHub private security advisories or the repository security contact once enabled.

## Roadmap

Current priorities:

1. Authentication, API-key hashing, and project authorization.
2. Database migrations and PostgreSQL support.
3. Linked evaluation execution and real metrics.
4. Provider, usage, and historical pricing adapters.
5. Workflow execution and versioning.
6. Plugin manifests and permission boundaries.
7. Public data import/export compatibility.

See [ROADMAP.md](ROADMAP.md).

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md), and [NEXUS_EVOLUTION_AUDIT.md](NEXUS_EVOLUTION_AUDIT.md).

Contributions should include tests, preserve working behavior, document public interfaces, and avoid fake telemetry or fabricated adoption claims.

## License

NEXUS is licensed under the [MIT License](LICENSE).
