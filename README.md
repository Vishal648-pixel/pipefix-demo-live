# PipeFix Demo

Small Node.js app made only to demo [PipeFix](https://github.com/Vishal648-pixel/pipefix-cicd-failure-triager-bot), the CI/CD auto-fix bot.

`src/app.js` has small mistakes planted on purpose:

- 2 unused imports
- 1 unused variable
- 2 missing semicolons

Everything else is correct. Tests pass, only lint fails.

## Demo flow

1. Add the PipeFix workflow YAML to `.github/workflows/ci.yml` and push.
2. GitHub Actions runs lint, test and build. Lint fails, pipeline goes red.
3. PipeFix fixes the small errors, commits the fix directly to `main`, and re-runs the pipeline.
4. Pipeline goes green and a Telegram message confirms the fix.

No webhook, no GitHub App, no personal token. One YAML file is the whole setup.
