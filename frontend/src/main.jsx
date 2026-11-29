import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const API = "http://localhost:8000/api/v1";

async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.detail || `Request failed (${response.status})`);
  }
  return response.status === 204 ? null : response.json();
}

const ICONS = {
  grid: "M3 3h7v7H3V3Zm11 0h7v7h-7V3ZM3 14h7v7H3v-7Zm11 0h7v7h-7v-7Z",
  trace: "M4 12h5l3-7h8M4 12h5l3 7h8M12 5l2 7-2 7",
  replay: "M5 8V4m0 0h4M5 4l3 3a7 7 0 1 1-2 8",
  eval: "M4 20V10m5 10V4m5 16v-7m5 7V7",
  cost: "M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7H14a3.5 3.5 0 0 1 0 7H6",
  workflow: "M4 5h6v6H4V5Zm10 8h6v6h-6v-6ZM10 8h4v8h-3",
  search: "M21 21l-4.35-4.35M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z",
  bell: "M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Zm-8 12h4",
  graph: "M6 6h4v4H6V6Zm8 8h4v4h-4v-4ZM10 8l4 8M6 10l8 6",
};

function Icon({ name, size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d={ICONS[name] || ICONS.grid} />
    </svg>
  );
}

function Status({ value }) {
  return (
    <span className={`status-pill ${value || "running"}`}>
      <i />
      {value || "running"}
    </span>
  );
}

function Metric({ label, value, detail, tone = "neutral", icon }) {
  return (
    <article className="metric-card">
      <div className="metric-top">
        <span>{label}</span>
        {icon && <span className={`metric-icon ${tone}`}><Icon name={icon} size={14} /></span>}
      </div>
      <strong>{value}</strong>
      <small>{detail}</small>
    </article>
  );
}

function EmptyState({ title, text, action }) {
  return (
    <div className="empty-state">
      <div className="empty-glyph">N</div>
      <h3>{title}</h3>
      <p>{text}</p>
      {action}
    </div>
  );
}

function LineChart({ data }) {
  const width = 760;
  const height = 210;
  const pad = 24;
  const max = Math.max(...data.map((item) => item.executions), 1);
  const points = data.map((item, index) => {
    const x = data.length === 1 ? width / 2 : pad + (index * (width - pad * 2)) / (data.length - 1);
    const y = height - pad - (item.executions / max) * (height - pad * 2);
    return [x, y];
  });
  const line = points.map(([x, y], index) => `${index ? "L" : "M"} ${x} ${y}`).join(" ");
  const area = points.length
    ? `${line} L ${points.at(-1)[0]} ${height - pad} L ${points[0][0]} ${height - pad} Z`
    : "";

  if (!data.length) {
    return <EmptyState title="No execution trend" text="Recorded executions will populate this chart." />;
  }

  return (
    <svg className="line-chart" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Execution trend">
      {[0.25, 0.5, 0.75, 1].map((ratio) => (
        <line key={ratio} x1={pad} x2={width - pad} y1={height - pad - ratio * (height - pad * 2)} y2={height - pad - ratio * (height - pad * 2)} />
      ))}
      <path d={area} className="chart-area" />
      <path d={line} className="chart-line" />
      {points.map(([x, y], index) => (
        <circle key={index} cx={x} cy={y} r="3.5" className={data[index].failed ? "chart-point failed" : "chart-point"} />
      ))}
    </svg>
  );
}

function App() {
  const [projects, setProjects] = useState([]);
  const [project, setProject] = useState(null);
  const [dashboard, setDashboard] = useState(null);
  const [executions, setExecutions] = useState([]);
  const [selected, setSelected] = useState(null);
  const [detail, setDetail] = useState(null);
  const [investigation, setInvestigation] = useState(null);
  const [graph, setGraph] = useState(null);
  const [view, setView] = useState("Overview");
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [projectName, setProjectName] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [inspectorTab, setInspectorTab] = useState("events");
  const searchInput = useRef(null);

  async function loadProjects() {
    try {
      const items = await request("/projects");
      setProjects(items);
      setProject((current) => current || items[0] || null);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => { loadProjects(); }, []);

  useEffect(() => {
    if (!project) {
      setDashboard(null);
      setExecutions([]);
      return;
    }
    Promise.all([
      request(`/projects/${project.id}/dashboard`),
      request(`/projects/${project.id}/executions`),
    ]).then(([data, items]) => {
      setDashboard(data);
      setExecutions(items);
    }).catch((err) => setError(err.message));
  }, [project]);

  useEffect(() => {
    function onKeyDown(event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLower()) {
        event.preventDefault();
        setSearchOpen(true);
        setTimeout(() => searchInput.current?.focus(), 0);
      }
      if (event.key === "Escape") setSearchOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  async function runSearch(value) {
    setQuery(value);
    try {
      const suffix = project ? `&project_id=${project.id}` : "";
      const data = await request(`/search?q=${encodeURIComponent(value)}${suffix}`);
      setSearchResults(data.results);
    } catch (err) {
      setError(err.message);
    }
  }

  async function openExecution(execution) {
    setSelected(execution);
    setInspectorTab("events");
    setDetail(null);
    setInvestigation(null);
    setGraph(null);
    try {
      const [executionDetail, graphData] = await Promise.all([
        request(`/executions/${execution.id}`),
        request(`/executions/${execution.id}/graph`),
      ]);
      setDetail(executionDetail);
      setGraph(graphData);
      if (execution.status === "failed") {
        setInvestigation(await request(`/executions/${execution.id}/investigation`));
      }
    } catch (err) {
      setError(err.message);
    }
  }

  async function createProject(event) {
    event.preventDefault();
    if (!projectName.trim()) return;
    try {
      const created = await request("/projects", {
        method: "POST",
        body: JSON.stringify({ name: projectName.trim(), description: "Local NEXUS project" }),
      });
      setProjects((items) => [created, ...items]);
      setProject(created);
      setProjectName("");
      setView("Overview");
    } catch (err) {
      setError(err.message);
    }
  }

  const groups = [
    ["WORKSPACE", [["Overview", "grid"], ["Projects", "grid"], ["Activity", "trace"]]],
    ["OBSERVABILITY", [["Executions", "trace"], ["Execution Graph", "graph"], ["Errors", "bell"]]],
    ["INVESTIGATION", [["Investigator", "search"], ["ReplayLab", "replay"], ["Historical Memory", "trace"]]],
    ["OPTIMIZATION", [["Evaluation Lab", "eval"], ["Prompt Lab", "workflow"], ["Regression Radar", "trace"], ["Cost Optimizer", "cost"]]],
    ["BUILD", [["Workflow Studio", "workflow"], ["Tool Registry", "grid"], ["Providers", "grid"]]],
  ];

  const filteredExecutions = useMemo(
    () => executions.filter((item) => statusFilter === "all" || item.status === statusFilter),
    [executions, statusFilter]
  );

  const summary = dashboard?.summary;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-glyph">N</span>
          <span>NEXUS</span>
          <span className="version">V3</span>
        </div>

        <button className="command-trigger" onClick={() => { setSearchOpen(true); setTimeout(() => searchInput.current?.focus(), 0); }}>
          <Icon name="search" size={14} />
          <span>Search workspace</span>
          <kbd>Ctrl K</kbd>
        </button>

        <nav className="navigation" aria-label="Primary navigation">
          {groups.map(([group, items]) => (
            <div className="nav-section" key={group}>
              <div className="nav-label">{group}</div>
              {items.map(([label, icon]) => (
                <button key={label} className={`nav-item ${view === label ? "active" : ""}`} onClick={() => setView(label)}>
                  <Icon name={icon} />
                  <span>{label}</span>
                  {label === "Errors" && summary?.failed > 0 && <b>{summary.failed}</b>}
                </button>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-status">
          <span className="live-dot" />
          <div><strong>Local engine</strong><small>All systems operational</small></div>
        </div>
      </aside>

      <main className="workspace">
        <header className="topbar">
          <div className="project-selector">
            <span className="project-avatar">{project?.name?.slice(0, 1).toUpperCase() || "N"}</span>
            <div>
              <small>PROJECT</small>
              <select
                value={project?.id || ""}
                onChange={(event) => setProject(projects.find((item) => item.id === event.target.value) || null)}
              >
                {!projects.length && <option value="">No project</option>}
                {projects.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
              </select>
            </div>
          </div>
          <div className="top-actions">
            <button className="top-icon" aria-label="Notifications"><Icon name="bell" /></button>
            <span className="environment">LOCAL</span>
            <button className="profile">KS</button>
          </div>
        </header>

        {error && (
          <div className="error-banner" role="alert">
            <span>{error}</span>
            <button onClick={() => setError("")}>Dismiss</button>
          </div>
        )}

        <div className="page">
          {view === "Overview" && (
            <>
              <PageHeading
                eyebrow="SYSTEM OVERVIEW"
                title="Execution intelligence"
                description={project ? `Live observability for ${project.name}` : "Create a project to begin"}
                action={<button className="primary-button" onClick={() => setView("Executions")}>View executions</button>}
              />

              <div className="metric-grid">
                <Metric label="Total executions" value={summary?.total ?? "—"} detail="Persisted records" tone="violet" icon="trace" />
                <Metric label="Success rate" value={summary ? `${Math.round(summary.success_rate * 100)}%` : "—"} detail={`${summary?.completed ?? 0} completed`} tone="green" icon="grid" />
                <Metric label="Failures" value={summary?.failed ?? "—"} detail={summary?.failed ? "Requires investigation" : "No failures recorded"} tone="red" icon="bell" />
                <Metric label="Avg. latency" value={summary?.average_latency_ms == null ? "—" : `${summary.average_latency_ms} ms`} detail="From completed durations" tone="amber" icon="cost" />
              </div>

              <div className="overview-grid">
                <section className="panel execution-chart">
                  <PanelHeader title="Execution activity" subtitle="Events by recorded day" action={<span className="live-label"><i />LIVE DATA</span>} />
                  <LineChart data={dashboard?.trend || []} />
                </section>

                <section className="panel distribution">
                  <PanelHeader title="Status distribution" subtitle="Current project" />
                  <Distribution summary={summary} />
                </section>
              </div>

              <section className="panel recent-panel">
                <PanelHeader title="Recent executions" subtitle="Latest persisted activity" action={<button className="text-button" onClick={() => setView("Executions")}>Open all</button>} />
                <ExecutionTable executions={executions.slice(0, 6)} onOpen={openExecution} />
              </section>
            </>
          )}

          {["Executions", "Activity", "Errors"].includes(view) && (
            <>
              <PageHeading
                eyebrow="OBSERVABILITY"
                title={view === "Errors" ? "Error analysis" : view}
                description="Browse real execution records and inspect their evidence graph"
              />
              <section className="panel">
                <div className="filterbar">
                  <div className="filter-tabs">
                    {["all", "completed", "failed", "running"].map((status) => (
                      <button key={status} className={statusFilter === status ? "active" : ""} onClick={() => setStatusFilter(status)}>
                        {status}
                        {status !== "all" && <span>{executions.filter((item) => item.status === status).length}</span>}
                      </button>
                    ))}
                  </div>
                  <button className="filter-button" onClick={() => setSearchOpen(true)}><Icon name="search" /> Search</button>
                </div>
                <ExecutionTable
                  executions={view === "Errors" ? filteredExecutions.filter((item) => item.status === "failed") : filteredExecutions}
                  onOpen={openExecution}
                />
              </section>
            </>
          )}

          {view === "Projects" && (
            <>
              <PageHeading eyebrow="WORKSPACE" title="Projects" description="Isolated execution and evaluation environments" />
              <form className="project-create" onSubmit={createProject}>
                <input value={projectName} onChange={(event) => setProjectName(event.target.value)} placeholder="Project name" />
                <button className="primary-button">Create project</button>
              </form>
              <div className="project-grid">
                {projects.map((item) => (
                  <button className={`project-card ${project?.id === item.id ? "selected" : ""}`} key={item.id} onClick={() => { setProject(item); setView("Overview"); }}>
                    <span className="project-card-glyph">{item.name.slice(0, 1).toUpperCase()}</span>
                    <strong>{item.name}</strong>
                    <small>{item.description || "No description"}</small>
                    <span className="open-label">Open project →</span>
                  </button>
                ))}
                {!projects.length && <EmptyState title="Create your first project" text="Projects isolate executions and evaluation data." />}
              </div>
            </>
          )}

          {view === "Execution Graph" && (
            <>
              <PageHeading eyebrow="EXECUTION GRAPH" title="Behavior topology" description="Real nodes and relationships from persisted executions" />
              {executions[0] ? <GraphView executionId={executions[0].id} onOpen={openExecution} /> : <section className="panel"><EmptyState title="No graph available" text="Instrument an application or ingest an execution to build a graph." /></section>}
            </>
          )}

          {view === "Investigator" && (
            <>
              <PageHeading eyebrow="INVESTIGATION" title="Failure Investigator" description="Evidence-driven analysis of failed executions" />
              {executions.filter((item) => item.status === "failed").length ? (
                <div className="investigation-list">
                  {executions.filter((item) => item.status === "failed").map((item) => (
                    <button key={item.id} onClick={() => openExecution(item)}>
                      <span className="investigation-icon"><Icon name="bell" /></span>
                      <div><strong>{item.name}</strong><small>{item.id}</small></div>
                      <span>Open evidence →</span>
                    </button>
                  ))}
                </div>
              ) : (
                <section className="panel"><EmptyState title="No failures to investigate" text="Failed executions will appear here with evidence, hypotheses, and similar incidents." /></section>
              )}
            </>
          )}

          {["ReplayLab", "Historical Memory", "Evaluation Lab", "Prompt Lab", "Regression Radar", "Cost Optimizer", "Workflow Studio", "Tool Registry", "Providers"].includes(view) && (
            <ModulePlaceholder view={view} onOpenExecutions={() => setView("Executions")} />
          )}
        </div>
      </main>

      {detail && selected && (
        <ExecutionInspector
          execution={selected}
          detail={detail}
          graph={graph}
          investigation={investigation}
          tab={inspectorTab}
          setTab={setInspectorTab}
          onClose={() => { setDetail(null); setSelected(null); }}
        />
      )}

      {searchOpen && (
        <div className="command-backdrop" role="dialog" aria-modal="true" aria-label="Workspace search" onMouseDown={(event) => { if (event.target === event.currentTarget) setSearchOpen(false); }}>
          <div className="command-palette">
            <div className="command-input">
              <Icon name="search" size={18} />
              <input ref={searchInput} value={query} onChange={(event) => runSearch(event.target.value)} placeholder="Search executions, errors, tools, metadata…" />
              <kbd>ESC</kbd>
            </div>
            <div className="command-results">
              {query && <div className="command-label">{searchResults.length} result{searchResults.length === 1 ? "" : "s"}</div>}
              {searchResults.map((item) => (
                <button key={item.id} onClick={async () => {
                  setSearchOpen(false);
                  openExecution(item);
                }}>
                  <span className="result-icon"><Icon name="trace" /></span>
                  <div><strong>{item.name}</strong><small>{item.id} · {item.event_count} events</small></div>
                  <Status value={item.status} />
                </button>
              ))}
              {!query && (
                <div className="quick-actions">
                  <div className="command-label">QUICK ACTIONS</div>
                  {["Executions", "Investigator", "ReplayLab", "Evaluation Lab", "Prompt Lab"].map((label) => (
                    <button key={label} onClick={() => { setView(label); setSearchOpen(false); }}><Icon name="grid" /><span>{label}</span><small>Open view</small></button>
                  ))}
                </div>
              )}
              {query && !searchResults.length && <EmptyState title="No matches" text="Try an execution name, identifier, error message, or tool name." />}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function PageHeading({ eyebrow, title, description, action }) {
  return (
    <div className="page-heading">
      <div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>
      {action}
    </div>
  );
}

function PanelHeader({ title, subtitle, action }) {
  return (
    <div className="panel-header">
      <div><h2>{title}</h2><p>{subtitle}</p></div>
      {action}
    </div>
  );
}

function Distribution({ summary }) {
  const total = summary?.total || 0;
  const completed = summary?.completed || 0;
  const failed = summary?.failed || 0;
  const running = summary?.running || 0;
  const pct = (value) => total ? `${Math.round((value / total) * 100)}%` : "0%";
  return (
    <div className="distribution-body">
      <div className="donut" style={{ "--completed": pct(completed), "--failed": pct(failed) }}>
        <div><strong>{total}</strong><span>total</span></div>
      </div>
      <div className="distribution-legend">
        <div><i className="green" /><span>Completed</span><strong>{completed}</strong><small>{pct(completed)}</small></div>
        <div><i className="red" /><span>Failed</span><strong>{failed}</strong><small>{pct(failed)}</small></div>
        <div><i className="amber" /><span>Running</span><strong>{running}</strong><small>{pct(running)}</small></div>
      </div>
    </div>
  );
}

function ExecutionTable({ executions, onOpen }) {
  if (!executions.length) {
    return <EmptyState title="No executions yet" text="Use the Python SDK or API to send the first execution." />;
  }
  return (
    <div className="table-wrap">
      <table>
        <thead><tr><th>Execution</th><th>Status</th><th>Duration</th><th>Started</th><th>Actions</th></tr></thead>
        <tbody>
          {executions.map((execution) => (
            <tr key={execution.id}>
              <td>
                <button className="execution-name" onClick={() => onOpen(execution)}>{execution.name}</button>
                <small>{execution.id.slice(0, 12)}</small>
              </td>
              <td><Status value={execution.status} /></td>
              <td>{execution.duration_ms == null ? "—" : `${execution.duration_ms} ms`}</td>
              <td>{new Date(execution.started_at).toLocaleString()}</td>
              <td><button className="inspect-button" onClick={() => onOpen(execution)}>Inspect <span>→</span></button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ExecutionInspector({ execution, detail, graph, investigation, tab, setTab, onClose }) {
  const events = detail.events || [];
  return (
    <aside className="inspector" aria-label="Execution inspector">
      <div className="inspector-header">
        <div><div className="eyebrow">EXECUTION</div><h2>{execution.name}</h2><small>{execution.id}</small></div>
        <button className="close-button" onClick={onClose} aria-label="Close inspector">×</button>
      </div>
      <div className="inspector-summary">
        <Status value={detail.execution.status} />
        <span>{detail.execution.duration_ms == null ? "Running" : `${detail.execution.duration_ms} ms`}</span>
        <span>{events.length} events</span>
      </div>
      <div className="inspector-tabs">
        {["events", "timeline", "graph", "investigation"].map((item) => (
          <button key={item} className={tab === item ? "active" : ""} onClick={() => setTab(item)}>
            {item}
          </button>
        ))}
      </div>
      {tab === "events" && (
        <div className="event-list">
          {events.map((event) => (
            <article className="event-row" key={event.id}>
              <div className={`event-state ${event.status}`} />
              <div>
                <div className="event-heading"><strong>{event.name}</strong><Status value={event.status} /></div>
                <small>{event.type} · {event.duration_ms == null ? "duration unknown" : `${event.duration_ms} ms`}</small>
                {(Object.keys(event.input || {}).length || Object.keys(event.output || {}).length) ? (
                  <pre>{JSON.stringify({ input: event.input, output: event.output }, null, 2)}</pre>
                ) : null}
              </div>
            </article>
          ))}
          {!events.length && <EmptyState title="No events" text="This execution has no recorded events." />}
        </div>
      )}
      {tab === "timeline" && <MiniTimeline events={events} />}
      {tab === "graph" && <GraphNodes graph={graph} />}
      {tab === "investigation" && <InvestigationView investigation={investigation} executionStatus={detail.execution.status} />}
    </aside>
  );
}

function MiniTimeline({ events }) {
  return (
    <div className="mini-timeline">
      {events.map((event, index) => (
        <div key={event.id} className="timeline-row">
          <span>{index + 1}</span>
          <i className={event.status} />
          <div><strong>{event.name}</strong><small>{event.type}</small></div>
          <b>{event.duration_ms == null ? "—" : `${event.duration_ms} ms`}</b>
        </div>
      ))}
      {!events.length && <EmptyState title="No timeline" text="Events are required to build a timeline." />}
    </div>
  );
}

function GraphNodes({ graph }) {
  if (!graph) return <EmptyState title="No graph" text="The graph is loading or unavailable." />;
  return (
    <div className="graph-nodes">
      {graph.nodes.map((node, index) => (
        <div key={node.id} className={`graph-node ${node.status}`} style={{ marginLeft: `${(index % 3) * 22}px` }}>
          <span>{node.kind}</span>
          <strong>{node.label}</strong>
          <small>{node.duration_ms == null ? "No duration" : `${node.duration_ms} ms`}</small>
        </div>
      ))}
    </div>
  );
}

function GraphView({ executionId, onOpen }) {
  const [data, setData] = useState(null);
  useEffect(() => {
    request(`/executions/${executionId}/graph`).then(setData).catch(() => setData(null));
  }, [executionId]);
  if (!data) return <section className="panel"><EmptyState title="Loading graph" text="Reading recorded nodes and relationships." /></section>;
  return (
    <section className="panel graph-canvas">
      <GraphNodes graph={data} />
    </section>
  );
}

function InvestigationView({ investigation, executionStatus }) {
  if (!investigation) {
    return <EmptyState
      title={executionStatus === "failed" ? "Loading investigation" : "Not a failure investigation"}
      text={executionStatus === "failed" ? "Collecting evidence from the execution record." : "Open a failed execution to inspect evidence and hypotheses."}
    />;
  }
  return (
    <div className="investigation-view">
      <div className="investigation-summary">
        <span>FAILURE SUMMARY</span>
        <strong>{investigation.summary.error?.message || investigation.summary.error?.type || "Recorded failure"}</strong>
      </div>
      <h3>Potential causes</h3>
      {investigation.hypotheses.map((item, index) => (
        <article className="hypothesis" key={index}>
          <div><span>{item.confidence}</span><strong>{item.statement}</strong></div>
          <small>Evidence: {item.evidence.join(", ")}</small>
        </article>
      ))}
      <h3>Supporting evidence</h3>
      {investigation.evidence.map((item, index) => (
        <div className="evidence-row" key={index}><i>{item.observed ? "✓" : "—"}</i><div><strong>{item.kind}</strong><small>{item.observed ? "Observed in the record" : "Not observed"}</small></div></div>
      ))}
      <h3>Suggested investigations</h3>
      {investigation.suggested_actions.map((action) => <p className="suggested-action" key={action}>{action}</p>)}
    </div>
  );
}

function ModulePlaceholder({ view, onOpenExecutions }) {
  const descriptions = {
    "ReplayLab": "Create recorded or deterministic replay sessions without external side effects.",
    "Historical Memory": "Search past executions and link conclusions to recorded evidence.",
    "Evaluation Lab": "Run real deterministic evaluations against persisted datasets.",
    "Prompt Lab": "Compare prompt versions and retain evidence for every change.",
    "Regression Radar": "Define baselines and detect repeated, statistically meaningful regressions.",
    "Cost Optimizer": "Attribute recorded usage and pricing data to actionable execution evidence.",
    "Workflow Studio": "Build and execute validated workflows without unrestricted host access.",
    "Tool Registry": "Manage versioned tool schemas and inspect real invocation history.",
    "Providers": "Configure provider adapters and conformance-tested integrations.",
  };
  return (
    <>
      <PageHeading eyebrow="NEXUS MODULE" title={view} description={descriptions[view]} />
      <section className="panel">
        <EmptyState title={`${view} foundation is not yet verified`} text="This module is present to preserve navigation structure. No sample data or fake operations are simulated." action={<button className="primary-button" onClick={onOpenExecutions}>Inspect executions</button>} />
      </section>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
