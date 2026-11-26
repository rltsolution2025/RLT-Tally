import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WhatDoesATallyAccountantDoDaily } from './what-does-a-tally-accountant-do-daily';

describe('WhatDoesATallyAccountantDoDaily', () => {
  let component: WhatDoesATallyAccountantDoDaily;
  let fixture: ComponentFixture<WhatDoesATallyAccountantDoDaily>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WhatDoesATallyAccountantDoDaily]
    })
      .compileComponents();

    fixture = TestBed.createComponent(WhatDoesATallyAccountantDoDaily);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
