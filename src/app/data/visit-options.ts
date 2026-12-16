import type { Host } from '../models/visit.model';

export const HOSTS: readonly Host[] = [
  { id: 'EMP-77', name: 'Manish R' },
  { id: 'EMP-31', name: 'Sricharan' },
  { id: 'EMP-52', name: 'Dheeraj S' }
];

export const VISIT_PURPOSES = [
  'Meeting',
  'Interview',
  'Delivery',
  'Maintenance'
] as const;

export type VisitPurpose = (typeof VISIT_PURPOSES)[number];