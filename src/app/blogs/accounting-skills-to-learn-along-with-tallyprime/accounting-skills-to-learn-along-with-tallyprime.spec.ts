import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AccountingSkillsToLearnAlongWithTallyprime } from './accounting-skills-to-learn-along-with-tallyprime';

describe('AccountingSkillsToLearnAlongWithTallyprime', () => {
  let component: AccountingSkillsToLearnAlongWithTallyprime;
  let fixture: ComponentFixture<AccountingSkillsToLearnAlongWithTallyprime>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountingSkillsToLearnAlongWithTallyprime]
    })
      .compileComponents();

    fixture = TestBed.createComponent(AccountingSkillsToLearnAlongWithTallyprime);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
