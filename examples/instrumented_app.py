from nexus import Nexus


with Nexus() as nexus:
    project = nexus.create_project("Example application")
    with nexus.trace(project["id"], "research-agent", {"query": "Explain distributed tracing"}) as trace:
        trace.event("input_received", input={"query": "Explain distributed tracing"})
        trace.tool_call(
            "document_search",
            input={"query": "distributed tracing"},
            output={"documents": 3},
            duration_ms=42,
        )
        trace.event("output_generated", output={"status": "completed"})
