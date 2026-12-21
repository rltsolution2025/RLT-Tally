import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TallyOperatorVsAccountant } from './tally-operator-vs-accountant';

describe('TallyOperatorVsAccountant', () => {
  let component: TallyOperatorVsAccountant;
  let fixture: ComponentFixture<TallyOperatorVsAccountant>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TallyOperatorVsAccountant]
    })
      .compileComponents();

    fixture = TestBed.createComponent(TallyOperatorVsAccountant);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
