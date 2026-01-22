# Claude MD Instructions

## File Locations

| Purpose | Path |
|---------|------|
| Architecture docs | `.context/architecture.md` |
| Feature changelog | `.context/changelog.md` |
| MCP responses (>50 lines) | `.context/mcp/{server}/{tool}_{timestamp}.json` |
| Style guide | `docs/style.md` |

---

## Core Workflow

1. **Think first, read second** — Think through the problem and read relevant files in the codebase before taking action.

2. **No speculation** — Never speculate about code you haven't opened. If a specific file is referenced, you MUST read it before answering. Give grounded, hallucination-free answers.

3. **Simplicity first** — Make every task and code change as simple as possible. Avoid massive or complex changes. Every change should impact as little code as possible.

4. **Check in before major changes** — Before making any significant changes, verify the plan with me first.
   > **Major changes include:** new files, deleting code, changing APIs, modifying database schema, or touching >50 lines.

5. **High-level explanations** — At every step, provide a concise explanation of what changes were made.

6. **Maintain documentation** — Keep `.context/architecture.md` updated with how the app works inside and out.

---

## Task Management

- Create tasks for each feature or component.
- Complete the app task by task instead of coding the entire app in one shot.
- Test for errors (refer to **Testing Requirements** section) and ask for permission to continue after completing a component.
- After each feature is completed, update `.context/changelog.md` with what was done. Create the file if it does not exist.

---

## MCP Response Handling

**Rule:** Any MCP response over 50 lines must be saved to `.context/mcp/`

**Process:**

1. Save the **full response** to file:
   ```bash
   echo '{full_response}' > .context/mcp/{server}/{tool}_$(date +%s).json
   ```
2. Report **only a summary** in chat, e.g.:
   > "Saved 200 lines to `.context/mcp/supabase/execute_sql_1704729600.json`. Found 12 tables."

---

## Error Handling

- Include error logging so there's clear feedback on where errors occur and what they're about.
- **Log location:** Use `console.error()` for client-side, structured logs for server-side.
- **Log format:** Include timestamp, error type, file/function name, and descriptive message.
- **Severity levels:** Use `info`, `warn`, `error` appropriately.

Example:
```typescript
console.error(`[ERROR] ${new Date().toISOString()} | ${fileName} | ${functionName} | ${message}`);
```

---

## Testing Requirements

When shipping a new feature:

1. **Unit test** — Verify the new feature works in isolation.
2. **Regression test** — Confirm existing features still work after the change.
3. **Integration test** — Test that new + existing features work together.

Before marking a feature complete:

- List which existing features could be affected.
- Run/create tests covering those interactions.
- Report test results, e.g.:
  > "Feature B complete. Verified: Feature A still works, A+B integration passes."

---

## UI/UX

- Use **Tailwind CSS** for styling with custom components.
- Follow `docs/style.md` for design patterns and styling conventions.

---

## Summary Checklist

Before completing any task:

- [ ] Read relevant files before making changes
- [ ] Keep changes minimal and focused
- [ ] Get approval for major changes
- [ ] Add error logging
- [ ] Run tests (unit, regression, integration)
- [ ] Update `.context/changelog.md`
- [ ] Update `.context/architecture.md` if structure changed
