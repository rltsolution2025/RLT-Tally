import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GeneratePayslipsInTallyprime } from './generate-payslips-in-tallyprime';

describe('GeneratePayslipsInTallyprime', () => {
  let component: GeneratePayslipsInTallyprime;
  let fixture: ComponentFixture<GeneratePayslipsInTallyprime>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GeneratePayslipsInTallyprime]
    })
      .compileComponents();

    fixture = TestBed.createComponent(GeneratePayslipsInTallyprime);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
