import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TallyprimeDataSecurityBackupAccessControlEditLog } from './tallyprime-data-security-backup-access-control-edit-log';

describe('TallyprimeDataSecurityBackupAccessControlEditLog', () => {
  let component: TallyprimeDataSecurityBackupAccessControlEditLog;
  let fixture: ComponentFixture<TallyprimeDataSecurityBackupAccessControlEditLog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TallyprimeDataSecurityBackupAccessControlEditLog]
    })
      .compileComponents();

    fixture = TestBed.createComponent(TallyprimeDataSecurityBackupAccessControlEditLog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
