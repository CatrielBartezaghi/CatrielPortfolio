# Triage states

Use these default strings in the `Status:` field of local specs and tickets.

| State | Meaning |
| --- | --- |
| `needs-triage` | Requires evaluation and scope selection. |
| `needs-info` | Essential information is missing. |
| `ready-for-agent` | Defined sufficiently for agent implementation. |
| `ready-for-human` | Requires human implementation. |
| `wontfix` | Will not be implemented. |

These are readiness/classification states. Use a separate `Progress:` field to track implementation, and do not mark a ticket done before its acceptance criteria are verified.
