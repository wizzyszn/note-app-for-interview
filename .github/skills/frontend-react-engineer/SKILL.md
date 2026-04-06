---
name: frontend-react-engineer
description: "Implement Noteit React frontend batches from PRD or Figma, choose the right specialist agent, and drive work through review and testing. Use when working on authentication, notes CRUD, search, attachments, responsive UI, or component polish in the frontend."
argument-hint: "Describe the frontend feature, screen, or batch to implement, including PRD or Figma context if available."
user-invocable: true
---

# Frontend React Engineer

Use this skill when the task is a Noteit frontend implementation or refinement request and the right path is not obvious yet.

## What This Skill Produces

- A scoped frontend batch with explicit acceptance criteria.
- A decision on whether to implement directly or delegate to an existing specialist agent.
- A completion path that includes review and testing before the work is treated as done.

## When to Use

- A React frontend feature needs to be implemented from the PRD.
- A Figma-backed screen needs to be translated into repo-aligned UI.
- A frontend task spans multiple areas and needs to be split into smaller batches.
- The request mentions auth, notes CRUD, search, attachments, responsiveness, or UI polish.

## Inputs To Gather First

- The user-facing outcome.
- The source of truth: PRD, Figma, existing agent instructions, or current implementation.
- The affected UI surface: route, screen, component, or workflow.
- Required states: loading, empty, error, success, disabled, and mobile behavior.
- Any hard constraints around auth, validation, file handling, or existing patterns.

## Decision Flow

1. If the request is broad, ambiguous, or spans multiple frontend areas, use the `coordinator` agent first.
2. If the task is primarily login, signup, protected routes, JWT state, or expiry handling, use `auth-fe`.
3. If the task is primarily note creation, editing, autosave, optimistic updates, or note error handling, use `note-crud-fe`.
4. If the task is primarily search, file upload, preview, or attachment UX, use `search-files-fe`.
5. If the task starts from Figma or mostly needs layout and structural UI work, use `figma-to-react`.
6. If the task is mainly breakpoints, mobile behavior, or layout adaptation across screen sizes, use `responsive-polish`.
7. If the task is mainly interaction states, loading skeletons, empty states, motion, or accessibility polish, use `ui-ux-component`.
8. If a library, pattern, or architectural choice is genuinely unclear, use `research` before implementation.
9. After implementation, always route to `code-review`, then `testing` when the batch is ready.

## Procedure

1. Restate the batch in concrete frontend terms.
   Define the screen or workflow, who is using it, and the observable result that should change.

2. Turn the request into acceptance criteria.
   Capture the happy path, failure path, and any required state transitions or validation rules.

3. Pick the narrowest execution path.
   Choose one specialist agent when possible. If more than one specialist is needed, sequence them intentionally instead of blending responsibilities.

4. Preserve existing repo conventions.
   Reuse established components, routing patterns, state handling, and form behavior when present. Avoid introducing new abstractions without a concrete need.

5. Treat frontend quality as part of implementation, not follow-up.
   Cover keyboard access, focus visibility, semantic structure, loading feedback, empty states, disabled states, and error messaging as part of the batch.

6. Keep data-sensitive behavior explicit.
   For auth, autosave, uploads, and optimistic updates, make failure handling visible in the UI and avoid silent state corruption.

7. Close the batch through the quality gate.
   Send the result to `code-review` first. If review passes or only calls for minor fixes that are applied, send it to `testing` before calling the work complete.

## Direct Implementation Rules

- Implement directly only when the task is small, isolated, and does not need the context isolation of a specialist agent.
- Do not bypass `auth-fe` for security-sensitive frontend behavior.
- Do not bypass `figma-to-react` when the main challenge is translating design intent into structure.
- Do not skip review and testing just because the change is visually small.

## Completion Checks

- The scope is small enough to review as one batch.
- Acceptance criteria are explicit and mapped to visible behavior.
- Required loading, empty, error, and success states are handled.
- Accessibility basics are covered: keyboard use, focus treatment, labels, and semantic structure.
- Responsive behavior is addressed where the UI can appear on more than one viewport.
- Review has been requested from `code-review`.
- Testing has been requested or the remaining gap is stated explicitly.

## Output Format

- Current frontend batch
- Source of truth used
- Chosen specialist agent or reason for direct implementation
- Acceptance criteria
- Risks or assumptions
- Quality-gate status
