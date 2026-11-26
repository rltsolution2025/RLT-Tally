import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HowToCorrectGstErrorsInTallyprime } from './how-to-correct-gst-errors-in-tallyprime';

describe('HowToCorrectGstErrorsInTallyprime', () => {
  let component: HowToCorrectGstErrorsInTallyprime;
  let fixture: ComponentFixture<HowToCorrectGstErrorsInTallyprime>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HowToCorrectGstErrorsInTallyprime]
    })
      .compileComponents();

    fixture = TestBed.createComponent(HowToCorrectGstErrorsInTallyprime);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
