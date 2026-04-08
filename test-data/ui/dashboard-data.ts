import { DashboardDataSchema } from "../../types/dashboard-types";

export const DashboardData: DashboardDataSchema = {
    filters: {
    service: {
      valid: ['sms', 'email', 'slack'],
      invalid: '@@'
    },

    status: {
      valid: ['sent', 'failed', 'pending'],
      invalid: '@@'
    },

    destination: {
      emailDestination: 'testuser@example.com',
      invalid: '@@'
    },

    attempts: {
      valid: ['0', '1', '2', '3'],
      invalid: '@@'
    }
  },

  pagination: {
    defaultRows: 10,
    rows25: 25,
    rows50: 50,
    rows100: 100
  },

  table: {
    headers: [
      'S. No',
      'Date',
      'Service',
      'Destination',
      'Status',
      'Attempts'
    ]
  }
};