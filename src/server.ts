import express from 'express';
import puppeteer from 'puppeteer';
import { demoClient } from './models/client.js';
import { renderSacsHtml } from './templates/sacs.js';

const app = express();
const port = process.env['PORT'] ?? 3000;

app.get('/', (_req, res) => {
  res.json({ status: 'ok' });
});

app.get('/reports/sacs.pdf', async (_req, res) => {
  const html = renderSacsHtml(demoClient);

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
