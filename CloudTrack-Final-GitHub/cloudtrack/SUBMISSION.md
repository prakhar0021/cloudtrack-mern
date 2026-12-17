# Submission guide

This package combines the previously supplied source, Rollup compatibility override, genuine dashboard and Code0 screenshots, and documentation. It does not contain subsequent local source edits or local package locks. If you made changes, preserve them by copying the documentation and docs folder into your working project instead.

1. Rotate the MongoDB database password previously shown in screenshots. Keep the replacement only in your local server/.env.
2. Run npm run setup, npm test and npm run build from the project root. Configure server/.env and run npm run dev to verify live CRUD and persistence. Record actual results in TESTING.md and CODE0.md. Do not claim unperformed tests. Save any additional screenshots without secrets.
3. Create an empty public repository named cloudtrack-mern on GitHub.
4. In the project root, run git init, git branch -M main, git check-ignore server/.env, git add ., and git status. Inspect staged files and ensure no secrets or node_modules are included. Commit and push to your actual repository URL.
5. Open the public repository in a private browser window and confirm README, source and images are visible. Email the repository link to the HR contact in the original assessment email. A localhost URL is not a public demo.
