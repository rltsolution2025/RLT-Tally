import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TallyAccountantInterviewPreparation } from './tally-accountant-interview-preparation';

describe('TallyAccountantInterviewPreparation', () => {
  let component: TallyAccountantInterviewPreparation;
  let fixture: ComponentFixture<TallyAccountantInterviewPreparation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TallyAccountantInterviewPreparation]
    })
      .compileComponents();

    fixture = TestBed.createComponent(TallyAccountantInterviewPreparation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
