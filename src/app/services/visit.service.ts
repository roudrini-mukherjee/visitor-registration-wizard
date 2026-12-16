import { Injectable, signal } from '@angular/core';

import { VISIT_ACTIONS } from '../models/visit.model';
import type {
  Visit,
  VisitRegistration,
  StatusChange
} from '../models/visit.model';

@Injectable({
  providedIn: 'root'
})
export class VisitService {
  private readonly visitsState = signal<Visit[]>([]);
  private nextVisitId = 3301;

  readonly visits = this.visitsState.asReadonly();

  registerVisit(registration: VisitRegistration): void {
    const visit: Visit = {
      ...registration,
      id: `V-${this.nextVisitId++}`,
      state: 'PENDING'
    };

    this.visitsState.update(visits => [visit, ...visits]);
  }

  changeStatus({ id, nextState }: StatusChange): void {
    const visit = this.visitsState().find(item => item.id === id);

    if (!visit) {
      return;
    }

    // Validate the transition even when called outside the UI.
    const allowed = VISIT_ACTIONS[visit.state].some(
      action => action.nextState === nextState
    );

    if (!allowed) {
      return;
    }

    this.visitsState.update(visits =>
      visits.map(item =>
        item.id === id
          ? { ...item, state: nextState }
          : item
      )
    );
  }
}