import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HowToHandleInputTaxCreditInTallyprime } from './how-to-handle-input-tax-credit-in-tallyprime';

describe('HowToHandleInputTaxCreditInTallyprime', () => {
  let component: HowToHandleInputTaxCreditInTallyprime;
  let fixture: ComponentFixture<HowToHandleInputTaxCreditInTallyprime>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HowToHandleInputTaxCreditInTallyprime]
    })
      .compileComponents();

    fixture = TestBed.createComponent(HowToHandleInputTaxCreditInTallyprime);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
