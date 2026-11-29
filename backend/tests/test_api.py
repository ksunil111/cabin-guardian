import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.main import app
from app.db import Base, get_db


@pytest.fixture()
def client(tmp_path):
    engine = create_engine(
        f"sqlite:///{tmp_path / 'test.db'}",
        connect_args={"check_same_thread": False},
    )
    TestingSession = sessionmaker(bind=engine, autoflush=False, autocommit=False)
    Base.metadata.create_all(bind=engine)

    def override_db():
        db = TestingSession()
        try:
            yield db
        finally:
            db.close()

    app.dependency_overrides[get_db] = override_db
    with TestClient(app) as test_client:
        yield test_client
    app.dependency_overrides.clear()


def test_health(client):
    assert client.get("/api/v1/health").json()["status"] == "ok"


def test_execution_ingestion_and_replay(client):
    project = client.post("/api/v1/projects", json={"name": "Test"}).json()
    payload = {
        "execution": {"name": "agent-run", "input": {"query": "hello"}, "metadata": {"sdk": "test"}},
        "events": [
            {"id": "event-1", "name": "input_received", "type": "event", "sequence": 1, "input": {"query": "hello"}},
            {"id": "event-2", "name": "search", "type": "tool_call", "sequence": 2, "output": {"hits": 2}},
        ],
    }
    execution = client.post(f"/api/v1/projects/{project['id']}/executions/batch", json=payload).json()
    detail = client.get(f"/api/v1/executions/{execution['id']}").json()
    assert len(detail["events"]) == 2
    assert detail["events"][0]["name"] == "input_received"

    replay = client.post(
        f"/api/v1/executions/{execution['id']}/replays",
        json={"mode": "recorded", "policy": {"external_operations": "blocked"}},
    )
    assert replay.status_code == 201
    assert replay.json()["comparison"]["external_operations"] == 0


def test_duplicate_batch_event_ids_are_safe(client):
    project = client.post("/api/v1/projects", json={"name": "Test"}).json()
    payload = {
        "execution": {"name": "run", "input": {}, "metadata": {}},
        "events": [{"id": "same-id", "name": "one", "sequence": 1}],
    }
    first = client.post(f"/api/v1/projects/{project['id']}/executions/batch", json=payload)
    second = client.post(f"/api/v1/projects/{project['id']}/executions/batch", json=payload)
    assert first.status_code == 201
    assert second.status_code == 201


def test_dashboard_search_graph_and_investigation(client):
    project = client.post("/api/v1/projects", json={"name": "Evolution"}).json()
    execution = client.post(
        f"/api/v1/projects/{project['id']}/executions/batch",
        json={
            "execution": {"name": "failed-agent", "input": {"task": "search"}},
            "events": [
                {"id": "root", "name": "agent_started", "type": "agent", "sequence": 1},
                {
                    "id": "tool-failed",
                    "name": "document_search",
                    "type": "tool_call",
                    "sequence": 2,
                    "status": "failed",
                    "parent_id": "root",
                },
            ],
        },
    ).json()
    failed = client.patch(
        f"/api/v1/executions/{execution['id']}",
        json={"status": "failed", "error": {"type": "ToolError", "message": "search unavailable"}},
    )
    assert failed.status_code == 200

    dashboard = client.get(f"/api/v1/projects/{project['id']}/dashboard")
    assert dashboard.status_code == 200
    assert dashboard.json()["summary"]["failed"] == 1
    assert dashboard.json()["summary"]["event_count"] == 2

    search = client.get("/api/v1/search", params={"q": "document_search"})
    assert search.status_code == 200
    assert search.json()["count"] == 1

    graph = client.get(f"/api/v1/executions/{execution['id']}/graph")
    assert graph.status_code == 200
    assert len(graph.json()["nodes"]) == 3
    assert len(graph.json()["edges"]) >= 2

    investigation = client.get(f"/api/v1/executions/{execution['id']}/investigation")
    assert investigation.status_code == 200
    report = investigation.json()
    assert report["location"]["name"] == "document_search"
    assert report["evidence"]
    assert report["hypotheses"]
