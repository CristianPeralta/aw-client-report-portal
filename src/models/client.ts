export interface Client {
  id: string;
  name: string;
  dateOfBirth?: string; // ISO 8601 or null
  inflow: number; // monthly income after-tax
  outflow: number; // monthly expense budget
  insuranceDeductibles?: number; // reserve target component

  // TODO V2: TCC accounts
}

export const demoClient: Client = {
  id: 'client-001',
  name: 'John Doe',
  dateOfBirth: '1985-06-15',
  inflow: 15000,
  outflow: 11000,
  insuranceDeductibles: 2000,
};
