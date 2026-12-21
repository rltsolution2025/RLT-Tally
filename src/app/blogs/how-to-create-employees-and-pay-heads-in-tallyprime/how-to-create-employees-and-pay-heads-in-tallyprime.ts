import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-how-to-create-employees-and-pay-heads-in-tallyprime',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './how-to-create-employees-and-pay-heads-in-tallyprime.html',
  styleUrl: './how-to-create-employees-and-pay-heads-in-tallyprime.css',
})
export class HowToCreateEmployeesAndPayHeadsInTallyprime implements OnInit, OnDestroy {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly schemaId = 'tallyprime-employee-payheads-structured-data';

  private readonly canonicalUrl =
    'https://rltedzaro.com/how-to-create-employees-and-pay-heads-in-tallyprime/';

  private readonly faqs = [
    { question: 'How do I create an employee in TallyPrime?', answer: "Press Alt+G, select Create Master, choose Employee, enter the employee's name and required details, assign the employee group, and save the master using Ctrl+A." },
    { question: 'How do I create a pay head in TallyPrime?', answer: 'Press Alt+G, select Create Master, choose Pay Head, enter the pay head name, select the appropriate type and accounting group, configure the calculation details, and save.' },
    { question: 'What is a pay head in TallyPrime Payroll?', answer: 'A pay head is a payroll component used to represent employee earnings, deductions, contributions, or other salary-related items.' },
    { question: 'What are the common pay heads used in TallyPrime?', answer: 'Common examples include Basic Salary, HRA, Conveyance Allowance, Overtime, Bonus, and applicable deduction components such as PF and professional tax.' },
    { question: 'Can I create different employee groups in TallyPrime?', answer: 'Yes. You can create employee groups based on departments, roles, or functions, such as Accounts, Sales, Marketing, and Administration.' },
    { question: 'Can I assign the same salary structure to multiple employees?', answer: "Yes. You can define a common salary structure at the employee group level and apply it to employees where appropriate. Individual salary details can be adjusted according to each employee's terms." },
    { question: "Can I change an employee's salary structure later?", answer: 'Yes. You can alter salary details and define the applicable effective date. Review the revised structure carefully before processing payroll.' },
    { question: 'Is it necessary to create pay heads before processing payroll?', answer: 'You need the pay heads required by your salary structure before processing the corresponding payroll components. Employee masters, relevant salary details, and any applicable attendance or statutory configurations must also be set up.' },
    { question: 'Can I create PF and ESI pay heads in TallyPrime?', answer: 'TallyPrime supports statutory payroll configurations for applicable deductions and employer contributions. The correct pay head type, statutory settings, employee eligibility, and current legal requirements must be verified.' },
    { question: 'Where can I learn TallyPrime Payroll in Chennai?', answer: 'You can explore Tally training at RLT Edzaro in Chennai. Visit the Tally Training Institute in Chennai page to learn more about the training program.' }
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
    const pageTitle = 'How to Create Employees and Pay Heads in TallyPrime';
    const description =
      'Learn how to create employee masters and pay heads in TallyPrime, configure salary components, choose calculation methods, and define employee salary structures.';
    const keywords =
      'create employees in TallyPrime, create pay heads in TallyPrime, TallyPrime payroll, employee master, salary structure, payroll training in Chennai';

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
        headline: 'How to Create Employees and Pay Heads in TallyPrime',
        description:
          'Learn how to create employee masters and pay heads in TallyPrime, configure salary components, choose calculation methods, and define employee salary structures.',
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
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://rltedzaro.com/' },
          { '@type': 'ListItem', position: 2, name: 'Blogs', item: 'https://rltedzaro.com/blogs' },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'How to Create Employees and Pay Heads in TallyPrime',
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
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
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
