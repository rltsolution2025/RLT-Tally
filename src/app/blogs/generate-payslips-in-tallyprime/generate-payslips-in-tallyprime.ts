import { Component, Inject, OnInit, OnDestroy } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-generate-payslips-in-tallyprime',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './generate-payslips-in-tallyprime.html',
  styleUrl: './generate-payslips-in-tallyprime.css',
})
export class GeneratePayslipsInTallyprime implements OnInit, OnDestroy {
  private readonly canonicalUrl =
    'https://rltedzaro.com/generate-payslips-in-tallyprime/';
  private readonly pageTitle =
    'How to Generate Payslips in TallyPrime: Step-by-Step Guide';
  private readonly pageDescription =
    'Learn how to generate payslips in TallyPrime step by step. Discover payroll setup, employee salary details, payslip printing, exporting, and troubleshooting.';
  private readonly schemaScriptId = 'generate-payslips-tallyprime-schema';

  private readonly faqs = [
    {
      question: 'How do I generate a payslip in TallyPrime?',
      answer: 'Open the Pay Slip report through the payroll reports menu or use Alt+G to search for it. Select the employee and salary period, review the salary details, and use the available print or export options.',
    },
    {
      question: 'Can I generate payslips for all employees in TallyPrime?',
      answer: 'Depending on your TallyPrime version and report configuration, you may be able to select employees or groups and generate payslip reports for multiple employees. Check the available report and printing options.',
    },
    {
      question: 'Can I print payslips directly from TallyPrime?',
      answer: 'Yes. You can use the available print options in the payslip report after checking the employee\'s salary details.',
    },
    {
      question: 'Can I export a TallyPrime payslip to PDF?',
      answer: 'Export options depend on the report, version, and available configuration. Check the report\'s export options or use a supported PDF output method available on your system.',
    },
    {
      question: 'Why is my employee\'s salary not showing in the payslip?',
      answer: 'Possible reasons include missing employee salary details, incomplete payroll processing, incorrect pay head configuration, or selection of the wrong salary period.',
    },
    {
      question: 'Do I need to process payroll before generating a payslip?',
      answer: 'You generally need the relevant salary and payroll information to be recorded and available for the selected period. The exact workflow depends on your TallyPrime configuration.',
    },
    {
      question: 'Can I generate payslips for previous months?',
      answer: 'You can generally view or generate payslips for previous periods when the relevant payroll records are available. Select the required period and verify that the salary data has been recorded correctly.',
    },
    {
      question: 'What details are included in a TallyPrime payslip?',
      answer: 'A payslip can include employee details, salary period, basic pay, allowances, gross earnings, applicable deductions, and net salary payable, depending on the payroll configuration.',
    },
    {
      question: 'Is TallyPrime payslip generation useful for freshers?',
      answer: 'Yes. Learning payslip generation helps freshers understand payroll workflows, employee salary structures, earnings, deductions, and salary documentation.',
    },
    {
      question: 'Where can I learn TallyPrime payroll in Chennai?',
      answer: 'You can explore Tally training at RLT Edzaro in Chennai through the Tally training institute in Chennai page.',
    },
  ];

  constructor(
    private readonly title: Title,
    private readonly meta: Meta,
    @Inject(DOCUMENT) private readonly document: Document,
  ) { }

  ngOnInit(): void {
    this.setSeoMetadata();
    this.addStructuredData();
  }

  ngOnDestroy(): void {
    const schema = this.document.getElementById(this.schemaScriptId);
    schema?.remove();
  }

  scrollToSection(event: Event, sectionId: string): void {
    event.preventDefault();
    const target = this.document.getElementById(sectionId);

    if (!target) {
      return;
    }

    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#${sectionId}`);
  }

  scrollToTop(event: Event): void {
    event.preventDefault();
    this.document.defaultView?.scrollTo({ top: 0, behavior: 'smooth' });
  }

  private setSeoMetadata(): void {
    this.title.setTitle(this.pageTitle);
    this.meta.updateTag({ name: 'description', content: this.pageDescription });
    this.meta.updateTag({
      name: 'keywords',
      content: 'How to Generate Payslips in TallyPrime, TallyPrime payslip generation, TallyPrime payroll reports, print payslips in TallyPrime, employee payslip, TallyPrime salary management, Tally payroll training in Chennai',
    });
    this.meta.updateTag({ name: 'robots', content: 'index, follow' });
    this.meta.updateTag({ name: 'author', content: 'RLT Edzaro' });
    this.meta.updateTag({ property: 'og:type', content: 'article' });
    this.meta.updateTag({ property: 'og:title', content: this.pageTitle });
    this.meta.updateTag({ property: 'og:description', content: this.pageDescription });
    this.meta.updateTag({ property: 'og:url', content: this.canonicalUrl });
    this.meta.updateTag({ property: 'og:site_name', content: 'RLT Edzaro' });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: this.pageTitle });
    this.meta.updateTag({ name: 'twitter:description', content: this.pageDescription });

    let canonical = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.rel = 'canonical';
      this.document.head.appendChild(canonical);
    }
    canonical.href = this.canonicalUrl;
  }

  private addStructuredData(): void {
    this.document.getElementById(this.schemaScriptId)?.remove();

    const articleSchema = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: this.pageTitle,
      description: this.pageDescription,
      author: {
        '@type': 'Organization',
        name: 'RLT Edzaro',
      },
      publisher: {
        '@type': 'Organization',
        name: 'RLT Edzaro',
        url: 'https://rltedzaro.com/',
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': this.canonicalUrl,
      },
    };

    const breadcrumbSchema = {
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
    };

    const faqSchema = {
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
    };

    const script = this.document.createElement('script');
    script.id = this.schemaScriptId;
    script.type = 'application/ld+json';
    script.text = JSON.stringify([articleSchema, breadcrumbSchema, faqSchema]);
    this.document.head.appendChild(script);
  }
}
