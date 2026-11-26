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
  selector: 'app-how-to-enable-gst-in-tallyprime',
  styleUrl: './how-to-enable-gst-in-tallyprime.css',
  templateUrl: './how-to-enable-gst-in-tallyprime.html',
})
export class HowToEnableGstInTallyprime implements OnInit, OnDestroy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  private readonly pageTitle =
    'How to Enable GST in TallyPrime: Step-by-Step Guide for Beginners';

  private readonly description =
    'Learn how to enable GST in TallyPrime, configure GST details, enter your GSTIN, set tax rates, and prepare your company for GST accounting with this beginner-friendly guide.';

  private readonly canonicalUrl =
    'https://rltedzaro.com/how-to-enable-gst-in-tallyprime/';

  private readonly schemaScriptIds = [
    'enable-gst-article-schema',
    'enable-gst-breadcrumb-schema',
    'enable-gst-faq-schema',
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
      `#${sectionId}`
    );

    target.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }

  scrollToTop(event: Event): void {
    event.preventDefault();

    this.document.defaultView?.history.replaceState(null, '', '#top');
    this.document.getElementById('top')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }

  private setPageMetadata(): void {
    this.title.setTitle(this.pageTitle);

    this.meta.updateTag({
      name: 'description',
      content: this.description,
    });

    this.meta.updateTag({
      name: 'keywords',
      content:
        'How to enable GST in TallyPrime, Enable GST in TallyPrime, TallyPrime GST settings, GST configuration in TallyPrime, how to activate GST in TallyPrime, TallyPrime GST setup',
    });

    this.meta.updateTag({
      name: 'robots',
      content: 'index, follow',
    });

    // Open Graph metadata
    this.meta.updateTag({ property: 'og:type', content: 'article' });
    this.meta.updateTag({ property: 'og:title', content: this.pageTitle });
    this.meta.updateTag({
      property: 'og:description',
      content: this.description,
    });
    this.meta.updateTag({ property: 'og:url', content: this.canonicalUrl });
    this.meta.updateTag({ property: 'og:site_name', content: 'RLT Edzaro' });

    // Twitter metadata
    this.meta.updateTag({ name: 'twitter:card', content: 'summary' });
    this.meta.updateTag({ name: 'twitter:title', content: this.pageTitle });
    this.meta.updateTag({
      name: 'twitter:description',
      content: this.description,
    });
  }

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

  private addArticleSchema(): void {
    this.upsertJsonLd('enable-gst-article-schema', {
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
    this.upsertJsonLd('enable-gst-breadcrumb-schema', {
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
        question: 'How do I enable GST in TallyPrime?',
        answer:
          'Open your company, access the available company features or statutory settings, enable GST, enter the applicable registration details, and save the configuration. Then verify the GST settings for the relevant ledgers and transactions.',
      },
      {
        question: 'What is the shortcut to enable GST in TallyPrime?',
        answer:
          'F11 commonly opens the Features screen in TallyPrime, where relevant company feature settings may be available. The exact navigation can vary by release and configuration.',
      },
      {
        question: 'Can I enable GST in TallyPrime without a GSTIN?',
        answer:
          "You can configure TallyPrime for certain business situations without entering a GSTIN, depending on the company's actual registration status and requirements. Do not enter a false GSTIN or configure an unregistered business as registered. Enabling software features does not create a legal GST registration.",
      },
      {
        question: 'Does enabling GST automatically calculate taxes?',
        answer:
          'Not necessarily. The company-level configuration must be supported by correct ledger, stock item or service, classification, rate, and transaction details.',
      },
      {
        question: 'How do I enter a GSTIN in TallyPrime?',
        answer:
          "Open the relevant company or party ledger's GST configuration and enter the GSTIN in the appropriate field, where applicable. Verify that the number and associated registration details are correct.",
      },
      {
        question: 'Can I enable GST in an existing TallyPrime company?',
        answer:
          'Yes, you can generally enable and configure GST in an existing company. Before making changes, review the existing accounting data and back up the company to protect your records.',
      },
      {
        question: 'Why is GST not showing in my TallyPrime sales voucher?',
        answer:
          'Check whether GST is enabled for the company and whether the relevant sales ledger, customer, stock item or service, and transaction details are correctly configured.',
      },
      {
        question: 'Is learning GST configuration important for TallyPrime students?',
        answer:
          'Yes. Understanding GST configuration helps students learn how to set up accounting records, create tax invoices, record purchases and sales, and review GST-related reports. These skills are useful for practical accounting work.',
      },
    ];

    this.upsertJsonLd('enable-gst-faq-schema', {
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
    let script =
      this.document.head.querySelector<HTMLScriptElement>(`script#${id}`);

    if (!script) {
      script = this.document.createElement('script');
      script.type = 'application/ld+json';
      script.id = id;
      this.document.head.appendChild(script);
    }

    script.textContent = JSON.stringify(schema);
  }
}
