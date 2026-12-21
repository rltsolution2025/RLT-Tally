import { DOCUMENT } from '@angular/common';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-how-to-record-gst-purchase-entries-in-tallyprime',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './how-to-record-gst-purchase-entries-in-tallyprime.html',
  styleUrl: './how-to-record-gst-purchase-entries-in-tallyprime.css',
})
export class HowToRecordGstPurchaseEntriesInTallyprime implements OnInit, OnDestroy {
  private readonly pageTitle =
    'How to Record GST Purchase Entries in TallyPrime: Step-by-Step Guide';

  private readonly pageDescription =
    'Learn how to record GST purchase entries in TallyPrime with practical examples, CGST, SGST, IGST calculations, ledger setup, and input tax credit.';

  private readonly pageSlug = '/how-to-record-gst-purchase-entries-in-tallyprime/';
  private readonly structuredDataId = 'how-to-record-gst-purchase-entries-structured-data';

  private readonly faqs = [
    {
      question: 'How do I record a GST purchase entry in TallyPrime?',
      answer:
        'Open the Purchase voucher, select the supplier ledger, enter the purchase or expense details, apply the correct GST classification, verify the tax amounts, and save the voucher.',
    },
    {
      question: 'What is the shortcut key for a purchase voucher in TallyPrime?',
      answer:
        'F9 is commonly used to select the Purchase voucher in TallyPrime. The available options may vary depending on the version and current screen.',
    },
    {
      question: 'How do I record a local purchase with GST in TallyPrime?',
      answer:
        'For a purchase that qualifies as an intra-state supply, configure the transaction so that the applicable CGST and SGST are calculated. Verify the taxable value and tax amounts before saving.',
    },
    {
      question: 'How do I record an interstate purchase in TallyPrime?',
      answer:
        'Enter the supplier and purchase details, then apply the correct GST treatment for the eligible interstate supply. IGST generally applies, subject to the applicable place-of-supply rules.',
    },
    {
      question: 'Can I claim ITC on GST paid for purchases?',
      answer:
        'A registered business may claim eligible ITC when the applicable GST conditions are satisfied. Restrictions may apply depending on the transaction, use of the goods or services, and other legal requirements.',
    },
    {
      question: 'How do I check purchase GST details in TallyPrime?',
      answer:
        'Review the purchase register, supplier ledger and relevant GST reports available in your TallyPrime version. Compare the records with the original supplier invoices and relevant GST statements.',
    },
    {
      question: 'Can I record service purchases in TallyPrime?',
      answer:
        'Yes. Service purchases can be recorded using the appropriate expense or service ledger and the applicable GST classification.',
    },
    {
      question: 'What is the difference between a purchase entry and a payment entry?',
      answer:
        'A purchase entry records the acquisition of goods or services and the associated accounting or tax treatment. A payment entry records settlement of an amount owed or paid. Depending on the workflow, a purchase and payment may be recorded together or separately.',
    },
    {
      question: 'What should beginners practise in GST purchase accounting?',
      answer:
        'Beginners should practise local purchases, interstate purchases, service purchases, credit purchases, immediate payments, GST calculations, supplier ledger reconciliation and input tax credit checks.',
    },
  ];

  constructor(
    private readonly titleService: Title,
    private readonly metaService: Meta,
    private readonly router: Router,
    @Inject(DOCUMENT) private readonly document: Document,
  ) { }

  ngOnInit(): void {
    this.setPageMetadata();
    this.setStructuredData();
  }

  ngOnDestroy(): void {
    this.document.getElementById(this.structuredDataId)?.remove();
  }

  goToBlogs(): void {
    void this.router.navigate(['/blogs']);
  }

  /** Scroll to the selected article section and update the URL fragment. */
  scrollToSection(event: Event, sectionId: string): void {
    event.preventDefault();

    const target = this.document.getElementById(sectionId);
    if (!target) {
      console.warn(`Article section not found: ${sectionId}`);
      return;
    }

    this.document.defaultView?.history.replaceState(
      null,
      '',
      `#${sectionId}`,
    );

    target.scrollIntoView({
      behavior: this.prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });
  }

  /** Return the reader to the top of the article. */
  scrollToTop(event: Event): void {
    event.preventDefault();

    this.document.defaultView?.history.replaceState(null, '', '#top');
    this.document.getElementById('top')?.scrollIntoView({
      behavior: this.prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });
  }

  private prefersReducedMotion(): boolean {
    return !!this.document.defaultView?.matchMedia?.(
      '(prefers-reduced-motion: reduce)',
    ).matches;
  }

  private setPageMetadata(): void {
    const canonicalUrl = this.getCanonicalUrl();

    this.titleService.setTitle(this.pageTitle);
    this.metaService.updateTag({
      name: 'description',
      content: this.pageDescription,
    });
    this.metaService.updateTag({
      name: 'keywords',
      content: [
        'how to record GST purchase entries in TallyPrime',
        'GST purchase entry in TallyPrime',
        'TallyPrime purchase voucher',
        'local purchase entry with GST',
        'interstate purchase entry in TallyPrime',
        'GST input tax credit in TallyPrime',
      ].join(', '),
    });
    this.metaService.updateTag({ name: 'robots', content: 'index, follow' });

    this.metaService.updateTag({ property: 'og:type', content: 'article' });
    this.metaService.updateTag({ property: 'og:title', content: this.pageTitle });
    this.metaService.updateTag({ property: 'og:description', content: this.pageDescription });
    this.metaService.updateTag({ property: 'og:url', content: canonicalUrl });
    this.metaService.updateTag({ property: 'og:site_name', content: 'RLT Edzaro' });

    this.metaService.updateTag({ name: 'twitter:card', content: 'summary' });
    this.metaService.updateTag({ name: 'twitter:title', content: this.pageTitle });
    this.metaService.updateTag({ name: 'twitter:description', content: this.pageDescription });

    let canonical = this.document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );

    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.rel = 'canonical';
      this.document.head.appendChild(canonical);
    }

    canonical.href = canonicalUrl;
  }

  private getCanonicalUrl(): string {
    const origin = this.document.location?.origin;
    return origin && origin !== 'null'
      ? `${origin}${this.pageSlug}`
      : `https://rltedzaro.com${this.pageSlug}`;
  }

  private setStructuredData(): void {
    const canonicalUrl = this.getCanonicalUrl();

    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          headline: this.pageTitle,
          description: this.pageDescription,
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': canonicalUrl,
          },
          url: canonicalUrl,
          inLanguage: 'en-IN',
          articleSection: 'Tally & Finance',
          keywords: [
            'GST purchase entries in TallyPrime',
            'CGST',
            'SGST',
            'IGST',
            'Input Tax Credit',
            'TallyPrime Purchase Voucher',
          ],
          publisher: {
            '@type': 'Organization',
            name: 'RLT Edzaro',
            url: 'https://rltedzaro.com/',
          },
        },
        {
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
              item: canonicalUrl,
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: this.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    };

    let script = this.document.getElementById(
      this.structuredDataId,
    ) as HTMLScriptElement | null;

    if (!script) {
      script = this.document.createElement('script');
      script.id = this.structuredDataId;
      script.type = 'application/ld+json';
      this.document.head.appendChild(script);
    }

    script.textContent = JSON.stringify(jsonLd);
  }
}
