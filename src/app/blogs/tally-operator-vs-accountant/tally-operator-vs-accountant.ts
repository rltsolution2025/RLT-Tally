import { Component, OnInit, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-tally-operator-vs-accountant',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './tally-operator-vs-accountant.html',
  styleUrl: './tally-operator-vs-accountant.css'
})
export class TallyOperatorVsAccountant implements OnInit {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  private readonly pageTitle = 'Tally Operator vs Accountant: Roles, Salary & Skills';
  private readonly description = 'Learn the difference between a Tally Operator and an Accountant, including roles, responsibilities, salary, skills, and career opportunities.';
  private readonly canonicalUrl = 'https://rltedzaro.com/tally-operator-vs-accountant/';
  private readonly pageKeywords = 'Tally Operator vs Accountant, Tally Operator job responsibilities, Accountant roles and responsibilities, Tally Operator salary in Chennai, TallyPrime skills for accountants, Tally Operator vs Accountant salary, accounting jobs for freshers in Chennai';

  ngOnInit(): void {
    this.setPageMetadata();
    this.setCanonicalUrl();
    this.addArticleSchema();
    this.addBreadcrumbSchema();
    this.addFaqSchema();
  }

  scrollToSection(event: Event, sectionId: string): void {
    event.preventDefault();

    const target = this.document.getElementById(sectionId);
    if (!target) {
      console.warn(`Section not found: ${sectionId}`);
      return;
    }

    this.document.defaultView?.history.replaceState(null, '', `#${sectionId}`);
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  private setPageMetadata(): void {
    this.title.setTitle(this.pageTitle);

    this.meta.updateTag({ name: 'description', content: this.description });
    this.meta.updateTag({ name: 'keywords', content: this.pageKeywords });
    this.meta.updateTag({ name: 'robots', content: 'index, follow' });
    this.meta.updateTag({ name: 'author', content: 'RLT Edzaro' });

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
    let canonical = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');

    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      this.document.head.appendChild(canonical);
    }

    canonical.setAttribute('href', this.canonicalUrl);
  }

  private addArticleSchema(): void {
    const articleSchema = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'Tally Operator vs Accountant: Roles and Responsibilities',
      description: this.description,
      inLanguage: 'en-IN',
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': this.canonicalUrl
      },
      author: {
        '@type': 'Organization',
        name: 'RLT Edzaro'
      },
      publisher: {
        '@type': 'Organization',
        name: 'RLT Edzaro',
        url: 'https://rltedzaro.com/'
      },
      articleSection: 'Accounting Career Guidance',
      keywords: this.pageKeywords
    };

    this.upsertJsonLd('tally-operator-vs-accountant-article-schema', articleSchema);
  }

  private addBreadcrumbSchema(): void {
    const breadcrumbSchema = {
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
          name: 'Tally Operator vs Accountant',
          item: this.canonicalUrl
        }
      ]
    };

    this.upsertJsonLd('tally-operator-vs-accountant-breadcrumb-schema', breadcrumbSchema);
  }

  private addFaqSchema(): void {
    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is the difference between a Tally Operator and an Accountant?',
          acceptedAnswer: { '@type': 'Answer', text: 'A Tally Operator primarily records transactions and maintains accounting data using TallyPrime. An Accountant generally handles broader responsibilities, including ledger review, reconciliation, financial reporting, and other accounting activities.' }
        },
        {
          '@type': 'Question',
          name: 'Can I get a job after learning TallyPrime?',
          acceptedAnswer: { '@type': 'Answer', text: 'Learning TallyPrime can help you apply for suitable entry-level roles such as Tally Operator, Billing Executive, Accounts Assistant, or Junior Accountant. Employment depends on your accounting knowledge, qualifications, practical skills, and the employer’s requirements.' }
        },
        {
          '@type': 'Question',
          name: 'Is TallyPrime enough to become an Accountant?',
          acceptedAnswer: { '@type': 'Answer', text: 'TallyPrime is an important practical skill, but software knowledge alone may not be enough. Accountants generally need accounting fundamentals, reconciliation skills, financial reporting knowledge, and an understanding of applicable tax-related accounting requirements.' }
        },
        {
          '@type': 'Question',
          name: 'Which is better for freshers: Tally Operator or Accountant?',
          acceptedAnswer: { '@type': 'Answer', text: 'A Tally Operator position may be a suitable starting point for someone with basic accounting and software skills. A fresher with stronger accounting knowledge and relevant qualifications may also apply for Junior Accountant or Accounts Assistant roles.' }
        },
        {
          '@type': 'Question',
          name: 'What is the salary of a Tally Operator in Chennai?',
          acceptedAnswer: { '@type': 'Answer', text: 'Salary varies according to experience, qualifications, employer, and job responsibilities. As an illustrative estimate, entry-level Tally Operator salaries may range from ₹10,000 to ₹18,000 per month. Candidates should check current local vacancies for accurate salary information.' }
        },
        {
          '@type': 'Question',
          name: 'What skills are required for an Accountant job?',
          acceptedAnswer: { '@type': 'Answer', text: 'Commonly required skills include accounting fundamentals, ledger maintenance, bank reconciliation, financial reporting, Excel, TallyPrime or other accounting software, and relevant GST-related accounting knowledge.' }
        },
        {
          '@type': 'Question',
          name: 'Can I become an Accountant without a commerce degree?',
          acceptedAnswer: { '@type': 'Answer', text: 'Some employers consider candidates from other educational backgrounds for entry-level accounting roles if they have relevant training and practical skills. However, many Accountant vacancies require a commerce or accounting-related qualification. Always check the eligibility criteria of individual job postings.' }
        },
        {
          '@type': 'Question',
          name: 'Where can I learn TallyPrime in Chennai?',
          acceptedAnswer: { '@type': 'Answer', text: 'You can explore Tally training options at RLT Edzaro in Chennai. Review the course syllabus, practical exercises, duration, and training support before choosing a program.' }
        }
      ]
    };

    this.upsertJsonLd('tally-operator-vs-accountant-faq-schema', faqSchema);
  }

  private upsertJsonLd(id: string, schema: Record<string, unknown>): void {
    let script = this.document.head.querySelector<HTMLScriptElement>(`script[data-schema-id="${id}"]`);

    if (!script) {
      script = this.document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-schema-id', id);
      this.document.head.appendChild(script);
    }

    script.textContent = JSON.stringify(schema);
  }
}
