from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .db import Base, engine
from .models import Project, Execution, Event, Replay, Dataset, DatasetCase, EvaluationRun
from .api.routes import core

Base.metadata.create_all(bind=engine)

app = FastAPI(title="NEXUS API", version="0.1.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/v1/health")
def health():
    return {"status": "ok", "database": "connected"}


app.include_router(core.router, prefix="/api/v1")
