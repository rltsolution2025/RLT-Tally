import { RenderMode, ServerRoute } from '@angular/ssr';

import {
  INDIAN_HOLIDAY_YEARS,
  INDIAN_STATES_AND_UTS,
} from './holidays-list/state-data';

export const serverRoutes: ServerRoute[] = [
  // Prerender every state/UT holiday calendar for 2019–2027.
  // Example: /holidays/tamil-nadu/2026/
  {
    path: 'holidays/:state/:year',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return INDIAN_STATES_AND_UTS.flatMap((state) =>
        INDIAN_HOLIDAY_YEARS.map((year) => ({
          state: state.slug,
          year: String(year),
        })),
      );
    },
  },

  // Prerender the backward-compatible year-only URLs.
  // The Angular route redirects these to /holidays/tamil-nadu/:year/.
  {
    path: 'holidays/:year',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return INDIAN_HOLIDAY_YEARS.map((year) => ({
        year: String(year),
      }));
    },
  },

  // Prerender all remaining static routes in the application.
  // Keep this wildcard route after the parameterized holiday routes.
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
