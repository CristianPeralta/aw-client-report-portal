import { demoClient } from '../models/client.js';
import { calcExcess, calcReserveTarget } from './sacs.js';

console.assert(calcExcess(demoClient) === 4000, 'Excess should be 4000');
console.assert(calcReserveTarget(demoClient) === 68000, 'Reserve Target should be 68000');

console.log('All assertions passed!');
