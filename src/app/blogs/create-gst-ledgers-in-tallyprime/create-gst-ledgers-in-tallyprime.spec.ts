import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CreateGstLedgersInTallyprime } from './create-gst-ledgers-in-tallyprime';

describe('CreateGstLedgersInTallyprime', () => {
  let component: CreateGstLedgersInTallyprime;
  let fixture: ComponentFixture<CreateGstLedgersInTallyprime>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateGstLedgersInTallyprime]
    })
      .compileComponents();

    fixture = TestBed.createComponent(CreateGstLedgersInTallyprime);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
