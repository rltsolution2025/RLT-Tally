import { DOCUMENT } from '@angular/common';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-how-to-correct-gst-errors-in-tallyprime',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './how-to-correct-gst-errors-in-tallyprime.html',
  styleUrl: './how-to-correct-gst-errors-in-tallyprime.css',
})
export class HowToCorrectGstErrorsInTallyprime implements OnInit, OnDestroy {
  private readonly pageTitle =
    'How to Correct GST Errors in TallyPrime: Complete Step-by-Step Guide';

  private readonly pageDescription =
    'Learn how to correct GST errors in TallyPrime, fix incorrect GST rates, GSTIN mistakes, HSN codes, tax calculations, and GST report mismatches.';

  private readonly pageSlug = '/how-to-correct-gst-errors-in-tallyprime/';
  private readonly structuredDataId = 'how-to-correct-gst-errors-tallyprime-structured-data';
  private readonly headerOffset = 110;

  private readonly faqs = [
    {
      question: 'How do I correct GST errors in TallyPrime?',
      answer:
        'Identify the incorrect transaction, review the original invoice, check the relevant ledger and GST settings, correct the voucher or configuration, and verify the updated GST reports.',
    },
    {
      question: 'Why is GST not calculating in TallyPrime?',
      answer:
        'GST may not calculate because of incorrect company settings, incomplete ledger information, missing tax classifications, or incorrect stock item details. Review the GST configuration and transaction setup.',
    },
    {
      question: 'How can I correct the wrong GST rate in TallyPrime?',
      answer:
        'Verify the correct GST classification and rate for the actual supply, correct the relevant configuration or voucher, and review the recalculated tax amount.',
    },
    {
      question: 'How do I correct a wrong GSTIN in TallyPrime?',
      answer:
        'Open the relevant company or party ledger, verify the registration details, enter the correct GSTIN, and check the affected voucher and invoice output.',
    },
    {
      question: 'How do I fix CGST and SGST being calculated instead of IGST?',
      answer:
        'Review the transaction details, state information, place of supply, and applicable GST rules. Correct the tax classification only after confirming whether the supply is intra-state or inter-state.',
    },
    {
      question: 'Can I correct a GST invoice after saving it?',
      answer:
        'Generally, you can reopen and alter a saved voucher if your permissions and configuration allow it. However, the appropriate procedure depends on whether the invoice has been issued, reported, or included in a filed return.',
    },
    {
      question: 'Will correcting a voucher automatically update a filed GST return?',
      answer:
        'No. Editing the voucher does not itself amend a filed return. Review the relevant GST portal procedure and applicable correction rules.',
    },
    {
      question: 'How do I find GST errors in TallyPrime?',
      answer:
        'Review the relevant GST reports, transaction registers, and exception or reconciliation reports available in your version. Compare discrepancies with the original invoices and supporting records.',
    },
    {
      question: 'Is it safe to delete an incorrect GST voucher?',
      answer:
        'Deleting a voucher without checking its accounting and tax impact is not recommended. Determine whether alteration, cancellation, reversal, or another correction method is appropriate, especially if the transaction has already been reported.',
    },
    {
      question: 'Can beginners learn GST error correction in TallyPrime?',
      answer:
        'Yes. Beginners can practise correcting tax rates, GSTIN details, HSN or SAC classifications, and voucher entries in a test company. Practical exercises help them understand the connection between accounting entries and GST reporting.',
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

  /** Scrolls to a section while accounting for the fixed website header. */
  scrollToSection(event: Event, sectionId: string): void {
    event.preventDefault();

    const target = this.document.getElementById(sectionId);
    const windowRef = this.document.defaultView;

    if (!target || !windowRef) {
      console.warn(`GST error article section not found: ${sectionId}`);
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
        'How to correct GST errors in TallyPrime',
        'correct GST mistakes in TallyPrime',
        'GST error correction in TallyPrime',
        'how to fix GST calculation errors',
        'correct wrong GST rate in TallyPrime',
        'GST reconciliation in TallyPrime',
        'TallyPrime GST troubleshooting',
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
          articleSection: 'TallyPrime GST Accounting',
          keywords: [
            'How to correct GST errors in TallyPrime',
            'GST rate correction',
            'GSTIN correction',
            'HSN and SAC classification',
            'GST report mismatches',
          ],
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
