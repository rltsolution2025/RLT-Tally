import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HowToRecordReverseChargeEntriesInTallyprime } from './how-to-record-reverse-charge-entries-in-tallyprime';

describe('HowToRecordReverseChargeEntriesInTallyprime', () => {
  let component: HowToRecordReverseChargeEntriesInTallyprime;
  let fixture: ComponentFixture<HowToRecordReverseChargeEntriesInTallyprime>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HowToRecordReverseChargeEntriesInTallyprime]
    })
      .compileComponents();

    fixture = TestBed.createComponent(HowToRecordReverseChargeEntriesInTallyprime);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
