import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TallyprimeSkillsEmployersLookForInFreshers } from './tallyprime-skills-employers-look-for-in-freshers';

describe('TallyprimeSkillsEmployersLookForInFreshers', () => {
  let component: TallyprimeSkillsEmployersLookForInFreshers;
  let fixture: ComponentFixture<TallyprimeSkillsEmployersLookForInFreshers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TallyprimeSkillsEmployersLookForInFreshers]
    })
      .compileComponents();

    fixture = TestBed.createComponent(TallyprimeSkillsEmployersLookForInFreshers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
