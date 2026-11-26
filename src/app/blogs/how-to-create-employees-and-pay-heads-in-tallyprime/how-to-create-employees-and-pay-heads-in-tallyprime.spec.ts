import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HowToCreateEmployeesAndPayHeadsInTallyprime } from './how-to-create-employees-and-pay-heads-in-tallyprime';

describe('HowToCreateEmployeesAndPayHeadsInTallyprime', () => {
  let component: HowToCreateEmployeesAndPayHeadsInTallyprime;
  let fixture: ComponentFixture<HowToCreateEmployeesAndPayHeadsInTallyprime>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HowToCreateEmployeesAndPayHeadsInTallyprime]
    })
      .compileComponents();

    fixture = TestBed.createComponent(HowToCreateEmployeesAndPayHeadsInTallyprime);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
