---
title: 'Why Campus Portals Break Under Semester Churn, and How We Built OELP'
date: '2026-12-06'
summary: 'How modeling team handshakes, faculty sign-offs, and Workspace integrations as explicit state transitions kept an institute-wide academic portal predictable.'
tags: ['Backend', 'Systems']
cover: '/images/illustrations/blog-oelp.svg'
published: true
---

University software rarely breaks during steady-state browsing. It breaks during the three weeks at the start and end of a semester, when hundreds of students negotiate teams simultaneously, faculty mentors balance competing project proposals, and coordinators race a grading deadline.

At IIT Palakkad, our Open-Ended Lab Project (OELP) cycle used to span disconnected forms, email threads, shared folders, and spreadsheet exports. Everyone had a slightly different picture of who was advising whom, which monthly report was still unsigned, and which grade belonged to which student. When we set out to build the **OELP Management System**, the goal was not just moving forms onto the web; it was building one source of truth where state transitions stay honest even under chaos.

## Where Naive Approval Flows Fall Apart

Early in design, it is tempting to treat an academic project like a simple CRUD record with boolean flags (`approved = true`, `submitted = true`). That assumption fails the moment real academic edge cases arrive.

Consider what happens when a solo student holds an open group invite from a peer while simultaneously receiving a direct nomination from a faculty advisor, or when one member initiates a mid-semester withdrawal while another uploads a Monthly Progress Report (MPR). With scattered boolean columns, partial updates leave orphan invitations, double-counted team rosters, and silently skipped grading evaluators.

```
[Student Group / Solo] ---> [Faculty Handshake] ---> [Active Workspace]
         |                           |                       |
   (invite cancels)          (declined / timed out)     (2-step withdrawal)
```

Instead of mutating loose status strings across endpoints, we modeled lifecycles explicitly inside domain services backed by relational database constraints. Every handshake, withdrawal request, and evaluation sign-off advances through a validated transition, leaving a clean audit trail rather than a fragile flag.

## Designing Side Effects Without Blocking Everyday Development

An institute portal cannot live in isolation; work happens where students and faculty already communicate. Once a team forms in OELP, the backend coordinates Google Chat discussion spaces, archives Monthly Progress Report PDFs into Google Drive, and sends transactional Gmail notifications.

However, wiring live Google OAuth credentials directly into core domain logic makes local development and automated testing miserable. Nobody wants an integration test suite spamming faculty inboxes or hanging on token refreshes.

We kept core domain rules decoupled from external APIs behind configurable workspace adapters. In production, the portal talks directly to Google Workspace; locally and in CI across our Pytest suites, it swaps cleanly to a local outbox mode where every generated email is captured for inspection while PostgreSQL exercises the exact same transactional state paths.

## Shipping for Real Deadlines

The hardest lesson from building institutional infrastructure is that correctness under messy transitions matters far more than clever abstractions. Panel evaluation weights change, historical archives have incomplete metadata from prior years, and academic rules evolve mid-term. Designing clean boundaries between thin route handlers, domain state machines, and external Workspace side effects meant we could adapt workflows and ship grading exports right up through final evaluations without breaking existing teams.
