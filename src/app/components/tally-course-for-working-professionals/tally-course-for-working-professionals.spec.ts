import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TallyCourseForWorkingProfessionals } from './tally-course-for-working-professionals';

describe('TallyCourseForWorkingProfessionals', () => {
  let component: TallyCourseForWorkingProfessionals;
  let fixture: ComponentFixture<TallyCourseForWorkingProfessionals>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TallyCourseForWorkingProfessionals]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TallyCourseForWorkingProfessionals);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
