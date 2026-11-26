import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HowToSplitCompanyDataInTallyprime } from './how-to-split-company-data-in-tallyprime';

describe('HowToSplitCompanyDataInTallyprime', () => {
  let component: HowToSplitCompanyDataInTallyprime;
  let fixture: ComponentFixture<HowToSplitCompanyDataInTallyprime>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HowToSplitCompanyDataInTallyprime]
    })
      .compileComponents();

    fixture = TestBed.createComponent(HowToSplitCompanyDataInTallyprime);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
