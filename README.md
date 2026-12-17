# CloudTrack
A MERN incident register for small engineering teams to record service issues, prioritize work and track resolution.

## Features
Create, list, update and delete incidents; search title and description; filter by priority and status; dashboard counts; responsive UI; server validation and error responses.

## Technologies
MongoDB, Express.js, React.js, Node.js, Mongoose, Vite and JavaScript.

## Architecture
React + Vite → HTTP JSON API (Express / Node.js) → Mongoose → MongoDB. React maintains form, filter and incident state; the server validates requests and persists records. Each incident has title, description, priority, status and timestamps. Dashboard counts are derived from the loaded records.

## Setup and run
Install Node.js (24 LTS recommended), npm and Git. From the repository root:

```powershell
npm run setup
Copy-Item server/.env.example server/.env
```
Set `MONGODB_URI` in `server/.env` to your own MongoDB Atlas or local MongoDB URI. For Atlas, create a database user and allow your current IP. URL-encode special characters in credentials. Never commit `.env`.

```powershell
npm run dev
```
Open http://localhost:5173. API: http://localhost:5000/api/health. The client uses the Rollup WebAssembly override to address a Windows native-module compatibility issue observed during setup.

## API
| Method | Path | Result |
|---|---|---|
| GET | /api/health | 200 process health |
| GET | /api/incidents | 200 list |
| POST | /api/incidents | 201 created |
| PUT | /api/incidents/:id | 200 updated |
| DELETE | /api/incidents/:id | 204 deleted |

POST and PUT accept title (1–120 chars), description (1–2000 chars), priority (Critical, High, Medium, Low), status (Open, In progress, Resolved). Invalid fields/IDs return 400, missing records 404, unexpected errors 500.

## Testing
Run `npm test` in server and `npm run build` in client. Automated HTTP tests use an in-memory model substitute, not MongoDB. Follow TESTING.md for real database and browser checks. Record actual results before submission.

## Screenshots / demonstration
Actual local startup evidence (cropped to exclude credentials):

![Successful frontend and API startup](docs/startup.png)

### Dashboard overview
![Dashboard with six incidents](docs/dashboard.png)

### Search and combined filters
![Filtered incident register](docs/search-filter.png)

The supplied local screenshots show six incidents, a creation confirmation and one matching result with search, Open status and Critical priority selected. Additional workflow evidence can be recorded in TESTING.md.

## AI development experience
The initial scaffold was prepared with ChatGPT assistance. Code0 was subsequently used in VS Code for five documented reviews:

1. REST API architecture and validation.
2. MongoDB startup and connection error handling.
3. React frontend and accessibility.
4. Windows compatibility and Rollup build configuration.
5. API testing and database persistence.

See [CODE0.md](CODE0.md) for the review outcomes, original screenshots and independent verification checklist. Recommendations are not represented as implemented changes.

## Known limitations
Single shared workspace without authentication or authorization; intended for local demonstration only. No pagination, audit history, notifications or concurrent edit protection. Search and counts are client-side. Do not expose the unauthenticated API publicly with sensitive data. Live MongoDB and browser workflows require local verification.

## Quick start

See [START-HERE.md](START-HERE.md) for root-level setup and startup commands.
