---
title: 'Why Single-Prompt Agents Hit a Wall Mid-Interview'
date: '2026-11-18'
summary: 'Splitting interview control flow from external evaluation tools using stateful LangGraph checkpoints and a standalone stdio MCP server.'
tags: ['Agentic AI', 'Systems']
cover: '/images/illustrations/blog-agentic.svg'
published: true
---

Most LLM demos start identically: write one ambitious system prompt telling a model to act as an interviewer, remember what the candidate said five minutes ago, invent domain-specific rubrics on the fly, and score answers consistently at the end.

In short two-turn tests, that monolith feels magical. By the fourth follow-up question of a voice interview, subtle cracks appear. The interviewer forgets which resume claim it wanted to probe, rubric criteria leak into conversational responses, and changing a grading rule forces you to edit a giant fragile prompt wall.

Building the **AI Interview Simulator** pushed me to treat the interview workflow less like a chatbot and more like a small distributed harness with explicit state and clean tool boundaries.

## Separating Who Steers from What Computes

An automated interview naturally breaks into distinct phases with different failure modes: asking contextual questions, waiting patiently while real human speech finishes transcribing, grading claims against concrete rubrics, and deciding whether to drill deeper or wrap up.

Instead of asking one prompt loop to juggle everything inside a growing message list, I split control flow into a **three-agent stateful graph** in LangGraph:

1. **Interviewer**: shapes opening and probing follow-ups grounded in structured candidate context.
2. **Human Interrupt Boundary**: pauses graph state deterministically while audio streams in and AssemblyAI returns a transcript.
3. **Evaluator & Reporter**: scores each response against a role-specific 1-to-5 rubric and routes cleanly to either another probe or the final evaluation summary.

Once state transitions live in a graph rather than prose instructions ("remember to output JSON after question five"), behavior becomes inspectable and resumable at every turn.

## Keeping Capabilities Outside the Prompt via MCP

Even with cleaner state routing, domain utilities like resume parsing, rubric lookup, and scoring tend to get tangled directly inside agent orchestration scripts. Moving those capabilities behind a **standalone stdio Model Context Protocol (MCP) server** created a hard contract between orchestration and tools.

```python
@mcp.tool()
def score_candidate_answer(question: str, transcript: str, role: str) -> dict:
    skill = load_agent_skill(role)
    return evaluate_with_rubric(question, transcript, skill)
```

Role-specific evaluation instructions load on demand as lightweight skills rather than sitting permanently in context. Just as importantly, any external tool client can talk to the exact same stdio server, and deterministic offline fallbacks ensure the test harness keeps working cleanly even when network APIs are offline.

Model capability scales quickly, but reliable agent behavior still comes down to boring systems fundamentals: bounded context, explicit checkpoints, and sharp interfaces between planning and execution.
