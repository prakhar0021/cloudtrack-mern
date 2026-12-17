# Start CloudTrack in VS Code

1. Install Node.js 22+ and open this folder (the one containing package.json) in VS Code.
2. Open Terminal > New Terminal. Run `npm run setup` (internet required).
3. Copy `server/.env.example` to `server/.env`. Set MONGODB_URI to your MongoDB Atlas connection string with database name cloudtrack, or use mongodb://127.0.0.1:27017/cloudtrack if MongoDB is installed and running locally. For Atlas, configure database user and allow your current IP.
4. Run `npm run dev` from the root. Open http://localhost:5173. Keep the terminal running; Ctrl+C stops both services.
5. Run `npm test` and `npm run build` from a second root terminal.
6. Complete CODE0.md and TESTING.md with actual results before submission. Never commit server/.env.

VS Code tasks are also available via Terminal > Run Task. No dependencies or database credentials are bundled. Full runtime verification requires npm access and a working MongoDB instance.
