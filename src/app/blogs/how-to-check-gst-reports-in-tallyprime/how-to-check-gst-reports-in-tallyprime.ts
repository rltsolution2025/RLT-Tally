import { DOCUMENT } from '@angular/common';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-how-to-check-gst-reports-in-tallyprime',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './how-to-check-gst-reports-in-tallyprime.html',
  styleUrl: './how-to-check-gst-reports-in-tallyprime.css',
})
export class HowToCheckGstReportsInTallyprime implements OnInit, OnDestroy {
  private readonly pageTitle =
    'How to Check GST Reports in TallyPrime: Step-by-Step Guide';

  private readonly pageDescription =
    'Learn how to check GST reports in TallyPrime, view GSTR-1 and GSTR-3B details, verify tax liabilities, identify errors, and reconcile GST transactions.';

  private readonly pageSlug = '/how-to-check-gst-reports-in-tallyprime/';
  private readonly structuredDataId = 'how-to-check-gst-reports-tallyprime-structured-data';
  private readonly headerOffset = 110;

  private readonly faqs = [
    {
      question: 'How do I check GST reports in TallyPrime?',
      answer:
        'Open your company, navigate to the available GST reports, select the report you need, choose the relevant period, and review the transactions, tax amounts, and exceptions. The precise navigation depends on your TallyPrime version.',
    },
    {
      question: 'Can I check GSTR-1 in TallyPrime?',
      answer:
        'Yes. TallyPrime provides GST return-related reporting and preparation functionality. You can review outward-supply information and investigate discrepancies before preparing the return.',
    },
    {
      question: 'How do I check GSTR-3B in TallyPrime?',
      answer:
        'Open the relevant GST return report, select the reporting period, and review outward supplies, tax liabilities, ITC-related information, and other applicable figures. Reconcile the figures with relevant accounting records and GST portal data.',
    },
    {
      question: 'How can I check GST payable in TallyPrime?',
      answer:
        'Review the relevant GST liability reports and transaction details. Verify tax classifications, amounts, adjustments, and applicable settlement information before determining the final liability.',
    },
    {
      question: 'Can TallyPrime identify GST errors?',
      answer:
        'TallyPrime GST reporting features can help identify exceptions and transactions requiring attention. The exact checks available depend on the version and configuration. Users must investigate the underlying transaction before correcting it.',
    },
    {
      question: 'Why is my GST report different from the GST portal?',
      answer:
        'Differences may result from missing transactions, incorrect classifications, timing differences, supplier reporting, ITC eligibility, or other adjustments. Reconcile the relevant records to identify the actual reason.',
    },
    {
      question: 'Can I export GST reports from TallyPrime?',
      answer:
        'Export options are available for supported reports, depending on the report and software version. Check the available export functions for the report you want to use.',
    },
    {
      question: 'Should I check GST reports before filing returns?',
      answer:
        'Yes. Reviewing relevant reports and reconciling the figures before filing can help identify errors and reduce the risk of inaccurate reporting.',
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

  /** Scrolls to an article section while accounting for the fixed site header. */
  scrollToSection(event: Event, sectionId: string): void {
    event.preventDefault();

    const target = this.document.getElementById(sectionId);
    const windowRef = this.document.defaultView;

    if (!target || !windowRef) {
      console.warn(`GST report article section not found: ${sectionId}`);
      return;
    }

    const targetPosition =
      target.getBoundingClientRect().top + windowRef.scrollY - this.headerOffset;

    const prefersReducedMotion = windowRef.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    windowRef.scrollTo({
      top: Math.max(0, targetPosition),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });

    windowRef.history.replaceState(
      null,
      '',
      `${windowRef.location.pathname}${windowRef.location.search}#${sectionId}`,
    );
  }

  /** Returns the reader to the top of the article. */
  scrollToTop(event: Event): void {
    event.preventDefault();

    const windowRef = this.document.defaultView;
    if (!windowRef) {
      return;
    }

    const prefersReducedMotion = windowRef.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    windowRef.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });

    windowRef.history.replaceState(
      null,
      '',
      `${windowRef.location.pathname}${windowRef.location.search}`,
    );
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
        'how to check GST reports in TallyPrime',
        'TallyPrime GST reports',
        'check GSTR-1 in TallyPrime',
        'check GSTR-3B in TallyPrime',
        'GST reconciliation in TallyPrime',
        'GST tax liability report',
        'input tax credit report in TallyPrime',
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

    let canonical = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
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
            'How to check GST reports in TallyPrime',
            'GSTR-1 report',
            'GSTR-3B report',
            'GST tax liability',
            'GST reconciliation',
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

    let script = this.document.getElementById(this.structuredDataId) as HTMLScriptElement | null;
    if (!script) {
      script = this.document.createElement('script');
      script.id = this.structuredDataId;
      script.type = 'application/ld+json';
      this.document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(jsonLd);
  }
}
