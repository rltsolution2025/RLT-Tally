import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HowToBackupAndRestoreCompanyDataInTallyprime } from './how-to-backup-and-restore-company-data-in-tallyprime';

describe('HowToBackupAndRestoreCompanyDataInTallyprime', () => {
  let component: HowToBackupAndRestoreCompanyDataInTallyprime;
  let fixture: ComponentFixture<HowToBackupAndRestoreCompanyDataInTallyprime>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HowToBackupAndRestoreCompanyDataInTallyprime]
    })
      .compileComponents();

    fixture = TestBed.createComponent(HowToBackupAndRestoreCompanyDataInTallyprime);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
