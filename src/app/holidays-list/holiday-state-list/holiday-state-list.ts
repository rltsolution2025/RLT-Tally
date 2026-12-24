import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  DEFAULT_HOLIDAY_YEAR,
  INDIAN_HOLIDAY_YEARS,
  INDIAN_STATES_AND_UTS,
  type IndianStateOrUT,
} from '../state-data';

@Component({
  selector: 'app-holiday-state-list',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './holiday-state-list.html',
  styleUrl: './holiday-state-list.css',
})
export class HolidayStateList {

  readonly states: readonly IndianStateOrUT[] =
    INDIAN_STATES_AND_UTS;

  readonly years: readonly number[] =
    INDIAN_HOLIDAY_YEARS;

  selectedYear = DEFAULT_HOLIDAY_YEAR;

  searchTerm = '';

  get filteredStates(): readonly IndianStateOrUT[] {
    const search = this.searchTerm.trim().toLocaleLowerCase();

    if (!search) {
      return this.states;
    }

    return this.states.filter(state =>
      state.name.toLocaleLowerCase().includes(search)
    );
  }

  get effectiveDate(): string {
    return `1st Jan, ${this.selectedYear}`;
  }

  onYearChange(event: Event): void {
    const select = event.target as HTMLSelectElement;

    const year = Number(select.value);

    if (this.years.includes(year)) {
      this.selectedYear = year;
    }
  }

  onSearchChange(event: Event): void {
    const input = event.target as HTMLInputElement;

    this.searchTerm = input.value;
  }
}