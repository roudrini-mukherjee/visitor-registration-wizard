import { TestBed } from '@angular/core/testing';
import { VisitService } from './visit.service';
import { VisitRegistration } from '../models/visit.model';

describe('VisitService', () => {
  let service: VisitService;

  const registration: VisitRegistration = {
    visitor: {
      name: 'Priya Singh',
      contact: '9876543210',
    },
    purpose: 'Meeting',
    hostEmployee: 'EMP-77',
  };

  beforeEach(() => {
    service = TestBed.inject(VisitService);
  });

  it('should start with an empty visitor list', () => {
    expect(service.visits()).toEqual([]);
  });

  it('should register a visitor with pending status', () => {
    service.registerVisit(registration);

    const visits = service.visits();

    expect(visits.length).toBe(1);
    expect(visits[0].visitor.name).toBe('Priya Singh');
    expect(visits[0].state).toBe('PENDING');
  });

  it('should allow multiple visitor registrations', () => {
    service.registerVisit(registration);

    service.registerVisit({
      ...registration,
      visitor: {
        name: 'Rahul Sharma',
        contact: '9876543211',
      },
    });

    const visits = service.visits();

    expect(visits.length).toBe(2);
    expect(visits[0].id).not.toBe(visits[1].id);
  });

  it('should allow approval, check-in and check-out', () => {
    service.registerVisit(registration);

    const id = service.visits()[0].id;

    service.changeStatus({ id, nextState: 'APPROVED' });
    expect(service.visits()[0].state).toBe('APPROVED');

    service.changeStatus({ id, nextState: 'CHECKED_IN' });
    expect(service.visits()[0].state).toBe('CHECKED_IN');

    service.changeStatus({ id, nextState: 'CHECKED_OUT' });
    expect(service.visits()[0].state).toBe('CHECKED_OUT');
  });

  it('should prevent check-in before approval', () => {
    service.registerVisit(registration);

    const id = service.visits()[0].id;

    service.changeStatus({ id, nextState: 'CHECKED_IN' });

    expect(service.visits()[0].state).toBe('PENDING');
  });

  it('should prevent further actions after rejection', () => {
    service.registerVisit(registration);

    const id = service.visits()[0].id;

    service.changeStatus({ id, nextState: 'DENIED' });
    expect(service.visits()[0].state).toBe('DENIED');

    service.changeStatus({ id, nextState: 'APPROVED' });
    expect(service.visits()[0].state).toBe('DENIED');
  });

  it('should prevent check-in after check-out', () => {
    service.registerVisit(registration);

    const id = service.visits()[0].id;

    service.changeStatus({ id, nextState: 'APPROVED' });
    service.changeStatus({ id, nextState: 'CHECKED_IN' });
    service.changeStatus({ id, nextState: 'CHECKED_OUT' });

    service.changeStatus({ id, nextState: 'CHECKED_IN' });

    expect(service.visits()[0].state).toBe('CHECKED_OUT');
  });
});