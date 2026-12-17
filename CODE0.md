# Code0 AI Development Experience

CloudTrack — Frigga Cloud Labs Software Developer Intern Assessment

Author: Prakhar Srivastav

Code0 was used in VS Code to review the application and identify improvements. The screenshots below document actual assistant responses. Recommendations are distinguished from implemented changes and independent test results.

## 1. REST API architecture and validation
Code0 explained request fields, title and description length limits, invalid IDs, HTTP error responses and shared asynchronous error handling.

**Outcome:** Identified the validation and error-handling behavior to check in `server/app.js`.

**Independent verification:** Compare the explanation with the source and test invalid requests and unknown IDs; record actual responses in TESTING.md.

![REST API review](docs/code0-1.png)

## 2. MongoDB integration
Code0 explained Mongoose startup, connection failures, required environment variables and the absence of custom runtime disconnect and graceful shutdown handling.

**Outcome:** Identified startup behavior and potential reliability improvements.

**Independent verification:** The supplied startup screenshot shows CloudTrack API ready. Inspect the connection logic in `server/index.js`. Record observed results without exposing credentials.

![MongoDB review](docs/code0-2.png)

## 3. React frontend and accessibility
Code0 reviewed the frontend and suggested accessible loading messages, table header scope, keyboard behavior, contrast and consistent operation states.

**Outcome:** Produced a list of potential usability and accessibility improvements; these are not claimed as implemented.

**Independent verification:** The supplied dashboard screenshots show a creation confirmation and combined search/status/priority filtering. Exercise the remaining forms and keyboard navigation. Record which checks passed and which improvements remain.

![Frontend review](docs/code0-3.png)

## 4. Windows compatibility and production build
Code0 explained the WebAssembly Rollup compatibility fallback and its potential performance and dependency tradeoffs.

**Outcome:** Clarified the purpose and limitations of the build configuration.

**Independent verification:** Inspect the package configuration and record the actual output of `npm --prefix client run build`.

![Build review](docs/code0-4.png)

## 5. API testing and database persistence
Code0 recommended checking incident retrieval before and after a server restart and independently inspecting the MongoDB collection.

**Outcome:** Established a procedure for verifying persistence and CRUD behavior.

**Independent verification:** Create a test incident, retrieve it using GET /api/incidents, restart the server, retrieve it again and inspect the database. Record actual results in TESTING.md.

![Testing review](docs/code0-5.png)

## Verification note
The screenshots establish Code0 usage and its review outcomes, not successful execution of every recommended check. Replace the verification instructions above with your actual observations before submission. Disclose other AI assistance used during development accurately.
