export interface Host {
  id: string;
  name: string;
}

export interface Visitor {
  name: string;
  contact: string;
}

export type VisitStatus =
  | 'PENDING'
  | 'APPROVED'
  | 'DENIED'
  | 'CHECKED_IN'
  | 'CHECKED_OUT';

export interface VisitRegistration {
  visitor: Visitor;
  purpose: string;
  hostEmployee: string;
}

export interface Visit extends VisitRegistration {
  id: string;
  state: VisitStatus;
}

export interface VisitAction {
  label: string;
  nextState: VisitStatus;
}

export interface StatusChange {
  id: string;
  nextState: VisitStatus;
}

// Shared by the status board and service to enforce permitted transitions.
export const VISIT_ACTIONS: Record<VisitStatus, readonly VisitAction[]> = {
  PENDING: [
    { label: 'Approve', nextState: 'APPROVED' },
    { label: 'Reject', nextState: 'DENIED' }
  ],
  APPROVED: [
    { label: 'Check In', nextState: 'CHECKED_IN' }
  ],
  CHECKED_IN: [
    { label: 'Check Out', nextState: 'CHECKED_OUT' }
  ],
  DENIED: [],
  CHECKED_OUT: []
};