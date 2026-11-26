import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TallyprimeEditLogHowItWorks } from './tallyprime-edit-log-how-it-works';

describe('TallyprimeEditLogHowItWorks', () => {
  let component: TallyprimeEditLogHowItWorks;
  let fixture: ComponentFixture<TallyprimeEditLogHowItWorks>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TallyprimeEditLogHowItWorks]
    })
      .compileComponents();

    fixture = TestBed.createComponent(TallyprimeEditLogHowItWorks);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
