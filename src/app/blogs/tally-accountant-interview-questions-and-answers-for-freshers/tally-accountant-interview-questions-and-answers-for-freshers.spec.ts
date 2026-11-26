import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TallyAccountantInterviewQuestionsAndAnswersForFreshers } from './tally-accountant-interview-questions-and-answers-for-freshers';

describe('TallyAccountantInterviewQuestionsAndAnswersForFreshers', () => {
  let component: TallyAccountantInterviewQuestionsAndAnswersForFreshers;
  let fixture: ComponentFixture<TallyAccountantInterviewQuestionsAndAnswersForFreshers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TallyAccountantInterviewQuestionsAndAnswersForFreshers]
    })
      .compileComponents();

    fixture = TestBed.createComponent(TallyAccountantInterviewQuestionsAndAnswersForFreshers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
