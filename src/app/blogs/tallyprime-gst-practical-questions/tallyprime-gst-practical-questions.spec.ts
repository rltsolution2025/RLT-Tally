import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TallyprimeGstPracticalQuestions } from './tallyprime-gst-practical-questions';

describe('TallyprimeGstPracticalQuestions', () => {
  let component: TallyprimeGstPracticalQuestions;
  let fixture: ComponentFixture<TallyprimeGstPracticalQuestions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TallyprimeGstPracticalQuestions]
    })
      .compileComponents();

    fixture = TestBed.createComponent(TallyprimeGstPracticalQuestions);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
