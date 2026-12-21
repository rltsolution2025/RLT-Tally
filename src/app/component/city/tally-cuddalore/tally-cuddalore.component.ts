import { CommonModule, DOCUMENT } from '@angular/common';
import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

import { ApiService } from '../../../services/api.service';

interface LearningModule {
  icon: string;
  title: string;
  description: string;
  tag: string;
}

interface CoursePath {
  label: string;
  title: string;
  description: string;
  points: string[];
  route: string;
}

interface ContentItem {
  title: string;
  description: string;
}

interface LearnerProfile extends ContentItem {
  symbol: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-tally-cuddalore',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './tally-cuddalore.component.html',
  styleUrl: './tally-cuddalore.component.css'
})
export class TallyCuddaloreComponent implements OnInit, OnDestroy {
  private readonly fb = inject(FormBuilder);
  private readonly apiService = inject(ApiService);
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);
  private readonly document = inject(DOCUMENT);

  private readonly pageUrl = 'https://www.rltedzaro.com/tally-training-in-cuddalore';
  private readonly schemaScriptId = 'rlt-cuddalore-tally-page-schema';

  isSubmitting = false;
  formMessage = '';
  formHasError = false;

  // Set this to the real certificate image path in your Angular public assets.
  certificateImage = '/Cert/tally-authorised-certificate.jpg';
  showCertificateImage = true;

  enquiryForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(80)]],
    phone: ['', [Validators.required, Validators.pattern(/^[6-9][0-9]{9}$/)]],
    email: ['', [Validators.email, Validators.maxLength(120)]],
    course: ['', Validators.required],
    message: ['', Validators.maxLength(600)]
  });

  readonly enquiryCourses: string[] = [
    'TallyPrime Fundamentals',
    'TallyPrime with GST',
    'Advanced Accounting Practice',
    'Not sure yet'
  ];

  readonly modules: LearningModule[] = [
    {
      icon: '▤',
      title: 'Company setup and ledgers',
      description: 'Create a company profile, understand groups and organise ledgers for common business accounts.',
      tag: 'Getting started'
    },
    {
      icon: '↔',
      title: 'Day-to-day voucher entries',
      description: 'Work through sample receipts, payments, contra, journal, sales and purchase transactions.',
      tag: 'Transaction practice'
    },
    {
      icon: '₹',
      title: 'GST concepts and entries',
      description: 'Understand relevant GST settings and practise tax-related entries based on example transactions.',
      tag: 'Tax workflows'
    },
    {
      icon: '▦',
      title: 'Stock and inventory',
      description: 'Explore stock groups, item units, stock records and the link between inventory and accounts.',
      tag: 'Stock records'
    },
    {
      icon: '▥',
      title: 'Reports and account review',
      description: 'Read ledgers, trial balance, cash and bank books, profit and loss and balance sheet reports.',
      tag: 'Review your work'
    },
    {
      icon: '⌁',
      title: 'Banking and data basics',
      description: 'Learn the purpose of bank reconciliation and understand simple data backup and checking routines.',
      tag: 'Good practices'
    }
  ];

  readonly practiceStages: ContentItem[] = [
    {
      title: 'Set up the example',
      description: 'Begin with a sample business and identify the information required before entering transactions.'
    },
    {
      title: 'Record the transaction',
      description: 'Choose the appropriate voucher and enter the details with the accounting concept in mind.'
    },
    {
      title: 'Check what changed',
      description: 'Review the ledger or report to see how the transaction affected the account balances.'
    },
    {
      title: 'Correct and repeat',
      description: 'Discuss common mistakes, make corrections and practise similar examples independently.'
    }
  ];

  readonly learnerProfiles: LearnerProfile[] = [
    {
      symbol: '01',
      title: 'College students',
      description: 'Add exposure to accounting software while building on what you learn in class.'
    },
    {
      symbol: '02',
      title: 'Fresh graduates',
      description: 'Get familiar with common accounting entries and the reports used in business offices.'
    },
    {
      symbol: '03',
      title: 'Working professionals',
      description: 'Refresh your knowledge or become more comfortable with software-based accounting tasks.'
    },
    {
      symbol: '04',
      title: 'Business learners',
      description: 'Understand how sales, purchases, stock and account reports are organised in software.'
    }
  ];

  readonly coursePaths: CoursePath[] = [
    {
      label: 'Start with the basics',
      title: 'TallyPrime Fundamentals',
      description: 'A foundation route for learners who are new to computerised accounting.',
      points: [
        'Accounting terms and account groups',
        'Company, ledger and voucher setup',
        'Basic reports and transaction review'
      ],
      route: '/tally-essential'
    },
    {
      label: 'Explore tax workflows',
      title: 'TallyPrime with GST',
      description: 'A route for learners who want to understand accounting entries linked to GST.',
      points: [
        'Sales and purchase entry practice',
        'Relevant GST settings and examples',
        'Tax-related reports and checks'
      ],
      route: '/tally-prime'
    },
    {
      label: 'Build wider exposure',
      title: 'Advanced Accounting Practice',
      description: 'A broader route covering inventory, banking and more detailed report review.',
      points: [
        'Inventory-linked accounting tasks',
        'Banking and reconciliation concepts',
        'Financial report interpretation'
      ],
      route: '/tally-professional'
    }
  ];

  readonly careerRoles: string[] = [
    'Accounts assistant',
    'Billing support',
    'Junior accounts executive',
    'Inventory records assistant',
    'Accounts data-entry operator',
    'GST documentation support'
  ];

  readonly certificateNotes: string[] = [
    'Confirm the certificate name and issuing organisation for the course you select.',
    'Ask whether an assessment or specific completion criteria apply.',
    'Keep your enrolment and assessment details for future reference.'
  ];

  readonly faqs: FaqItem[] = [
    {
      question: 'Which Tally course is suitable for a beginner in Cuddalore?',
      answer: 'A beginner can usually start with accounting fundamentals and TallyPrime basics. Look for a course that explains ledgers, company setup and common voucher entries before moving to more detailed topics. The course team can help you choose a level based on your background.'
    },
    {
      question: 'Can I learn Tally without an accounting background?',
      answer: 'You can ask about a foundation-level programme even if you have not worked in accounts before. Basic computer familiarity is useful, and the right course should explain the accounting ideas alongside the software tasks.'
    },
    {
      question: 'Does Tally training include GST?',
      answer: 'GST topics may be part of a TallyPrime with GST programme. Request the current syllabus so you can see which settings, sample transactions and reports are actually covered.'
    },
    {
      question: 'How long is the Tally course in Cuddalore?',
      answer: 'The duration depends on the course content, batch schedule and class frequency. Contact RLT Edzaro for the current duration and upcoming batch details.'
    },
    {
      question: 'What is the fee for Tally classes in Cuddalore?',
      answer: 'The fee can depend on the programme and current offers. Ask the institute for the latest fee, payment terms and inclusions before you enrol.'
    },
    {
      question: 'Will I receive a Tally certificate after training?',
      answer: 'Certificate availability depends on the selected programme and its eligibility or assessment requirements. Ask which organisation issues the certificate and what you need to complete to qualify.'
    },
    {
      question: 'Can students join a Tally course after Class 12?',
      answer: 'Students who have completed Class 12 can discuss a suitable foundation programme with the course team. The recommended starting point depends on their interests and previous exposure to accounting or computers.'
    },
    {
      question: 'How can I confirm the Cuddalore class location and timings?',
      answer: 'Contact RLT Edzaro before visiting to confirm the current training location, available batches, timings and learning format.'
    }
  ];

  ngOnInit(): void {
    this.applySeoMetadata();
    this.addStructuredData();
  }

  ngOnDestroy(): void {
    this.document.getElementById(this.schemaScriptId)?.remove();
  }

  fieldHasError(controlName: string): boolean {
    const control = this.enquiryForm.get(controlName);
    return !!control && control.invalid && control.touched;
  }

  scrollToSection(sectionId: string, event?: Event): void {
    event?.preventDefault();

    const target = this.document.getElementById(sectionId);
    if (!target) {
      return;
    }

    target.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  submitEnquiry(): void {
    this.formMessage = '';
    this.formHasError = false;

    if (this.enquiryForm.invalid) {
      this.enquiryForm.markAllAsTouched();
      this.formMessage = 'Please review the highlighted fields and try again.';
      this.formHasError = true;
      return;
    }

    this.isSubmitting = true;
    const formValue = this.enquiryForm.getRawValue();

    const payload = {
      name: formValue.name?.trim() ?? '',
      phone: formValue.phone?.trim() ?? '',
      email: formValue.email?.trim() ?? '',
      course: formValue.course ?? '',
      message: formValue.message?.trim() ?? '',
      enquiryLocation: 'Cuddalore',
      pageName: 'Tally Training Institute in Cuddalore'
    };

    this.apiService.contact(payload).subscribe({
      next: () => {
        this.formMessage = 'Thank you. Your enquiry has been sent successfully.';
        this.formHasError = false;
        this.enquiryForm.reset({
          name: '',
          phone: '',
          email: '',
          course: '',
          message: ''
        });
        this.isSubmitting = false;
      },
      error: () => {
        this.formMessage = 'We could not send your enquiry at the moment. Please try again or contact the institute directly.';
        this.formHasError = true;
        this.isSubmitting = false;
      }
    });
  }

  onCertificateImageError(): void {
    this.showCertificateImage = false;
  }

  private applySeoMetadata(): void {
    const pageTitle = 'Tally Training Institute in Cuddalore | RLT Edzaro';
    const description =
      'Explore Tally training in Cuddalore at RLT Edzaro. Learn accounting basics, TallyPrime, GST workflows, inventory and business reports. Enquire about course options.';
    const keywords =
      'Tally training institute in Cuddalore, Tally course in Cuddalore, Tally classes in Cuddalore, TallyPrime training, Tally with GST, accounting course Cuddalore';

    this.titleService.setTitle(pageTitle);
    this.metaService.updateTag({ name: 'description', content: description });
    this.metaService.updateTag({ name: 'keywords', content: keywords });
    this.metaService.updateTag({ name: 'robots', content: 'index, follow' });
    this.metaService.updateTag({ name: 'author', content: 'RLT Edzaro' });

    this.metaService.updateTag({ property: 'og:type', content: 'website' });
    this.metaService.updateTag({ property: 'og:title', content: pageTitle });
    this.metaService.updateTag({ property: 'og:description', content: description });
    this.metaService.updateTag({ property: 'og:url', content: this.pageUrl });
    this.metaService.updateTag({ property: 'og:site_name', content: 'RLT Edzaro' });

    this.metaService.updateTag({ name: 'twitter:card', content: 'summary' });
    this.metaService.updateTag({ name: 'twitter:title', content: pageTitle });
    this.metaService.updateTag({ name: 'twitter:description', content: description });

    let canonical = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      this.document.head.appendChild(canonical);
    }
    canonical.href = this.pageUrl;
  }

  private addStructuredData(): void {
    const structuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'EducationalOrganization',
          '@id': 'https://www.rltedzaro.com/#organization',
          name: 'RLT Edzaro',
          url: 'https://www.rltedzaro.com',
          description: 'RLT Edzaro provides training in accounting software and related professional skills.',
          areaServed: {
            '@type': 'City',
            name: 'Cuddalore',
            containedInPlace: {
              '@type': 'State',
              name: 'Tamil Nadu'
            }
          }
        },
        {
          '@type': 'WebPage',
          '@id': `${this.pageUrl}#webpage`,
          url: this.pageUrl,
          name: 'Tally Training Institute in Cuddalore',
          description: 'TallyPrime and computerised accounting training information for learners in Cuddalore.',
          inLanguage: 'en-IN',
          about: {
            '@id': 'https://www.rltedzaro.com/#organization'
          }
        },
        {
          '@type': 'FAQPage',
          '@id': `${this.pageUrl}#faq`,
          mainEntity: this.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer
            }
          }))
        }
      ]
    };

    this.document.getElementById(this.schemaScriptId)?.remove();

    const script = this.document.createElement('script');
    script.id = this.schemaScriptId;
    script.type = 'application/ld+json';
    script.text = JSON.stringify(structuredData);
    this.document.head.appendChild(script);
  }
}
