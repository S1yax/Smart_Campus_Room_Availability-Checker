# Smart Campus Room Availability Checker

A frontend-only React + TypeScript + Vite web application allowing university students to check whether a campus room is available for a chosen future time interval against fictional fixture schedules, without modifying existing bookings.

> **Disclaimer:** Fictional fixture data only (`src/lib/data.ts`). No real personal data, authentication, payments, or production database connections. The `@supabase/supabase-js` package remains dormant and unused.

---

## Setup & Local Development

### Prerequisites
- Node.js (v18+ recommended)
- npm (v9+)

### Installation
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```
By default, Vite serves the app at `http://localhost:5173`.

---

## Verification & Test Commands

```bash
# Run all unit and UI integration tests (Vitest + React Testing Library)
npx vitest run

# Run TypeScript typechecking
npm run typecheck

# Run ESLint checks
npm run lint

# Build production bundle
npm run build
```

---

## Acceptance Criteria (AC1–AC6)
- **AC1:** Start time must be strictly after the current reference time (`start > currentTime`) and within `[0, 1440]`.
- **AC2:** Booking duration (`end - start`) must be greater than `0` and at most `120` minutes (`MAX_BOOKING_MIN`).
- **AC3:** Overlapping intervals with existing bookings are unavailable; adjacent intervals touching only at endpoints (`start === b.end` or `end === b.start`) are allowed.
- **AC4:** Blocked rooms (`room.blocked === true`) are always unavailable.
- **AC5:** Availability checks are deterministic and pure — existing booking fixtures are never mutated.
- **AC6:** Validation feedback and availability reasons are clearly visible on both desktop and mobile viewports without horizontal overflow.

---

## Team Collaboration & Git Workflow Policy

1. **Issue First:** Create or reference a tracked issue describing current behavior, expected behavior, and acceptance criteria before changing code.
2. **Branch Isolation:** Never commit or push feature changes directly to `main`. Create a focused feature branch (e.g., `fix/duration-feedback`).
3. **Small Focused Commits:** Keep diffs tightly scoped to the linked issue and reference issue IDs in commit messages (e.g., `Refs #1`, `Fixes #1`).
4. **Tests & Checks Gate:** All unit/UI tests (`npx vitest run`), typechecking (`npm run typecheck`), and linting (`npm run lint`) must pass before opening or approving a Pull Request.
5. **Independent Human Review Gate:** Every PR requires independent review by a teammate (no self-approval) and explicit reviewer approval before merging into `main`.
6. **Secrets Safety:** Never commit `.env*`, API keys, `*.pem`/`*.key` files, or generated `node_modules`/`dist`/`coverage` directories (excluded via `.gitignore`).
