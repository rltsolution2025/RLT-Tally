import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HolidayStateList } from './holiday-state-list';

describe('HolidayStateList', () => {
  let component: HolidayStateList;
  let fixture: ComponentFixture<HolidayStateList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HolidayStateList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HolidayStateList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
