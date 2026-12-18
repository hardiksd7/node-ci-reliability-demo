# node-ci-reliability-demo

Baseline Node.js project for demonstrating GitHub Actions CI reliability.

## Current Issues in Baseline Workflow
- Uses `npm install` instead of deterministic `npm ci`
- Masks failures with `|| true` across install, lint, test, and build steps
- Only tests Node.js 20 (missing Node.js 22 matrix coverage)
- Does not produce consolidated XML, LOG, and TXT diagnostics
- Does not package reproducible JS, JSON, and ZIP build artifacts

## Local Commands
- `npm run lint`
- `npm test`
- `npm run build`
