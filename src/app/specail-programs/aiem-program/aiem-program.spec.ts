import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AiemProgram } from './aiem-program';

describe('AiemProgram', () => {
  let component: AiemProgram;
  let fixture: ComponentFixture<AiemProgram>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AiemProgram]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AiemProgram);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
