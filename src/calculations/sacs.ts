import type { Client } from '../models/client.js';

export function calcExcess(client: Client): number {
  return client.inflow - client.outflow;
}

export function calcReserveTarget(client: Client): number {
  return 6 * client.outflow + (client.insuranceDeductibles ?? 0);
}
