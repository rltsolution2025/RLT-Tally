import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-what-does-a-tally-accountant-do-daily',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './what-does-a-tally-accountant-do-daily.html',
  styleUrl: './what-does-a-tally-accountant-do-daily.css',
})
export class WhatDoesATallyAccountantDoDaily implements OnInit, OnDestroy {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly schemaId = 'what-does-a-tally-accountant-do-daily-structured-data';

  private readonly canonicalUrl =
    'https://rltedzaro.com/what-does-a-tally-accountant-do-daily/';

  private readonly faqs = [
    {
      question: 'What does a Tally accountant do daily?',
      answer: 'A Tally accountant records sales, purchases, payments, receipts, and expenses; maintains ledgers; checks outstanding balances; reconciles bank transactions; and generates financial reports using TallyPrime.',
    },
    {
      question: 'Is TallyPrime enough to become an accountant?',
      answer: 'TallyPrime knowledge is useful, but accountants also need basic accounting principles, attention to detail, and an understanding of relevant GST requirements. Excel skills and practical experience can also be valuable.',
    },
    {
      question: 'What are the main duties of a Tally accountant?',
      answer: 'The main duties include voucher entry, invoice management, ledger maintenance, bank reconciliation, GST-related accounting, inventory records where applicable, and financial reporting.',
    },
    {
      question: 'Can a fresher work as a Tally accountant?',
      answer: 'Yes. Freshers with suitable accounting knowledge and practical TallyPrime skills can apply for roles such as Junior Accountant, Accounts Assistant, Tally Operator, and Accounts Executive.',
    },
    {
      question: 'Does a Tally accountant need to know GST?',
      answer: 'GST knowledge is important for many accounting roles, particularly in businesses registered under GST. The exact level of knowledge required depends on the job.',
    },
    {
      question: 'Which reports should a Tally accountant know?',
      answer: 'A Tally accountant should understand reports such as the Trial Balance, Balance Sheet, Profit and Loss Account, Day Book, Outstanding Reports, Stock Summary, and relevant GST reports.',
    },
    {
      question: 'Is Tally accounting a good career option?',
      answer: 'Tally accounting can be a useful entry point into accounting and finance-related careers. Career progression depends on accounting knowledge, practical experience, qualifications, software skills, and the responsibilities handled.',
    },
    {
      question: 'How can I learn TallyPrime practically?',
      answer: 'You can practise company creation, ledger setup, voucher entry, sales and purchase invoices, GST transactions, bank reconciliation, and financial reporting. A structured training programme can help you learn these tasks systematically.',
    },
  ];

  ngOnInit(): void {
    this.setSeoMetadata();
    this.addStructuredData();
  }

  ngOnDestroy(): void {
    this.document.getElementById(this.schemaId)?.remove();
  }

  scrollToSection(event: Event, sectionId: string): void {
    event.preventDefault();
    const target = this.document.getElementById(sectionId);
    if (!target) return;

    const headerOffset = 24;
    const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top, behavior: 'smooth' });
  }

  scrollToTop(event: Event): void {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  private setSeoMetadata(): void {
    const pageTitle = 'What Does a Tally Accountant Do Daily? Duties & Skills';
    const description =
      'Discover what a Tally accountant does daily, including voucher entry, GST, bank reconciliation, invoices, financial reports, and essential job skills.';
    const keywords =
      'what does a Tally accountant do daily, Tally accountant duties, daily responsibilities of an accountant, TallyPrime accountant job, Tally accountant skills, accountant jobs for freshers, TallyPrime practical training';

    this.title.setTitle(pageTitle);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'keywords', content: keywords });
    this.meta.updateTag({ name: 'robots', content: 'index, follow' });

    this.meta.updateTag({ property: 'og:type', content: 'article' });
    this.meta.updateTag({ property: 'og:title', content: pageTitle });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: this.canonicalUrl });
    this.meta.updateTag({ property: 'og:site_name', content: 'RLT Edzaro' });

    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: pageTitle });
    this.meta.updateTag({ name: 'twitter:description', content: description });

    let canonical = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      this.document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', this.canonicalUrl);
  }

  private addStructuredData(): void {
    this.document.getElementById(this.schemaId)?.remove();

    const structuredData = [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'What Does a Tally Accountant Do on a Daily Basis?',
        description:
          'Discover what a Tally accountant does daily, including voucher entry, GST, bank reconciliation, invoices, financial reports, and essential job skills.',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': this.canonicalUrl,
        },
        publisher: {
          '@type': 'Organization',
          name: 'RLT Edzaro',
          url: 'https://rltedzaro.com/',
        },
      },
      {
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
            name: 'What Does a Tally Accountant Do on a Daily Basis?',
            item: this.canonicalUrl,
          },
        ],
      },
      {
        '@context': 'https://schema.org',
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
    ];

    const script = this.document.createElement('script');
    script.id = this.schemaId;
    script.type = 'application/ld+json';
    script.text = JSON.stringify(structuredData);
    this.document.head.appendChild(script);
  }
}
