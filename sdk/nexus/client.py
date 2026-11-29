from __future__ import annotations
import time
import uuid
from contextlib import contextmanager
from typing import Any, Iterator
import httpx


class NexusTrace:
    def __init__(self, client: "Nexus", execution_id: str):
        self.client = client
        self.execution_id = execution_id
        self._sequence = 0

    def event(
        self,
        name: str,
        input: dict[str, Any] | None = None,
        output: dict[str, Any] | None = None,
        *,
        type: str = "event",
        metadata: dict[str, Any] | None = None,
        duration_ms: int | None = None,
        parent_id: str | None = None,
        status: str = "completed",
    ) -> dict:
        self._sequence += 1
        payload = {
            "id": str(uuid.uuid4()),
            "parent_id": parent_id,
            "type": type,
            "name": name,
            "sequence": self._sequence,
            "input": input or {},
            "output": output or {},
            "metadata": metadata or {},
            "status": status,
            "duration_ms": duration_ms,
        }
        return self.client._request(
            "POST", f"/executions/{self.execution_id}/events", json=payload
        )

    def tool_call(
        self,
        name: str,
        input: dict[str, Any] | None = None,
        output: dict[str, Any] | None = None,
        *,
        duration_ms: int | None = None,
        status: str = "completed",
        metadata: dict[str, Any] | None = None,
    ) -> dict:
        return self.event(
            name=name,
            input=input,
            output=output,
            type="tool_call",
            duration_ms=duration_ms,
            status=status,
            metadata=metadata,
        )

    def finish(self, status: str = "completed", output: dict[str, Any] | None = None, error: dict[str, Any] | None = None) -> dict:
        return self.client._request(
            "PATCH",
            f"/executions/{self.execution_id}",
            json={"status": status, "output": output or {}, "error": error},
        )


class Nexus:
    def __init__(
        self,
        endpoint: str = "http://localhost:8000",
        api_key: str | None = None,
        timeout: float = 10.0,
    ):
        self.endpoint = endpoint.rstrip("/")
        self.api_key = api_key
        self.timeout = timeout
        headers = {"Content-Type": "application/json"}
        if api_key:
            headers["X-API-Key"] = api_key
        self._http = httpx.Client(base_url=f"{self.endpoint}/api/v1", headers=headers, timeout=timeout)

    def close(self) -> None:
        self._http.close()

    def __enter__(self) -> "Nexus":
        return self

    def __exit__(self, *args: object) -> None:
        self.close()

    def _request(self, method: str, path: str, **kwargs: Any) -> dict:
        response = self._http.request(method, path, **kwargs)
        response.raise_for_status()
        return response.json()

    def create_project(self, name: str, description: str = "") -> dict:
        return self._request("POST", "/projects", json={"name": name, "description": description})

    def create_execution(self, project_id: str, name: str, input: dict[str, Any] | None = None, metadata: dict[str, Any] | None = None) -> dict:
        return self._request(
            "POST",
            f"/projects/{project_id}/executions",
            json={"name": name, "input": input or {}, "metadata": metadata or {}},
        )

    def ingest_batch(self, project_id: str, execution_name: str, events: list[dict[str, Any]], input: dict[str, Any] | None = None) -> dict:
        return self._request(
            "POST",
            f"/projects/{project_id}/executions/batch",
            json={"execution": {"name": execution_name, "input": input or {}, "metadata": {}}, "events": events},
        )

    @contextmanager
    def trace(
        self,
        project_id: str,
        name: str,
        input: dict[str, Any] | None = None,
        metadata: dict[str, Any] | None = None,
    ) -> Iterator[NexusTrace]:
        started = time.perf_counter()
        execution = self.create_execution(project_id, name, input, metadata)
        trace = NexusTrace(self, execution["id"])
        try:
            yield trace
            elapsed_ms = int((time.perf_counter() - started) * 1000)
            trace.finish(output={"duration_ms": elapsed_ms})
        except Exception as exc:
            trace.event(
                "exception",
                output={"type": type(exc).__name__, "message": str(exc)},
                type="error",
                status="failed",
            )
            trace.finish(status="failed", error={"type": type(exc).__name__, "message": str(exc)})
            raise
