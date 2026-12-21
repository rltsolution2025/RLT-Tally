import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-tally-accountant-interview-preparation',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './tally-accountant-interview-preparation.html',
  styleUrl: './tally-accountant-interview-preparation.css',
})
export class TallyAccountantInterviewPreparation implements OnInit, OnDestroy {
  private readonly canonicalUrl = 'https://rltedzaro.com/tally-accountant-interview-preparation/';
  private readonly schemaScriptId = 'tally-accountant-interview-preparation-schema';

  private readonly faqs = [
    {
      question: 'How do I prepare for a Tally accountant interview?',
      answer: 'Start by revising accounting fundamentals, practising TallyPrime voucher entries, learning GST basics, and understanding bank reconciliation and financial reports. Complete practical exercises and practise explaining your answers clearly.',
    },
    {
      question: 'Is TallyPrime enough to get an accountant job?',
      answer: 'TallyPrime is a useful accounting skill, but employers may also expect knowledge of accounting principles, GST, Excel, financial reporting, and day-to-day accounting procedures. Requirements vary depending on the role and employer.',
    },
    {
      question: 'What are the most common Tally interview questions for freshers?',
      answer: 'Freshers should prepare questions about TallyPrime, ledger creation, voucher types, debit and credit rules, journal entries, GST, trial balance, and bank reconciliation.',
    },
    {
      question: 'Do companies conduct practical tests for Tally accountants?',
      answer: 'Some companies conduct practical tests to assess a candidate\'s ability to record transactions, create ledgers, generate reports, and identify accounting errors. The format depends on the employer.',
    },
    {
      question: 'Can I get an accountant job after learning TallyPrime?',
      answer: 'Learning TallyPrime can help you apply for entry-level accounting roles, depending on your education, accounting knowledge, practical skills, and the employer\'s requirements. Practising real-world transactions can improve your readiness for interviews.',
    },
    {
      question: 'How long does it take to prepare for a Tally accountant interview?',
      answer: 'Candidates with a good accounting foundation may need only a few days of focused revision. Beginners may need several weeks of practice to build confidence in accounting concepts and TallyPrime operations.',
    },
    {
      question: 'Where can I learn practical TallyPrime accounting skills in Chennai?',
      answer: 'You can explore accounting software training options that cover TallyPrime, practical voucher entries, GST-related accounting, and financial reports. Choose a course that provides hands-on exercises and interview preparation.',
    },
  ];

  constructor(private readonly title: Title, private readonly meta: Meta) { }

  ngOnInit(): void {
    this.title.setTitle('How to Prepare for a Tally Accountant Interview: Questions & Tips | RLT Edzaro');
    this.meta.updateTag({ name: 'description', content: 'Learn how to prepare for a Tally accountant interview with common questions, sample answers, practical tests, GST topics, and expert preparation tips.' });
    this.meta.updateTag({ name: 'keywords', content: 'how to prepare for a Tally accountant interview, Tally accountant interview questions and answers, Tally interview questions for freshers, TallyPrime practical interview questions, accountant interview preparation, Tally accountant jobs in Chennai' });
    this.meta.updateTag({ name: 'robots', content: 'index, follow' });
    this.meta.updateTag({ property: 'og:type', content: 'article' });
    this.meta.updateTag({ property: 'og:title', content: 'How to Prepare for a Tally Accountant Interview: Questions & Tips' });
    this.meta.updateTag({ property: 'og:description', content: 'Prepare for a Tally accountant interview with common questions, sample answers, practical tests, GST topics, and a seven-day revision plan.' });
    this.meta.updateTag({ property: 'og:url', content: this.canonicalUrl });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: 'How to Prepare for a Tally Accountant Interview' });
    this.meta.updateTag({ name: 'twitter:description', content: 'Common Tally interview questions, sample answers, practical tests, and preparation tips for accountants.' });
    this.setCanonicalUrl();
    this.addStructuredData();
  }

  ngOnDestroy(): void {
    const schema = document.getElementById(this.schemaScriptId);
    schema?.remove();
  }

  scrollToSection(event: Event, sectionId: string): void {
    event.preventDefault();
    const target = document.getElementById(sectionId);
    if (!target) return;
    const offset = 95;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    history.replaceState(null, '', `#${sectionId}`);
  }

  scrollToTop(event: Event): void {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }

  private setCanonicalUrl(): void {
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = this.canonicalUrl;
  }

  private addStructuredData(): void {
    document.getElementById(this.schemaScriptId)?.remove();
    const structuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          headline: 'How to Prepare for a Tally Accountant Interview: Questions, Answers & Tips',
          description: 'A practical guide to preparing for a Tally accountant interview, including accounting concepts, TallyPrime operations, sample questions, practical tests, and revision tips.',
          mainEntityOfPage: this.canonicalUrl,
          url: this.canonicalUrl,
          publisher: { '@type': 'Organization', name: 'RLT Edzaro', url: 'https://rltedzaro.com/' },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://rltedzaro.com/' },
            { '@type': 'ListItem', position: 2, name: 'Blogs', item: 'https://rltedzaro.com/blogs' },
            { '@type': 'ListItem', position: 3, name: 'Tally Accountant Interview Preparation', item: this.canonicalUrl },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: this.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        },
      ],
    };

    const script = document.createElement('script');
    script.id = this.schemaScriptId;
    script.type = 'application/ld+json';
    script.text = JSON.stringify(structuredData);
    document.head.appendChild(script);
  }
}
