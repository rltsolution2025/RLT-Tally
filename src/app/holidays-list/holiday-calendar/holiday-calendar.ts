import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';

import {
  DEFAULT_HOLIDAY_YEAR,
  INDIAN_HOLIDAY_YEARS,
  getIndianStateBySlug,
  type IndianStateOrUT,
} from '../state-data';

type HolidayType = 'National' | 'Regional' | 'Optional';

type HolidayReligion =
  | 'Hindu'
  | 'Muslim'
  | 'Christian'
  | 'Jain'
  | 'Buddhist'
  | 'Sikh'
  | 'Parsi'
  | 'National'
  | 'Other';

type SortColumn = 'name' | 'month' | 'date' | 'day' | 'type';

interface Holiday {
  id: string;
  date: string; // YYYY-MM-DD
  name: string;
  type: HolidayType;
  religion: HolidayReligion;
  remarks: string;
}

@Component({
  selector: 'app-holiday-calendar',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './holiday-calendar.html',
  styleUrl: './holiday-calendar.css',
})
export class HolidayCalendar implements OnInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private routeSubscription?: Subscription;

  selectedState: IndianStateOrUT | undefined;
  selectedStateSlug = '';

  /** All nine calendar years are selectable for every state and UT. */
  readonly years: readonly number[] = INDIAN_HOLIDAY_YEARS;

  get availableYears(): readonly number[] {
    return this.years;
  }

  readonly months = [
    { value: 1, label: 'January' },
    { value: 2, label: 'February' },
    { value: 3, label: 'March' },
    { value: 4, label: 'April' },
    { value: 5, label: 'May' },
    { value: 6, label: 'June' },
    { value: 7, label: 'July' },
    { value: 8, label: 'August' },
    { value: 9, label: 'September' },
    { value: 10, label: 'October' },
    { value: 11, label: 'November' },
    { value: 12, label: 'December' },
  ];

  readonly holidayTypes: Array<'All' | HolidayType> = [
    'All',
    'National',
    'Regional',
    'Optional',
  ];

  readonly religions: Array<{ value: 'All' | HolidayReligion; label: string }> = [
    { value: 'All', label: 'All Religions' },
    { value: 'Hindu', label: 'Hindu' },
    { value: 'Muslim', label: 'Muslim' },
    { value: 'Christian', label: 'Christian' },
    { value: 'Jain', label: 'Jain' },
    { value: 'Buddhist', label: 'Buddhist' },
    { value: 'Sikh', label: 'Sikh' },
    { value: 'Parsi', label: 'Parsi' },
    { value: 'National', label: 'National / Secular' },
    { value: 'Other', label: 'Other / Cultural' },
  ];

  selectedYear = DEFAULT_HOLIDAY_YEAR;
  selectedMonth: number | 'All' = 'All';
  selectedType: 'All' | HolidayType = 'All';
  selectedReligion: 'All' | HolidayReligion = 'All';

  sortColumn: SortColumn = 'date';
  sortAscending = true;

  /**
   * Records supplied for 2019-2027. The same list is intentionally reused
   * for every state/UT because that is the requested display behaviour.
   * For an official state-wise calendar, replace this shared list with
   * separately verified records for each state/UT.
   */
  // Shared holiday records supplied for 2019-2027.
  // These same records are displayed for every selected state/Union Territory,
  // as requested. They are not independently verified state-specific notifications.
  private readonly sharedHolidayData: Holiday[] = [
    { id: '2019-01-01-1', date: '2019-01-01', name: 'New Year\'s Day', type: 'Regional', religion: 'Other', remarks: '-' },
    { id: '2019-01-15-2', date: '2019-01-15', name: 'Pongal', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2019-01-16-3', date: '2019-01-16', name: 'Thiruvalluvar Day', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2019-01-17-4', date: '2019-01-17', name: 'Uzhavar Thirunal', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2019-01-26-5', date: '2019-01-26', name: 'Republic Day', type: 'National', religion: 'National', remarks: '-' },
    { id: '2019-04-01-6', date: '2019-04-01', name: 'Annual Closing of Accounts for Commercial and Co-operative Banks', type: 'Regional', religion: 'Other', remarks: '-' },
    { id: '2019-04-06-7', date: '2019-04-06', name: 'Telugu New Year\'s Day', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2019-04-14-8', date: '2019-04-14', name: 'Tamil New Year\'s Day / Dr. B. R. Ambedkar\'s Birthday', type: 'Regional', religion: 'Other', remarks: '-' },
    { id: '2019-04-17-9', date: '2019-04-17', name: 'Mahavir Jayanti', type: 'Regional', religion: 'Jain', remarks: '-' },
    { id: '2019-04-19-10', date: '2019-04-19', name: 'Good Friday', type: 'Regional', religion: 'Christian', remarks: '-' },
    { id: '2019-05-01-11', date: '2019-05-01', name: 'May Day', type: 'Regional', religion: 'Other', remarks: '-' },
    { id: '2019-06-05-12', date: '2019-06-05', name: 'Ramzan (Idul Fitr)', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2019-08-12-13', date: '2019-08-12', name: 'Bakrid (Idul Azha)', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2019-08-15-14', date: '2019-08-15', name: 'Independence Day', type: 'National', religion: 'National', remarks: '-' },
    { id: '2019-08-23-15', date: '2019-08-23', name: 'Krishna Jayanthi', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2019-09-02-16', date: '2019-09-02', name: 'Vinayakar Chathurthi', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2019-09-10-17', date: '2019-09-10', name: 'Muharram', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2019-10-02-18', date: '2019-10-02', name: 'Gandhi Jayanti', type: 'National', religion: 'National', remarks: '-' },
    { id: '2019-10-07-19', date: '2019-10-07', name: 'Ayutha Pooja', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2019-10-08-20', date: '2019-10-08', name: 'Vijaya Dasami', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2019-10-27-21', date: '2019-10-27', name: 'Deepavali', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2019-11-10-22', date: '2019-11-10', name: 'Milad-un-Nabi', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2019-12-25-23', date: '2019-12-25', name: 'Christmas', type: 'Regional', religion: 'Christian', remarks: '-' },
    { id: '2020-01-01-1', date: '2020-01-01', name: 'New Year\'s Day', type: 'Regional', religion: 'Other', remarks: '-' },
    { id: '2020-01-15-2', date: '2020-01-15', name: 'Pongal', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2020-01-16-3', date: '2020-01-16', name: 'Thiruvalluvar Day', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2020-01-17-4', date: '2020-01-17', name: 'Uzhavar Thirunal', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2020-01-26-5', date: '2020-01-26', name: 'Republic Day', type: 'National', religion: 'National', remarks: '-' },
    { id: '2020-03-25-6', date: '2020-03-25', name: 'Telugu New Year\'s Day', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2020-04-06-7', date: '2020-04-06', name: 'Mahavir Jayanti', type: 'Regional', religion: 'Jain', remarks: '-' },
    { id: '2020-04-10-8', date: '2020-04-10', name: 'Good Friday', type: 'Regional', religion: 'Christian', remarks: '-' },
    { id: '2020-04-14-9', date: '2020-04-14', name: 'Tamil New Year\'s Day / Dr. B. R. Ambedkar\'s Birthday', type: 'Regional', religion: 'Other', remarks: '-' },
    { id: '2020-05-01-10', date: '2020-05-01', name: 'May Day', type: 'Regional', religion: 'Other', remarks: '-' },
    { id: '2020-05-25-11', date: '2020-05-25', name: 'Ramzan (Idul Fitr)', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2020-08-01-12', date: '2020-08-01', name: 'Bakrid (Idul Azha)', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2020-08-11-13', date: '2020-08-11', name: 'Krishna Jayanthi', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2020-08-15-14', date: '2020-08-15', name: 'Independence Day', type: 'National', religion: 'National', remarks: '-' },
    { id: '2020-08-22-15', date: '2020-08-22', name: 'Vinayakar Chathurthi', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2020-08-30-16', date: '2020-08-30', name: 'Muharram', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2020-10-02-17', date: '2020-10-02', name: 'Gandhi Jayanti', type: 'National', religion: 'National', remarks: '-' },
    { id: '2020-10-25-18', date: '2020-10-25', name: 'Ayutha Pooja', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2020-10-26-19', date: '2020-10-26', name: 'Vijaya Dasami', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2020-10-30-20', date: '2020-10-30', name: 'Milad-un-Nabi', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2020-11-14-21', date: '2020-11-14', name: 'Deepavali', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2020-12-25-22', date: '2020-12-25', name: 'Christmas', type: 'Regional', religion: 'Christian', remarks: '-' },
    { id: '2021-01-01-1', date: '2021-01-01', name: 'New Year\'s Day', type: 'Regional', religion: 'Other', remarks: '-' },
    { id: '2021-01-14-2', date: '2021-01-14', name: 'Pongal', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2021-01-15-3', date: '2021-01-15', name: 'Thiruvalluvar Day', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2021-01-16-4', date: '2021-01-16', name: 'Uzhavar Thirunal', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2021-01-26-5', date: '2021-01-26', name: 'Republic Day', type: 'National', religion: 'National', remarks: '-' },
    { id: '2021-04-01-6', date: '2021-04-01', name: 'Annual Closing of Accounts for Commercial and Co-operative Banks', type: 'Regional', religion: 'Other', remarks: '-' },
    { id: '2021-04-02-7', date: '2021-04-02', name: 'Good Friday', type: 'Regional', religion: 'Christian', remarks: '-' },
    { id: '2021-04-13-8', date: '2021-04-13', name: 'Telugu New Year\'s Day', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2021-04-14-9', date: '2021-04-14', name: 'Tamil New Year\'s Day / Dr. B. R. Ambedkar\'s Birthday', type: 'Regional', religion: 'Other', remarks: '-' },
    { id: '2021-04-25-10', date: '2021-04-25', name: 'Mahavir Jayanti', type: 'Regional', religion: 'Jain', remarks: '-' },
    { id: '2021-05-01-11', date: '2021-05-01', name: 'May Day', type: 'Regional', religion: 'Other', remarks: '-' },
    { id: '2021-05-14-12', date: '2021-05-14', name: 'Ramzan (Idul Fitr)', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2021-07-21-13', date: '2021-07-21', name: 'Bakrid (Idul Azha)', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2021-08-15-14', date: '2021-08-15', name: 'Independence Day', type: 'National', religion: 'National', remarks: '-' },
    { id: '2021-08-20-15', date: '2021-08-20', name: 'Muharram', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2021-08-30-16', date: '2021-08-30', name: 'Krishna Jayanthi', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2021-09-10-17', date: '2021-09-10', name: 'Vinayakar Chathurthi', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2021-10-02-18', date: '2021-10-02', name: 'Gandhi Jayanti', type: 'National', religion: 'National', remarks: '-' },
    { id: '2021-10-14-19', date: '2021-10-14', name: 'Ayutha Pooja', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2021-10-15-20', date: '2021-10-15', name: 'Vijaya Dasami', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2021-10-19-21', date: '2021-10-19', name: 'Milad-un-Nabi', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2021-11-04-22', date: '2021-11-04', name: 'Deepavali', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2021-12-25-23', date: '2021-12-25', name: 'Christmas', type: 'Regional', religion: 'Christian', remarks: '-' },
    { id: '2022-01-01-1', date: '2022-01-01', name: 'New Year\'s Day', type: 'Regional', religion: 'Other', remarks: '-' },
    { id: '2022-01-14-2', date: '2022-01-14', name: 'Pongal', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2022-01-15-3', date: '2022-01-15', name: 'Thiruvalluvar Day', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2022-01-16-4', date: '2022-01-16', name: 'Uzhavar Thirunal', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2022-01-18-5', date: '2022-01-18', name: 'Thai Poosam', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2022-01-26-6', date: '2022-01-26', name: 'Republic Day', type: 'National', religion: 'National', remarks: '-' },
    { id: '2022-04-01-7', date: '2022-04-01', name: 'Annual Closing of Accounts for Commercial and Co-operative Banks', type: 'Regional', religion: 'Other', remarks: '-' },
    { id: '2022-04-02-8', date: '2022-04-02', name: 'Telugu New Year\'s Day', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2022-04-14-9', date: '2022-04-14', name: 'Tamil New Year\'s Day / Dr. B. R. Ambedkar\'s Birthday / Mahavir Jayanti', type: 'Regional', religion: 'Other', remarks: '-' },
    { id: '2022-04-15-10', date: '2022-04-15', name: 'Good Friday', type: 'Regional', religion: 'Christian', remarks: '-' },
    { id: '2022-05-01-11', date: '2022-05-01', name: 'May Day', type: 'Regional', religion: 'Other', remarks: '-' },
    { id: '2022-05-03-12', date: '2022-05-03', name: 'Ramzan (Eid-ul-Fitr)', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2022-07-10-13', date: '2022-07-10', name: 'Bakrid (Id-ul-Azha)', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2022-08-09-14', date: '2022-08-09', name: 'Muharram', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2022-08-15-15', date: '2022-08-15', name: 'Independence Day', type: 'National', religion: 'National', remarks: '-' },
    { id: '2022-08-19-16', date: '2022-08-19', name: 'Krishna Jayanthi', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2022-08-31-17', date: '2022-08-31', name: 'Vinayakar Chathurthi', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2022-10-02-18', date: '2022-10-02', name: 'Gandhi Jayanti', type: 'National', religion: 'National', remarks: '-' },
    { id: '2022-10-04-19', date: '2022-10-04', name: 'Ayutha Pooja', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2022-10-05-20', date: '2022-10-05', name: 'Vijaya Dasami', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2022-10-09-21', date: '2022-10-09', name: 'Milad-un-Nabi', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2022-10-24-22', date: '2022-10-24', name: 'Deepavali', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2022-12-25-23', date: '2022-12-25', name: 'Christmas', type: 'Regional', religion: 'Christian', remarks: '-' },
    { id: '2023-01-01-1', date: '2023-01-01', name: 'New Year\'s Day', type: 'Regional', religion: 'Other', remarks: '-' },
    { id: '2023-01-15-2', date: '2023-01-15', name: 'Pongal', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2023-01-16-3', date: '2023-01-16', name: 'Thiruvalluvar Day', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2023-01-17-4', date: '2023-01-17', name: 'Uzhavar Thirunal', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2023-01-26-5', date: '2023-01-26', name: 'Republic Day', type: 'National', religion: 'National', remarks: '-' },
    { id: '2023-02-05-6', date: '2023-02-05', name: 'Thai Poosam', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2023-03-22-7', date: '2023-03-22', name: 'Telugu New Year\'s Day', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2023-04-04-8', date: '2023-04-04', name: 'Mahavir Jayanti', type: 'Regional', religion: 'Jain', remarks: '-' },
    { id: '2023-04-07-9', date: '2023-04-07', name: 'Good Friday', type: 'Regional', religion: 'Christian', remarks: '-' },
    { id: '2023-04-14-10', date: '2023-04-14', name: 'Tamil New Year\'s Day / Dr. B. R. Ambedkar\'s Birthday', type: 'Regional', religion: 'Other', remarks: '-' },
    { id: '2023-04-22-11', date: '2023-04-22', name: 'Ramzan (Idul Fitr)', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2023-05-01-12', date: '2023-05-01', name: 'May Day', type: 'Regional', religion: 'Other', remarks: '-' },
    { id: '2023-06-29-13', date: '2023-06-29', name: 'Bakrid (Idul Azha)', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2023-07-29-14', date: '2023-07-29', name: 'Muharram', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2023-08-15-15', date: '2023-08-15', name: 'Independence Day', type: 'National', religion: 'National', remarks: '-' },
    { id: '2023-09-06-16', date: '2023-09-06', name: 'Krishna Jayanthi', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2023-09-18-17', date: '2023-09-18', name: 'Vinayakar Chathurthi', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2023-09-28-18', date: '2023-09-28', name: 'Milad-un-Nabi', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2023-10-02-19', date: '2023-10-02', name: 'Gandhi Jayanti', type: 'National', religion: 'National', remarks: '-' },
    { id: '2023-10-23-20', date: '2023-10-23', name: 'Ayutha Pooja', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2023-10-24-21', date: '2023-10-24', name: 'Vijaya Dasami', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2023-11-12-22', date: '2023-11-12', name: 'Deepavali', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2023-12-25-23', date: '2023-12-25', name: 'Christmas', type: 'Regional', religion: 'Christian', remarks: '-' },
    { id: '2024-01-01-1', date: '2024-01-01', name: 'New Year\'s Day', type: 'Regional', religion: 'Other', remarks: '-' },
    { id: '2024-01-15-2', date: '2024-01-15', name: 'Pongal', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2024-01-16-3', date: '2024-01-16', name: 'Thiruvalluvar Day', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2024-01-17-4', date: '2024-01-17', name: 'Uzhavar Thirunal', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2024-01-25-5', date: '2024-01-25', name: 'Thai Poosam', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2024-01-26-6', date: '2024-01-26', name: 'Republic Day', type: 'National', religion: 'National', remarks: '-' },
    { id: '2024-03-29-7', date: '2024-03-29', name: 'Good Friday', type: 'Regional', religion: 'Christian', remarks: '-' },
    { id: '2024-04-09-8', date: '2024-04-09', name: 'Telugu New Year\'s Day', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2024-04-11-9', date: '2024-04-11', name: 'Ramzan (Eid-ul-Fitr)', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2024-04-14-10', date: '2024-04-14', name: 'Tamil New Year\'s Day / Dr. B. R. Ambedkar\'s Birthday', type: 'Regional', religion: 'Other', remarks: '-' },
    { id: '2024-04-21-11', date: '2024-04-21', name: 'Mahavir Jayanti', type: 'Regional', religion: 'Jain', remarks: '-' },
    { id: '2024-05-01-12', date: '2024-05-01', name: 'May Day', type: 'Regional', religion: 'Other', remarks: '-' },
    { id: '2024-06-17-13', date: '2024-06-17', name: 'Bakrid (Id-ul-Azha)', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2024-07-17-14', date: '2024-07-17', name: 'Muharram', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2024-08-15-15', date: '2024-08-15', name: 'Independence Day', type: 'National', religion: 'National', remarks: '-' },
    { id: '2024-08-26-16', date: '2024-08-26', name: 'Krishna Jayanthi', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2024-09-07-17', date: '2024-09-07', name: 'Vinayakar Chathurthi', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2024-09-16-18', date: '2024-09-16', name: 'Milad-un-Nabi', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2024-10-02-19', date: '2024-10-02', name: 'Gandhi Jayanti', type: 'National', religion: 'National', remarks: '-' },
    { id: '2024-10-11-20', date: '2024-10-11', name: 'Ayutha Pooja', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2024-10-12-21', date: '2024-10-12', name: 'Vijaya Dasami', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2024-10-31-22', date: '2024-10-31', name: 'Deepavali', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2024-12-25-23', date: '2024-12-25', name: 'Christmas', type: 'Regional', religion: 'Christian', remarks: '-' },
    { id: '2025-01-01-1', date: '2025-01-01', name: 'New Year\'s Day', type: 'Optional', religion: 'Other', remarks: '-' },
    { id: '2025-01-14-2', date: '2025-01-14', name: 'Pongal', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2025-01-15-3', date: '2025-01-15', name: 'Thiruvalluvar Day', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2025-01-16-4', date: '2025-01-16', name: 'Uzhavar Thirunal', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2025-01-26-5', date: '2025-01-26', name: 'Republic Day', type: 'National', religion: 'National', remarks: '-' },
    { id: '2025-02-11-6', date: '2025-02-11', name: 'Thai Poosam', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2025-03-30-7', date: '2025-03-30', name: 'Telugu New Year\'s Day', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2025-03-31-8', date: '2025-03-31', name: 'Ramzan (Idul Fitr)', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2025-04-01-9', date: '2025-04-01', name: 'Annual Closing of Accounts for Commercial and Co-operative Banks', type: 'Regional', religion: 'Other', remarks: '-' },
    { id: '2025-04-10-10', date: '2025-04-10', name: 'Mahavir Jayanti', type: 'Regional', religion: 'Jain', remarks: '-' },
    { id: '2025-04-14-11', date: '2025-04-14', name: 'Tamil New Year\'s Day / Dr. B. R. Ambedkar\'s Birthday', type: 'Regional', religion: 'Other', remarks: '-' },
    { id: '2025-04-18-12', date: '2025-04-18', name: 'Good Friday', type: 'Regional', religion: 'Christian', remarks: '-' },
    { id: '2025-05-01-13', date: '2025-05-01', name: 'May Day', type: 'Regional', religion: 'Other', remarks: '-' },
    { id: '2025-06-07-14', date: '2025-06-07', name: 'Bakrid (Idul Azha)', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2025-07-06-15', date: '2025-07-06', name: 'Muharram', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2025-08-15-16', date: '2025-08-15', name: 'Independence Day', type: 'National', religion: 'National', remarks: '-' },
    { id: '2025-08-16-17', date: '2025-08-16', name: 'Krishna Jayanthi', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2025-08-27-18', date: '2025-08-27', name: 'Vinayakar Chathurthi', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2025-09-05-19', date: '2025-09-05', name: 'Milad-un-Nabi', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2025-10-01-20', date: '2025-10-01', name: 'Ayutha Pooja', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2025-10-02-21', date: '2025-10-02', name: 'Vijaya Dasami', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2025-10-02-22', date: '2025-10-02', name: 'Gandhi Jayanti', type: 'National', religion: 'National', remarks: '-' },
    { id: '2025-10-20-23', date: '2025-10-20', name: 'Deepavali', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2025-12-25-24', date: '2025-12-25', name: 'Christmas', type: 'Regional', religion: 'Christian', remarks: '-' },
    { id: '2026-01-01-1', date: '2026-01-01', name: 'New Year\'s Day', type: 'Regional', religion: 'Other', remarks: '-' },
    { id: '2026-01-15-2', date: '2026-01-15', name: 'Pongal', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2026-01-16-3', date: '2026-01-16', name: 'Thiruvalluvar Day', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2026-01-17-4', date: '2026-01-17', name: 'Uzhavar Thirunal', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2026-01-26-5', date: '2026-01-26', name: 'Republic Day', type: 'National', religion: 'National', remarks: '-' },
    { id: '2026-02-01-6', date: '2026-02-01', name: 'Thai Poosam', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2026-03-19-7', date: '2026-03-19', name: 'Telugu New Year\'s Day', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2026-03-21-8', date: '2026-03-21', name: 'Ramzan (Idul Fitr)', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2026-03-31-9', date: '2026-03-31', name: 'Mahavir Jayanti', type: 'Regional', religion: 'Jain', remarks: '-' },
    { id: '2026-04-01-10', date: '2026-04-01', name: 'Annual Closing of Accounts for Commercial and Co-operative Banks', type: 'Regional', religion: 'Other', remarks: '-' },
    { id: '2026-04-03-11', date: '2026-04-03', name: 'Good Friday', type: 'Regional', religion: 'Christian', remarks: '-' },
    { id: '2026-04-14-12', date: '2026-04-14', name: 'Tamil New Year\'s Day / Dr. B. R. Ambedkar\'s Birthday', type: 'Regional', religion: 'Other', remarks: '-' },
    { id: '2026-05-01-13', date: '2026-05-01', name: 'May Day', type: 'Regional', religion: 'Other', remarks: '-' },
    { id: '2026-05-28-14', date: '2026-05-28', name: 'Bakrid (Id-ul-Azha)', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2026-06-26-15', date: '2026-06-26', name: 'Muharram', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2026-08-15-16', date: '2026-08-15', name: 'Independence Day', type: 'National', religion: 'National', remarks: '-' },
    { id: '2026-08-26-17', date: '2026-08-26', name: 'Milad-un-Nabi (Prophet\'s Birthday)', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2026-09-04-18', date: '2026-09-04', name: 'Krishna Jayanthi', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2026-09-14-19', date: '2026-09-14', name: 'Vinayakar Chathurthi', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2026-10-02-20', date: '2026-10-02', name: 'Gandhi Jayanti', type: 'National', religion: 'National', remarks: '-' },
    { id: '2026-10-19-21', date: '2026-10-19', name: 'Ayutha Pooja', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2026-10-20-22', date: '2026-10-20', name: 'Vijaya Dasami', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2026-11-08-23', date: '2026-11-08', name: 'Deepavali', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2026-12-25-24', date: '2026-12-25', name: 'Christmas', type: 'Regional', religion: 'Christian', remarks: '-' },
    { id: '2027-01-01-1', date: '2027-01-01', name: 'New Year\'s Day', type: 'Regional', religion: 'Other', remarks: '-' },
    { id: '2027-01-15-2', date: '2027-01-15', name: 'Pongal', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2027-01-16-3', date: '2027-01-16', name: 'Thiruvalluvar Day', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2027-01-17-4', date: '2027-01-17', name: 'Uzhavar Thirunal', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2027-01-22-5', date: '2027-01-22', name: 'Thai Poosam', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2027-01-26-6', date: '2027-01-26', name: 'Republic Day', type: 'National', religion: 'National', remarks: '-' },
    { id: '2027-03-10-7', date: '2027-03-10', name: 'Ramzan (Idul Fitr)', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2027-03-26-8', date: '2027-03-26', name: 'Good Friday', type: 'Regional', religion: 'Christian', remarks: '-' },
    { id: '2027-04-01-9', date: '2027-04-01', name: 'Annual Closing of Accounts for Commercial and Co-operative Banks', type: 'Regional', religion: 'Other', remarks: '-' },
    { id: '2027-04-07-10', date: '2027-04-07', name: 'Telugu New Year\'s Day', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2027-04-14-11', date: '2027-04-14', name: 'Tamil New Year\'s Day / Dr. B. R. Ambedkar\'s Birthday', type: 'Regional', religion: 'Other', remarks: '-' },
    { id: '2027-04-19-12', date: '2027-04-19', name: 'Mahavir Jayanti', type: 'Regional', religion: 'Jain', remarks: '-' },
    { id: '2027-05-01-13', date: '2027-05-01', name: 'May Day', type: 'Regional', religion: 'Other', remarks: '-' },
    { id: '2027-05-17-14', date: '2027-05-17', name: 'Bakrid (Idul Azha)', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2027-06-15-15', date: '2027-06-15', name: 'Muharram (Yaum-E-Shahadat)', type: 'Regional', religion: 'Muslim', remarks: '-' },
    { id: '2027-08-15-16', date: '2027-08-15', name: 'Independence Day', type: 'National', religion: 'National', remarks: '-' },
    { id: '2027-08-25-17', date: '2027-08-25', name: 'Krishna Jayanthi', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2027-09-04-18', date: '2027-09-04', name: 'Vinayakar Chathurthi', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2027-10-02-19', date: '2027-10-02', name: 'Gandhi Jayanti', type: 'National', religion: 'National', remarks: '-' },
    { id: '2027-10-08-20', date: '2027-10-08', name: 'Ayutha Pooja', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2027-10-09-21', date: '2027-10-09', name: 'Vijaya Dasami', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2027-10-28-22', date: '2027-10-28', name: 'Deepavali', type: 'Regional', religion: 'Hindu', remarks: '-' },
    { id: '2027-12-25-23', date: '2027-12-25', name: 'Christmas', type: 'Regional', religion: 'Christian', remarks: '-' }
  ];

  /**
   * Build state-scoped IDs when a state is selected. The holiday details stay
   * unchanged, while IDs remain unique for the selected state's rows.
   */
  private stateHolidayRecords: Holiday[] = [];

  ngOnInit(): void {
    this.routeSubscription = this.route.paramMap.subscribe(params => {
      const stateSlug = params.get('state') ?? '';
      const state = getIndianStateBySlug(stateSlug);

      // The URL must contain a valid state slug from state-data.ts.
      if (!state) {
        void this.router.navigate(['/holiday_list'], { replaceUrl: true });
        return;
      }

      this.selectedState = state;
      this.selectedStateSlug = state.slug;

      // Reuse the supplied 2019-2027 records for every selected state/UT.
      this.stateHolidayRecords = this.sharedHolidayData.map(holiday => ({
        ...holiday,
        id: `${state.slug}-${holiday.id}`,
      }));

      const routeYearValue = params.get('year');
      const routeYear = routeYearValue ? Number(routeYearValue) : NaN;

      // All states support the same 2019-2027 year range.
      if (!this.availableYears.includes(routeYear)) {
        void this.router.navigate(
          ['/holiday_list', state.slug, DEFAULT_HOLIDAY_YEAR],
          { replaceUrl: true },
        );
        return;
      }

      this.selectedYear = routeYear;
      this.resetFilters();
    });
  }

  ngOnDestroy(): void {
    this.routeSubscription?.unsubscribe();
  }

  /** Returns the shared 2019-2027 records for the currently selected state. */
  get holidays(): Holiday[] {
    return this.stateHolidayRecords;
  }

  get hasStateSpecificHolidayData(): boolean {
    return this.holidays.length > 0;
  }

  get filteredHolidays(): Holiday[] {
    return this.holidays.filter(holiday => {
      const holidayYear = this.getYearNumber(holiday.date);
      const holidayMonth = this.getMonthNumber(holiday.date);

      const matchesYear = holidayYear === this.selectedYear;
      const matchesMonth =
        this.selectedMonth === 'All' || holidayMonth === this.selectedMonth;
      const matchesType =
        this.selectedType === 'All' || holiday.type === this.selectedType;
      const matchesReligion =
        this.selectedReligion === 'All' || holiday.religion === this.selectedReligion;

      return matchesYear && matchesMonth && matchesType && matchesReligion;
    });
  }

  get sortedHolidays(): Holiday[] {
    const rows = [...this.filteredHolidays];

    rows.sort((a, b) => {
      const left = this.getSortValue(a, this.sortColumn);
      const right = this.getSortValue(b, this.sortColumn);

      const comparison =
        typeof left === 'number' && typeof right === 'number'
          ? left - right
          : String(left).localeCompare(String(right));

      return this.sortAscending ? comparison : -comparison;
    });

    return rows;
  }

  get effectiveFrom(): string {
    return `1st Jan, ${this.selectedYear}`;
  }

  onYearChange(value: number | string): void {
    const year = Number(value);

    if (this.selectedState && this.availableYears.includes(year)) {
      void this.router.navigate([
        '/holiday_list',
        this.selectedState.slug,
        year,
      ]);
    }
  }

  resetFilters(): void {
    this.selectedMonth = 'All';
    this.selectedType = 'All';
    this.selectedReligion = 'All';
    this.sortColumn = 'date';
    this.sortAscending = true;
  }

  sortBy(column: SortColumn): void {
    if (this.sortColumn === column) {
      this.sortAscending = !this.sortAscending;
      return;
    }

    this.sortColumn = column;
    this.sortAscending = true;
  }

  isSortedBy(column: SortColumn): boolean {
    return this.sortColumn === column;
  }

  formatDate(isoDate: string): string {
    const [year, month, day] = isoDate.split('-');
    return `${day}-${month}-${year}`;
  }

  getMonthShort(isoDate: string): string {
    const month = this.getMonthNumber(isoDate);
    return this.months.find(item => item.value === month)?.label.slice(0, 3) ?? '';
  }

  getWeekday(isoDate: string): string {
    const [year, month, day] = isoDate.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    return date.toLocaleDateString('en-IN', { weekday: 'long' });
  }

  private getYearNumber(isoDate: string): number {
    return Number(isoDate.slice(0, 4));
  }

  private getMonthNumber(isoDate: string): number {
    return Number(isoDate.slice(5, 7));
  }

  private getSortValue(holiday: Holiday, column: SortColumn): string | number {
    switch (column) {
      case 'name':
        return holiday.name.toLocaleLowerCase();
      case 'month':
        return this.getMonthNumber(holiday.date);
      case 'date':
        return holiday.date;
      case 'day':
        return this.getWeekday(holiday.date);
      case 'type':
        return holiday.type;
    }
  }
}
