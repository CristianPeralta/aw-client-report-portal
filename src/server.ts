import express from 'express';
import puppeteer from 'puppeteer';
import { demoClient } from './models/client.js';
import { renderSacsHtml } from './templates/sacs.js';

const app = express();
const port = process.env['PORT'] ?? 3000;

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.get('/', (_req, res) => {
  res.send(`<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"><title>SACS Report</title></head>
<body>
  <h2>Generate SACS Report</h2>
  <form method="GET" action="/reports/sacs.pdf">
    <label>Client name <input name="name" value="${demoClient.name}"></label><br><br>
    <label>Monthly inflow <input name="inflow" type="number" value="${demoClient.inflow}"></label><br><br>
    <label>Monthly outflow <input name="outflow" type="number" value="${demoClient.outflow}"></label><br><br>
    <label>Insurance deductibles <input name="deductibles" type="number" value="${demoClient.insuranceDeductibles}"></label><br><br>
    <button type="submit">Generate SACS PDF</button>
  </form>
</body>
</html>`);
});

app.get('/reports/sacs.pdf', async (req, res) => {
  const client = {
    ...demoClient,
    name: String(req.query['name'] ?? demoClient.name),
    inflow: Number(req.query['inflow']) || demoClient.inflow,
    outflow: Number(req.query['outflow']) || demoClient.outflow,
    insuranceDeductibles: Number(req.query['deductibles']) || (demoClient.insuranceDeductibles ?? 0),
  };

  const html = renderSacsHtml(client);
  const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'load' });
    const pdf = await page.pdf({ format: 'A4', printBackground: true });
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'inline; filename="report.pdf"');
    res.send(pdf);
  } finally {
    await browser.close();
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
