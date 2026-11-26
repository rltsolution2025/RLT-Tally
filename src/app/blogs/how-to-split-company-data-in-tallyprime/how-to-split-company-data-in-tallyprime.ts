import { DOCUMENT } from '@angular/common';
import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-how-to-split-company-data-in-tallyprime',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './how-to-split-company-data-in-tallyprime.html',
  styleUrl: './how-to-split-company-data-in-tallyprime.css',
})
export class HowToSplitCompanyDataInTallyprime implements OnInit, OnDestroy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private readonly canonicalUrl = 'https://rltedzaro.com/how-to-split-company-data-in-tallyprime/';
  private readonly jsonLdElements: HTMLScriptElement[] = [];

  private readonly faqs = [
    {
      question: 'What is the purpose of splitting company data in TallyPrime?',
      answer: 'Splitting company data helps businesses organise accounting records into separate datasets based on a selected date. It is useful for managing historical transactions, maintaining separate financial-year records, and handling large volumes of accounting data.',
    },
    {
      question: 'Will I lose my original company data after splitting?',
      answer: 'No. TallyPrime retains the original company data when you use the split feature. Nevertheless, take a backup before proceeding and verify the resulting datasets afterwards.',
    },
    {
      question: 'Can I split company data for a new financial year?',
      answer: 'Yes. You can select the first day of the new financial year as the split date when that matches your accounting requirements. For businesses following the Indian financial year, this is generally 1 April.',
    },
    {
      question: 'Can I split company data from a date other than the beginning of a financial year?',
      answer: 'Yes. TallyPrime Release 6.0 and later supports splitting based on a selected date, with options to create datasets before or from that date. Check the features available in your installed release.',
    },
    {
      question: 'How long does it take to split company data?',
      answer: 'The time depends on the size of the dataset, transaction volume, computer resources, and other factors. Larger company datasets may take longer to process.',
    },
    {
      question: 'Do I need to verify company data before splitting?',
      answer: 'Yes. TallyPrime recommends verifying company data and resolving the errors identified before proceeding. You should also back up your data and review outstanding accounting and tax-related items.',
    },
    {
      question: 'Can I continue recording transactions after splitting?',
      answer: 'Yes. The resulting companies can be used independently. Select the appropriate company before recording transactions, and verify its accounting period and settings first.',
    },
    {
      question: 'Is splitting company data the same as creating a new company in TallyPrime?',
      answer: 'No. Splitting creates new datasets from an existing company’s records. Creating a new company separately involves setting up the company and configuring or importing the required accounting information.',
    },
  ];

  ngOnInit(): void {
    const pageTitle = 'How to Split Company Data in TallyPrime: Step-by-Step Guide';
    const description = 'Learn how to split company data in TallyPrime, compare split options, verify records, and follow backup and post-split checks.';

    this.title.setTitle(pageTitle);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'keywords', content: 'How to split company data in TallyPrime, Split company data in TallyPrime, TallyPrime data splitting, TallyPrime data verification, TallyPrime company data backup' });
    this.meta.updateTag({ name: 'robots', content: 'index, follow' });
    this.meta.updateTag({ property: 'og:type', content: 'article' });
    this.meta.updateTag({ property: 'og:title', content: pageTitle });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: this.canonicalUrl });
    this.meta.updateTag({ property: 'og:site_name', content: 'RLT Edzaro' });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: pageTitle });
    this.meta.updateTag({ name: 'twitter:description', content: description });
    this.setCanonicalUrl();
    this.addStructuredData();
  }

  scrollToSection(event: Event, sectionId: string): void {
    event.preventDefault();
    const target = this.document.getElementById(sectionId);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (target) {
      this.document.defaultView?.history.replaceState(null, '', `#${sectionId}`);
    }
  }

  scrollToTop(event: Event): void {
    event.preventDefault();
    this.document.defaultView?.scrollTo({ top: 0, behavior: 'smooth' });
  }

  ngOnDestroy(): void {
    this.jsonLdElements.forEach((element) => element.remove());
    const canonical = this.document.querySelector('link[rel="canonical"]');
    canonical?.remove();
  }

  private setCanonicalUrl(): void {
    let canonical = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.rel = 'canonical';
      this.document.head.appendChild(canonical);
    }
    canonical.href = this.canonicalUrl;
  }

  private addStructuredData(): void {
    const articleSchema = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'How to Split Company Data in TallyPrime: Step-by-Step Guide',
      description: 'Learn how to split company data in TallyPrime, compare split options, verify records, and follow backup and post-split checks.',
      mainEntityOfPage: this.canonicalUrl,
      author: { '@type': 'Organization', name: 'RLT Edzaro' },
      publisher: { '@type': 'Organization', name: 'RLT Edzaro', url: 'https://rltedzaro.com/' },
      inLanguage: 'en-IN',
    };

    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://rltedzaro.com/' },
        { '@type': 'ListItem', position: 2, name: 'Blogs', item: 'https://rltedzaro.com/blogs' },
        { '@type': 'ListItem', position: 3, name: 'How to Split Company Data in TallyPrime', item: this.canonicalUrl },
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

    [articleSchema, breadcrumbSchema, faqSchema].forEach((schema) => {
      const script = this.document.createElement('script');
      script.type = 'application/ld+json';
      script.text = JSON.stringify(schema);
      this.document.head.appendChild(script);
      this.jsonLdElements.push(script);
    });
  }
}
