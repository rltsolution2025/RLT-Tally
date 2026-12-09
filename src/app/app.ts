import { Component, Inject, OnDestroy, OnInit, PLATFORM_ID, signal } from '@angular/core';

import { isPlatformBrowser } from '@angular/common';

import { NavigationEnd, Router, RouterOutlet } from '@angular/router';

import { filter, Subject, takeUntil } from 'rxjs';

import { Header } from './component/header/header';
import { Footer } from './component/footer/footer';
import { MobileHeaderComponent } from './component/mobile-header/mobile-header.component';

@Component({
  selector: 'app-root',

  imports: [RouterOutlet, Header, Footer],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit, OnDestroy {
  protected readonly title = signal('tally-website');

  private readonly destroy$ = new Subject<void>();

  constructor(
    private readonly router: Router,
    @Inject(PLATFORM_ID) private readonly platformId: object,
  ) {}

  ngOnInit(): void {
    // Run this logic only in the browser
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntil(this.destroy$),
      )
      .subscribe((event: NavigationEnd) => {
        const currentUrl = event.urlAfterRedirects;

        // Separate URL path and fragment
        const [urlWithoutFragment, fragment] = currentUrl.split('#', 2);

        // Separate pathname and query parameters
        const [pathname, query] = urlWithoutFragment.split('?', 2);

        // Keep homepage as /
        if (pathname === '/') {
          return;
        }

        // Check whether trailing slash already exists
        if (pathname.endsWith('/')) {
          return;
        }

        // Add trailing slash
        const updatedUrl =
          pathname +
          '/' +
          (query ? `?${query}` : '') +
          (fragment !== undefined ? `#${fragment}` : '');

        // Update browser URL without reloading the page
        window.history.replaceState(window.history.state, '', updatedUrl);
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
