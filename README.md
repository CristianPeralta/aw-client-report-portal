# AW Client Report Portal

Portal for a financial planning firm. Enter a client's numbers, get a SACS cashflow report as a PDF.

Built as a 2 hour take home. Walkthrough and decisions are in the Loom video.

## Scope

Covers the SACS path through the PRD user stories: balance entry and automatic math (US2), and the SACS PDF (US3a). Client profiles (US1), the TCC report (US3b) and export options (US4) are left out by the time box. More on this in the Loom.

## Live demo

https://aw-client-report-portal-production-8688.up.railway.app

## Run locally

```
npm install
npm run dev
```

Open http://localhost:3000

Run the calculation checks with `npm test`.

## Stack

Node, TypeScript, Express. Puppeteer renders an HTML template to PDF. Deployed on Railway.
