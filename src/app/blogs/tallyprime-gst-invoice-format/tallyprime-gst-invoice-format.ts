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
  selector: 'app-tallyprime-gst-invoice-format',
  styleUrl: './tallyprime-gst-invoice-format.css',
  templateUrl: './tallyprime-gst-invoice-format.html',
})
export class TallyprimeGstInvoiceFormat implements OnInit, OnDestroy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  private readonly pageTitle =
    'TallyPrime GST Invoice Format: Complete Guide for Beginners';

  private readonly description =
    'Learn how to create a GST invoice in TallyPrime, understand mandatory invoice fields, configure GST details, customise invoice formats, and print tax invoices.';

  private readonly keywords =
    'TallyPrime GST invoice format, GST invoice format in TallyPrime, how to create GST invoice in TallyPrime, TallyPrime GST billing, print GST invoice in TallyPrime, GST invoice format India';

  private readonly canonicalUrl =
    'https://rltedzaro.com/tallyprime-gst-invoice-format/';

  private readonly headerOffset = 110;

  private readonly schemaScriptIds = [
    'tallyprime-gst-invoice-article-schema',
    'tallyprime-gst-invoice-breadcrumb-schema',
    'tallyprime-gst-invoice-faq-schema',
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

  // Smoothly scroll to a section while accounting for the fixed website header.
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
    this.upsertJsonLd('tallyprime-gst-invoice-article-schema', {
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
    this.upsertJsonLd('tallyprime-gst-invoice-breadcrumb-schema', {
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
        question: 'How do I create a GST invoice in TallyPrime?',
        answer:
          'Enable and configure GST, create the required customer and sales ledgers, open a sales voucher, enter the transaction details, verify the GST calculation, save the voucher, and preview or print the invoice.',
      },
      {
        question: 'What is the shortcut key for a sales invoice in TallyPrime?',
        answer:
          'F8 is commonly used to select a Sales voucher in TallyPrime. The available shortcut and screen behaviour can depend on your version and current screen.',
      },
      {
        question: 'Can I print a GST invoice directly from TallyPrime?',
        answer:
          'Yes. You can generally preview and print a sales invoice using the available voucher-printing options. Export and sharing options depend on the software version and configuration.',
      },
      {
        question: 'What details are mandatory on a GST invoice in India?',
        answer:
          'The required details depend on the transaction and applicable GST rules. Common particulars include the supplier\'s details, invoice number and date, recipient details where applicable, HSN or SAC, description, taxable value, applicable tax rate, tax amount, and other prescribed information.',
      },
      {
        question: 'How do I show CGST and SGST in TallyPrime?',
        answer:
          'For a transaction correctly classified as an intra-state supply, configure the relevant GST details and tax classifications. TallyPrime can then calculate the applicable CGST and SGST when the transaction and ledger settings are correct.',
      },
      {
        question: 'How do I show IGST in a TallyPrime invoice?',
        answer:
          'For an eligible inter-state supply, configure the relevant transaction details and GST classifications so that the applicable IGST is calculated. Verify the place-of-supply rules before recording the invoice.',
      },
      {
        question: 'Can I customise the GST invoice format in TallyPrime?',
        answer:
          'Yes. TallyPrime provides invoice configuration and printing options, though the exact customisation features depend on the version and setup. Preview the invoice to ensure that the required details appear correctly.',
      },
      {
        question: 'What is the difference between a GST invoice and a bill of supply?',
        answer:
          'A tax invoice is generally used for taxable supplies when required under GST law. A bill of supply is used in specified circumstances, such as certain exempt supplies or supplies by a composition taxpayer. The correct document depends on the transaction and applicable rules.',
      },
      {
        question: 'Can beginners learn GST invoicing using TallyPrime?',
        answer:
          'Yes. Beginners can practise customer-ledger creation, sales vouchers, tax calculations, invoice printing, and GST report verification using a properly configured practice company.',
      },
    ];

    this.upsertJsonLd('tallyprime-gst-invoice-faq-schema', {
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

  private upsertJsonLd(id: string, schema: Record<string, unknown>): void {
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
