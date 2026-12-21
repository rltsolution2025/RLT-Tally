import { Component, OnInit, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-tally-accountant-vs-accounts-executive',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './tally-accountant-vs-accounts-executive.html',
  styleUrl: './tally-accountant-vs-accounts-executive.css'
})
export class TallyAccountantVsAccountsExecutive implements OnInit {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  private readonly pageTitle = 'Tally Accountant vs Accounts Executive: Key Differences';
  private readonly description = 'Compare Tally Accountant vs Accounts Executive roles, responsibilities, salary expectations, required skills, and career opportunities for freshers in India.';
  private readonly canonicalUrl = 'https://rltedzaro.com/tally-accountant-vs-accounts-executive/';
  private readonly pageKeywords = 'Tally Accountant vs Accounts Executive, Tally Accountant job responsibilities, Accounts Executive job responsibilities, Tally Accountant salary in India, Accounts Executive salary for freshers, TallyPrime jobs for freshers, accounting jobs after learning Tally';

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
      headline: "Tally Accountant vs Accounts Executive: What's the Difference?",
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

    this.upsertJsonLd('tally-accountant-vs-accounts-executive-article-schema', articleSchema);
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
          name: 'Tally Accountant vs Accounts Executive',
          item: this.canonicalUrl
        }
      ]
    };

    this.upsertJsonLd('tally-accountant-vs-accounts-executive-breadcrumb-schema', breadcrumbSchema);
  }

  private addFaqSchema(): void {
    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is the difference between a Tally Accountant and an Accounts Executive?',
          acceptedAnswer: { '@type': 'Answer', text: 'A Tally Accountant generally focuses on maintaining accounting records using TallyPrime. An Accounts Executive may handle a wider range of activities, including invoicing, payments, receivables, reconciliation, documentation, and reporting. The exact responsibilities depend on the employer.' }
        },
        {
          '@type': 'Question',
          name: 'Can a fresher apply for a Tally Accountant job?',
          acceptedAnswer: { '@type': 'Answer', text: "Freshers can apply for entry-level Tally Accountant and Junior Accountant positions if they meet the employer's requirements. Practical TallyPrime knowledge, accounting fundamentals, and basic Excel skills can help strengthen an application." }
        },
        {
          '@type': 'Question',
          name: 'Is TallyPrime enough to become an Accounts Executive?',
          acceptedAnswer: { '@type': 'Answer', text: 'Not always. TallyPrime is useful for accounting operations, but employers may also require accounting fundamentals, Excel, invoice processing, reconciliation, communication, and GST documentation skills.' }
        },
        {
          '@type': 'Question',
          name: 'Which job has a higher salary: Tally Accountant or Accounts Executive?',
          acceptedAnswer: { '@type': 'Answer', text: 'Neither role consistently pays more. Salary depends on the job responsibilities, experience level, industry, location, and employer. Compare the actual duties and compensation offered rather than relying on the title alone.' }
        },
        {
          '@type': 'Question',
          name: 'Is GST knowledge required for Tally Accountant jobs?',
          acceptedAnswer: { '@type': 'Answer', text: 'GST knowledge is frequently useful and may be required for roles involving GST-registered business transactions. Candidates should understand GST accounting entries, relevant documentation, and the compliance responsibilities included in the job description.' }
        },
        {
          '@type': 'Question',
          name: 'Can I become an Accountant after completing a TallyPrime course?',
          acceptedAnswer: { '@type': 'Answer', text: "A TallyPrime course can help you develop practical accounting software skills. Your eligibility for an Accountant position will also depend on your accounting knowledge, education, practical ability, and the employer's requirements." }
        },
        {
          '@type': 'Question',
          name: 'What other jobs can I apply for after learning TallyPrime?',
          acceptedAnswer: { '@type': 'Answer', text: 'Depending on your qualifications and skills, you can explore positions such as Tally Accountant, Junior Accountant, Accounts Assistant, Billing Executive, Accounts Executive, and accounting data-entry operator.' }
        },
        {
          '@type': 'Question',
          name: 'Is TallyPrime useful for small businesses?',
          acceptedAnswer: { '@type': 'Answer', text: "Yes. TallyPrime can help businesses maintain accounting records, record transactions, manage inventory, and generate financial reports. Its suitability depends on the business's accounting and operational requirements." }
        }
      ]
    };

    this.upsertJsonLd('tally-accountant-vs-accounts-executive-faq-schema', faqSchema);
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
