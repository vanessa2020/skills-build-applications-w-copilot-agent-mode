# OctoFit Tracker architecture

OctoFit Tracker is a three-tier application for a school fitness program. The starter code includes API contracts and intentionally incomplete implementation points so you can use GitHub Copilot agent mode in a test-driven loop.

![Three-tier OctoFit architecture](../.github/images/octofit-architecture.svg)

## Tier boundaries

- **Presentation tier**: React 19, Vite, React Router, Bootstrap, and a shared API client in `octofit-tracker/frontend/src`.
- **Logic tier**: Express and TypeScript routes/services in `octofit-tracker/backend/src` expose `/api/*` behavior on port `8000`.
- **Data tier**: Mongoose models and seed data in `octofit-tracker/backend/src/models` and `src/scripts/seed.ts` persist to MongoDB on port `27017`.

## Ports and environment rules

- MongoDB: `27017`
- Express API: `8000`
- Vite frontend: `5173`
- The browser calls relative `/api` paths. Vite proxies them to `http://localhost:8000`, so the unauthenticated API port stays private in Codespaces. `VITE_API_BASE_URL` can override the base URL.

## API contract

| Capability | Method and path | Expected behavior |
| --- | --- | --- |
| Activity tracking | `GET /api/activities`, `POST /api/activities` | List and create valid activity records. POST accepts `userId`, `teamId`, `type`, and `minutes`; `userId` and `teamId` must be well-formed IDs for an existing user and team; otherwise respond with a deliberate 4xx (never a 500 from a cast error). A created activity stores the submitted `user`, `team`, `type`, and `minutes` plus computed `points` and `occurredAt`. |
| Teams | `GET /api/teams`, `POST /api/teams` | List and create teams with members. Created and listed teams keep the submitted `name` and `mascot`. Reject a team without a name with `400`. |
| Leaderboard | `GET /api/leaderboard` | Return teams ordered by the sum of their activity points, highest first. Each entry has `teamName`, `totalPoints`, and a 1-based `rank`. |
| Workout suggestions | `GET /api/workouts/suggestions/:userEmail` | Recommend workouts from recent activity patterns for the matching seeded user's email address. The first suggestion's `focus` matches that user's goal or recent activity, with a `reason` explaining why. An email with no matching user returns a deliberate 4xx (for example, `404`). |

## Implementation decisions

Record your plan here before editing code.

- Presentation tier decision: Keep React routing and view components separate from API access. Use the shared API client for relative `/api` requests, and give each capability a loading state, meaningful empty state, and accessible error alert.
- Logic tier decision: Keep Express route handlers thin and place validation and data aggregation in the service layer. Return deliberate 4xx responses for invalid input and missing resources, and avoid leaking Mongoose cast errors as 500 responses.
- Data tier decision: Define Mongoose schemas with required fields and use ObjectIds for user, team, and member references. Preserve unrelated existing records during seeding and make the seed operation idempotent.
- Activity tracking approach: Validate that `userId` and `teamId` are well-formed ObjectIds and reference existing records. On POST, create an activity with the submitted references, type, and minutes, then compute positive points and set `occurredAt`.
- Team management approach: Require `name` and `mascot`, default `members` to an empty array, and retain submitted team data and member references. Reject team creation without a name with 400.
- Leaderboard approach: Aggregate activity `points` by team, sort totals highest first, and return `teamName`, `totalPoints`, and a 1-based `rank`.
- Workout suggestions approach: Find the seeded user by email, derive the preferred focus from their goal or recent activity, select matching workouts, and include a reason that explains the match. Return a deliberate 4xx for unknown emails.

## Test plan

Record the commands you run and what each failure means.

- Data-tier command: `npm run test:data --prefix octofit-tracker/backend`
  - Failing schema-validation cases indicate missing Mongoose required fields or defaults.
  - A failing seed case indicates broken fixtures, links, representative counts, or idempotency.
- API command: `npm run test:api --prefix octofit-tracker/backend`
  - Activity failures indicate invalid-ID handling or incomplete create/list behavior.
  - Team failures indicate missing validation or incomplete member handling.
  - Leaderboard failures indicate incorrect aggregation, sorting, or ranking.
  - Workout failures indicate incorrect user matching, focus selection, ordering, or missing-resource handling.
- Frontend command: `npm test --prefix octofit-tracker/frontend`
  - Missing data text indicates an incomplete capability view or API rendering.
  - Missing loading or empty text indicates incomplete request-state handling.
  - Missing alert text indicates incomplete accessible error handling.
- Backend build command: `npm run build --prefix octofit-tracker/backend`
  - Failures indicate TypeScript type or configuration issues in the Express API.
- Frontend build command: `npm run build --prefix octofit-tracker/frontend`
  - Failures indicate TypeScript, React, routing, or Vite integration issues.
- Run in dependency order: data tier first, API second, frontend third, then both build commands.
