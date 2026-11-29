from datetime import datetime
from pydantic import BaseModel, Field


class ProjectCreate(BaseModel):
    name: str = Field(min_length=1, max_length=200)
    description: str = ""


class ProjectOut(BaseModel):
    id: str
    name: str
    description: str
    created_at: datetime
    model_config = {"from_attributes": True}


class EventCreate(BaseModel):
    id: str | None = None
    parent_id: str | None = None
    type: str = "event"
    name: str
    sequence: int = 0
    timestamp: datetime | None = None
    input: dict = Field(default_factory=dict)
    output: dict = Field(default_factory=dict)
    metadata: dict = Field(default_factory=dict)
    status: str = "completed"
    duration_ms: int | None = None


class ExecutionCreate(BaseModel):
    name: str = Field(min_length=1, max_length=200)
    input: dict = Field(default_factory=dict)
    metadata: dict = Field(default_factory=dict)


class ExecutionUpdate(BaseModel):
    status: str | None = None
    output: dict | None = None
    error: dict | None = None


class ExecutionOut(BaseModel):
    id: str
    project_id: str
    name: str
    status: str
    input: dict
    output: dict
    metadata_: dict
    error: dict | None
    started_at: datetime
    ended_at: datetime | None
    duration_ms: int | None
    model_config = {"from_attributes": True}


class BatchIngestion(BaseModel):
    execution: ExecutionCreate
    events: list[EventCreate] = Field(default_factory=list)


class ReplayCreate(BaseModel):
    mode: str = "recorded"
    policy: dict = Field(default_factory=dict)


class DatasetCreate(BaseModel):
    name: str = Field(min_length=1, max_length=200)
    description: str = ""


class DatasetCaseCreate(BaseModel):
    input: dict = Field(default_factory=dict)
    reference_output: dict | None = None
    tags: list[str] = Field(default_factory=list)
    metadata: dict = Field(default_factory=dict)


class EvaluationRunCreate(BaseModel):
    name: str = Field(min_length=1, max_length=200)
