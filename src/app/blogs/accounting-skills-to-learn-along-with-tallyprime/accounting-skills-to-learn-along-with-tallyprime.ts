import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-accounting-skills-to-learn-along-with-tallyprime',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './accounting-skills-to-learn-along-with-tallyprime.html',
  styleUrl: './accounting-skills-to-learn-along-with-tallyprime.css',
})
export class AccountingSkillsToLearnAlongWithTallyprime implements OnInit, OnDestroy {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly schemaId = 'accounting-skills-tallyprime-structured-data';

  private readonly canonicalUrl =
    'https://rltedzaro.com/accounting-skills-to-learn-along-with-tallyprime/';

  private readonly faqs = [
    {
      question: 'What skills should I learn along with TallyPrime?',
      answer: 'Learn accounting fundamentals, journal entries, GST, Microsoft Excel, bank reconciliation, accounts payable and receivable, inventory accounting, payroll, and financial reporting.',
    },
    {
      question: 'Is TallyPrime enough to become an accountant?',
      answer: 'TallyPrime is an accounting tool, but professional accounting work also requires knowledge of accounting principles, taxation, documentation, reconciliation, and financial reporting. The skills required depend on the job.',
    },
    {
      question: 'Should I learn Excel or TallyPrime first?',
      answer: 'If you are interested in accounting, start with basic accounting concepts and TallyPrime fundamentals. Learn Excel alongside your training or soon afterwards so you can analyse and organise accounting data.',
    },
    {
      question: 'Is GST knowledge necessary for TallyPrime users?',
      answer: 'GST knowledge is useful for many accounting roles in India, particularly when working with registered businesses that need GST-related accounting and reporting. The level of knowledge required depends on the role.',
    },
    {
      question: 'Can freshers get accounting jobs after learning TallyPrime?',
      answer: 'Freshers may qualify for entry-level accounting roles if they have the required educational background and demonstrate practical accounting skills. Learning Excel, GST fundamentals, reconciliation, and financial reporting can strengthen their preparation.',
    },
    {
      question: 'How long does it take to learn TallyPrime and accounting basics?',
      answer: 'The time required depends on your existing knowledge, practice schedule, and course structure. Beginners should allow time to understand accounting fundamentals and practise transactions, reconciliation, and reports rather than focusing only on software navigation.',
    },
    {
      question: 'Which Excel skills are useful for accountants?',
      answer: 'SUM, IF, SUMIF, SUMIFS, lookup functions, sorting, filtering, PivotTables, and conditional formatting are useful for organising and analysing accounting data.',
    },
    {
      question: 'What is the difference between accounting knowledge and TallyPrime knowledge?',
      answer: 'Accounting knowledge helps you understand and record financial transactions correctly. TallyPrime knowledge helps you use the software to record transactions, maintain accounts, and generate reports.',
    },
    {
      question: 'Can business owners benefit from learning TallyPrime?',
      answer: 'Yes. Business owners can use accounting software knowledge to better understand sales, purchases, expenses, receivables, payables, and financial reports. Complex tax and compliance matters may still require qualified professional support.',
    },
    {
      question: 'Where can I learn TallyPrime in Chennai?',
      answer: 'You can explore Tally training at RLT Edzaro in Chennai. Review the programme details and confirm the current syllabus, practical sessions, and available batches before enrolling.',
    },
  ];

  ngOnInit(): void {
    this.setSeoMetadata();
    this.addStructuredData();
  }

  ngOnDestroy(): void {
    const schema = this.document.getElementById(this.schemaId);
    schema?.remove();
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
    const pageTitle = 'Accounting Skills to Learn Along With TallyPrime';
    const description =
      'Discover the essential accounting skills to learn along with TallyPrime, including GST, bookkeeping, Excel, bank reconciliation, payroll, and financial reporting.';
    const keywords =
      'accounting skills to learn along with TallyPrime, accounting skills for beginners, TallyPrime skills, accounting skills for freshers, GST and TallyPrime, Excel for accountants';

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
        headline: 'Accounting Skills to Learn Along With TallyPrime',
        description:
          'Discover the essential accounting skills to learn along with TallyPrime, including GST, bookkeeping, Excel, bank reconciliation, payroll, and financial reporting.',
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
            name: 'Accounting Skills to Learn Along With TallyPrime',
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
