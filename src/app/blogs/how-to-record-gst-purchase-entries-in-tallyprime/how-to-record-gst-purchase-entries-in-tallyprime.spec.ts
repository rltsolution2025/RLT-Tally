import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HowToRecordGstPurchaseEntriesInTallyprime } from './how-to-record-gst-purchase-entries-in-tallyprime';

describe('HowToRecordGstPurchaseEntriesInTallyprime', () => {
  let component: HowToRecordGstPurchaseEntriesInTallyprime;
  let fixture: ComponentFixture<HowToRecordGstPurchaseEntriesInTallyprime>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HowToRecordGstPurchaseEntriesInTallyprime]
    })
      .compileComponents();

    fixture = TestBed.createComponent(HowToRecordGstPurchaseEntriesInTallyprime);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
