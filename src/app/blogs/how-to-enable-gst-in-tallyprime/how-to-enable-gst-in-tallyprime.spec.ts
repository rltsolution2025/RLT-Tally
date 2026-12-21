import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HowToEnableGstInTallyprime } from './how-to-enable-gst-in-tallyprime';

describe('HowToEnableGstInTallyprime', () => {
  let component: HowToEnableGstInTallyprime;
  let fixture: ComponentFixture<HowToEnableGstInTallyprime>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HowToEnableGstInTallyprime]
    })
      .compileComponents();

    fixture = TestBed.createComponent(HowToEnableGstInTallyprime);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
