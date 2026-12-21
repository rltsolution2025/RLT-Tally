import { DOCUMENT } from '@angular/common';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-how-to-record-gst-sales-entries-in-tallyprime',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './how-to-record-gst-sales-entries-in-tallyprime.html',
  styleUrl: './how-to-record-gst-sales-entries-in-tallyprime.css',
})
export class HowToRecordGstSalesEntriesInTallyprime implements OnInit, OnDestroy {
  private readonly pageTitle =
    'How to Record GST Sales Entries in TallyPrime: Step-by-Step Guide';

  private readonly pageDescription =
    'Learn how to record GST sales entries in TallyPrime with step-by-step instructions, CGST, SGST and IGST calculations, practical examples, and invoice creation.';

  private readonly pageSlug = '/how-to-record-gst-sales-entries-in-tallyprime/';
  private readonly structuredDataId = 'how-to-record-gst-sales-entries-structured-data';

  private readonly faqs = [
    {
      question: 'How do I record GST sales entries in TallyPrime?',
      answer:
        'Enable GST, configure the customer and sales ledgers, open a Sales voucher, enter the transaction details, verify the GST calculation, save the voucher, and review the relevant reports.',
    },
    {
      question: 'What is the shortcut key for a sales voucher in TallyPrime?',
      answer:
        'F8 is commonly used to select the Sales voucher in TallyPrime. The available shortcut behaviour may depend on your current screen and software version.',
    },
    {
      question: 'How do I calculate GST on sales in TallyPrime?',
      answer:
        'GST is calculated on the applicable taxable value using the relevant GST rate. For example, ₹10,000 at an illustrative rate of 18% results in ₹1,800 GST. TallyPrime can calculate the tax when the transaction and GST configuration are correct.',
    },
    {
      question: 'What is the difference between CGST, SGST, and IGST?',
      answer:
        'CGST and SGST generally apply to eligible intra-state supplies, while IGST generally applies to eligible inter-state supplies. The correct treatment depends on the applicable GST and place-of-supply rules.',
    },
    {
      question: 'How do I record credit sales with GST in TallyPrime?',
      answer:
        'Select the customer ledger, enter the sales value and applicable GST details, verify the invoice total, and save the Sales voucher. The customer account is generally debited for the total invoice value, while sales and applicable output GST are credited.',
    },
    {
      question: 'How do I record cash sales with GST in TallyPrime?',
      answer:
        'Record the sales transaction through the appropriate Sales voucher workflow, using the relevant cash or payment ledger. Verify the taxable value, applicable GST, and total amount received before saving.',
    },
    {
      question: 'Can TallyPrime automatically calculate GST on sales?',
      answer:
        'Yes. TallyPrime can calculate GST based on the configured company, ledger, item, and transaction details. Incorrect or incomplete configuration can lead to incorrect calculations.',
    },
    {
      question: 'How can I check GST sales entries in TallyPrime?',
      answer:
        'Review the Sales Register, relevant GST reports, sales ledger, and output tax ledgers. Reconcile the records with the relevant GST return information before filing.',
    },
    {
      question: 'Can beginners learn GST sales accounting in TallyPrime?',
      answer:
        'Yes. Beginners can practise sales vouchers, customer-ledger creation, GST calculations, invoice generation, and report verification in a properly configured practice company.',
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

  /** Scrolls to the selected article section and updates the URL fragment. */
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

  /** Returns the reader to the top of the article. */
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
        'how to record GST sales entries in TallyPrime',
        'GST sales entry in TallyPrime',
        'TallyPrime sales voucher',
        'GST sales entry with CGST and SGST',
        'IGST sales entry in TallyPrime',
        'TallyPrime GST accounting',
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
            'GST sales entries in TallyPrime',
            'CGST',
            'SGST',
            'IGST',
            'TallyPrime sales voucher',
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
