import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TallyprimeSkillsForAccountingJobs } from './tallyprime-skills-for-accounting-jobs';

describe('TallyprimeSkillsForAccountingJobs', () => {
  let component: TallyprimeSkillsForAccountingJobs;
  let fixture: ComponentFixture<TallyprimeSkillsForAccountingJobs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TallyprimeSkillsForAccountingJobs]
    })
      .compileComponents();

    fixture = TestBed.createComponent(TallyprimeSkillsForAccountingJobs);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
