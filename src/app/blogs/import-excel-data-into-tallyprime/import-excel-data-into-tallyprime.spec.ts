import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ImportExcelDataIntoTallyprime } from './import-excel-data-into-tallyprime';

describe('ImportExcelDataIntoTallyprime', () => {
  let component: ImportExcelDataIntoTallyprime;
  let fixture: ComponentFixture<ImportExcelDataIntoTallyprime>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImportExcelDataIntoTallyprime]
    })
      .compileComponents();

    fixture = TestBed.createComponent(ImportExcelDataIntoTallyprime);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
