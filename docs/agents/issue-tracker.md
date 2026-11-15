# Issue tracker: Local Markdown

Specs and implementation tickets live locally under `.scratch/`, which is excluded from Git. Do not publish them to GitHub Issues unless the user changes this convention.

## Layout

- One feature per directory: `.scratch/<feature-slug>/`.
- Specification: `.scratch/<feature-slug>/spec.md`.
- Tickets: `.scratch/<feature-slug>/issues/<NN>-<slug>.md`, one file per ticket, numbered in dependency order.
- Each file records `Status:` near the top. Use the states in `triage-labels.md`.
- Each implementation ticket records `Blocked by:` with ticket numbers and names, or `None`.
- Record implementation progress separately from readiness: `Progress: not-started`, `in-progress`, or `done`.
- Append discussion and outcomes under `## Comments`; preserve the original acceptance criteria or explicitly document changes to scope.

## Skill operations

«Publish to the issue tracker» means write a local Markdown file in this layout. «Fetch the ticket» means read the referenced file and any comments. «Apply a label» means update `Status:`; no remote labels are needed.

Read the approved spec before splitting tickets. Review the proposed breakdown with the user before creating implementation tickets. Starting implementation requires current scope authorization; readiness is not proof of completion.

Private research under `.private/` is supporting evidence. Avoid copying private operational details into tracked files. New worktrees do not automatically contain either ignored directory: make the relevant documents available deliberately before delegating work or changing workspaces.
