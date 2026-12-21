import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TallyAccountantVsAccountsExecutive } from './tally-accountant-vs-accounts-executive';

describe('TallyAccountantVsAccountsExecutive', () => {
  let component: TallyAccountantVsAccountsExecutive;
  let fixture: ComponentFixture<TallyAccountantVsAccountsExecutive>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TallyAccountantVsAccountsExecutive]
    })
      .compileComponents();

    fixture = TestBed.createComponent(TallyAccountantVsAccountsExecutive);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
