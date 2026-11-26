import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HowToRecordGstSalesEntriesInTallyprime } from './how-to-record-gst-sales-entries-in-tallyprime';

describe('HowToRecordGstSalesEntriesInTallyprime', () => {
  let component: HowToRecordGstSalesEntriesInTallyprime;
  let fixture: ComponentFixture<HowToRecordGstSalesEntriesInTallyprime>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HowToRecordGstSalesEntriesInTallyprime]
    })
      .compileComponents();

    fixture = TestBed.createComponent(HowToRecordGstSalesEntriesInTallyprime);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
