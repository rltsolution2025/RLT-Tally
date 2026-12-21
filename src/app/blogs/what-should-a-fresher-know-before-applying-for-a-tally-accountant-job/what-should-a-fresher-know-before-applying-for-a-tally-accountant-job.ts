import {
  Component,
  OnInit,
  OnDestroy,
  inject
} from '@angular/core';

import { DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  selector: 'app-what-should-a-fresher-know-before-applying-for-a-tally-accountant-job',
  styleUrl: './what-should-a-fresher-know-before-applying-for-a-tally-accountant-job.css',
  templateUrl: './what-should-a-fresher-know-before-applying-for-a-tally-accountant-job.html',
})
export class WhatShouldAFresherKnowBeforeApplyingForATallyAccountantJob
  implements OnInit, OnDestroy {

  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  private readonly pageTitle =
    'What Should a Fresher Know Before Applying for a Tally Accountant Job?';

  private readonly description =
    'Learn the essential TallyPrime, accounting, GST, Excel, and interview skills freshers need before applying for a Tally accountant job.';

  private readonly keywords =
    'Tally accountant job for freshers, Tally accountant jobs for freshers, TallyPrime skills for freshers, accountant job preparation, Tally course in Chennai, junior accountant skills';

  private readonly canonicalUrl =
    'https://rltedzaro.com/what-should-a-fresher-know-before-applying-for-a-tally-accountant-job/';

  private readonly headerOffset = 110;

  private readonly schemaScriptIds = [
    'tally-accountant-fresher-article-schema',
    'tally-accountant-fresher-breadcrumb-schema'
  ];

  ngOnInit(): void {
    this.setPageMetadata();
    this.setCanonicalUrl();
    this.addArticleSchema();
    this.addBreadcrumbSchema();
  }

  ngOnDestroy(): void {
    this.schemaScriptIds.forEach((id) => {
      this.document.getElementById(id)?.remove();
    });
  }

  // =========================================
  // TABLE OF CONTENTS SMOOTH SCROLL
  // =========================================

  scrollToSection(event: Event, sectionId: string): void {
    event.preventDefault();

    const target = this.document.getElementById(sectionId);
    const windowRef = this.document.defaultView;

    if (!target || !windowRef) {
      console.warn(`Article section not found: ${sectionId}`);
      return;
    }

    const targetPosition =
      target.getBoundingClientRect().top +
      windowRef.scrollY -
      this.headerOffset;

    const prefersReducedMotion = windowRef.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    windowRef.scrollTo({
      top: Math.max(0, targetPosition),
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });

    windowRef.history.replaceState(
      null,
      '',
      `${windowRef.location.pathname}${windowRef.location.search}#${sectionId}`
    );
  }

  // =========================================
  // BACK TO TOP
  // =========================================

  scrollToTop(event: Event): void {
    event.preventDefault();

    const windowRef = this.document.defaultView;

    if (!windowRef) {
      return;
    }

    const prefersReducedMotion = windowRef.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    windowRef.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });

    windowRef.history.replaceState(
      null,
      '',
      `${windowRef.location.pathname}${windowRef.location.search}`
    );
  }

  // =========================================
  // SEO META TAGS
  // =========================================

  private setPageMetadata(): void {
    this.title.setTitle(this.pageTitle);

    this.meta.updateTag({
      name: 'description',
      content: this.description
    });

    this.meta.updateTag({
      name: 'keywords',
      content: this.keywords
    });

    this.meta.updateTag({
      name: 'robots',
      content: 'index, follow'
    });

    // Open Graph
    this.meta.updateTag({
      property: 'og:type',
      content: 'article'
    });

    this.meta.updateTag({
      property: 'og:title',
      content: this.pageTitle
    });

    this.meta.updateTag({
      property: 'og:description',
      content: this.description
    });

    this.meta.updateTag({
      property: 'og:url',
      content: this.canonicalUrl
    });

    this.meta.updateTag({
      property: 'og:site_name',
      content: 'RLT Edzaro'
    });

    // Twitter
    this.meta.updateTag({
      name: 'twitter:card',
      content: 'summary'
    });

    this.meta.updateTag({
      name: 'twitter:title',
      content: this.pageTitle
    });

    this.meta.updateTag({
      name: 'twitter:description',
      content: this.description
    });
  }

  // =========================================
  // CANONICAL URL
  // =========================================

  private setCanonicalUrl(): void {
    let canonical =
      this.document.head.querySelector<HTMLLinkElement>(
        'link[rel="canonical"]'
      );

    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      this.document.head.appendChild(canonical);
    }

    canonical.setAttribute('href', this.canonicalUrl);
  }

  // =========================================
  // ARTICLE STRUCTURED DATA
  // =========================================

  private addArticleSchema(): void {
    this.upsertJsonLd(
      'tally-accountant-fresher-article-schema',
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: this.pageTitle,
        description: this.description,
        url: this.canonicalUrl,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': this.canonicalUrl
        },
        author: {
          '@type': 'Organization',
          name: 'RLT Edzaro',
          url: 'https://rltedzaro.com/'
        },
        publisher: {
          '@type': 'Organization',
          name: 'RLT Edzaro',
          url: 'https://rltedzaro.com/'
        },
        articleSection: 'Tally Accountant Career Guidance',
        inLanguage: 'en-IN'
      }
    );
  }

  // =========================================
  // BREADCRUMB STRUCTURED DATA
  // =========================================

  private addBreadcrumbSchema(): void {
    this.upsertJsonLd(
      'tally-accountant-fresher-breadcrumb-schema',
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://rltedzaro.com/'
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Blogs',
            item: 'https://rltedzaro.com/blogs'
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: this.pageTitle,
            item: this.canonicalUrl
          }
        ]
      }
    );
  }

  // =========================================
  // JSON-LD INSERT OR UPDATE
  // =========================================

  private upsertJsonLd(
    id: string,
    schema: Record<string, unknown>
  ): void {
    let script =
      this.document.head.querySelector<HTMLScriptElement>(
        `script#${id}`
      );

    if (!script) {
      script = this.document.createElement('script');
      script.type = 'application/ld+json';
      script.id = id;
      this.document.head.appendChild(script);
    }

    script.textContent = JSON.stringify(schema);
  }
}
