# NEXUS API

The API is served at `/api/v1` and is documented interactively at `/docs` when the backend is running.

## Health

`GET /api/v1/health`

Returns backend availability and database status.

## Projects

- `GET /api/v1/projects`
- `POST /api/v1/projects`
- `GET /api/v1/projects/{project_id}`
- `GET /api/v1/projects/{project_id}/dashboard`
- `GET /api/v1/projects/{project_id}/executions`
- `POST /api/v1/projects/{project_id}/executions`
- `POST /api/v1/projects/{project_id}/executions/batch`

Batch ingestion example:

```json
{
  "execution": {
    "name": "customer-support-agent",
    "input": {"message": "Hello"},
    "metadata": {"sdk": "python"}
  },
  "events": [
    {
      "id": "event-1",
      "name": "user_input",
      "type": "event",
      "sequence": 1,
      "input": {"message": "Hello"}
    },
    {
      "id": "event-2",
      "name": "search_database",
      "type": "tool_call",
      "sequence": 2,
      "parent_id": "event-1",
      "output": {"orders": 1},
      "duration_ms": 42
    }
  ]
}
```

## Executions

- `GET /api/v1/executions/{execution_id}`
- `PATCH /api/v1/executions/{execution_id}`
- `POST /api/v1/executions/{execution_id}/events`
- `GET /api/v1/executions/{execution_id}/graph`
- `GET /api/v1/executions/{execution_id}/investigation`
- `GET /api/v1/executions/{execution_id}/export`

## Replay

- `POST /api/v1/executions/{execution_id}/replays`
- `GET /api/v1/executions/{execution_id}/replays`

Recorded and deterministic replay modes do not execute external operations. Controlled live replay is rejected in the current implementation.

## Search

`GET /api/v1/search?q=term&project_id=optional-project-id`

Searches persisted execution and event fields. Results are limited to 100 execution records.

## Error format

FastAPI validation and application errors use JSON detail responses. HTTP status codes indicate resource, validation, and unsupported-operation failures.
