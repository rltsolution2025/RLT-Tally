import {
  Component,
  OnInit,
  OnDestroy,
  inject,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  selector: 'app-how-to-record-reverse-charge-entries-in-tallyprime',
  styleUrl: './how-to-record-reverse-charge-entries-in-tallyprime.css',
  templateUrl: './how-to-record-reverse-charge-entries-in-tallyprime.html',
})
export class HowToRecordReverseChargeEntriesInTallyprime implements OnInit, OnDestroy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  private readonly pageTitle =
    'How to Record Reverse Charge Entries in TallyPrime: Step-by-Step Guide';

  private readonly description =
    'Learn how to record Reverse Charge Mechanism (RCM) entries in TallyPrime with GST ledger setup, purchase vouchers, journal entries, tax payment, eligible input tax credit, and practical examples.';

  private readonly keywords =
    'How to record reverse charge entries in TallyPrime, TallyPrime RCM entries, RCM entry in TallyPrime, GST reverse charge entry, how to record RCM in TallyPrime, RCM accounting entries';

  private readonly canonicalUrl =
    'https://rltedzaro.com/how-to-record-reverse-charge-entries-in-tallyprime/';

  private readonly headerOffset = 110;

  private readonly schemaScriptIds = [
    'tallyprime-rcm-article-schema',
    'tallyprime-rcm-breadcrumb-schema',
    'tallyprime-rcm-faq-schema',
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

  // Smoothly scroll to an article section while accounting for the fixed header.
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

    const reduceMotion = windowRef.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    windowRef.scrollTo({
      top: Math.max(0, targetPosition),
      behavior: reduceMotion ? 'auto' : 'smooth',
    });

    windowRef.history.replaceState(
      null,
      '',
      `${windowRef.location.pathname}${windowRef.location.search}#${sectionId}`
    );
  }

  // Return to the top of the article without reloading the page.
  scrollToTop(event: Event): void {
    event.preventDefault();

    const windowRef = this.document.defaultView;
    if (!windowRef) return;

    const reduceMotion = windowRef.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    windowRef.scrollTo({
      top: 0,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });

    windowRef.history.replaceState(
      null,
      '',
      `${windowRef.location.pathname}${windowRef.location.search}`
    );
  }

  private setPageMetadata(): void {
    this.title.setTitle(this.pageTitle);

    this.meta.updateTag({ name: 'description', content: this.description });
    this.meta.updateTag({ name: 'keywords', content: this.keywords });
    this.meta.updateTag({ name: 'robots', content: 'index, follow' });

    this.meta.updateTag({ property: 'og:type', content: 'article' });
    this.meta.updateTag({ property: 'og:title', content: this.pageTitle });
    this.meta.updateTag({ property: 'og:description', content: this.description });
    this.meta.updateTag({ property: 'og:url', content: this.canonicalUrl });
    this.meta.updateTag({ property: 'og:site_name', content: 'RLT Edzaro' });

    this.meta.updateTag({ name: 'twitter:card', content: 'summary' });
    this.meta.updateTag({ name: 'twitter:title', content: this.pageTitle });
    this.meta.updateTag({ name: 'twitter:description', content: this.description });
  }

  private setCanonicalUrl(): void {
    let canonical = this.document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );

    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      this.document.head.appendChild(canonical);
    }

    canonical.setAttribute('href', this.canonicalUrl);
  }

  private addArticleSchema(): void {
    this.upsertJsonLd('tallyprime-rcm-article-schema', {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: this.pageTitle,
      description: this.description,
      url: this.canonicalUrl,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': this.canonicalUrl,
      },
      author: {
        '@type': 'Organization',
        name: 'RLT Edzaro',
        url: 'https://rltedzaro.com/',
      },
      publisher: {
        '@type': 'Organization',
        name: 'RLT Edzaro',
        url: 'https://rltedzaro.com/',
      },
      articleSection: 'TallyPrime GST Accounting',
      inLanguage: 'en-IN',
    });
  }

  private addBreadcrumbSchema(): void {
    this.upsertJsonLd('tallyprime-rcm-breadcrumb-schema', {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://rltedzaro.com/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Blogs',
          item: 'https://rltedzaro.com/blogs',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: this.pageTitle,
          item: this.canonicalUrl,
        },
      ],
    });
  }

  private addFaqSchema(): void {
    const questions = [
      {
        question: 'What is an RCM entry in TallyPrime?',
        answer:
          'An RCM entry in TallyPrime records a transaction where the recipient is responsible for paying GST under the applicable reverse charge provisions. It involves recording the purchase or expense, recognising the GST liability, settling the liability, and recording eligible ITC where applicable.',
      },
      {
        question: 'Which voucher is used for RCM entries in TallyPrime?',
        answer:
          'The voucher depends on the transaction and the configured workflow. Purchase vouchers are commonly used to record purchases, while payment vouchers may be used for payments and journal vouchers may be used for certain adjustments. Use the supported RCM configuration for your TallyPrime version to avoid duplicate entries.',
      },
      {
        question: 'Can we claim ITC on GST paid under RCM?',
        answer:
          'Eligible businesses may claim input tax credit on GST paid under RCM, subject to the applicable GST conditions and restrictions. Credit should be recorded only when the relevant eligibility requirements are satisfied.',
      },
      {
        question: 'Is RCM applicable to all purchases?',
        answer:
          'No. RCM applies only to specified categories of goods or services and other transactions covered by applicable GST provisions and notifications.',
      },
      {
        question: 'How do I check RCM liability in TallyPrime?',
        answer:
          'Review the relevant GST reports, voucher details, tax ledgers, and liability records. Confirm that the RCM amount is correctly classified and that the liability has not been recorded twice.',
      },
      {
        question: 'What is the difference between regular GST and RCM?',
        answer:
          'Under a regular taxable transaction, the supplier generally collects and pays the applicable GST. Under RCM, the recipient is responsible for paying GST when the transaction falls under the applicable reverse charge provisions.',
      },
      {
        question: 'Do accounting students need to learn RCM in TallyPrime?',
        answer:
          'Yes. Understanding RCM helps students develop practical knowledge of GST accounting, purchase entries, tax liabilities, payment records, and input tax credit. These are useful skills for accounting and taxation roles.',
      },
    ];

    this.upsertJsonLd('tallyprime-rcm-faq-schema', {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: questions.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  }

  private upsertJsonLd(
    id: string,
    schema: Record<string, unknown>
  ): void {
    let script = this.document.head.querySelector<HTMLScriptElement>(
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
