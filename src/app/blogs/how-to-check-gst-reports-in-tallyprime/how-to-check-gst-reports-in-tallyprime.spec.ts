import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HowToCheckGstReportsInTallyprime } from './how-to-check-gst-reports-in-tallyprime';

describe('HowToCheckGstReportsInTallyprime', () => {
  let component: HowToCheckGstReportsInTallyprime;
  let fixture: ComponentFixture<HowToCheckGstReportsInTallyprime>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HowToCheckGstReportsInTallyprime]
    })
      .compileComponents();

    fixture = TestBed.createComponent(HowToCheckGstReportsInTallyprime);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
