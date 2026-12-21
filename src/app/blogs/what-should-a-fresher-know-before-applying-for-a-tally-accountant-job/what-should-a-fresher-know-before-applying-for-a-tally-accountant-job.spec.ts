import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WhatShouldAFresherKnowBeforeApplyingForATallyAccountantJob } from './what-should-a-fresher-know-before-applying-for-a-tally-accountant-job';

describe('WhatShouldAFresherKnowBeforeApplyingForATallyAccountantJob', () => {
  let component: WhatShouldAFresherKnowBeforeApplyingForATallyAccountantJob;
  let fixture: ComponentFixture<WhatShouldAFresherKnowBeforeApplyingForATallyAccountantJob>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WhatShouldAFresherKnowBeforeApplyingForATallyAccountantJob]
    })
      .compileComponents();

    fixture = TestBed.createComponent(WhatShouldAFresherKnowBeforeApplyingForATallyAccountantJob);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
