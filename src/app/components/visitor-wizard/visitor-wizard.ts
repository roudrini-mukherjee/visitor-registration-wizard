import {
  Component,
  computed,
  inject,
  output,
  signal
} from '@angular/core';

import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidatorFn,
  Validators
} from '@angular/forms';

import { HOSTS, VISIT_PURPOSES } from '../../data/visit-options';
import type { VisitPurpose } from '../../data/visit-options';
import type { Host, VisitRegistration } from '../../models/visit.model';

// Supports 10 digits with an optional +91 or +91- prefix.
const CONTACT_PATTERN = /^(?:\+91-?)?\d{10}$/;

const validateName: ValidatorFn = (control) => {
  const name = (control.value ?? '').trim();

  if (!name) {
    return { required: true };
  }

  return name.length < 3 ? { shortName: true } : null;
};

@Component({
  selector: 'app-visitor-wizard',
  imports: [ReactiveFormsModule],
  templateUrl: './visitor-wizard.html',
  styleUrl: './visitor-wizard.scss'
})
export class VisitorWizard {
  private readonly fb = inject(FormBuilder).nonNullable;

  readonly registered = output<VisitRegistration>();

  readonly currentStep = signal<1 | 2 | 3>(1);
  readonly hostSearch = signal('');
  readonly registrationSuccess = signal(false);

  readonly purposes = VISIT_PURPOSES;

  // Each step has its own form group for independent validation.
  readonly visitorForm = this.fb.group({
    name: ['', validateName],
    contact: [
      '',
      [
        Validators.required,
        Validators.pattern(CONTACT_PATTERN)
      ]
    ]
  });

  readonly visitForm = this.fb.group({
    purpose: this.fb.control<VisitPurpose | ''>('', Validators.required),
    host: this.fb.control<Host | null>(null, Validators.required)
  });

  readonly visitor = this.visitorForm.controls;
  readonly visit = this.visitForm.controls;

  readonly filteredHosts = computed(() => {
    const search = this.hostSearch().trim().toLowerCase();

    return HOSTS.filter(host =>
      host.name.toLowerCase().includes(search)
    );
  });

  showError(control: AbstractControl): boolean {
    return control.invalid && (control.dirty || control.touched);
  }

  selectHost(
    host: Host,
    picker: HTMLDetailsElement,
    trigger: HTMLElement
  ): void {
    this.visit.host.setValue(host);
    this.visit.host.markAsDirty();
    this.closeHostPicker(picker, trigger);
  }

  closeHostPicker(
    picker: HTMLDetailsElement,
    trigger: HTMLElement
  ): void {
    picker.open = false;
    trigger.focus();
  }

  onHostPickerToggle(isOpen: boolean): void {
    if (!isOpen) {
      this.hostSearch.set('');
      this.visit.host.markAsTouched();
    }
  }

  goToVisitorDetails(): void {
    this.hostSearch.set('');
    this.currentStep.set(1);
  }

  goToVisitDetails(): void {
    if (this.visitorForm.invalid) {
      this.visitorForm.markAllAsTouched();
      return;
    }

    this.registrationSuccess.set(false);
    this.currentStep.set(2);
  }

  goToReview(): void {
    if (this.visitForm.invalid) {
      this.visitForm.markAllAsTouched();
      return;
    }

    this.hostSearch.set('');
    this.currentStep.set(3);
  }

  submitVisit(): void {
    if (this.currentStep() !== 3) {
      return;
    }

    if (this.visitorForm.invalid) {
      this.visitorForm.markAllAsTouched();
      this.goToVisitorDetails();
      return;
    }

    const { name, contact } = this.visitorForm.getRawValue();
    const { purpose, host } = this.visitForm.getRawValue();

    if (this.visitForm.invalid || !host || !purpose) {
      this.visitForm.markAllAsTouched();
      this.goToVisitDetails();
      return;
    }

    this.registered.emit({
      visitor: {
        name: name.trim(),
        contact
      },
      purpose,
      hostEmployee: host.id
    });

    this.resetWizard();
    this.registrationSuccess.set(true);
  }

  private resetWizard(): void {
    this.visitorForm.reset();
    this.visitForm.reset();
    this.hostSearch.set('');
    this.currentStep.set(1);
  }
}