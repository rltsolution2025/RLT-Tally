import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HowToUseTallyprimeRemoteAccess } from './how-to-use-tallyprime-remote-access';

describe('HowToUseTallyprimeRemoteAccess', () => {
  let component: HowToUseTallyprimeRemoteAccess;
  let fixture: ComponentFixture<HowToUseTallyprimeRemoteAccess>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HowToUseTallyprimeRemoteAccess]
    })
      .compileComponents();

    fixture = TestBed.createComponent(HowToUseTallyprimeRemoteAccess);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
