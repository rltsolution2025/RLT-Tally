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
  selector: 'app-tally-accountant-interview-questions-and-answers-for-freshers',
  styleUrl: './tally-accountant-interview-questions-and-answers-for-freshers.css',
  templateUrl: './tally-accountant-interview-questions-and-answers-for-freshers.html',
})
export class TallyAccountantInterviewQuestionsAndAnswersForFreshers
  implements OnInit, OnDestroy {

  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  private readonly pageTitle =
    'Tally Accountant Interview Questions and Answers for Freshers';

  private readonly description =
    'Preparing for a Tally accountant interview? Explore common Tally interview questions and answers for freshers covering accounting, TallyPrime, GST, inventory, payroll, and practical scenarios.';

  private readonly keywords =
    'Tally accountant interview questions and answers, Tally interview questions for freshers, TallyPrime interview questions, Tally interview questions and answers, accountant interview questions for freshers, Tally accounting interview questions, Tally GST interview questions, Tally practical interview questions';

  private readonly canonicalUrl =
    'https://rltedzaro.com/tally-accountant-interview-questions-and-answers-for-freshers/';

  private readonly headerOffset = 110;

  private readonly schemaScriptIds = [
    'tally-accountant-interview-article-schema',
    'tally-accountant-interview-breadcrumb-schema',
    'tally-accountant-interview-faq-schema'
  ];

  ngOnInit(): void {
    this.setPageMetadata();
    this.setCanonicalUrl();
    this.addArticleSchema();
    this.addBreadcrumbSchema();
    this.addFaqSchema();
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
      'tally-accountant-interview-article-schema',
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
        articleSection: 'Tally Accountant Interview Preparation',
        inLanguage: 'en-IN'
      }
    );
  }

  // =========================================
  // BREADCRUMB STRUCTURED DATA
  // =========================================

  private addBreadcrumbSchema(): void {
    this.upsertJsonLd(
      'tally-accountant-interview-breadcrumb-schema',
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
  // FAQ STRUCTURED DATA
  // Keep these Q&As aligned with visible HTML FAQs.
  // =========================================

  private addFaqSchema(): void {
    this.upsertJsonLd(
      'tally-accountant-interview-faq-schema',
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What are the most common Tally interview questions for freshers?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Common questions cover TallyPrime, accounting fundamentals, vouchers, ledgers, GST, inventory, bank reconciliation, and practical accounting transactions.'
            }
          },
          {
            '@type': 'Question',
            name: 'Is TallyPrime difficult for beginners?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'TallyPrime can be learned progressively when beginners first understand basic accounting concepts and then practise transactions in the software.'
            }
          },
          {
            '@type': 'Question',
            name: 'Do I need accounting knowledge to learn TallyPrime?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Basic accounting knowledge is highly useful because TallyPrime is an accounting and business management application. Understanding accounting concepts makes it easier to understand why transactions are recorded in a particular way.'
            }
          },
          {
            '@type': 'Question',
            name: 'Can I get an accounting job after learning Tally?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'TallyPrime skills can help candidates apply for entry-level accounting roles, but employers may also expect knowledge of accounting fundamentals, GST, Excel, and practical bookkeeping.'
            }
          },
          {
            '@type': 'Question',
            name: 'What should I practise before a Tally accountant interview?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Practise company creation, ledger creation, sales, purchases, receipts, payments, contra entries, journal entries, GST-related transactions, inventory, bank reconciliation, and accounting reports.'
            }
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
