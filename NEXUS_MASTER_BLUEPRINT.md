# NEXUS — Master Engineering Blueprint

**Document status:** Specification only. It does not claim that unimplemented capabilities exist.

**Project version at specification time:** Public MVP at `0.1.0`

**Repository:** <https://github.com/ksunil111/nexus-ai-infrastructure>

**Product mandate:** Build a local-first, evidence-first, replay-safe, framework-independent infrastructure platform for understanding, reproducing, evaluating, optimizing, and governing AI-powered software executions.

**Core promise:** A developer can answer, with provenance and confidence, what an execution did, why it failed, whether the behavior can be reproduced safely, what changed, whether a candidate fix improves measured outcomes, and what action should follow.

---

## 0. How to use this document

This document is a continuity-preserving master specification for the evolution of the existing NEXUS repository. It is intentionally more rigorous than a feature roadmap. It defines product meaning, system boundaries, interfaces, data models, state machines, security limits, acceptance criteria, migration strategy, and research priorities.

Sections marked **Existing** describe capabilities that can be verified in the public MVP.

Sections marked **Required evolution** describe work needed to improve or complete an existing capability.

Sections marked **New system** describe a capability that does not yet exist.

Sections marked **Experimental** or **Research frontier** are not commitments and must not be represented as operational features.

### 0.1 Explicit project context

NEXUS is not being specified as a chat application, generic analytics dashboard, SaaS wrapper, or collection of provider integrations. It is an engineering evidence system:

```text
instrumented application
        |
        v
SDK / integration adapter
        |
        v
versioned ingestion contract
        |
        v
event and execution evidence store
        |
        +--> observability
        +--> investigation
        +--> replay
        +--> evaluation
        +--> cost attribution
        +--> optimization
        +--> workflow orchestration
        +--> governance and audit
        |
        v
portable, attributable engineering memory
```

### 0.2 Verified starting point

The existing public MVP contains:

- A FastAPI backend.
- SQLAlchemy models for projects, executions, events, replay records, datasets, dataset cases, and evaluation runs.
- SQLite for local development.
- Batch execution ingestion and execution detail endpoints.
- A Python SDK context manager.
- A React/Vite observatory.
- Execution dashboard metrics derived from real persisted rows.
- Global database-backed search.
- Execution graph API.
- Deterministic failure-investigation API.
- Recorded and deterministic replay guards.
- Rejection of controlled live replay.
- A real dashboard screenshot.
- Docker Compose, pytest, Vite build, and GitHub Actions.
- Public architecture, security, status, roadmap, API, and community files.

The current MVP does not provide authentication or authorization, Alembic/PostgreSQL migrations, provider adapters, historical pricing, real evaluation execution linked to workflow outputs, a workflow engine, plugin isolation, or production-scale ingestion.

### 0.3 Fundamental non-negotiable principles

1. **Evidence before interpretation.** Derived conclusions must preserve links to source records.
2. **Facts before hypotheses.** Every diagnosis must distinguish observation, inference, estimate, reconstruction, and unknown.
3. **Replay before repetition.** An external operation is not replayed unless the execution policy explicitly permits it.
4. **Original records are immutable.** Derived replay and evaluation records never silently overwrite source evidence.
5. **No provider mystique.** Provider-private reasoning is never fabricated or claimed.
6. **No demo data as reality.** Demonstration records are explicit fixtures and excluded from production metrics.
7. **Local-first by design.** Core behavior works without a hosted account or paid provider.
8. **Portable evidence.** Users can export and validate execution evidence outside NEXUS.
9. **Security precedes external automation.** Sensitive operations require authentication, authorization, policy, and audit evidence.
10. **Explainability is a system requirement.** AI-assisted recommendations expose inputs, assumptions, confidence, limitations, and supporting evidence.

---

# 1. Product Definition

## 1.1 Identity

**Name:** NEXUS

**Tagline:** Understand Every Action. Reproduce Every Result. Improve Every Workflow.

**Category:** AI execution infrastructure

**Primary user:** A software engineer or engineering team operating AI-assisted applications.

**Primary problem:** AI behavior is asynchronous, distributed, nondeterministic, provider-specific, and tool-mediated, while operational evidence is fragmented and difficult to correlate.

**Primary outcome:** Turn fragmented execution activity into attributable, searchable, reproducible, evaluatable evidence.

## 1.2 The NEXUS lifecycle

```text
1. Configure a project and instrumentation contract
2. Record an execution and ordered evidence
3. Preserve provenance and lifecycle state
4. Observe and search real behavior
5. Investigate failures and anomalies
6. Build a replay-safe reproduction
7. Compare candidate behavior
8. Evaluate candidate changes against datasets
9. Detect regressions and resource risks
10. Approve a controlled implementation
11. Observe the deployed execution
12. Feed verified outcomes back into engineering memory
```

Every stage uses the same execution identifier, evidence relationships, policy model, and audit ledger.

## 1.3 Intended audiences

| Audience | Primary need | First success |
| --- | --- | --- |
| Solo AI application developer | Inspect and fix one failure | See which event failed and replay it safely |
| Agent engineer | Understand tool selection and loops | View a complete execution graph |
| ML engineer | Compare prompt or model behavior | Run a reproducible evaluation |
| Platform engineer | Measure cost and reliability | Attribute usage and incidents to projects |
| Open-source maintainer | Diagnose community reports | Import an exported execution safely |
| Security engineer | Bound replay and plugin behavior | Review permissions and audit decisions |
| Research engineer | Build counterfactual experiments | Compare recorded and simulated branches |

## 1.4 Success criteria

NEXUS is successful when an independent developer can:

1. Self-host it with one documented command.
2. Create a project and obtain SDK credentials.
3. Instrument a real application.
4. Ingest real executions.
5. Inspect event relationships and payload metadata.
6. Identify the first recorded failure.
7. Compare the execution with a similar one.
8. Create a recorded or deterministic replay.
9. Confirm that no external side effect occurred.
10. Run a real evaluation against a dataset.
11. Attribute tokens and estimated cost to source usage records.
12. Export and independently validate execution evidence.
13. Add a provider or framework integration safely.
14. Review audit and permission decisions.
15. Reproduce a bug report from a portable artifact.

---

# 2. Hierarchical System Model

## Level 1 — Core Foundation

Level 1 establishes reliable identity, ingestion, persistence, security, APIs, SDKs, operations, and developer experience.

Required systems:

- Control Plane.
- Identity and Access.
- Project and Workspace Management.
- Canonical Execution Model.
- Versioned Ingestion Gateway.
- Evidence Store.
- Event Ordering and Integrity.
- Portable Exchange Format.
- Observability API.
- Python SDK.
- Front Deployment.
- Operational Reliability.
- Configuration and Secrets.
- Audit Ledger.
- Backup and Retention.

## Level 2 — Advanced Capabilities

Level 2 turns evidence into useful engineering operations.

Required systems:

- Execution Graph.
- Investigator.
- Replay Sandbox.
- Evaluation Laboratory.
- Prompt Laboratory.
- What-If Experimentation.
- Regression Radar.
- Cost Intelligence.
- Tool Registry.
- Workflow Intelligence.
- Provider Gateway.
- Integration Adapters.
- Plugin Runtime.
- Insights Engine.
- Global Search.
- Command and Saved-View System.

## Level 3 — Cross-System Intelligence

Level 3 correlates evidence across subsystems without obscuring provenance.

Required systems:

- Engineering Knowledge Graph.
- Evidence-Lineage Layer.
- Historical Memory and Similarity Index.
- Incident Continuity Model.
- Cross-Execution Pattern Analysis.
- Change-Impact Correlation.
- Recommendation and Verification Pipeline.
- Experiment-to-Evaluation Linkage.
- Cost-Quality-Reliability Frontier.
- Provenance-aware Query Planner.
- Policy-aware Context Assembly.

## Level 4 — Experimental Systems

Level 4 adds ambitious but guarded capabilities.

Candidates:

- Counterfactual Replay.
- Causal-Influence Estimation.
- Simulation Environment.
- Scenario Fleet.
- Autonomous Investigation Hypothesis Planner.
- Adaptive Sampling.
- Predictive Capacity and Cost Forecasting.
- Causal Change Attribution.
- Federated Engineering Memory.
- Differential Test Generation.
- Distributed Execution Modeling.
- Human-in-the-loop Decision Optimization.

These capabilities remain disabled or experimental until they meet scientific, privacy, security, and verification requirements.

## Level 5 — Research Frontier

Level 5 is a public research agenda, not a feature commitment.

Candidates:

- Privacy-preserving cross-organization incident intelligence.
- Cryptographic execution attestation.
- Multi-representation execution evidence.
- Federated anomaly detection.
- Reproducible agent simulation at scale.
- Temporal knowledge graphs.
- Causal inference for workflow modifications.
- Learned replay abstractions with explicit uncertainty.
- On-device execution evidence analysis.
- Formal replay equivalence for bounded workflow classes.
- Verification of AI-assisted recommendations against real outcomes.

---

# 3. Canonical Architecture

## 3.1 Architectural strategy

NEXUS should remain a modular monolith for self-hosted and single-process deployments. Logical modules have explicit service boundaries, but the MVP should not introduce microservices until independent scaling, isolation, or deployment requirements become evidenced.

Recommended runtime topology:

```text
Browser
  |
  v
NEXUS API / UI server
  |
  +--> AuthN/AuthZ
  +--> Project service
  +--> Ingestion service
  +--> Execution query service
  +--> Replay service
  +--> Evaluation service
  +--> Cost service
  +--> Workflow service
  +--> Plugin service
  +--> Search index
  +--> Analytics workers
  |
  v
PostgreSQL / SQLite
  |
  +--> object storage for large payloads
  +--> Redis/queue for optional background work
```

## 3.2 Logical module inventory

| Module | Responsibility | Initial implementation |
| --- | --- | --- |
| Gateway | API validation, auth, routing, rate limits | FastAPI |
| Project | Project, workspace, organization state | SQLAlchemy |
| Ingestion | Batch and streaming execution evidence | FastAPI route |
| Execution | Lifecycle, spans, events, errors | SQLAlchemy |
| Investigation | Failure report and evidence assembly | Deterministic API |
| Graph | Execution relationship construction | Derived API |
| Replay | Safe replay planning and comparison | Existing replay model |
| Evaluation | Dataset and metric execution | Partial |
| Cost | Usage and pricing records | Missing |
| Provider | Adapter normalization | Missing |
| Workflow | Workflow definitions and execution | Missing |
| Plugin | Manifest, permissions, lifecycle | Missing |
| Search | Indexed cross-record search | MVP database scan |
| Intelligence | Deterministic and assisted analysis | Experimental |
| Audit | Security and policy decisions | Missing |
| Operations | health, metrics, jobs, retention | Partial |

## 3.3 Backend directory evolution

```text
backend/
  app/
    api/
      dependencies/
      middleware/
      routes/
        projects.py
        executions.py
        events.py
        replays.py
        evaluations.py
        datasets.py
        costs.py
        providers.py
        workflows.py
        plugins.py
        investigations.py
        search.py
        admin.py
    domain/
      execution/
      replay/
      evaluation/
      cost/
      workflow/
      plugin/
      investigation/
      intelligence/
    application/
      use_cases/
      policies/
      services/
    infrastructure/
      persistence/
      migrations/
      object_storage/
      queue/
      search/
      telemetry/
      secrets/
    schemas/
    plugins/
    providers/
    tests/
```

## 3.4 Dependency boundaries

- API routes depend on application use cases, never directly on transport-specific provider SDKs.
- Domain entities do not depend on FastAPI or SQLAlchemy.
- Persistence adapters implement repository interfaces.
- Provider adapters implement a provider contract.
- Replay services do not directly execute workflow code.
- Workflow nodes execute through a sandboxed node runner contract.
- Plugins receive only explicitly granted capabilities.
- Analytics read immutable or append-only evidence snapshots.
- Intelligence recommendations do not mutate domain state without an explicit command.

## 3.5 Communication contracts

Internal communication uses typed commands and domain events. Examples:

```text
ExecutionStarted
ExecutionCompleted
ExecutionFailed
EventAccepted
EventRejected
ReplayRequested
ReplayCompleted
ReplayBlocked
EvaluationStarted
EvaluationCompleted
RegressionDetected
BudgetThresholdExceeded
PolicyDecisionRecorded
ProviderOperationTimedOut
WorkflowNodeStarted
WorkflowNodeCompleted
WorkflowNodeFailed
PluginInstalled
PluginPermissionChanged
```

Events include:

- Event ID.
- Aggregate ID.
- Event type and schema version.
- Timestamp.
- Actor and origin.
- Correlation ID.
- Causation ID.
- Trace and span identity.
- Policy decision reference.
- Schema validation status.

---

# 4. Canonical Data Model

## 4.1 Identity model

Every persisted record has stable identity. UUIDv7 is the recommended default for time-sortable distributed identities; UUIDv4 is acceptable for MVP compatibility.

Required metadata:

```text
id
created_at
updated_at
deleted_at
schema_version
tenant_id
project_id
provenance
```

Soft deletion is preferred for executions and evidence. Organizations and projects need explicit retention and legal hold behavior.

## 4.2 Core entities

### Users

```text
id
email
display_name
status
password_hash
external_identity_id
created_at
updated_at
last_login_at
```

Passwords are optional only if external identity becomes the primary authentication method. The security boundary cannot depend on frontend state.

### Organizations

```text
id
name
slug
plan_metadata
retention_policy
data_region
created_at
updated_at
```

### Memberships

```text
organization_id
user_id
role
status
invited_by
created_at
updated_at
```

### Projects

```text
id
organization_id
name
slug
description
retention_policy
redaction_policy
replay_policy
created_at
updated_at
archived_at
deleted_at
```

### API keys

```text
id
project_id
name
key_prefix
key_hash
permissions
expires_at
last_used_at
created_at
revoked_at
```

Only a prefix and cryptographic hash are stored. Raw keys are shown once.

## 4.3 Executions

```text
id
project_id
root_execution_id
parent_execution_id
name
kind
status
input_ref
output_ref
error_ref
metadata
labels
provenance
started_at
ended_at
duration_ms
schema_version
created_at
updated_at
deleted_at
```

Status set:

```text
created
running
waiting
completed
failed
cancelled
timed_out
replayed
archived
```

`replayed` is not a failure outcome; it represents a derived replay execution.

## 4.4 Events

```text
id
execution_id
parent_event_id
span_id
trace_id
sequence
timestamp
received_at
type
name
status
input_ref
output_ref
metadata
duration_ms
schema_version
provenance
integrity_hash
```

Sequence is not used alone. Ordering uses both `(timestamp, received_at, sequence)` and may carry a Lamport-style logical clock in distributed ingestion.

Event types include:

```text
execution.started
execution.completed
execution.failed
model.requested
model.responded
tool.selected
tool.started
tool.completed
tool.failed
api.requested
api.responded
branch.selected
approval.requested
approval.granted
approval.denied
retrieval.started
retrieval.completed
validation.started
validation.completed
error.recorded
annotation.created
replay.started
replay.completed
cost.recorded
```

## 4.5 Relationships

Recommended foreign keys and indexes:

| Table | FK | Index purpose |
| --- | --- | --- |
| executions.project_id | projects.id | project history |
| executions.parent_execution_id | executions.id | nested execution |
| events.execution_id | executions.id | execution trace |
| events.parent_event_id | events.id | event tree |
| tool_invocations.event_id | events.id | tool evidence |
| errors.execution_id | executions.id | failure retrieval |
| replay_sessions.source_execution_id | executions.id | provenance |
| evaluation_runs.dataset_id | datasets.id | suite history |
| cost_records.execution_id | executions.id | cost attribution |

Indexes should include:

```text
executions(project_id, started_at DESC)
executions(project_id, status, started_at DESC)
events(execution_id, sequence)
events(execution_id, timestamp)
events(trace_id)
errors(project_id, fingerprint)
cost_records(project_id, recorded_at)
evaluations(project_id, created_at DESC)
```

## 4.6 Evidence payload strategy

Small structured payloads may remain inline. Large or sensitive payloads should use content-addressed object references.

```text
PayloadRef:
  ref_id
  content_hash
  media_type
  byte_size
  encoding
  encryption_key_ref
  redaction_state
  object_store
  retention_class
```

Payload privacy classes:

```text
PUBLIC
INTERNAL
SENSITIVE
SECRET
```

Default capture policy is allowlisted fields, not capture-everything. Capturing raw prompts or tool responses must be explicitly enabled.

## 4.7 Replay entities

```text
ReplaySession
  id
  source_execution_id
  source_integrity_hash
  mode
  policy_id
  status
  environment_snapshot_id
  created_by
  started_at
  completed_at

ReplayStep
  id
  replay_session_id
  source_event_id
  operation
  policy_decision
  replacement_source
  status
  input_ref
  output_ref
  error_ref
  duration_ms
  started_at
  completed_at

ReplayComparison
  id
  source_execution_id
  replay_execution_id
  schema_version
  result
  differences
  confidence
  created_at
```

Replay modes:

| Mode | External operations | Reproducibility |
| --- | --- | --- |
| Recorded | Never | Replay of existing evidence |
| Deterministic simulation | Never | Uses recorded substitutions |
| Controlled live | Explicitly approved operation | Requires policy and audit |
| Counterfactual | Sandbox only or explicit approved live branch | Partial; explicitly labeled |

## 4.8 Evaluation entities

```text
Dataset
  id
  project_id
  name
  description
  version
  integrity_hash
  created_at
  archived_at

DatasetCase
  id
  dataset_id
  position
  input_ref
  reference_output_ref
  expected_structure
  tags
  metadata

EvaluationRun
  id
  project_id
  dataset_id
  candidate_id
  baseline_id
  executor_version
  configuration_snapshot
  status
  started_at
  completed_at

EvaluationCaseResult
  id
  evaluation_run_id
  dataset_case_id
  execution_id
  metrics
  passed
  errors
  provenance

MetricDefinition
  id
  key
  type
  implementation_version
  configuration
  source
```

No evaluation score should exist without a source execution or a clearly marked expected-output-only computation.

## 4.9 Cost entities

```text
PricingRecord
  provider
  model
  effective_from
  effective_to
  input_rate
  output_rate
  cached_input_rate
  currency
  source_uri
  verification_status
  last_verified_at

UsageRecord
  execution_id
  event_id
  provider
  model
  input_tokens
  output_tokens
  cached_tokens
  request_count
  source
  confidence
  recorded_at

CostRecord
  usage_record_id
  pricing_record_id
  input_cost
  output_cost
  cached_cost
  total_cost
  currency
  calculation_method
  estimated
```

Historical usage is never priced with a retroactive “today” table without retaining the calculation choice.

## 4.10 Workflow entities

```text
WorkflowDefinition
  id
  project_id
  name
  description
  latest_version_id

WorkflowVersion
  id
  workflow_id
  version
  graph_hash
  definition_ref
  status
  created_by
  created_at

WorkflowNode
  id
  workflow_version_id
  type
  name
  position
  configuration
  input_schema
  output_schema
  policy_requirements

WorkflowEdge
  id
  workflow_version_id
  source_node_id
  target_node_id
  condition
  label

WorkflowExecution
  id
  workflow_version_id
  execution_id
  state
  node_states
  retry_history
```

## 4.11 Plugin entities

```text
Plugin
  id
  manifest_id
  identifier
  name
  publisher
  description

PluginVersion
  id
  plugin_id
  semver
  manifest_hash
  compatibility
  dependencies
  permissions
  package_ref

PluginInstallation
  id
  project_id
  plugin_version_id
  status
  configuration
  granted_permissions
  installed_at
  removed_at
```

---

# 5. Event and Execution Semantics

## 5.1 Execution state machine

```text
CREATED --> RUNNING --> COMPLETED
                     --> FAILED
                     --> CANCELLED
                     --> TIMED_OUT
RUNNING --> WAITING_APPROVAL --> RUNNING
                              --> CANCELLED
CREATED --> CANCELLED
```

Replay states are separate:

```text
REQUESTED --> VALIDATED --> BLOCKED
                         --> PLANNED --> RUNNING --> COMPLETED
                                              --> FAILED
                                              --> CANCELLED
```

State transitions require:

- Transition authorization.
- Current-state compatibility.
- Timestamp and actor.
- Reason code.
- Evidence or policy reference.

## 5.2 Event acceptance pipeline

```text
1. Transport authentication
2. Project authorization
3. Payload size and rate checks
4. Schema and media-type validation
5. Execution existence and state validation
6. Sequence and timestamp consistency
7. Parent relationship validation
8. Sensitive-field classification
9. Optional redaction and payload reference creation
10. Integrity hash creation
11. Idempotency check
12. Transactional persistence
13. Post-ingestion indexing/enrichment
14. Domain event publication
```

## 5.3 Idempotency

An ingestion batch accepts an idempotency key. Repeated submissions produce the same resource identity or an explicit duplicate response. Event IDs are stable. Automatic renaming of duplicate IDs is permitted only for tests or legacy compatibility and must not be the default ingestion behavior.

## 5.4 Ordering

NEXUS supports:

- SDK sequence.
- Source timestamp.
- Server receipt timestamp.
- Logical parent relationships.
- Batch ordering hints.
- Explicit trace and span clocks.

When timestamps disagree, the UI exposes the disagreement. It does not silently choose a false exact causal order.

## 5.5 Integrity

Every execution export contains:

```text
record.schema
record.version
record.source
record.exported_at
execution
events
payload_refs
integrity_manifest
signature optional
```

The integrity manifest defines canonicalization, hashes, and payload inclusion. Exports of omitted payloads remain verifiably truncated.

## 5.6 Missing and uncertain information

The system distinguishes:

| Label | Meaning |
| --- | --- |
| Observed | Recorded directly or verified by SDK/provider |
| Derived | Computed from recorded fields |
| Estimated | Uses inferred assumptions |
| Reconstructed | Rebuilt from fragments |
| Missing | Field unavailable |
| Unknown | Not enough evidence |
| Hypothesis | Not confirmed |

The UI must not collapse these labels into a generic “metric.”

---

# 6. API Architecture

## 6.1 API principles

- REST for resource operations.
- Versioned `/api/v1`.
- Pydantic response and request models.
- Cursor pagination for large trace and search result sets.
- Server-side filtering and sorting.
- Structured errors.
- Idempotency for batch ingestion and replay creation.
- OpenAPI as a generated contract.
- API keys or bearer sessions for machine access.
- Correlation and request IDs.
- Separate read, write, and administrative authorization.

## 6.2 Resource routes

```text
/api/v1/auth
/api/v1/organizations
/api/v1/memberships
/api/v1/projects
/api/v1/api-keys
/api/v1/executions
/api/v1/events
/api/v1/traces
/api/v1/replays
/api/v1/datasets
/api/v1/evaluations
/api/v1/costs
/api/v1/pricing
/api/v1/providers
/api/v1/models
/api/v1/workflows
/api/v1/workflow-versions
/api/v1/plugins
/api/v1/integrations
/api/v1/investigations
/api/v1/incidents
/api/v1/search
/api/v1/exports
/api/v1/imports
/api/v1/audit
/api/v1/admin
```

## 6.3 Standard response envelope

```json
{
  "data": {},
  "meta": {
    "request_id": "req_...",
    "schema_version": "nexus.api/v1",
    "pagination": null
  }
}
```

List responses:

```json
{
  "data": [],
  "meta": {
    "next_cursor": null,
    "has_more": false,
    "count": 0
  }
}
```

Error responses:

```json
{
  "error": {
    "code": "EXECUTION_NOT_FOUND",
    "message": "Execution not found",
    "details": [],
    "request_id": "req_...",
    "documentation": "/docs/errors/EXECUTION_NOT_FOUND"
  }
}
```

## 6.4 API contract examples

### Create project

```http
POST /api/v1/projects
Authorization: Bearer ...
Content-Type: application/json
```

```json
{
  "name": "Customer Support Agent",
  "description": "Production support workflow",
  "retention_policy": "project-default",
  "replay_policy": "recorded-only"
}
```

### Batch ingestion

```http
POST /api/v1/projects/{project_id}/executions/batch
Idempotency-Key: ...
```

### Create replay

```http
POST /api/v1/executions/{execution_id}/replays
```

```json
{
  "mode": "deterministic",
  "policy": {
    "external_operations": "blocked",
    "payload_substitution": "recorded-only"
  }
}
```

### Export execution

```http
GET /api/v1/executions/{execution_id}/export?format=nexus-execution-v1
```

## 6.5 Streaming

Live activity should use Server-Sent Events for MVP simplicity. WebSockets are preferable only for bidirectional workflow control. Streaming channels include:

```text
/api/v1/projects/{project_id}/executions/stream
/api/v1/executions/{execution_id}/events/stream
/api/v1/workflows/{workflow_id}/executions/{execution_id}/stream
/api/v1/jobs/{job_id}/stream
```

The UI must tolerate reconnect, missed events, cursor recovery, and stale snapshots.

---

# 7. Level 2 — Advanced Engineering Systems

## 7.1 Execution Graph

### 7.1.1 Purpose

The Execution Graph turns an execution, spans, events, tools, dependencies, errors, evaluations, and replay links into an attributable graph. It exists to answer where behavior occurred, what depended on what, and whether components repeated or diverged.

### 7.1.2 Graph model

Canonical node types:

```text
Application
Execution
Span
Agent
ModelRequest
ModelResponse
Tool
ToolInvocation
APIRequest
APIResponse
Retriever
RetrievalResult
Branch
Approval
Validation
Error
CostUsage
Evaluation
Replay
DatasetCase
WorkflowNode
Artifact
```

Canonical edge types:

```text
contains
caused_by
parent_of
next
calls
responded_by
uses
produced
reads
writes
waited_for
approved_by
failed_at
evaluated_by
replayed_from
compared_with
```

An edge stores:

```text
id
source_id
target_id
type
source_event_id
confidence
evidence_status
created_at
```

No edge is created solely because two records share a timestamp. Relationships must be source-observed or explicitly derived with a deterministic rule.

### 7.1.3 Layout and interaction

The MVP uses a deterministic layered layout for small graphs and a progressive Web Worker layout for larger graphs. The browser must not lay out an enormous trace synchronously.

Features:

- Timeline synchronized with graph selection.
- Expand/collapse subtrees.
- Component and status filters.
- Search nodes.
- Highlight critical paths.
- Highlight first failure.
- Highlight repeated tool calls.
- Compare graph topology across executions.
- Freeze layout while inspection details change.
- Progressive rendering for off-screen nodes.

### 7.1.4 Scalability

Performance targets:

| Graph size | Initial render budget |
| --- | --- |
| <= 100 nodes | 100 ms |
| 101-1,000 nodes | 500 ms |
| 1,001-10,000 nodes | 2 s for summary graph, progressive detail |
| > 10,000 nodes | Clustered graph with drill-down only |

The backend returns graph summaries and node ranges rather than a complete unbounded graph.

### 7.1.5 API

```text
GET /api/v1/executions/{id}/graph-summary
GET /api/v1/executions/{id}/graph/nodes
GET /api/v1/executions/{id}/graph/edges
GET /api/v1/executions/{id}/graph/critical-path
POST /api/v1/executions/compare
```

### 7.1.6 Acceptance criteria

- 100% of visible nodes map to a stored execution entity.
- 100% of visible edges map to an observed or derived relationship rule.
- Graph and timeline show the same event selection.
- No private or unrecorded reasoning is inferred.
- Graph rendering remains responsive for 10,000 nodes in summary mode.
- Node payload inspection cannot expose a field excluded by project policy.

## 7.2 Investigator

### 7.2.1 Purpose

The Investigator creates a structured, evidence-linked failure investigation. It helps a developer identify the first recorded failure, supporting evidence, uncertainty, similar incidents, and next verification steps.

### 7.2.2 Investigation model

```text
Investigation
  id
  execution_id
  status
  failure_summary
  failure_location
  confidence
  evidence_manifest
  hypotheses
  similar_incident_links
  suggested_actions
  verification_status
  conclusion
  corrected_by
  created_at
  updated_at
```

Each hypothesis contains:

```text
statement
classification: confirmed|partial|hypothesis|unknown
evidence_ids
assumptions
contradictions
confidence
recommended_test
source_system
limitations
```

### 7.2.3 Deterministic pipeline

```text
Execution failure detected
  |
  v
Identify first failure by status, timestamp, and parent lineage
  |
  v
Collect directly connected events and payload metadata
  |
  v
Normalize error fingerprints
  |
  v
Find similar fingerprints and candidate regressions
  |
  v
Generate fact/hypothesis/evidence report
  |
  v
Create replay and verification suggestions
```

### 7.2.4 Confidence model

Confidence is a qualifier, not a probability claim unless calibrated with a validation set.

Recommended values:

```text
confirmed_from_record
high_evidence
moderate_evidence
low_evidence
unknown
```

Every statement must expose:

- Evidence count.
- Contradictory evidence count.
- Missing evidence fields.
- Data freshness.
- Analysis engine version.

### 7.2.5 Similar incidents

The matching pipeline supports deterministic first:

1. Exact error fingerprint.
2. Tool name plus error family.
3. Workflow node plus status.
4. Provider/model plus error class.
5. Input/output structure similarity.
6. Optional embedding similarity.

The result stores match rules and source records. Embedding similarity must never be presented as exact error identity.

### 7.2.6 Assisted analysis boundary

LLM assistance is optional and cannot:

- Approve replay.
- Execute tools.
- Apply fixes.
- Overwrite evidence.
- Invent missing source fields.
- Change an execution status.

Assisted reports must expose model, prompt version, retrieved evidence IDs, and output date.

### 7.2.7 Acceptance criteria

- A failed execution has a report or an explicit not-enough-evidence report.
- The first failure location is traceable.
- Every similar incident links to a real execution.
- Every recommendation maps to a supported action.
- A developer can correct an investigator conclusion.
- Correction history remains auditable.

## 7.3 Replay Sandbox

### 7.3.1 Purpose

Replay Sandbox provides a safe environment to reconstruct and inspect prior behavior without silently repeating external operations.

### 7.3.2 Replay policy engine

Policy dimensions:

```text
default_effect: allow|simulate|block
operation_classes:
  read
  write
  financial
  destructive
  notification
  administrative
  provider_inference
  file_system
  process_execution
  network
dependencies:
  recorded
  deterministic
  live
approvals:
  none
  project_member
  owner
  dual_approval
```

An operation is allowed live only when:

1. The operation is registered.
2. The policy explicitly permits the operation class.
3. The approved project and environment match.
4. The replay step is individually approved.
5. The approval identity is preserved.
6. Network and credential boundaries permit it.
7. The audit record is durable.

### 7.3.3 Replay plans

```text
ReplayPlan
  id
  source_execution_id
  mode
  policy_id
  environment
  substitution_map
  live_allowlist
  step_count
  estimated_external_operations
  destructive_operations
  approval_requirements
  integrity_check
```

The plan is shown before replay execution and every live step is displayed again immediately before execution.

### 7.3.4 Replay comparison

Comparison dimensions:

- Final output.
- Intermediate outputs.
- Event topology.
- Tool sequence.
- Tool arguments.
- Tool response.
- Timing.
- Provider/model metadata.
- Errors.
- Usage.
- Cost.
- Missing events.
- Added events.
- Branch differences.
- Approval differences.
- External operations.

Comparisons use deterministic structural diff with configurable semantic diff for text and JSON.

### 7.3.5 Provenance

Replay results include:

```text
source_execution_hash
source_event_hashes
replacement_response_hashes
live_operation_receipts
simulation_engine_version
policy_version
approval_ids
environment_manifest
timestamp
```

### 7.3.6 Counterfactual replay

Counterfactual replay supports replacing a bounded set of variables:

- Model identifier.
- Prompt template version.
- Temperature or provider-specific parameters.
- Tool implementation version.
- Retrieval result set.
- Timeout and retry policy.
- Workflow branch condition.

The system must show that provider results, if live, are nondeterministic and not reproducible solely from the counterfactual configuration.

### 7.3.7 Failure and recovery

- Replay is isolated by transaction and policy.
- Live operation failures do not retry automatically unless explicitly idempotent.
- Partial replay is preserved as partial with missing-step reasons.
- Sandbox timeout cancels waiting operations.
- Replay cancellation is durable and visible.
- External receipts are linked to replay steps.

### 7.3.8 Acceptance criteria

- Recorded replay executes zero external operations.
- Deterministic replay executes zero external operations.
- Controlled replay is blocked unless policy and explicit approval pass.
- Original execution records remain unchanged.
- Replay diffs are reproducible from stored evidence.
- Replay provenance is complete.
- Destructive or write operations are never in an implicit allowlist.

## 7.4 Evaluation Laboratory

### 7.4.1 Purpose

The Evaluation Laboratory determines whether candidate applications, prompts, models, workflows, tools, or configurations improve measurable outcomes against a versioned dataset.

### 7.4.2 Evaluation architecture

```text
Dataset
  |
  v
Candidate Definition
  |
  v
Execution Plan
  |
  v
Candidate Executions
  |
  v
Metric Engine
  |
  v
Case Results
  |
  v
Run Summary
  |
  v
Baseline Comparison
  |
  v
Regression Decision
```

### 7.4.3 Metric categories

Core deterministic metrics:

- Exact match.
- Case-insensitive exact match.
- JSON equality.
- JSON schema validity.
- Required-field validity.
- Tool selection accuracy.
- Tool argument schema validity.
- Tool sequence accuracy.
- Error rate.
- Latency.
- Token usage.
- Estimated cost.
- Consistency across repeated runs.
- Output structure validity.

Optional metrics:

- Semantic similarity.
- Reference-free quality.
- LLM-as-judge.
- Human annotation agreement.
- Safety classification.

LLM-as-judge metrics are not primary ground truth and require judge model, prompt, temperature, schema, seed if supported, and known limitations.

### 7.4.4 Repeatability

An evaluation run stores:

```text
dataset_hash
candidate_configuration_hash
provider_configuration_hash
sdk_version
backend_version
metric_engine_version
random_seeds
execution_snapshot
timestamp
```

Providers that do not guarantee determinism must show repeated-run variance.

### 7.4.5 Baselines

A baseline can be:

- Previous workflow version.
- Previous prompt version.
- Previous model configuration.
- A manually designated reference run.
- A historical median.

Baseline selection is explicit and cannot be silently converted into a new baseline.

### 7.4.6 Statistical analysis

For enough paired cases, the system reports:

- Mean difference.
- Median difference.
- Paired outcome changes.
- Confidence interval.
- Effect size.
- Minimum detectable effect.
- Multiple-comparison warning.
- Missing-case warning.
- Provider/model drift warning.

For small samples, it reports descriptive results and insufficient evidence instead of significant conclusions.

### 7.4.7 Acceptance criteria

- Dataset import validates every case.
- Dataset export includes integrity.
- Candidate executions are real or explicitly simulated.
- Metrics return deterministic results for the same evidence snapshot.
- Repeated runs show variance.
- LLM judges are clearly marked and not presented as deterministic truth.
- Regressions require configured thresholds and sufficient evidence.

## 7.5 Prompt Laboratory

### 7.5.1 Purpose

Prompt Laboratory provides versioned prompt development linked to datasets, executions, evaluations, model configurations, and regressions.

### 7.5.2 Entities

```text
Prompt
PromptVersion
PromptVariable
PromptTemplate
PromptEvaluation
PromptAnnotation
PromptDiff
PromptBranch
```

No prompt version is overwritten. A restore operation creates a new version pointing to prior content.

### 7.5.3 Variables

Variables support:

- Required/optional type.
- Default value.
- Validation schema.
- Redaction class.
- Example values.
- Source mappings.
- Prompt injection boundary notes.

### 7.5.4 Comparison

Comparison includes:

- Diff.
- Output differences.
- Exact-match metrics.
- Schema validity.
- Tool call sequence.
- Latency.
- Token usage.
- Estimated cost.
- Failure rate.
- Case-level result.
- Provider/model differences.

### 7.5.5 Acceptance criteria

- Prompt version can be restored.
- Test execution uses the exact stored prompt.
- Prompt variables are resolved reproducibly.
- Sensitive values are redacted according to policy.
- Model-specific behavior is not generalized.

## 7.6 Cost Intelligence

### 7.6.1 Purpose

Cost Intelligence attributes actual or provider-reported usage to executions and identifies estimated spending risks without confusing estimates with bills.

### 7.6.2 Usage normalization

```text
NormalizedUsage:
  provider
  model
  input_tokens
  output_tokens
  cached_input_tokens
  request_count
  cache_hit_tokens
  reasoning_tokens optional
  audio/video tokens optional
  source: provider_reported|sdk_measured|estimated
  confidence
  raw_record_ref optional
```

### 7.6.3 Calculation provenance

Every estimate includes:

```text
usage_record_ids
pricing_record_id
effective_date
calculation_formula
currency
rounding_rule
source_coverage
estimated fields
```

### 7.6.4 Cost views

- Daily, weekly, monthly.
- Project.
- Provider.
- Model.
- Execution.
- Workflow.
- Node.
- Tool.
- Successful task.
- Failed task.
- Evaluation run.

### 7.6.5 Anomaly detection

- Cost per successful execution.
- Retry-loop multiplier.
- Token growth after prompt changes.
- Provider/model price drift.
- Unusual cache miss.
- Long execution cost.
- Zombie/repeated operation cost.

All recommendations show source executions and assumptions.

### 7.6.6 Acceptance criteria

- Unknown usage remains unknown.
- Estimated and actual billed values remain distinct.
- Historical rates are effective-dated.
- Cost aggregates use only attributable usage.
- Savings recommendations are estimates, not guarantees.
- No automatic model or configuration switch occurs.

## 7.7 Tool Registry

### 7.7.1 Purpose

The Tool Registry records tool definitions and connects them to real invocation evidence.

### 7.7.2 Tool definition

```text
identifier
name
description
provider
integration
version
input_schema
output_schema
error_schema
permissions
side_effect_class
timeout
retry_policy
deprecation_status
owner
documentation
```

### 7.7.3 Runtime statistics

- Invocation count.
- Success count.
- Failure count.
- Argument validation failures.
- Output validation failures.
- Timeout count.
- Mean and percentile latency.
- Retry count.
- Error fingerprints.
- Cost where attributable.
- Related executions.

### 7.7.4 Safety

Registration does not imply execution permission. A tool invocation requires policy validation against schema, environment, project, and side-effect class.

## 7.8 Provider Gateway

### 7.8.1 Provider adapter contract

```text
register_models()
validate_authentication()
normalize_request()
normalize_response()
extract_usage()
normalize_error()
support_streaming()
support_tools()
support_structured_output()
support_embeddings()
declare_capabilities()
retry_policy()
timeout_policy()
health_check()
```

### 7.8.2 Initial providers

Priority 1:

- OpenAI-compatible API.
- Ollama.
- Anthropic.
- Google Gemini.

Provider support is capability-specific. No provider is marked supported because an SDK package exists.

### 7.8.3 Conformance tests

Mocked tests:

- Authentication failure.
- Invalid model.
- Timeout.
- Retryable and non-retryable errors.
- Streaming.
- Tool call.
- Malformed output.
- Partial usage.
- Quota response.
- Rate limit.

Credentialed tests run only through explicit integration configuration and are never required by the default suite.

## 7.9 Workflow Intelligence

### 7.9.1 Purpose

Workflow Intelligence manages versioned workflow definitions and executes only supported, validated, policy-bounded nodes.

### 7.9.2 Execution engine

The MVP engine executes a directed acyclic graph. Cycles require an explicit bounded-loop node and iteration limits.

Supported node contract:

```text
validate_config()
validate_input()
execute(context)
validate_output()
cancel()
timeout()
serialize_state()
```

Node types initially:

```text
start
end
model_call
api_request
python_function
data_transform
conditional
structured_output
validation
human_approval
retrieval
```

Untrusted Python functions are not executed on the host process. They require an isolated worker or a policy-bounded, capability-restricted runtime.

### 7.9.3 Workflow state machine

```text
DRAFT
VALIDATED
DEPLOYED
RUNNING
WAITING_APPROVAL
COMPLETED
FAILED
CANCELLED
TIMED_OUT
ARCHIVED
```

### 7.9.4 Node observability

Each node execution stores:

- Input.
- Output.
- Status.
- Duration.
- Retry history.
- Parent/child relationship.
- Error.
- Side-effect policy.
- Provenance.

### 7.9.5 Acceptance criteria

- Invalid workflows cannot be deployed.
- Every executed node is backed by a real implementation.
- Cancellation is observed.
- Approval gates block downstream execution.
- Cycles require a limit.
- Workflow results remain linked to executions.

## 7.10 Plugin Ecosystem

### 7.10.1 Manifest

```yaml
identifier:
name:
version:
description:
publisher:
compatibility:
dependencies:
permissions:
entrypoint:
configuration_schema:
documentation:
integrity:
```

### 7.10.2 Permission classes

```text
execution.read
execution.write
project.read
project.write
payload.read_sensitive
network.egress
network.local
object_store.read
object_store.write
workflow.read
workflow.execute
provider.configure
cost.read
export.create
audit.read
```

Plugins receive no unrestricted access. Network access, file access, process execution, environment variables, and payload content require explicit grants.

### 7.10.3 Example plugins

1. GitHub integration:
   - Read issue/PR metadata.
   - Link execution exports to issues.
   - Never write automatically.

2. Local file ingestion:
   - Import explicit allowlisted files.
   - Validate format.
   - Produce a preview.
   - Require destination project approval.

### 7.10.4 Runtime isolation

Initial plugin runtime may use capability-restricted Python subprocesses with resource limits. Wasmtime or a separate service is preferable when a plugin is untrusted or should not access host libraries.

### 7.10.5 Acceptance criteria

- Manifest signature and hash are recorded.
- Compatibility is checked.
- Configuration schema validates.
- Installation requires explicit permissions.
- Removal revokes grants.
- Plugin output cannot silently alter evidence or policy.

---

# 8. Level 3 — Cross-System Intelligence

## 8.1 Engineering Knowledge Graph

### 8.1.1 Purpose

The Engineering Knowledge Graph connects executions, errors, tools, workflows, prompts, provider versions, evaluations, incidents, fixes, replay evidence, and regression decisions into a provenance-preserving graph.

It is not a general-purpose AI memory and must not imply a graph-based fact is true unless its source records and derivation rules are available.

### 8.1.2 Node classes

```text
Execution
Event
WorkflowVersion
PromptVersion
ModelVersion
Provider
ToolDefinition
Dataset
EvaluationRun
Metric
Regression
Incident
Hypothesis
Fix
Replay
CostRecord
PermissionDecision
AuditEvent
Deployment
Annotation
```

### 8.1.3 Edge classes

```text
observed_in
occurred_before
caused_by_hypothesis
resolved_by
regressed_after
fixed_by
replayed_from
evaluated_against
uses
changed_from
depends_on
affected
costs
approved_by
exported_as
```

An edge has:

```text
source_id
target_id
edge_type
evidence_ids
derivation_rule
confidence
valid_from
valid_to
created_by
```

Temporal validity prevents a current relationship from being projected onto an earlier execution.

## 8.2 Historical Engineering Memory

### 8.2.1 Purpose

Historical Memory answers stable questions about prior engineering evidence:

- Has this error or tool failed similarly before?
- Which prompt or model version preceded a regression?
- Did latency begin to increase after a workflow change?
- Which replay or evaluation supported a fix?
- What evidence is missing from an incident?

### 8.2.2 Memory records

```text
MemoryRecord
  id
  subject_type
  subject_id
  evidence_ids
  record_type
  summary
  derivation
  confidence
  valid_from
  valid_to
  version
  redaction_status
```

Memory is derived, never authoritative. Source records remain accessible and immutable.

### 8.2.3 Retrieval pipeline

```text
Normalize query
  |
  v
Identify project and permissions
  |
  v
Lexical and metadata search
  |
  v
Deterministic fingerprint search
  |
  v
Optional embedding similarity
  |
  v
Temporal and scope filtering
  |
  v
Evidence completeness and contradiction check
  |
  v
Ranked, attributable answer
```

### 8.2.4 Fingerprints

Error fingerprint:

```text
hash(
  normalized_error_type +
  provider class +
  tool name +
  workflow node type +
  stable error code
)
```

Cost-anomaly fingerprint:

```text
provider + model + workflow stage + cost range + retry class
```

Pattern fingerprint:

```text
ordered tool sequence + branch outcomes + error family
```

Normalization must be versioned and tested against collision cases.

## 8.3 Cross-Execution Pattern Analysis

### 8.3.1 Pattern classes

- Repeated tool sequence.
- Repeated error.
- Escalating retry loop.
- Latency staircase.
- Cost increase after configuration change.
- Output structure drift.
- Provider-specific failure cluster.
- Workflow branch abandonment.
- Approval bottleneck.
- Repeated missing evidence.

### 8.3.2 Statistical constraints

Before signaling a pattern:

- Define the base population.
- Define the comparison population.
- Define the minimum sample size.
- Apply temporal matching.
- Report missingness.
- Distinguish correlation from causation.
- Account for repeated executions and repeated cases.

### 8.3.3 Insight contract

```text
Insight
  id
  type
  title
  explanation
  evidence_ids
  execution_ids
  time_range
  confidence
  statistical_qualification
  assumptions
  suggested_actions
  model_version optional
  created_at
```

## 8.4 Change-Impact Correlation

### 8.4.1 Purpose

Change-Impact Correlation identifies which recorded configuration change is temporally associated with which outcome. It does not infer causality beyond its evidence.

### 8.4.2 Change records

```text
ConfigurationSnapshot
  id
  project_id
  object_type
  object_id
  from_version
  to_version
  changes
  actor
  deployed_at
  evidence_status
```

### 8.4.3 Supported comparisons

- Prompt version to output quality.
- Model version to latency and cost.
- Workflow version to failure rate.
- Tool version to argument and response validity.
- Retry policy to repeated operations.
- Retrieval configuration to evidence completeness.
- Deployment status to provider availability.

### 8.4.4 Output

```text
correlated_change
before_population
after_population
metrics
effect
confidence
alternative_explanations
recommendation
verification_plan
```

## 8.5 Evidence-Lineage and Provenance

### 8.5.1 Purpose

Every derived result has a complete lineage: source records, transformation, engine version, configuration, and policy.

### 8.5.2 Provenance graph

```text
source evidence
  -> extraction
  -> normalization
  -> derivation
  -> recommendation
  -> approval
  -> action
  -> verification
```

### 8.5.3 Provenance requirements

- Source evidence remains accessible unless policy and retention require deletion.
- Derived values are recomputable.
- Deleted source evidence is marked unavailable.
- An analysis result is invalidated when a source revision or policy changes.
- Export includes provenance for external auditing.

## 8.6 Recommendation and Verification Pipeline

### 8.6.1 Recommendation lifecycle

```text
INSIGHT_CREATED
  -> UNDER_REVIEW
  -> APPROVED
  -> EXPERIMENT_PLANNED
  -> EXPERIMENT_RUNNING
  -> VERIFIED
  -> REJECTED
  -> SUPERSEDED
```

The system cannot directly mutate production configuration.

### 8.6.2 Verification

Every recommendation includes a verification plan:

- Baseline metric.
- Candidate metric.
- Data source.
- Minimum sample.
- Success threshold.
- Regression threshold.
- Rollback condition.
- Time window.
- External side-effect boundary.

### 8.6.3 Human review

Recommended actions are reviewed according to risk:

| Risk | Review |
| --- | --- |
| Read-only analysis | No approval |
| Prompt experiment | Project editor |
| Recorded replay | Project member |
| Live read operation | Project approver |
| Live write or external notification | Dual approval |
| Workflow deployment | Owner plus audit |
| Plugin installation | Security and project owner |

## 8.7 Context-Aware Orchestration

Context assembly is permission-aware and bounded.

```text
Request context
  |
  v
Resolve user and project permissions
  |
  v
Fetch execution evidence
  |
  v
Apply redaction policy
  |
  v
Retrieve relevant history
  |
  v
Rank evidence
  |
  v
Build provenance manifest
  |
  v
Send to deterministic or assisted analyzer
```

No subsystem receives global evidence access merely because it is running in the same backend process.

## 8.8 Cross-System Event Protocol

Cross-system events include:

```text
InvestigationCreated
HypothesisConfirmed
SimilarIncidentFound
ReplayRequested
ReplayCompleted
DatasetUpdated
EvaluationCompleted
RegressionDetected
RecommendationCreated
VerificationCompleted
CostThresholdExceeded
ConfigurationChanged
PolicyDecisionRecorded
```

Every event includes correlation ID, source system, source evidence, policy context, and schema version.

## 8.9 Intelligence quality gates

A derived intelligence feature is complete only if:

- It has a reproducible deterministic core.
- It has a documented failure mode.
- Its evidence links are complete.
- Its uncertainty is explicit.
- It does not execute external actions.
- It works without an LLM.
- It passes test fixtures for contradictory evidence.
- It excludes unauthorized data.
- It has a human correction mechanism.

---

# 9. Level 4 — Experimental Systems

## 9.1 Counterfactual Replay Engine

### 9.1.1 Purpose

Counterfactual Replay constructs bounded alternative histories from source evidence.

Examples:

- Same input and tool responses with a new prompt.
- Same prompt with a lower-cost model.
- Same workflow with one tool implementation replaced.
- Same model response with a stricter output validator.

### 9.1.2 Constraints

The engine cannot claim that a provider would reproduce a historical result. It distinguishes:

```text
simulation-only
historical-comparison
controlled-live-experiment
provider-independent
provider-dependent
```

### 9.1.3 Counterfactual graph

```text
SourceExecution
  |
  +--> ReplayBranch A
  +--> ReplayBranch B
  +--> ReplayBranch C
          |
          v
     branch result
          |
          v
comparative evidence
```

Each branch has a separate execution ID and immutable configuration snapshot.

## 9.2 Causal-Influence Estimation

### Purpose

Estimate whether a configuration, tool, prompt, or workflow change has an attributable effect on observed outcomes.

### Method priority

1. Randomized or controlled experiment.
2. Paired execution comparison.
3. Difference-in-difference.
4. Propensity or matched historical comparison.
5. Temporal correlation.

The system begins with matched descriptive evidence rather than claiming causal truth. Every method reports assumptions and unobserved confounders.

### Required outputs

- Effect estimate.
- Confidence range.
- Sample size.
- Missingness.
- Covariates.
- Alternative explanations.
- Evidence grade.
- Re-run requirements.

## 9.3 Scenario Fleet

### Purpose

Run one workflow across a curated scenario fleet to measure robustness.

Examples:

- Slow tools.
- Repeated tool failures.
- Ambiguous input.
- Oversized output.
- API rate limits.
- Provider unavailable.
- Missing retrieval data.
- Schema drift.
- Partial response.

### Scenario contract

```text
Scenario
  id
  category
  injected_state
  expected_behavior
  allowed_side_effects
  budget
  source
```

No scenario can execute an external side effect unless explicitly approved.

## 9.4 Adaptive Sampling

### Purpose

Reduce evaluation and analysis cost by choosing which cases should run next while preserving statistical validity.

### Guardrails

- The full dataset remains visible.
- Selection rules are recorded.
- No unselected case is silently removed.
- Small datasets are not adaptively optimized into misleading results.
- Repeated model drift is monitored.
- Selective evaluation reports coverage and bias.

## 9.5 Predictive Reliability and Cost Forecasting

### Purpose

Forecast future latency, failure rate, and cost using verified historical execution trends.

### Initial methods

- Rolling window.
- Seasonal decomposition where enough history exists.
- Provider error series.
- Workload-aware regression.
- Quantile forecasting.

### Required disclaimers

- Forecast horizon.
- Training period.
- Confidence interval.
- Drift status.
- Missing-data assumptions.
- Provider and model changes.
- Feature-availability changes.

No forecast triggers production changes automatically.

## 9.6 Autonomous Investigation Planner

### Purpose

Generate a bounded investigation plan using available evidence.

### Plan stages

1. Identify question.
2. Enumerate relevant evidence sources.
3. Fetch only authorized records.
4. Run deterministic checks.
5. Suggest recorded replay or evaluation.
6. Request human approval for live operations.
7. Record outcome.
8. Update memory only after verification.

The planner cannot expand scope without authorization and cannot receive credentials to perform operations.

## 9.7 Differential Test Generation

### Purpose

Generate candidate test cases from execution patterns and compare candidate outputs.

### Sources

- Boundary values in recorded inputs.
- Failed tool arguments.
- Schema drift.
- Branch alternatives.
- Provider response formats.
- Repeated prompt regressions.

Generated tests must include provenance and origin. They are candidate tests until accepted by a developer.

## 9.8 Privacy-Preserving Federated Analysis

### Purpose

Enable aggregate cross-deployment insights without exposing execution payloads.

### Approach

- Differential privacy.
- k-anonymity thresholds.
- Aggregated fingerprints.
- Project opt-in.
- Separate query authorization.
- Client-side redaction.
- Encrypted contribution channels.
- Result suppression for small cohorts.

Nexus must not infer project membership or sensitive tool usage from cross-tenant data.

## 9.9 Cryptographic Execution Attestation

### Purpose

Allow a portable execution record to prove which evidence was exported and whether it changed.

### Approach

- Canonical record encoding.
- Merkle payload manifest.
- Timestamp.
- Signing key reference.
- Signature algorithm.
- Exporter identity.
- Optional transparency log.

The attestation proves integrity and exporter presence; it does not prove that provider data is objectively true.

## 9.10 Formal Replay Equivalence

### Purpose

Define when replay behavior is equivalent for a bounded workflow class.

### Equivalence classes

- Exact event sequence.
- Semantic output equivalence.
- Tool-selection equivalence.
- Branch equivalence.
- Cost and latency bounds.
- Failure equivalence.
- Dependency response equivalence.

Completeness and equivalence claims require an explicit finite model and test suite.

---

# 10. Level 5 — Research Frontier

## 10.1 Temporal Execution Knowledge Engine

Future NEXUS can maintain a temporal knowledge graph where each fact has valid time and transaction time.

Questions:

- What did the system know at failure time?
- Which model version was active?
- When did an incident relationship become known?
- When was a fix verified?
- Which facts were later corrected?

This would support forensic reconstruction and prevent present knowledge from rewriting historical analysis.

## 10.2 Causal Workflow Graphs

Future analysis could estimate local causal relationships among model choices, tool outputs, branch conditions, and outcomes.

Requirements:

- Predefined interventions.
- Controlled datasets.
- Confounder visibility.
- External validity statements.
- Causal model validation.
- Explicit unobserved confounders.

## 10.3 Learned Replay Abstractions

A future engine could learn an abstract substitute for repeated external dependencies.

The substitute must include:

- Training evidence.
- Response distribution.
- Domain limits.
- Drift.
- Rejection policy.
- Provenance.
- Human verification.

It must never replace a recorded response in replay without visibly labeling the abstraction.

## 10.4 Distributed Evidence Clocks

Future SDKs and integrations could exchange logical clock metadata for distributed execution correlation.

Research areas:

- Vector clocks.
- Hybrid logical clocks.
- Causal spans.
- Clock-skew confidence.
- Multi-runtime trace merging.
- Late-arriving evidence.

## 10.5 On-Device Analysis

Future NEXUS can support local analysis of sensitive traces without sending payloads to a server.

This requires:

- Local event store.
- Local search index.
- Local fingerprinting.
- Optional encrypted synchronization.
- Reproducible algorithms.
- Explicit consent.

## 10.6 Execution Attestation Ledger

A future transparency ledger may publish only integrity commitments, never payload content.

Possible properties:

- Append-only export commitments.
- Replay approval commitments.
- Evaluation result commitments.
- Configuration change commitments.
- Independent verification.

## 10.7 Research principles

No research feature advances to experimental status until:

1. There is a measurable user problem.
2. Baseline and alternative methods are documented.
3. Ethical and privacy impacts are reviewed.
4. Reproducibility is demonstrated.
5. False-confidence risks are tested.
6. A fallback to deterministic behavior exists.
7. An independent user can disable it.

---

# 11. Security Architecture

## 11.1 Security domains

- Identity and sessions.
- API keys.
- Project isolation.
- Payload protection.
- Replay operations.
- Workflow execution.
- Provider credentials.
- Plugin execution.
- Import/export.
- Search.
- Audit.
- Retention and deletion.
- Administration.

## 11.2 Authentication

Required evolution:

- Secure session cookie or bearer session.
- Argon2id password hashing if local passwords exist.
- Optional external identity provider.
- MFA support for organization owners.
- Short-lived access tokens.
- Rotatable refresh tokens.
- API key hashing.
- Key expiration and revocation.
- Login and key-use audit.

## 11.3 Authorization

Permissions are enforced server-side and in every service boundary.

Roles:

```text
Organization owner
Organization administrator
Project owner
Project editor
Project viewer
Auditor
Ingestion client
Replay operator
Evaluation operator
Workflow operator
Plugin administrator
```

Authorization decisions evaluate:

- Actor.
- Role.
- Resource.
- Action.
- Project.
- Organization.
- Environment.
- Policy.
- Status.
- Sensitivity.

## 11.4 Permission matrix

| Action | Viewer | Editor | Operator | Owner | Auditor |
| --- | --- | --- | --- | --- | --- |
| Read execution | Yes | Yes | Yes | Yes | Yes |
| Create execution | No | Yes | Yes | Yes | No |
| Create replay | No | Yes | Yes | Yes | No |
| Live replay | No | No | Policy | Policy | No |
| Edit dataset | No | Yes | Yes | Yes | No |
| Run evaluation | No | Yes | Yes | Yes | No |
| Configure provider | No | No | No | Yes | No |
| Install plugin | No | No | No | Yes | No |
| Export data | Policy | Policy | Policy | Policy | Policy |
| Delete project | No | No | No | Yes | No |
| View audit | No | No | No | Yes | Yes |

The matrix is default policy, not a replacement for resource policy.

## 11.5 Cross-project isolation

Every database query includes or derives a tenant/project scope. Authorization code must not rely on hiding UI controls.

Mandatory tests:

- Viewer cannot read another project.
- API key cannot access another project.
- Replay cannot reference an unauthorized source.
- Search cannot return unauthorized executions.
- Export cannot include unauthorized payload references.
- Plugin cannot access ungranted projects.
- Audit cannot expose ungranted payload content.

## 11.6 Secret management

- No provider secret is stored in browser bundles.
- No secret is written in execution metadata unless explicitly redacted.
- Environment variables are not plugins' default privilege.
- Secret values are stored in an encrypted secret store or OS integration.
- Key rotation invalidates old material safely.
- Secret access is audited.

## 11.7 Redaction

Redaction policy supports:

```text
field path
data class
role
visibility
token replacement
salted hash
omitted
encrypted reference
```

Raw payload storage should default to denied for sensitive fields in production.

## 11.8 Replay security

- Replay is denied to unknown operations.
- Live replay requires separate approval.
- No retry of write operations unless explicitly idempotent.
- Tool arguments are validated against current and source schemas.
- Credentials are scoped to approved environment.
- Destructive operations require explicit named approval.

## 11.9 Plugin security

Plugins execute in a restricted runtime with:

- Filesystem allowlist.
- Network allowlist.
- Memory limit.
- CPU limit.
- Timeout.
- Environment allowlist.
- Explicit payload grants.
- Signed package digest.
- Revocable permissions.

## 11.10 Threat model

Threat actors:

- External unauthenticated attacker.
- Compromised API key.
- Malicious project member.
- Compromised provider response.
- Malicious plugin.
- Malicious workflow.
- Replay operator.
- Tenant administrator.
- Supply-chain attacker.

Threat outcomes:

- Cross-project data access.
- Secret disclosure.
- Replay side effects.
- Workflow process compromise.
- Cost abuse.
- Audit tampering.
- Poisoned memory or insights.
- Malicious evaluation metrics.
- Export integrity failure.

Each threat has a control, detection, and response requirement.

## 11.11 Audit

Audit events record:

```text
id
actor
action
resource
project
organization
decision
reason
policy_version
ip/device optional
before
after
timestamp
correlation_id
```

Audit data is append-only and cannot be edited by project editors.

## 11.12 Privacy and retention

Project retention policy includes:

- Execution retention.
- Event retention.
- Payload retention.
- Replay retention.
- Evaluation retention.
- Audit retention.
- Search index retention.
- Export retention.
- Deletion propagation.
- Backup deletion expectations.
- Legal hold.

Deletion must include object storage and search indexes, subject to append-only audit commitments.

---

# 12. Frontend Architecture and Interaction Design

## 12.1 Design identity

The interface is a professional engineering workspace, not a consumer dashboard.

Characteristics:

- Dark theme is primary.
- High information density only where density improves comprehension.
- Borders are thin and precise.
- Accent colors encode status, not decoration.
- Typography separates product labels, data, code, and provenance.
- Tables remain the primary view for operational records.
- Graph and timeline views synchronize with details.
- All visualizations include textual equivalents.
- Unimplemented destinations are not presented as working features.

## 12.2 Design tokens

```text
Color:
  background.canvas
  background.surface
  background.surfaceRaised
  border.default
  border.strong
  text.primary
  text.secondary
  text.muted
  status.completed
  status.failed
  status.running
  status.waiting
  status.cancelled
  accent.primary
  accent.hover
  accent.subtle
  danger
  warning
  success

Typography:
  display
  heading
  title
  body
  label
  code
  data

Spacing:
  2,4,8,12,16,24,32,48,64

Radius:
  4,6,8,10

Elevation:
  none, inset, overlay, inspector, modal
```

## 12.3 Navigation

```text
WORKSPACE
  Overview
  Projects
  Activity

OBSERVABILITY
  Executions
  Execution Graph
  Traces
  Errors

INVESTIGATION
  Investigator
  Similar Incidents
  Replay Sandbox
  Historical Memory

OPTIMIZATION
  Evaluation Lab
  Datasets
  Prompt Lab
  What-If
  Regression Radar
  Cost Optimizer
  Insights

BUILD
  Workflow Studio
  Tool Registry
  Providers
  Integrations
  Plugins

DEVELOPER
  API Keys
  SDK
  API Documentation
  Webhooks
  Settings
```

Navigation uses context, recency, pinned views, and permission visibility.

## 12.4 Universal command palette

Commands:

```text
Open project
Open recent execution
Search failures
Open execution graph
Open investigator
Create replay
Create dataset
Run evaluation
Open prompt version
Compare workflow versions
Export execution
Open audit event
Change project
Open settings
```

Requirements:

- Ctrl/Cmd+K.
- Fuzzy project, execution, error, and view search.
- Keyboard navigation.
- Visible shortcut hints.
- Permission-aware commands.
- No command executes live work without confirmation.
- Command history is local and no sensitive payload is persisted in a command log.

## 12.5 Execution inspection

Primary inspector sections:

```text
Summary
Events
Timeline
Graph
Tool calls
Model metadata
Usage
Cost
Errors
Replay
Investigation
Provenance
Raw payload
```

Raw payload controls:

- Field visibility.
- Redaction.
- Copy.
- Download with permission.
- Hash and truncation state.
- Schema validation status.

## 12.6 Investigation workspace

The investigator has four synchronized zones:

```text
Failure summary
Evidence and location
Hypotheses and contradictions
Similar incidents and next verification
```

A conclusion is not considered resolved until a verification record exists or a developer explicitly closes it with an explanation.

## 12.7 Replay workspace

Three-column comparison:

```text
Source execution
Replay execution
Differences
```

The replay plan is displayed before execution:

- Mode.
- External operation count.
- Destructive operation count.
- Substitutions.
- Approval requirements.
- Estimated uncertainty.

## 12.8 Evaluation workspace

Views:

- Dataset browser.
- Case browser.
- Run matrix.
- Candidate comparison.
- Case-level diffs.
- Metric definitions.
- Repeated-run consistency.
- Regression threshold.
- Latency/cost/quality scatter.
- Provenance panel.

## 12.9 Workflow Studio

The workflow editor uses a separate canvas and node-inspector model:

- Drag and drop.
- Grid and snap.
- Node grouping.
- Edge validation.
- Condition editor.
- Input/output schema preview.
- Approval gate.
- Retry policy.
- Timeout.
- Node-level metrics.
- Execution breakpoint.
- Version diff.

## 12.10 Accessibility

Minimum requirements:

- WCAG 2.2 AA target.
- Full keyboard operation.
- Visible focus states.
- Screen-reader labels.
- No color-only status.
- Reduced-motion mode.
- Resizable text.
- Zoom-safe layouts.
- Dialog focus trapping.
- Live-region updates for job state.
- Table alternatives for chart data.

## 12.11 Responsive behavior

Desktop is primary. At smaller widths:

- Navigation becomes a drawer.
- Inspector becomes a full-screen route or modal.
- Table becomes scrollable or card rows.
- Graph uses summary and drill-down.
- Command palette fits viewport.
- Chart keeps a textual data table.

## 12.12 Loading, empty, error, and stale states

Loading:

- Skeleton only for known layout.
- Explain which data is loading.
- Preserve partial content.

Empty:

- Explain why no data exists.
- Provide a working next action.
- Avoid fake records or “sample mode” by default.

Error:

- Explain resource and operation.
- Provide request ID.
- Offer retry for safe operations.
- Never retry replay writes automatically.

Stale:

- Show last-updated time.
- Offer refresh or reconnect.
- Label live/SSE versus snapshot data.

---

# 13. Ingestion, Scalability, and Distributed Operations

## 13.1 Ingestion modes

Supported:

1. Synchronous HTTP batch.
2. SDK batch queue.
3. Server-Sent Events only for read streaming.
4. Optional durable queue.
5. Optional OpenTelemetry OTLP ingestion.
6. Optional file/import ingestion.

A queue is introduced when:

- Peak ingestion exceeds database transaction throughput.
- Retries must survive process restart.
- External enrichment is asynchronous.
- Payload storage is decoupled from metadata persistence.

## 13.2 Batch limits

Recommended initial limits:

```text
Batch event count: 1,000
Batch compressed byte size: 5 MB
Single payload: 1 MB inline
Large payload object threshold: 256 KB
Rate limit: project-configurable
Retry: bounded and idempotent
```

The limits are versioned and returned in API configuration.

## 13.3 Transaction boundaries

Within a batch:

- One execution or existing execution reference.
- Event validation.
- Payload references.
- Integrity manifest.
- Events.
- Domain event publication.

The batch is atomic for database persistence. Queue publication after commit is deduplicated.

## 13.4 Database scaling

For SQLite:

- WAL mode where appropriate.
- One writer.
- Local-only deployment.
- Backup before migration.
- Explicit storage path.
- No cross-process connection assumptions.

For PostgreSQL:

- Connection pooling.
- Read replicas for analytics only.
- Partition large event tables by project or time only after justified.
- Partial indexes for status.
- Cursor pagination.
- Range partitioning for high-volume evidence.
- Compression for large payload objects.

## 13.5 Search scaling

MVP:

- Database search with indexed core fields.

Evolution:

- PostgreSQL full-text search.
- Separate search index worker.
- Facets and saved-search persistence.
- Optional OpenSearch or Meilisearch when operator scale demands.

Do not use embeddings for every search by default.

## 13.6 Graph rendering

Backend:

- Summarize.
- Fetch ranges.
- Return critical path.
- Cache immutable graphs.
- Detect cycle and size limits.

Frontend:

- Progressive layout.
- Offscreen virtualization.
- Web Worker layout.
- Cluster collapsed nodes.
- Node detail on demand.

## 13.7 Object storage

Object storage abstracts:

- Local filesystem.
- S3-compatible.
- Azure Blob.
- GCS.

Payload records include hash and encryption state. Object deletion follows retention policy.

## 13.8 Background jobs

Candidate jobs:

- Payload redaction.
- Search indexing.
- Graph derivation.
- Similar incident indexing.
- Evaluation execution.
- Cost calculation.
- Replay cleanup.
- Export generation.
- Retention deletion.
- Backup verification.
- Integration health.

Job records include:

```text
id
type
payload
attempt_count
next_attempt
lease
status
error
correlation_id
```

## 13.9 Retry policy

Retries occur only for:

- Network timeout.
- Queue unavailable.
- Transient database lock.
- Provider transient error.

Retries preserve idempotency. Provider inference and external writes require separate policy.

## 13.10 Reliability requirements

| Service | Availability target | Recovery target |
| --- | --- | --- |
| Local API | 99.9% operator-managed | < 5 min restart |
| Ingestion | No silent loss | Persistent queue for distributed mode |
| Database | Operator-managed backup | Recovery exercise |
| Replay | No uncontrolled side effects | Cancel partial replay |
| Evaluation | At-least-once job receipt | Duplicate-run protection |
| Search | Degraded mode acceptable | Rebuild from evidence |
| Export | Verifiable output | Retry generation |

---

# 14. Observability of NEXUS

## 14.1 Application telemetry

NEXUS records:

- Request count.
- Ingestion count.
- Ingestion latency.
- Event count.
- Batch validation failures.
- Database latency.
- Queue depth.
- Job success/failure.
- Replay blocked/allowed.
- Export success.
- Search latency.
- Authentication failures.
- Authorization denials.
- Plugin lifecycle.

## 14.2 Health endpoints

```text
/health/live
/health/ready
/health/dependencies
```

Readiness does not report ready if migrations or storage are unavailable.

## 14.3 Structured logging

Every log includes:

```text
timestamp
level
service
environment
request_id
correlation_id
actor_id optional
project_id optional
resource_id optional
operation
outcome
duration_ms
```

Logs exclude raw payload secrets by default.

## 14.4 Metrics

Use OpenTelemetry-compatible metrics:

- Counter.
- Histogram.
- Gauge.
- Up-down counter.

No label cardinals for API keys, raw payloads, or user values.

## 14.5 Tracing

Internal operations propagate trace and span IDs. Provider calls, database operations, object storage, queue publication, replay steps, and evaluation jobs are traceable.

## 14.6 Operational runbooks

Required:

- Database unavailable.
- Queue backlogged.
- Search index stale.
- Replay job stuck.
- Plugin failure.
- Provider error surge.
- Export failure.
- Storage quota.
- Migration failure.
- Backup restore.
- Secret rotation.
- Suspected cross-project access.

---

# 15. Testing and Verification

## 15.1 Testing matrix

| Layer | Required coverage |
| --- | --- |
| Domain | State transitions, replay policy, metrics, evidence lineage |
| Persistence | Relationships, cascading, tenant isolation, migrations |
| API | Validation, pagination, filtering, authorization |
| SDK | Sync/async, errors, batching, retries, context manager |
| Provider | Mocked conformance and explicitly configured integration |
| Replay | External side-effect prevention and original record preservation |
| Investigation | Evidence, location, similar incidents, uncertainty |
| Evaluation | Dataset integrity, metric reproducibility, regression thresholds |
| Graph | Edge provenance, cycles, scale, missing events |
| Plugin | Permission, lifecycle, isolation, manifest integrity |
| Frontend | Navigation, keyboard, forms, loading, empty, error |
| Security | Tenant isolation, secrets, replay, plugins |
| End-to-end | Instrumented application to export |

## 15.2 Backend tests

Tests must cover:

- Duplicate events.
- Duplicate batch ingestion.
- Invalid event parent.
- Execution state transition.
- Missing execution.
- Unauthorized project.
- Replay policy.
- Live replay blocked.
- Export integrity.
- Import validation.
- Search scope.
- Cost calculation provenance.
- Evaluation reproducibility.
- Plugin permission denial.
- Retention deletion.

## 15.3 Provider tests

Default test suite uses mocked HTTP responses. Credentialed tests:

- Run only when explicitly enabled.
- Never run in normal CI.
- Never log secrets.
- Verify usage and model metadata.
- Record provider support version.
- Expose provider limitations.

## 15.4 SDK tests

- Synchronous and asynchronous clients.
- Context manager success.
- Context manager exception.
- Nested spans.
- Tool-call events.
- Batch ingestion.
- Retry on safe operations.
- Timeout.
- Invalid endpoint.
- Payload serialization.
- No secret exposure.

## 15.5 Frontend tests

- Route navigation.
- Project switching.
- Execution table filters.
- Inspector tabs.
- Graph selection synchronization.
- Command palette keyboard navigation.
- Search scope.
- Empty, loading, stale, and error states.
- Mobile layout.
- Accessibility checks.

## 15.6 End-to-end acceptance scenario

An independent developer:

1. Starts the application.
2. Creates a project.
3. Installs the SDK.
4. Runs a sample agent.
5. Sends an initial request.
6. Records at least one model event.
7. Records at least one tool call.
8. Records a structured output.
9. Records an error.
10. Inspects the execution.
11. Views the graph.
12. Opens an investigation.
13. Creates a recorded replay.
14. Verifies external operations remained zero.
15. Creates a dataset.
16. Runs an evaluation.
17. Compares a candidate run.
18. Records usage and cost if configured.
19. Exports an execution.
20. Imports it into a clean project.
21. Searches it.
22. Reviews the audit trail.

## 15.7 Performance budgets

Initial budgets:

| Operation | P95 budget |
| --- | --- |
| Health | 100 ms |
| Project list | 200 ms |
| Execution detail | 300 ms |
| 100-event graph summary | 500 ms |
| Batch of 100 events | 1 s local |
| Search 100 records | 500 ms |
| Export 1,000 events | 3 s |
| Dashboard summary | 500 ms |

Budgets are measured on documented hardware and configuration.

## 15.8 Benchmark methodology

Every benchmark stores:

- Hardware.
- Operating system.
- Database.
- Dataset size.
- Batch size.
- Warm/cold state.
- Concurrency.
- P50/P95/P99.
- Memory.
- CPU.
- Disk.
- Test date.
- Commit hash.
- NEXUS version.

No benchmark result is published without the method and environment.

## 15.9 Chaos and failure tests

- Database unavailable.
- Object storage unavailable.
- Queue unavailable.
- Search unavailable.
- Provider timeout.
- Plugin crash.
- Replay partial failure.
- Event duplicate.
- Late event.
- Timestamp clock skew.
- Export truncation.
- Import invalid hash.
- Secret rotation.

---

# 16. Deployment and Operations

## 16.1 Local deployment

```text
docker compose up
```

One command should start the backend and frontend. Database defaults to SQLite and data is persisted in a named volume.

## 16.2 Production architecture

```text
Reverse proxy / TLS
  |
  v
NEXUS API instances
  |
  +--> PostgreSQL
  +--> object storage
  +--> Redis optional
  +--> queue optional
  +--> search index optional
  +--> encrypted secrets
  +--> telemetry
```

NEXUS supports horizontal API scaling once PostgreSQL and queue semantics are complete.

## 16.3 Configuration

Configuration types:

- Environment.
- Project.
- Organization.
- API key.
- Runtime.
- Provider.
- Retention.
- Replay.
- Redaction.
- Plugin.
- Workflow.
- Evaluation.

Configuration precedence:

```text
request override
project policy
organization policy
environment default
system default
```

Higher precedence cannot weaken security.

## 16.4 Secrets

Required environment variables:

```text
NEXUS_DATABASE_URL
NEXUS_SECRET_KEY
NEXUS_API_TOKEN_PEPPER
NEXUS_OBJECT_STORAGE
NEXUS_SEARCH
NEXUS_QUEUE
NEXUS_TELEMETRY
NEXUS_ENVIRONMENT
NEXUS_ALLOWED_ORIGINS
```

No provider credentials are stored in `.env.example`.

## 16.5 Migrations

Alembic is required for PostgreSQL and production schema evolution.

Migration rules:

- Forward and rollback scripts.
- Expand/migrate/contract for breaking changes.
- Backup requirement.
- Migration lock.
- Dry run.
- Data integrity check.
- Migration audit.

## 16.6 Backup and restore

- Automated database backups.
- Object storage backup.
- Search index rebuild.
- Restore test.
- Encryption key backup.
- Retention and legal hold.
- Evidence hash verification.

## 16.7 Graceful shutdown

- Stop new requests.
- Complete bounded ingestion.
- Stop plugin operations.
- Cancel unsafe replay operations.
- Flush telemetry.
- Close database.
- Return readiness not ready.

---

# 17. SDK and Integration Ecosystem

## 17.1 Python SDK

Public interface:

```python
from nexus import Nexus

with Nexus(endpoint="http://localhost:8000") as nexus:
    project = nexus.create_project("Customer Support")

    with nexus.trace(
        project["id"],
        "customer-support-agent",
        input={"message": "Where is my order?"},
    ) as trace:
        trace.event("user_input", input={"message": "Where is my order?"})
        trace.tool_call(
            "search_database",
            input={"query": "customer history"},
            output={"orders": 1},
        )
        trace.event("response_generated", output={"status": "completed"})
```

Evolution:

- Async context manager.
- OpenTelemetry integration.
- Explicit nested span API.
- Sampling.
- Redaction.
- Payload limits.
- Batch queue.
- Retry with idempotency.
- Transport abstraction.
- Offline buffer.
- Schema validation.
- SDK configuration from environment.
- Usage extraction hooks.
- Framework integrations.

## 17.2 SDK data guarantees

The SDK must not claim:

- A provider response is complete if the provider does not expose it.
- Private reasoning exists.
- A failed HTTP call means the remote operation failed.
- A captured payload is valid if schema validation fails.
- A replay is deterministic.

## 17.3 TypeScript SDK

TypeScript SDK requirements:

- Typed project and execution models.
- Async tracer.
- Batch ingestion.
- Context propagation.
- Framework middleware.
- OpenInference compatibility.
- Browser capture disabled by default.
- Server-only secret handling.

## 17.4 Future SDK languages

Candidates:

- Go.
- Rust.
- Java.
- .NET.

A language proceeds only after a stable core SDK contract and conformance suite exist.

## 17.5 Integration adapters

Adapter classes:

```text
Framework adapter
Provider adapter
Exporter adapter
Importer adapter
Evaluator adapter
Workflow node adapter
Storage adapter
Plugin adapter
Search adapter
Telemetry adapter
```

## 17.6 OpenTelemetry compatibility

NEXUS imports spans and resource attributes and maps:

```text
trace_id
span_id
parent_span_id
start/end
status
events
attributes
resource
```

Provider-specific attributes remain namespaced. Private reasoning is not inferred.

## 17.7 Framework integrations

Priority:

1. OpenTelemetry.
2. LiteLLM/OpenAI-compatible.
3. LangChain.
4. LlamaIndex.
5. CrewAI.
6. AutoGen/Semantic Kernel.

An integration is complete only after installation, configuration, example, test, and limitation documentation.

---

# 18. Developer Experience and Onboarding

## 18.1 First-run flow

1. Explain local-first NEXUS.
2. Offer project creation.
3. Offer a working sample.
4. Generate SDK configuration.
5. Show copyable instrumentation.
6. Confirm first execution.
7. Open execution details.
8. Explain graph and timeline.
9. Offer replay.
10. Explain evaluation and cost limitations.

## 18.2 Sample application

The sample must:

- Create a project.
- Record input.
- Call a local deterministic tool.
- Return structured output.
- Record a failure branch.
- Be runnable without an API key.
- Be labeled demonstration data.
- Be removable.

## 18.3 Documentation

Required:

```text
README
QUICKSTART
INSTALL
CONFIGURATION
CONCEPTS
EXECUTION_MODEL
SDK
PYTHON_SDK
TYPESCRIPT_SDK
API
PROVIDERS
REPLAY
EVALUATIONS
COST
WORKFLOW
PLUGINS
SECURITY
DEPLOYMENT
TROUBLESHOOTING
ARCHITECTURE
DECISIONS
RESEARCH
COMMUNITY
SUPPORT
```

## 18.4 Documentation quality gates

- Every public API field is described.
- Examples execute.
- Unsupported behavior is labeled.
- No paid API call is required for default setup.
- Screenshots match current UI.
- Release status is explicit.
- Security limitations are visible.

---

# 19. Governance and Open-Source Evolution

## 19.1 Repository standards

Required files:

```text
LICENSE
README
CONTRIBUTING
CODE_OF_CONDUCT
SECURITY
SUPPORT
CHANGELOG
ROADMAP
ARCHITECTURE
API
PROJECT_STATUS
NEXUS_PRODUCT_QUALITY
NEXUS_EVOLUTION_AUDIT
RELEASE_CHECKLIST
TECHNICAL_DEBT
KNOWN_ISSUES
```

## 19.2 Decision records

Every significant decision has an ADR:

```text
Problem
Context
Options
Decision
Advantages
Disadvantages
Rejected alternatives
Security implications
Performance implications
Migration implications
Revisit conditions
```

## 19.3 Releases

Semantic versioning:

- Major: breaking public contract.
- Minor: backward-compatible feature.
- Patch: fix or security correction.

Pre-1.0 does not remove the need for migration notes.

## 19.4 CI

Required checks:

- Backend tests.
- Frontend tests.
- Build.
- Lint.
- Type checks.
- Dependency audit.
- Container build.
- OpenAPI diff.
- SDK conformance.
- Documentation link check.
- Screenshot or UI verification.
- Security regression tests.

## 19.5 Community safeguards

- No purchased stars or fake usage.
- No artificial contributors.
- No automated issue flooding.
- No fabricated benchmarks.
- Good-first issues include scope and acceptance.
- Maintainer decisions are documented.
- External contribution rights are clear.
- Security reports remain private until remediation.

---

# 20. Implementation Strategy

## 20.1 Phase 0 — Verification and governance

**Objective:** Establish the truth of the existing repository.

Tasks:

- Preserve the existing implementation.
- Run the backend suite.
- Run the frontend build.
- Verify the health endpoint.
- Verify a real SDK ingestion.
- Audit every navigation destination.
- Record verified and missing functionality.
- Establish a continuity document.

Exit criteria:

- Audit matches the repository.
- Test results are reproducible.
- Known limitations are explicit.
- Next implementation is based on dependencies.

## 20.2 Phase 1 — Security and data foundation

**Objective:** Make local MVP persistence safe enough to evolve.

Tasks:

- Add Alembic.
- Add SQLite and PostgreSQL parity tests.
- Add user, organization, membership, API key, and audit entities.
- Hash API keys.
- Add server-side authorization.
- Add project scope to every query.
- Add redaction and retention configuration.
- Add object payload references.
- Add migration and backup documentation.

Exit criteria:

- Every sensitive operation passes authorization tests.
- Cross-project access is denied.
- Raw provider secrets are absent from browser code.
- Migration reversibility is tested.

## 20.3 Phase 2 — Event and graph reliability

**Objective:** Complete execution evidence semantics.

Tasks:

- Add event schema versions.
- Add idempotency keys.
- Add parent and span integrity validation.
- Add batch partial-failure behavior.
- Add execution graph snapshot.
- Add export/import integrity.
- Add cursor pagination.
- Add large trace tests.
- Add graph size limits and progressive frontend rendering.

Exit criteria:

- Duplicate ingestion is safe.
- Graph edges are provenance-backed.
- Export/import round-trip passes.
- Large graph summary remains responsive.

## 20.4 Phase 3 — Replay maturity

**Objective:** Build replay safety and evidence comparison.

Tasks:

- Add replay policy entities.
- Add replay plans.
- Add replay provenance.
- Add operation approval records.
- Add step-level comparison.
- Add output and event diffs.
- Add idempotency.
- Add live replay test isolation.
- Build replay UI.

Exit criteria:

- Recorded replay is side-effect free.
- Deterministic replay is side-effect free.
- Controlled replay requires named approval.
- Original record hash remains unchanged.

## 20.5 Phase 4 — Evaluation maturity

**Objective:** Link datasets to real executions and reproducible metrics.

Tasks:

- Add immutable dataset versions.
- Add case import/export.
- Add evaluation executor.
- Add metric plugin contract.
- Add baseline selection.
- Add repeated-run results.
- Add threshold and regression detection.
- Add candidate comparison UI.
- Add statistical qualification.

Exit criteria:

- Every score links to evidence or a clearly labeled simulated result.
- Dataset hash is retained.
- Metric engine version is retained.
- Regressions are reproducible.

## 20.6 Phase 5 — Cost and provider maturity

**Objective:** Attribute usage and integrate providers safely.

Tasks:

- Add provider adapter contract.
- Add provider conformance mocks.
- Add usage normalization.
- Add pricing tables.
- Add historical cost calculation.
- Add cost provenance.
- Add dashboards and thresholds.
- Add explicit live-provider credentials.

Exit criteria:

- Unknown usage remains unknown.
- Estimates are distinct from billed values.
- Provider support is capability-based.
- Paid integration tests are opt-in.

## 20.7 Phase 6 — Workflow engine

**Objective:** Provide a small, reliable workflow engine.

Tasks:

- Add workflow version entities.
- Add validated DAG engine.
- Add node contracts.
- Add retries and cancellation.
- Add approval gates.
- Add node execution evidence.
- Add workflow graph UI.
- Add sandboxed Python execution.
- Add templates.

Exit criteria:

- Invalid workflows cannot deploy.
- Node failures are visible.
- Untrusted code cannot access host resources.
- Execution is linked to trace evidence.

## 20.8 Phase 7 — Plugin and integration ecosystem

**Objective:** Expand extensions without expanding privileges.

Tasks:

- Add plugin manifest.
- Add capability grants.
- Add plugin lifecycle.
- Add isolated runtime.
- Add GitHub integration example.
- Add local file ingestion example.
- Add provider and telemetry integrations.
- Add plugin developer SDK.

Exit criteria:

- No plugin has implicit unrestricted access.
- Invalid manifests fail.
- Revoked permissions remain revoked.
- Plugin failures do not alter evidence silently.

## 20.9 Phase 8 — Intelligence and optimization

**Objective:** Add connected insight with deterministic evidence.

Tasks:

- Add knowledge graph.
- Add historical memory index.
- Add deterministic insights.
- Add change-impact correlation.
- Add regression recommendations.
- Add verification state.
- Add optional assisted analysis.
- Add explicit uncertainty and source lineage.

Exit criteria:

- No intelligence module mutates data without a command.
- No insight lacks source evidence.
- No LLM result is presented as ground truth.
- Verification outcomes close or reject recommendations.

## 20.10 Phase 9 — Production hardening

**Objective:** Prepare an operator-trusted self-hosted release.

Tasks:

- Security review.
- Performance review.
- Database review.
- API review.
- Accessibility review.
- Backup and restore rehearsal.
- Migration rehearsal.
- Dependency audit.
- Documentation review.
- End-to-end test.
- Release checklist.

Exit criteria:

- Production readiness is supported by evidence.
- Known limitations are public.
- No critical security finding remains open.
- Operator runbooks exist.
- Release artifacts are reproducible.

---

# 21. Engineering Acceptance Matrix

| Capability | Existing | Required evolution | Critical test |
| --- | --- | --- | --- |
| Projects | Partial | Organization, auth, retention | Cross-project denial |
| Executions | Verified | Ordering, version, payload refs | Duplicate and late event |
| Events | Verified | Schema, integrity, span clocks | Invalid parent and sequence |
| Observatory | Partial | Full filtering, graph, timeline | 10,000-node summary |
| Global search | Verified | Indexed, facets, saved views | Unauthorized record exclusion |
| Investigator | Verified MVP | Similarity, verification, history | Contradictory evidence |
| Replay | Partial | Policy, plans, provenance, diff | External operation zero |
| Evaluation | Partial | Real candidate, metrics, statistics | Reproducible dataset hash |
| Cost | Missing | Usage, pricing, provenance | Historical effective rate |
| Provider gateway | Missing | Adapter, conformance, credentials | Mocked provider matrix |
| SDK | Verified MVP | Async, nesting, sampling, buffer | Exception context manager |
| Workflow | Missing | DAG, sandbox, cancellation | Untrusted Python isolation |
| Plugin | Missing | Manifest, permissions, runtime | Plugin privilege denial |
| Audit | Missing | Append-only, resource-level | Unauthorized audit read |
| Migrations | Missing | Alembic/PostgreSQL | Expand/migrate/contract |
| Backup | Missing | Database/object restore | Restore rehearsal |

---

# 22. Architecture Decision Record Set

## ADR-001 — Modular monolith

**Decision:** Use a modular monolith until independent scaling or isolation is evidenced.

**Reason:** The MVP has limited team and infrastructure resources and coherent transactions are valuable for ingestion and replay.

**Revisit if:** Ingestion throughput, plugin isolation, or independent deployment becomes a measured bottleneck.

## ADR-002 — SQLite plus PostgreSQL

**Decision:** SQLite for simple local development; PostgreSQL for production.

**Reason:** SQLite lowers onboarding cost. PostgreSQL supports production isolation and concurrent ingestion.

**Constraint:** Domain and API behavior cannot differ by database except known operational limits.

## ADR-003 — FastAPI modular backend

**Decision:** Preserve FastAPI.

**Reason:** Existing MVP, Python SDK, Pydantic validation, OpenAPI, and local-first ergonomics align.

**Revisit if:** Event streaming or long-running jobs require a dedicated worker architecture.

## ADR-003 — React observatory

**Decision:** Preserve React/Vite for the MVP.

**Reason:** It has a real implementation and low migration cost.

**Future:** Next.js remains suitable for deployment-time routing, server rendering, or multi-tenant hosting, but is not required for local-first MVP value.

## ADR-004 — Provider normalization

**Decision:** Normalize only capabilities that can be observed safely.

**Reason:** Provider APIs do not expose identical fields or private reasoning.

**Rejected:** A universal provider response object that fabricates missing values.

## ADR-005 — Replay default block

**Decision:** Block external operations in ordinary replay.

**Reason:** Replay must not create duplicate writes or notifications.

**Revisit:** Only through named policy and explicit approvals.

## ADR-006 — Deterministic first intelligence

**Decision:** Every assistant or predictive feature gets a deterministic fallback and provenance.

**Reason:** Small maintainers need useful behavior without paid AI infrastructure.

**Rejected:** An LLM-only investigation or insight engine.

## ADR-007 — Plugin isolation

**Decision:** Plugins use capabilities and isolated runtimes, not host-process unrestricted imports.

**Reason:** Plugin security and supply-chain risk.

**Revisit:** A WASM or separate service runtime may replace subprocess isolation.

## ADR-008 — Object references

**Decision:** Store small payloads in inline JSON only within configured limits; use object references for large or sensitive payloads.

**Reason:** Database event tables should not become unbounded blob stores.

**Constraint:** Integrity and deletion are verifiable.

---

# 23. Performance and Capacity Model

## 23.1 Initial capacity assumptions

```text
Projects: 100
Executions/day/project: 10,000
Events/execution: 100 average
Event payload: 4 KB average
Concurrent ingestion: 50 requests
Concurrent UI users: 25
Trace graph: 10,000 nodes maximum
Export: 100,000 events
Evaluation: 10,000 cases
```

These are design assumptions, not measured results.

## 23.2 Database strategies

- Aggregate dashboard queries must be indexed or precomputed.
- Event payloads should not be included in graph summary queries.
- Search results use cursors.
- Large execution detail uses range pagination.
- Graph edge derivation uses a bounded snapshot.
- Cost queries use effective-dated indexes.

## 23.3 Frontend strategies

- Virtualized tables.
- Incremental graph rendering.
- Web Workers for layout.
- Memoized graph node maps.
- Server-side pagination.
- TanStack Query or equivalent cache invalidation.
- Cancel stale requests.
- Text table for every chart.

## 23.4 Cost of abstraction

Every additional intelligence subsystem must justify:

- Storage multiplier.
- Index cost.
- Query cost.
- Latency cost.
- Security boundary cost.
- Privacy cost.
- Maintenance cost.
- User comprehension cost.

---

# 24. Risk Register

| Risk | Impact | Early signal | Mitigation |
| --- | --- | --- | --- |
| No authentication | Critical | Public network exposure | Add auth before hosted deployment |
| Replay side effects | Critical | Live operation | Default block and approvals |
| Secret leakage | Critical | Secret in logs/payload | Redaction and secret store |
| Cross-project search leak | Critical | Search result mismatch | Tenant filters and tests |
| Event loss | High | Missing sequence | Queue, idempotency, acknowledgments |
| False confidence | High | Hypothesis stated as fact | Evidence labels and confidence rules |
| Provider drift | High | Output inconsistency | Snapshot and repeat-run variance |
| Database growth | High | Slow queries | Retention and payload refs |
| UI graph freeze | Medium | Main thread layout | Worker and progressive rendering |
| Plugin compromise | Critical | Excess permissions | Isolation and capability grants |
| Benchmark misrepresentation | Medium | No environment metadata | Required benchmark method |
| Scope growth | High | Long roadmap/no stable core | Phase and gate discipline |

---

# 25. NEXUS Product Quality Scorecard

Scores are not invented. Each dimension has evidence links.

| Dimension | Required evidence |
| --- | --- |
| Functionality | Passing tests and real end-to-end workflow |
| Reliability | Health, retry, graceful shutdown, restore tests |
| Usability | Task completion, keyboard, onboarding, empty/error review |
| Performance | Published measured budgets |
| Security | Threat model, authorization tests, secret audit |
| Integration | Conformance suite and real capability matrix |
| Differentiation | Documented workflows not served adequately elsewhere |
| Maintainability | Module boundaries, ADRs, debt review |
| Documentation | Reproducible setup and API examples |
| Accessibility | WCAG review and automated/browser tests |

The three largest current weaknesses must be updated after each major milestone.

---

# 26. NEXUS Public Specification Structure

The final specification repository should contain:

```text
NEXUS_MASTER_BLUEPRINT.md
NEXUS_EVOLUTION_AUDIT.md
NEXUS_PRODUCT_QUALITY.md
PROJECT_STATUS.md
PROJECT_PLAN.md
TECHNICAL_DEBT.md
KNOWN_ISSUES.md
SECURITY_REVIEW.md
TEST_RESULTS.md
RELEASE_CHECKLIST.md
DECISION_LOG.md

docs/
  getting-started/
  concepts/
  architecture/
  api/
  sdk/
  providers/
  replay/
  evaluations/
  workflows/
  plugins/
  security/
  deployment/
  research/
  decisions/
```

The master blueprint remains the specification-of-record. Status files describe implementation truth. Architecture diagrams and API contracts must link back to both.

---

# 27. Exact Master Prompt Structure

The original project prompt should be converted into the following hierarchical prompt structure:

```text
1. Project identity and mandate
2. Existing repository context
3. Verified implementation status
4. Non-negotiable principles
5. Product lifecycle
6. User and use-case model
7. System hierarchy
8. Canonical architecture
9. Module inventory
10. Data architecture
11. Entity relationship model
12. Event and state semantics
13. API contracts
14. SDK contracts
15. Frontend architecture
16. Investigator
17. Execution graph
18. Replay sandbox
19. Evaluation laboratory
20. Prompt laboratory
21. Cost intelligence
22. Provider gateway
23. Tool registry
24. Workflow intelligence
25. Plugin ecosystem
26. Cross-system knowledge
27. Historical memory
28. Insights
29. What-if experimentation
30. Regression radar
31. Experimental systems
32. Research frontier
33. Security and privacy
34. Permission matrix
35. Threat model
36. Ingestion and scalability
37. Reliability
38. Observability
39. Performance budgets
40. Testing matrix
41. End-to-end acceptance
42. Deployment
43. Documentation
44. Open-source governance
45. Milestones
46. Implementation gates
47. Explicit not-yet-implemented areas
48. Final engineering report requirements
```

This structure prevents an agent from rewriting the repository, inventing features, or declaring a module complete because a page or placeholder was created.

---

# 28. Master Autonomous Execution Directive

The future implementation agent must:

1. Inspect the existing repository.
2. Read this blueprint and the current status audit.
3. Identify the smallest coherent milestone.
4. Preserve useful code.
5. Implement real domain and API behavior.
6. Add meaningful tests.
7. Run tests and builds.
8. Debug root causes.
9. Update status and debt records.
10. Review security and privacy impact.
11. Review UI and accessibility behavior.
12. Update documentation.
13. Verify the live application.
14. Produce a measured continuation report.
15. Stop before inventing unsupported features.

The agent must not:

- Rebuild the repository unnecessarily.
- Present unimplemented features as complete.
- Generate synthetic user data as real activity.
- Execute external provider operations in default tests.
- Silently overwrite source records.
- Perform live replay by default.
- Add unrestricted plugin execution.
- Commit secrets.
- Invent benchmark or adoption statistics.
- Mark a milestone complete without verification.

---

# 29. Final Engineering Mandate

NEXUS should become an evidence-first engineering environment with five connected promises:

1. **Observe:** preserve what the software actually did.
2. **Investigate:** identify failure locations and supporting evidence.
3. **Reproduce:** replay recorded behavior safely.
4. **Improve:** evaluate candidate changes against measurable baselines.
5. **Validate:** verify that a proposed improvement worked without silently changing the original evidence.

The system gains sophistication through provenance, policy, state, algorithms, reproducibility, and verifiable interoperability—not through visual complexity alone.

The correct final result is a platform that remains understandable as it grows, because every major capability exposes its source evidence, trust level, failure boundary, resource cost, security requirement, and verification method.

Deletion must include object storage and search indexes, subject to append-only audit commitments.

---
