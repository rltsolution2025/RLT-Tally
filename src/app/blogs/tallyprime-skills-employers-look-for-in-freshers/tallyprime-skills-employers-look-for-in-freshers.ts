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
  selector: 'app-tallyprime-skills-employers-look-for-in-freshers',
  styleUrl: './tallyprime-skills-employers-look-for-in-freshers.css',
  templateUrl: './tallyprime-skills-employers-look-for-in-freshers.html',
})
export class TallyprimeSkillsEmployersLookForInFreshers
  implements OnInit, OnDestroy {

  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  private readonly pageTitle =
    '10 TallyPrime Skills Employers Look for in Freshers';

  private readonly description =
    'Discover 10 TallyPrime skills employers look for in freshers, including voucher entry, GST, inventory, bank reconciliation, Excel, and accounting reports.';

  private readonly keywords =
    'TallyPrime skills for freshers, TallyPrime skills for accountant jobs, Tally skills required for freshers, accounting skills for freshers, TallyPrime practical skills, Tally course for freshers in Chennai, TallyPrime interview preparation';

  private readonly canonicalUrl =
    'https://rltedzaro.com/tallyprime-skills-employers-look-for-in-freshers/';

  private readonly headerOffset = 110;

  private readonly schemaScriptIds = [
    'tallyprime-fresher-skills-article-schema',
    'tallyprime-fresher-skills-breadcrumb-schema',
    'tallyprime-fresher-skills-faq-schema'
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
      'tallyprime-fresher-skills-article-schema',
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
        articleSection: 'TallyPrime Career Guidance',
        inLanguage: 'en-IN'
      }
    );
  }

  // =========================================
  // BREADCRUMB STRUCTURED DATA
  // =========================================

  private addBreadcrumbSchema(): void {
    this.upsertJsonLd(
      'tallyprime-fresher-skills-breadcrumb-schema',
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
  // =========================================

  private addFaqSchema(): void {
    const questions = [
      {
        question: 'What TallyPrime skills should a fresher learn first?',
        answer:
          'Start with basic accounting principles, company creation, ledger management, voucher entry, purchase and sales invoices, and financial reports. Then progress to GST-related entries, inventory management, and bank reconciliation according to the job requirements.'
      },
      {
        question: 'Is TallyPrime enough to get an accountant job?',
        answer:
          'TallyPrime knowledge can be useful, but job requirements vary. Employers may also expect accounting fundamentals, Excel skills, invoice processing, communication, accuracy, and an understanding of relevant tax and compliance procedures.'
      },
      {
        question: 'Do freshers need GST knowledge to work in accounting?',
        answer:
          'GST knowledge is useful for many accounting and billing roles in India, especially when the job involves taxable purchase and sales transactions. The level of knowledge required depends on the employer and the responsibilities of the position.'
      },
      {
        question: 'How can I practise TallyPrime without working in a company?',
        answer:
          'You can create a sample company and enter realistic practice transactions, including payments, receipts, purchases, sales, and inventory movements. Generate reports and verify the balances to understand how transactions affect the accounts.'
      },
      {
        question: 'Which accounting reports should a fresher know in TallyPrime?',
        answer:
          'Freshers should become familiar with the Trial Balance, Profit and Loss Account, Balance Sheet, Day Book, Ledger Vouchers, Stock Summary, outstanding reports, and bank reconciliation reports relevant to their role.'
      },
      {
        question: 'Do employers conduct TallyPrime practical tests?',
        answer:
          'Some employers conduct practical assessments to check voucher entry, ledger creation, invoice processing, report generation, and other accounting tasks. Others may use interviews or review previous experience instead.'
      },
      {
        question: 'Can TallyPrime skills help commerce students?',
        answer:
          'Yes. Practical TallyPrime knowledge can help commerce students connect accounting theory with everyday business transactions and prepare for entry-level accounting responsibilities.'
      },
      {
        question: 'How long does it take to learn TallyPrime?',
        answer:
          'The time required depends on your existing accounting knowledge, the features you need to learn, and how regularly you practise. Basic navigation and voucher entry may be learned relatively quickly, while confident handling of inventory, GST-related workflows, reconciliation, and reporting requires additional practice.'
      }
    ];

    this.upsertJsonLd(
      'tallyprime-fresher-skills-faq-schema',
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: questions.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer
          }
        }))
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
