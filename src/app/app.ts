import { Component, inject } from '@angular/core';

import { VisitorWizard } from './components/visitor-wizard/visitor-wizard';
import { StatusBoard } from './components/status-board/status-board';
import { VisitService } from './services/visit.service';

@Component({
  selector: 'app-root',
  imports: [VisitorWizard, StatusBoard],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly visitService = inject(VisitService);
}