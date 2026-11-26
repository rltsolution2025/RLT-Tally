import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-essential-tallyprime-skills-for-accounting-careers',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './essential-tallyprime-skills-for-accounting-careers.html',
  styleUrl: './essential-tallyprime-skills-for-accounting-careers.css',
})
export class EssentialTallyprimeSkillsForAccountingCareers implements OnInit, OnDestroy {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly schemaId = 'essential-tallyprime-skills-accounting-careers-structured-data';

  private readonly canonicalUrl =
    'https://rltedzaro.com/tallyprime-skills-for-accounting-jobs/';

  private readonly faqs = [
    {
      question: 'Which TallyPrime skills are most important for an accounting job?',
      answer: 'The most important skills include basic accounting, voucher entry, ledger creation, GST accounting, bank reconciliation, financial reporting, and outstanding management. Excel and practical problem-solving skills can also be valuable.',
    },
    {
      question: 'Can freshers get an accounting job after learning TallyPrime?',
      answer: 'Yes, freshers can apply for suitable entry-level positions such as Accounts Assistant, Junior Accountant, Billing Executive, and Tally Operator. Their chances depend on their accounting knowledge, practical ability, educational qualifications, and the employer\'s requirements.',
    },
    {
      question: 'Is TallyPrime enough to become an accountant?',
      answer: 'TallyPrime is an accounting tool, not a substitute for accounting knowledge. You should also understand accounting principles, GST concepts where relevant, financial statements, Excel, and workplace documentation.',
    },
    {
      question: 'Do I need GST knowledge to get an accounting job?',
      answer: 'GST knowledge is useful for many accounting roles in India, particularly those involving sales, purchases, invoicing, and tax-related records. The depth of knowledge required depends on the job.',
    },
    {
      question: 'How can I improve my TallyPrime practical skills?',
      answer: 'Create a sample company and practise recording transactions, maintaining ledgers, reviewing GST reports, reconciling bank statements, and generating financial statements. Completing realistic accounting exercises can help you identify areas that need improvement.',
    },
    {
      question: 'What should I prepare for a TallyPrime practical test?',
      answer: 'Practise company creation, ledger creation, voucher entry, GST transactions, bank reconciliation, and report generation. You should also be able to identify common mistakes and explain how you would correct them.',
    },
    {
      question: 'Can I learn TallyPrime without an accounting background?',
      answer: 'You can start learning TallyPrime as a beginner, but understanding basic accounting concepts will help you use the software correctly. Start with debit and credit, ledgers, vouchers, and financial statements before moving to advanced tasks.',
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
    const pageTitle = 'TallyPrime Skills for Accounting Jobs: 13 Essential Skills';
    const description =
      'Discover 13 essential TallyPrime skills for accounting jobs, including GST, voucher entry, bank reconciliation, financial reports, and Excel.';
    const keywords =
      'TallyPrime skills for accounting jobs, TallyPrime skills for freshers, accounting skills for beginners, TallyPrime practical skills, Tally skills for accountant jobs, TallyPrime interview questions';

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
        headline: 'TallyPrime Skills That Can Help You Get an Accounting Job',
        description:
          'Discover 13 essential TallyPrime skills for accounting jobs, including GST, voucher entry, bank reconciliation, financial reports, and Excel.',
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
            name: 'TallyPrime Skills That Can Help You Get an Accounting Job',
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
