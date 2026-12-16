import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VisitorWizard } from './visitor-wizard';

describe('VisitorWizard', () => {
  let component: VisitorWizard;
  let fixture: ComponentFixture<VisitorWizard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VisitorWizard],
    }).compileComponents();

    fixture = TestBed.createComponent(VisitorWizard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
