from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import select, func
from sqlalchemy.orm import Session

from ...db import get_db
from ...models import (
    Project, Execution, Event, Replay, Dataset, DatasetCase, EvaluationRun, new_id
)
from ...schemas import (
    ProjectCreate, ExecutionCreate, ExecutionUpdate, EventCreate, BatchIngestion,
    ReplayCreate, DatasetCreate, DatasetCaseCreate, EvaluationRunCreate
)

router = APIRouter()


@router.get("/projects")
def list_projects(db: Session = Depends(get_db)):
    return db.scalars(select(Project).order_by(Project.created_at.desc())).all()


@router.post("/projects", status_code=201)
def create_project(payload: ProjectCreate, db: Session = Depends(get_db)):
    project = Project(name=payload.name, description=payload.description)
    db.add(project)
    db.commit()
    db.refresh(project)
    return project


@router.get("/projects/{project_id}")
def get_project(project_id: str, db: Session = Depends(get_db)):
    project = db.get(Project, project_id)
    if not project:
        raise HTTPException(404, "Project not found")
    return project


@router.get("/projects/{project_id}/executions")
def list_executions(
    project_id: str,
    status: str | None = None,
    limit: int = Query(100, ge=1, le=500),
    db: Session = Depends(get_db),
):
    project = db.get(Project, project_id)
    if not project:
        raise HTTPException(404, "Project not found")
    statement = select(Execution).where(Execution.project_id == project_id)
    if status:
        statement = statement.where(Execution.status == status)
    statement = statement.order_by(Execution.started_at.desc()).limit(limit)
    return db.scalars(statement).all()


@router.post("/projects/{project_id}/executions", status_code=201)
def create_execution(project_id: str, payload: ExecutionCreate, db: Session = Depends(get_db)):
    if not db.get(Project, project_id):
        raise HTTPException(404, "Project not found")
    execution = Execution(
        project_id=project_id,
        name=payload.name,
        input=payload.input,
        metadata_=payload.metadata,
    )
    db.add(execution)
    db.commit()
    db.refresh(execution)
    return execution


@router.post("/projects/{project_id}/executions/batch", status_code=201)
def ingest_batch(project_id: str, payload: BatchIngestion, db: Session = Depends(get_db)):
    if not db.get(Project, project_id):
        raise HTTPException(404, "Project not found")
    execution = Execution(
        project_id=project_id,
        name=payload.execution.name,
        input=payload.execution.input,
        metadata_=payload.execution.metadata,
    )
    db.add(execution)
    db.flush()
    for item in payload.events:
        event_id = item.id or new_id()
        if db.get(Event, event_id):
            event_id = new_id()
        event = Event(
            id=event_id,
            execution_id=execution.id,
            parent_id=item.parent_id,
            type=item.type,
            name=item.name,
            sequence=item.sequence,
            timestamp=item.timestamp or datetime.now(timezone.utc),
            input=item.input,
            output=item.output,
            metadata_=item.metadata,
            status=item.status,
            duration_ms=item.duration_ms,
        )
        db.add(event)
    db.commit()
    db.refresh(execution)
    return execution


@router.get("/executions/{execution_id}")
def get_execution(execution_id: str, db: Session = Depends(get_db)):
    execution = db.get(Execution, execution_id)
    if not execution:
        raise HTTPException(404, "Execution not found")
    events = db.scalars(
        select(Event).where(Event.execution_id == execution_id).order_by(Event.sequence, Event.timestamp)
    ).all()
    return {
        "execution": execution,
        "events": events,
    }


@router.patch("/executions/{execution_id}")
def update_execution(execution_id: str, payload: ExecutionUpdate, db: Session = Depends(get_db)):
    execution = db.get(Execution, execution_id)
    if not execution:
        raise HTTPException(404, "Execution not found")
    changes = payload.model_dump(exclude_unset=True)
    for key, value in changes.items():
        setattr(execution, key, value)
    if "status" in changes:
        execution.ended_at = datetime.now(timezone.utc)
        if execution.started_at:
            started = execution.started_at
            if started.tzinfo is None:
                started = started.replace(tzinfo=timezone.utc)
            execution.duration_ms = int((execution.ended_at - started).total_seconds() * 1000)
    db.commit()
    db.refresh(execution)
    return execution


@router.post("/executions/{execution_id}/events", status_code=201)
def add_event(execution_id: str, payload: EventCreate, db: Session = Depends(get_db)):
    if not db.get(Execution, execution_id):
        raise HTTPException(404, "Execution not found")
    event = Event(
        id=payload.id or new_id(),
        execution_id=execution_id,
        parent_id=payload.parent_id,
        type=payload.type,
        name=payload.name,
        sequence=payload.sequence,
        timestamp=payload.timestamp or datetime.now(timezone.utc),
        input=payload.input,
        output=payload.output,
        metadata_=payload.metadata,
        status=payload.status,
        duration_ms=payload.duration_ms,
    )
    db.add(event)
    db.commit()
    db.refresh(event)
    return event


@router.get("/projects/{project_id}/stats")
def project_stats(project_id: str, db: Session = Depends(get_db)):
    if not db.get(Project, project_id):
        raise HTTPException(404, "Project not found")
    total = db.scalar(select(func.count()).select_from(Execution).where(Execution.project_id == project_id)) or 0
    succeeded = db.scalar(select(func.count()).select_from(Execution).where(
        Execution.project_id == project_id, Execution.status == "completed"
    )) or 0
    failed = db.scalar(select(func.count()).select_from(Execution).where(
        Execution.project_id == project_id, Execution.status == "failed"
    )) or 0
    average = db.scalar(select(func.avg(Execution.duration_ms)).where(
        Execution.project_id == project_id, Execution.duration_ms.is_not(None)
    ))
    return {
        "total": total,
        "success": succeeded,
        "failure": failed,
        "success_rate": round(succeeded / total, 4) if total else 0,
        "average_latency_ms": round(average or 0, 2),
    }


@router.get("/projects/{project_id}/dashboard")
def project_dashboard(project_id: str, db: Session = Depends(get_db)):
    if not db.get(Project, project_id):
        raise HTTPException(404, "Project not found")
    executions = db.scalars(
        select(Execution).where(Execution.project_id == project_id).order_by(Execution.started_at.asc())
    ).all()
    event_rows = []
    for execution in executions:
        event_rows.extend(db.scalars(
            select(Event).where(Event.execution_id == execution.id)
        ).all())

    statuses = {"completed": 0, "failed": 0, "running": 0}
    daily = {}
    for execution in executions:
        statuses[execution.status] = statuses.get(execution.status, 0) + 1
        day = execution.started_at.date().isoformat()
        bucket = daily.setdefault(day, {"executions": 0, "completed": 0, "failed": 0, "latency": []})
        bucket["executions"] += 1
        if execution.status == "completed":
            bucket["completed"] += 1
        if execution.status == "failed":
            bucket["failed"] += 1
        if execution.duration_ms is not None:
            bucket["latency"].append(execution.duration_ms)

    trend = []
    for day in sorted(daily):
        bucket = daily[day]
        trend.append({
            "date": day,
            "executions": bucket["executions"],
            "completed": bucket["completed"],
            "failed": bucket["failed"],
            "average_latency_ms": round(
                sum(bucket["latency"]) / len(bucket["latency"]), 2
            ) if bucket["latency"] else None,
        })

    recent = sorted(executions, key=lambda item: item.started_at, reverse=True)[:8]
    error_names = {}
    tool_failures = {}
    for execution in executions:
        if execution.error:
            key = str(execution.error.get("type") or execution.error.get("message") or "Unknown error")
            error_names[key] = error_names.get(key, 0) + 1
        for event in db.scalars(select(Event).where(Event.execution_id == execution.id)).all():
            if event.type == "tool_call" and event.status == "failed":
                tool_failures[event.name] = tool_failures.get(event.name, 0) + 1

    total_duration = sum(item.duration_ms or 0 for item in executions)
    durations = [item.duration_ms for item in executions if item.duration_ms is not None]
    return {
        "summary": {
            "total": len(executions),
            "completed": statuses["completed"],
            "failed": statuses["failed"],
            "running": statuses["running"],
            "success_rate": round(statuses["completed"] / len(executions), 4) if executions else 0,
            "average_latency_ms": round(sum(durations) / len(durations), 2) if durations else None,
            "total_duration_ms": total_duration,
            "event_count": len(event_rows),
        },
        "trend": trend[-30:],
        "recent": recent,
        "top_errors": [
            {"name": name, "count": count}
            for name, count in sorted(error_names.items(), key=lambda item: item[1], reverse=True)[:8]
        ],
        "top_tool_failures": [
            {"name": name, "count": count}
            for name, count in sorted(tool_failures.items(), key=lambda item: item[1], reverse=True)[:8]
        ],
    }


@router.get("/search")
def global_search(
    q: str = Query("", min_length=0, max_length=200),
    project_id: str | None = None,
    db: Session = Depends(get_db),
):
    term = q.strip().lower()
    statement = select(Execution)
    if project_id:
        statement = statement.where(Execution.project_id == project_id)
    executions = db.scalars(statement.order_by(Execution.started_at.desc()).limit(500)).all()
    results = []
    for execution in executions:
        event_rows = db.scalars(select(Event).where(Event.execution_id == execution.id)).all()
        haystacks = [
            execution.id,
            execution.name,
            execution.status,
            str(execution.input),
            str(execution.output),
            str(execution.metadata_),
            str(execution.error),
        ]
        haystacks.extend(
            value
            for event in event_rows
            for value in (
                event.id, event.name, event.type, event.status,
                str(event.input), str(event.output), str(event.metadata_),
            )
        )
        if not term or any(term in str(value).lower() for value in haystacks):
            results.append({
                "id": execution.id,
                "name": execution.name,
                "status": execution.status,
                "project_id": execution.project_id,
                "started_at": execution.started_at,
                "event_count": len(event_rows),
                "match": "Execution record",
            })
    return {"query": q, "count": len(results), "results": results[:100]}


@router.get("/executions/{execution_id}/investigation")
def investigate_execution(execution_id: str, db: Session = Depends(get_db)):
    execution = db.get(Execution, execution_id)
    if not execution:
        raise HTTPException(404, "Execution not found")
    events = db.scalars(
        select(Event).where(Event.execution_id == execution_id).order_by(Event.sequence, Event.timestamp)
    ).all()

    failed_events = [event for event in events if event.status == "failed"]
    error_event = failed_events[0] if failed_events else None
    location = None
    if error_event:
        location = {
            "event_id": error_event.id,
            "name": error_event.name,
            "type": error_event.type,
            "sequence": error_event.sequence,
        }

    evidence = [
        {
            "kind": "execution_error",
            "observed": bool(execution.error),
            "value": execution.error,
        },
        {
            "kind": "failed_event",
            "observed": bool(error_event),
            "value": {
                "id": error_event.id,
                "name": error_event.name,
                "type": error_event.type,
            } if error_event else None,
        },
        {
            "kind": "event_sequence",
            "observed": bool(events),
            "value": [
                {"id": event.id, "name": event.name, "status": event.status}
                for event in events
            ],
        },
    ]

    similar = db.scalars(
        select(Execution).where(
            Execution.project_id == execution.project_id,
            Execution.id != execution.id,
        ).order_by(Execution.started_at.desc()).limit(100)
    ).all()
    similar_matches = []
    execution_error = str(execution.error).lower() if execution.error else ""
    for candidate in similar:
        score = 0
        if candidate.status == execution.status:
            score += 1
        if execution_error and candidate.error and execution_error == str(candidate.error).lower():
            score += 3
        if candidate.status == "failed":
            score += 1
        if score:
            similar_matches.append({
                "id": candidate.id,
                "name": candidate.name,
                "status": candidate.status,
                "score": score,
            })
    similar_matches.sort(key=lambda item: item["score"], reverse=True)

    hypotheses = []
    if execution.error:
        hypotheses.append({
            "statement": "The recorded execution error directly caused the failure.",
            "confidence": "confirmed" if execution.status == "failed" else "partial",
            "evidence": [item["kind"] for item in evidence if item["observed"]],
        })
    if error_event:
        hypotheses.append({
            "statement": f"The failure occurred at the '{error_event.name}' {error_event.type}.",
            "confidence": "confirmed",
            "evidence": ["failed_event", "event_sequence"],
        })
    if not hypotheses:
        hypotheses.append({
            "statement": "No direct failure evidence was recorded.",
            "confidence": "unknown",
            "evidence": ["execution_error", "failed_event"],
        })

    return {
        "execution_id": execution.id,
        "generated_from": "Recorded execution evidence",
        "summary": {
            "status": execution.status,
            "name": execution.name,
            "error": execution.error,
            "duration_ms": execution.duration_ms,
        },
        "location": location,
        "evidence": evidence,
        "hypotheses": hypotheses,
        "similar_executions": similar_matches[:10],
        "suggested_actions": [
            "Inspect the failed event and its input/output payload.",
            "Compare this execution with a matching historical execution.",
            "Create a recorded replay before considering live operations.",
            "Resolve the suspected component, then add a real evaluation case.",
        ],
        "verification": {
            "state": "not_started",
            "message": "No fix or evaluation has been recorded for this investigation.",
        },
    }


@router.get("/executions/{execution_id}/graph")
def execution_graph(execution_id: str, db: Session = Depends(get_db)):
    execution = db.get(Execution, execution_id)
    if not execution:
        raise HTTPException(404, "Execution not found")
    events = db.scalars(
        select(Event).where(Event.execution_id == execution_id).order_by(Event.sequence, Event.timestamp)
    ).all()
    nodes = [{
        "id": f"execution:{execution.id}",
        "kind": "execution",
        "label": execution.name,
        "status": execution.status,
        "duration_ms": execution.duration_ms,
    }]
    edges = []
    sequence_map = {}
    for event in events:
        node_id = f"event:{event.id}"
        nodes.append({
            "id": node_id,
            "kind": event.type,
            "label": event.name,
            "status": event.status,
            "duration_ms": event.duration_ms,
            "sequence": event.sequence,
            "input": event.input,
            "output": event.output,
            "metadata": event.metadata_,
        })
        sequence_map[event.sequence] = node_id
        if event.parent_id:
            parent_id = f"event:{event.parent_id}"
            if any(node["id"] == parent_id for node in nodes):
                edges.append({"source": parent_id, "target": node_id, "kind": "parent"})
    ordered = sorted(events, key=lambda item: (item.sequence, item.timestamp))
    for previous, current in zip(ordered, ordered[1:]):
        if not current.parent_id:
            edges.append({
                "source": f"event:{previous.id}",
                "target": f"event:{current.id}",
                "kind": "sequence",
            })
    if ordered:
        edges.append({
            "source": f"execution:{execution.id}",
            "target": f"event:{ordered[0].id}",
            "kind": "contains",
        })
    return {"execution_id": execution.id, "nodes": nodes, "edges": edges}


@router.post("/executions/{execution_id}/replays", status_code=201)
def create_replay(execution_id: str, payload: ReplayCreate, db: Session = Depends(get_db)):
    original = db.get(Execution, execution_id)
    if not original:
        raise HTTPException(404, "Execution not found")
    mode = payload.mode
    if mode not in {"recorded", "deterministic", "controlled", "comparative"}:
        raise HTTPException(400, "Unsupported replay mode")
    if mode == "controlled":
        raise HTTPException(400, "Controlled live replay is disabled in this version")

    original_events = db.scalars(
        select(Event).where(Event.execution_id == execution_id).order_by(Event.sequence)
    ).all()
    comparison = {
        "original_output": original.output,
        "replayed_output": original.output if mode in {"recorded", "deterministic"} else None,
        "external_operations": 0,
        "output_difference": False,
        "event_count_original": len(original_events),
        "event_count_replayed": len(original_events),
        "missing_events": [],
        "added_events": [],
    }
    replay = Replay(
        execution_id=execution_id,
        mode=mode,
        policy=payload.policy,
        comparison=comparison,
    )
    db.add(replay)
    db.commit()
    db.refresh(replay)
    return replay


@router.get("/executions/{execution_id}/replays")
def list_replays(execution_id: str, db: Session = Depends(get_db)):
    return db.scalars(select(Replay).where(Replay.execution_id == execution_id).order_by(Replay.created_at.desc())).all()


@router.post("/projects/{project_id}/datasets", status_code=201)
def create_dataset(project_id: str, payload: DatasetCreate, db: Session = Depends(get_db)):
    if not db.get(Project, project_id):
        raise HTTPException(404, "Project not found")
    dataset = Dataset(project_id=project_id, name=payload.name, description=payload.description)
    db.add(dataset)
    db.commit()
    db.refresh(dataset)
    return dataset


@router.post("/datasets/{dataset_id}/cases", status_code=201)
def add_dataset_case(dataset_id: str, payload: DatasetCaseCreate, db: Session = Depends(get_db)):
    if not db.get(Dataset, dataset_id):
        raise HTTPException(404, "Dataset not found")
    case = DatasetCase(
        dataset_id=dataset_id,
        input=payload.input,
        reference_output=payload.reference_output,
        tags=payload.tags,
        metadata_=payload.metadata,
    )
    db.add(case)
    db.commit()
    db.refresh(case)
    return case


@router.get("/datasets/{dataset_id}/cases")
def list_dataset_cases(dataset_id: str, db: Session = Depends(get_db)):
    return db.scalars(select(DatasetCase).where(DatasetCase.dataset_id == dataset_id)).all()


@router.post("/projects/{project_id}/evaluations", status_code=201)
def run_evaluation(project_id: str, payload: EvaluationRunCreate, dataset_id: str = Query(...), db: Session = Depends(get_db)):
    if not db.get(Project, project_id):
        raise HTTPException(404, "Project not found")
    dataset = db.get(Dataset, dataset_id)
    if not dataset or dataset.project_id != project_id:
        raise HTTPException(404, "Dataset not found")
    cases = db.scalars(select(DatasetCase).where(DatasetCase.dataset_id == dataset_id)).all()
    results = []
    exact_matches = 0
    for case in cases:
        reference = case.reference_output
        actual = None
        passed = reference is not None and actual == reference
        if passed:
            exact_matches += 1
        results.append({
            "case_id": case.id,
            "passed": passed,
            "actual": actual,
            "reference": reference,
            "reason": "No execution output was provided" if reference is not None else "No reference output",
        })
    metrics = {
        "case_count": len(cases),
        "pass_count": exact_matches,
        "exact_match_rate": round(exact_matches / len(cases), 4) if cases else 0,
        "method": "exact_match",
    }
    run = EvaluationRun(
        project_id=project_id,
        dataset_id=dataset_id,
        name=payload.name,
        metrics=metrics,
        results={"cases": results},
    )
    db.add(run)
    db.commit()
    db.refresh(run)
    return run


@router.get("/executions/{execution_id}/export")
def export_execution(execution_id: str, db: Session = Depends(get_db)):
    execution = db.get(Execution, execution_id)
    if not execution:
        raise HTTPException(404, "Execution not found")
    events = db.scalars(
        select(Event).where(Event.execution_id == execution_id).order_by(Event.sequence, Event.timestamp)
    ).all()
    return {
        "schema": "nexus.execution/v1",
        "exported_at": datetime.now(timezone.utc),
        "execution": execution,
        "events": events,
    }
