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
  selector: 'app-tallyprime-gst-practical-questions',
  styleUrl: './tallyprime-gst-practical-questions.css',
  templateUrl: './tallyprime-gst-practical-questions.html',
})
export class TallyprimeGstPracticalQuestions implements OnInit, OnDestroy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  private readonly pageTitle =
    'TallyPrime GST Practical Questions for Accounting Students: With Answers and Examples';

  private readonly description =
    'Practise TallyPrime GST practical questions with answers, worked examples, GST calculations, sales and purchase entries, and accounting interview exercises.';

  private readonly keywords =
    'TallyPrime GST practical questions, Tally GST practical questions with answers, GST practical questions for accounting students, TallyPrime GST entries, GST accounting practical exercises, Tally GST interview questions';

  private readonly canonicalUrl =
    'https://rltedzaro.com/tallyprime-gst-practical-questions/';

  // Adjust this value to match the fixed header height on your website.
  private readonly headerOffset = 110;

  private readonly schemaScriptIds = [
    'tallyprime-gst-practical-article-schema',
    'tallyprime-gst-practical-breadcrumb-schema',
    'tallyprime-gst-practical-faq-schema'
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
      'tallyprime-gst-practical-article-schema',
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
        articleSection: 'TallyPrime GST Practical Learning',
        inLanguage: 'en-IN'
      }
    );
  }

  // =========================================
  // BREADCRUMB STRUCTURED DATA
  // =========================================

  private addBreadcrumbSchema(): void {
    this.upsertJsonLd(
      'tallyprime-gst-practical-breadcrumb-schema',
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
        question: 'What are the best TallyPrime GST practical questions for beginners?',
        answer:
          'Beginners should start with GST company configuration, ledger creation, local sales and purchases, interstate transactions, GST calculations, and basic report verification.'
      },
      {
        question: 'Can I practise GST accounting in TallyPrime without working in a company?',
        answer:
          'Yes. You can create a separate practice company with fictional business details and enter sample transactions to learn how GST accounting works.'
      },
      {
        question: 'How do I calculate GST in TallyPrime?',
        answer:
          'Calculate GST using the taxable value and applicable rate. For example, 18% GST on ₹10,000 equals ₹1,800. The tax components depend on the applicable transaction classification.'
      },
      {
        question: 'What is the difference between CGST, SGST, and IGST?',
        answer:
          'CGST and SGST generally apply together to qualifying intra-state supplies, with the tax divided between the central and state components. IGST generally applies to qualifying inter-state supplies.'
      },
      {
        question: 'Are TallyPrime GST practical questions useful for accountant interviews?',
        answer:
          'Yes. They help candidates practise invoice creation, tax calculations, voucher entries, purchase and sales transactions, and report checking. Interview requirements vary by employer.'
      },
      {
        question: 'Is TallyPrime enough to learn GST accounting?',
        answer:
          'TallyPrime is a useful accounting tool, but students should also understand accounting principles, GST concepts, documentation, reconciliation, and applicable compliance requirements.'
      },
      {
        question: 'How can I learn TallyPrime GST practically in Chennai?',
        answer:
          'You can explore practical Tally training at RLT Edzaro in Chennai. Review the current course syllabus and training details to determine whether the programme matches your learning requirements.'
      }
    ];

    this.upsertJsonLd(
      'tallyprime-gst-practical-faq-schema',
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
  // JSON-LD INSERT / UPDATE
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
