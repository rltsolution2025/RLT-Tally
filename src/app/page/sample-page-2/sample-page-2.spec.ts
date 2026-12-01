import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SamplePage2 } from './sample-page-2';

describe('SamplePage2', () => {
  let component: SamplePage2;
  let fixture: ComponentFixture<SamplePage2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SamplePage2]
    })
      .compileComponents();

    fixture = TestBed.createComponent(SamplePage2);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
