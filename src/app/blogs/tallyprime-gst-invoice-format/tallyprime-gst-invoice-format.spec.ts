import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TallyprimeGstInvoiceFormat } from './tallyprime-gst-invoice-format';

describe('TallyprimeGstInvoiceFormat', () => {
  let component: TallyprimeGstInvoiceFormat;
  let fixture: ComponentFixture<TallyprimeGstInvoiceFormat>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TallyprimeGstInvoiceFormat]
    })
      .compileComponents();

    fixture = TestBed.createComponent(TallyprimeGstInvoiceFormat);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
