import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EssentialTallyprimeSkillsForAccountingCareers } from './essential-tallyprime-skills-for-accounting-careers';

describe('EssentialTallyprimeSkillsForAccountingCareers', () => {
  let component: EssentialTallyprimeSkillsForAccountingCareers;
  let fixture: ComponentFixture<EssentialTallyprimeSkillsForAccountingCareers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EssentialTallyprimeSkillsForAccountingCareers]
    })
      .compileComponents();

    fixture = TestBed.createComponent(EssentialTallyprimeSkillsForAccountingCareers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
