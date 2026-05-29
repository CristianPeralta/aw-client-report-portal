import type { Client } from '../models/client.js';
import { calcExcess, calcReserveTarget } from '../calculations/sacs.js';

const fmt = (n: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

export function renderSacsHtml(client: Client): string {
  const excess = calcExcess(client);
  const reserveTarget = calcReserveTarget(client);
  const date = new Date().toLocaleDateString('en-US');

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
  body { font-family: Arial, sans-serif; padding: 48px; color: #111; }
  h1 { font-size: 20px; margin-bottom: 4px; }
  .date { color: #888888ec; font-size: 13px; margin-bottom: 40px; }
  .flow { display: flex; align-items: center; gap: 12px; margin-bottom: 40px; }
  .bubble { width: 130px; height: 130px; border-radius: 50%; display: flex; flex-direction: column; align-items: center; justify-content: center; color: #fff; }
  .bubble small { font-size: 11px; opacity: 0.85; }
  .bubble b { font-size: 17px; }
  .green { background: #22c55e; }
  .red   { background: #ef4444; }
  .blue  { background: #3b82f6; }
  .arrow { font-size: 24px; color: #bbb; }
  .target { font-size: 13px; color: #55555575; }
  .target b { font-size: 26px; color: #111; display: block; }
</style>
</head>
<body>
  <h1>${client.name}</h1>
  <p class="date">SACS Report &nbsp; ${date}</p>

  <div class="flow">
    <div class="bubble green"><small>Inflow</small><b>${fmt(client.inflow)}</b></div>
    <span class="arrow">&#8594;</span>
    <div class="bubble red"><small>Outflow</small><b>${fmt(client.outflow)}</b></div>
    <span class="arrow">&#8594;</span>
    <div class="bubble blue"><small>Private Reserve</small><b>${fmt(excess)}</b></div>
  </div>

  <p class="target">Reserve Target <b>${fmt(reserveTarget)}</b></p>
</body>
</html>`;
}
