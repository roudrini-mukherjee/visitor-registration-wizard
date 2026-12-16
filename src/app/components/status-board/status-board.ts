import { Component, computed, input, output, signal } from '@angular/core';

import { HOSTS } from '../../data/visit-options';
import { VISIT_ACTIONS } from '../../models/visit.model';
import type { Visit, StatusChange } from '../../models/visit.model';

type VisitFilter = 'ALL' | 'PENDING' | 'CHECKED_IN';

@Component({
  selector: 'app-status-board',
  imports: [],
  templateUrl: './status-board.html',
  styleUrl: './status-board.scss'
})
export class StatusBoard {
  readonly visits = input<readonly Visit[]>([]);
  readonly statusChange = output<StatusChange>();

  readonly actions = VISIT_ACTIONS;
  readonly activeFilter = signal<VisitFilter>('ALL');

  readonly hostNames = new Map(
    HOSTS.map(host => [host.id, host.name])
  );

  readonly pendingVisits = computed(() =>
    this.visits().filter(visit => visit.state === 'PENDING')
  );

  readonly onPremisesVisits = computed(() =>
    this.visits().filter(visit => visit.state === 'CHECKED_IN')
  );

  // Reuse the filtered lists for both tab counts and table rows.
  readonly filteredVisits = computed(() => {
    switch (this.activeFilter()) {
      case 'PENDING':
        return this.pendingVisits();

      case 'CHECKED_IN':
        return this.onPremisesVisits();

      default:
        return this.visits();
    }
  });

  setFilter(filter: VisitFilter): void {
    this.activeFilter.set(filter);
  }
}