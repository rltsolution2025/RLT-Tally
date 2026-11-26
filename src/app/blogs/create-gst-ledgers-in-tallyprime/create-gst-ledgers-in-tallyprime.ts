import { DOCUMENT } from '@angular/common';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-create-gst-ledgers-in-tallyprime',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './create-gst-ledgers-in-tallyprime.html',
  styleUrl: './create-gst-ledgers-in-tallyprime.css',
})
export class CreateGstLedgersInTallyprime implements OnInit, OnDestroy {
  private readonly pageTitle =
    'How to Create GST Ledgers in TallyPrime: Step-by-Step Guide';

  private readonly pageDescription =
    'Learn how to create GST ledgers in TallyPrime, including CGST, SGST, UTGST and IGST, with step-by-step instructions, practical examples and common mistakes.';

  private readonly pageSlug = '/create-gst-ledgers-in-tallyprime/';
  private readonly structuredDataId = 'create-gst-ledgers-tallyprime-structured-data';

  private readonly faqs = [
    {
      question: 'How do I create a GST ledger in TallyPrime?',
      answer:
        'Press Alt+G, select Create Master, and open Ledger. Enter the ledger name, select Duties & Taxes as the group, set Type of Duty/Tax to GST, choose the appropriate tax type, and save using Ctrl+A.',
    },
    {
      question: 'Under which group should GST ledgers be created?',
      answer:
        'GST tax ledgers such as CGST, SGST and IGST are generally created under the Duties & Taxes group.',
    },
    {
      question: 'What is the difference between CGST, SGST, and IGST?',
      answer:
        'CGST is Central Tax, SGST is State Tax, and IGST is Integrated Tax. CGST and SGST/UTGST generally apply to eligible intra-state supplies, while IGST generally applies to eligible inter-state supplies.',
    },
    {
      question: 'Do I need separate CGST, SGST, and IGST ledgers?',
      answer:
        'Create the tax ledgers required for your business transactions and configuration. Businesses that record both intra-state and inter-state supplies commonly configure CGST, SGST/UTGST, and IGST ledgers as applicable.',
    },
    {
      question: 'Can I create GST ledgers in TallyPrime without enabling GST?',
      answer:
        "You should configure the company's GST details before setting up and recording GST transactions. Complete the company GST setup first so the relevant GST features and details are available.",
    },
    {
      question: 'Why is GST not calculating in TallyPrime even after creating the ledgers?',
      answer:
        'Possible reasons include incorrect company GST settings, missing GST details in party masters, incorrect sales or purchase ledger settings, missing tax rates in item or service masters, or incorrect transaction details.',
    },
    {
      question: 'Is a GST tax ledger the same as a sales ledger?',
      answer:
        'No. A sales ledger records the sales value, while a GST tax ledger records the applicable GST amount. Both may be needed to record a taxable sales transaction correctly.',
    },
    {
      question: 'Can I change a GST ledger after creating it?',
      answer:
        "You can generally alter ledger details, subject to TallyPrime's available options and the effect on existing transactions. Review existing vouchers and reports before changing settings that affect GST accounting.",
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
        'how to create GST ledgers in TallyPrime',
        'create GST ledger in TallyPrime',
        'CGST ledger in TallyPrime',
        'SGST ledger in TallyPrime',
        'IGST ledger in TallyPrime',
        'GST ledger creation steps',
        'GST tax ledgers in TallyPrime',
        'TallyPrime GST accounting tutorial',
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
            'How to create GST ledgers in TallyPrime',
            'CGST ledger',
            'SGST ledger',
            'IGST ledger',
            'GST tax ledgers',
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
  scrollToSection(event: Event, sectionId: string): void {
    event.preventDefault();

    const target = this.document.getElementById(sectionId);

    if (!target) {
      console.warn(`Section not found: ${sectionId}`);
      return;
    }

    // Update the URL fragment without triggering page navigation
    this.document.defaultView?.history.replaceState(
      null,
      '',
      `#${sectionId}`
    );

    // Smoothly scroll to the selected section
    target.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }
}
