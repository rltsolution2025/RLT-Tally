import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-tallyprime-edit-log-how-it-works',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './tallyprime-edit-log-how-it-works.html',
  styleUrl: './tallyprime-edit-log-how-it-works.css',
})
export class TallyprimeEditLogHowItWorks implements OnInit, OnDestroy {
  private readonly canonicalUrl = 'https://rltedzaro.com/tallyprime-edit-log-how-it-works/';
  private readonly schemaScriptIds = [
    'tallyprime-edit-log-article-schema',
    'tallyprime-edit-log-breadcrumb-schema',
    'tallyprime-edit-log-faq-schema',
  ];

  private readonly faqs = [
    {
      question: 'What is TallyPrime Edit Log?',
      answer: 'TallyPrime Edit Log is a feature that records supported changes made to accounting records, helping authorised users review available modification history.',
    },
    {
      question: 'Does Edit Log show who changed a voucher?',
      answer: 'Where the relevant user details are captured, Edit Log can help identify the user associated with a recorded change. Availability depends on the record, configuration, and software version.',
    },
    {
      question: 'Can auditors use TallyPrime Edit Log?',
      answer: 'Yes. It can provide useful information for reviewing accounting changes, but auditors must also examine supporting documents and other relevant records. Edit Log alone does not guarantee audit compliance.',
    },
    {
      question: 'Is Edit Log available in every TallyPrime version?',
      answer: 'Availability and functionality can depend on the TallyPrime release, edition, and configuration. Check the official product documentation for the specific version you use.',
    },
    {
      question: 'Is Edit Log the same as a data backup?',
      answer: 'No. Edit Log helps review recorded changes, while backups support data recovery. Both serve different purposes and should be part of appropriate accounting data practices.',
    },
    {
      question: 'Can beginners learn TallyPrime Edit Log?',
      answer: 'Yes. Beginners can learn the concept and its practical applications as part of TallyPrime training, alongside vouchers, ledgers, GST, banking, and other accounting features.',
    },
  ];

  constructor(
    private readonly titleService: Title,
    private readonly metaService: Meta,
    @Inject(DOCUMENT) private readonly document: Document,
  ) { }

  ngOnInit(): void {
    this.setSeoMetadata();
    this.addStructuredData();
  }

  ngOnDestroy(): void {
    this.schemaScriptIds.forEach((id) => {
      this.document.getElementById(id)?.remove();
    });
  }

  scrollToSection(event: Event, sectionId: string): void {
    event.preventDefault();
    const target = this.document.getElementById(sectionId);
    const view = this.document.defaultView;

    if (!target || !view) {
      return;
    }

    const targetTop = target.getBoundingClientRect().top + view.scrollY - 24;
    view.scrollTo({ top: targetTop, behavior: 'smooth' });
  }

  scrollToTop(event: Event): void {
    event.preventDefault();
    this.document.defaultView?.scrollTo({ top: 0, behavior: 'smooth' });
  }

  private setSeoMetadata(): void {
    const pageTitle = 'TallyPrime Edit Log: Meaning, Features & How It Works';
    const description = 'Learn what TallyPrime Edit Log is, how it tracks changes in accounting records, its key features, benefits, and how businesses can use it.';
    const keywords = [
      'TallyPrime Edit Log',
      'TallyPrime Edit Log how it works',
      'TallyPrime change history',
      'TallyPrime accounting records',
      'TallyPrime accounting controls',
      'TallyPrime audit trail features',
    ].join(', ');

    this.titleService.setTitle(pageTitle);
    this.metaService.updateTag({ name: 'description', content: description });
    this.metaService.updateTag({ name: 'keywords', content: keywords });
    this.metaService.updateTag({ name: 'robots', content: 'index,follow' });
    this.metaService.updateTag({ property: 'og:type', content: 'article' });
    this.metaService.updateTag({ property: 'og:title', content: pageTitle });
    this.metaService.updateTag({ property: 'og:description', content: description });
    this.metaService.updateTag({ property: 'og:url', content: this.canonicalUrl });
    this.metaService.updateTag({ property: 'og:site_name', content: 'RLT Edzaro' });
    this.metaService.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.metaService.updateTag({ name: 'twitter:title', content: pageTitle });
    this.metaService.updateTag({ name: 'twitter:description', content: description });

    let canonical = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      this.document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', this.canonicalUrl);
  }

  private addStructuredData(): void {
    const articleSchema = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'TallyPrime Edit Log: Meaning, Features & How It Works',
      description: 'Learn what TallyPrime Edit Log is, how it tracks changes in accounting records, its key features, benefits, and how businesses can use it.',
      mainEntityOfPage: this.canonicalUrl,
      author: { '@type': 'Organization', name: 'RLT Edzaro' },
      publisher: { '@type': 'Organization', name: 'RLT Edzaro', url: 'https://rltedzaro.com/' },
      articleSection: 'TallyPrime Accounting Guides',
      inLanguage: 'en-IN',
    };

    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://rltedzaro.com/' },
        { '@type': 'ListItem', position: 2, name: 'TallyPrime Edit Log: Meaning, Features & How It Works', item: this.canonicalUrl },
      ],
    };

    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: this.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    };

    this.appendJsonLd(this.schemaScriptIds[0], articleSchema);
    this.appendJsonLd(this.schemaScriptIds[1], breadcrumbSchema);
    this.appendJsonLd(this.schemaScriptIds[2], faqSchema);
  }

  private appendJsonLd(id: string, schema: Record<string, unknown>): void {
    this.document.getElementById(id)?.remove();
    const script = this.document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schema);
    this.document.head.appendChild(script);
  }
}
