import { CommonModule, DOCUMENT } from '@angular/common';
import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

import { ApiService } from '../../../services/api.service';

interface SyllabusTopic {
  icon: string;
  title: string;
  description: string;
  caption: string;
}

interface WorkflowStep {
  title: string;
  description: string;
}

interface LearnerGroup {
  index: string;
  title: string;
  description: string;
}

interface CourseOption {
  level: string;
  title: string;
  description: string;
  points: string[];
  route: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-tally-nammakal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './tally-nammakal.component.html',
  styleUrl: './tally-nammakal.component.css'
})
export class TallyNammakalComponent implements OnInit, OnDestroy {
  private readonly fb = inject(FormBuilder);
  private readonly apiService = inject(ApiService);
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);
  private readonly document = inject(DOCUMENT);

  private readonly pageUrl = 'https://www.rltedzaro.com/tally-training-in-namakkal';
  private readonly schemaScriptId = 'rlt-namakkal-tally-schema';

  isSubmitting = false;
  formMessage = '';
  formHasError = false;

  // Replace with the actual path to your partner-certificate image.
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

  readonly syllabusTopics: SyllabusTopic[] = [
    {
      icon: '▤',
      title: 'Company setup and account groups',
      description: 'Learn the role of company settings, account groups and ledgers in keeping business information organised.',
      caption: 'FOUNDATION'
    },
    {
      icon: '↔',
      title: 'Voucher and transaction entries',
      description: 'Practise example receipt, payment, contra, journal, sales and purchase entries in TallyPrime.',
      caption: 'DAILY WORK'
    },
    {
      icon: '₹',
      title: 'GST-related accounting',
      description: 'Understand relevant GST settings and see how tax-related details are entered using sample transactions.',
      caption: 'TAX WORKFLOW'
    },
    {
      icon: '▦',
      title: 'Inventory and stock records',
      description: 'Explore stock groups, stock items, units of measurement and inventory-linked transactions.',
      caption: 'INVENTORY'
    },
    {
      icon: '▥',
      title: 'Financial reports',
      description: 'Read ledgers, trial balance, cash and bank books, profit and loss and balance sheet reports.',
      caption: 'REPORTING'
    },
    {
      icon: '⌁',
      title: 'Banking and data routines',
      description: 'Understand basic reconciliation ideas and why careful data backup and review matter.',
      caption: 'GOOD PRACTICE'
    }
  ];

  readonly workflowSteps: WorkflowStep[] = [
    {
      title: 'Read the business situation',
      description: 'Understand what happened in the example and identify the accounts involved in the transaction.'
    },
    {
      title: 'Record it in the software',
      description: 'Choose the relevant voucher and enter the details with the accounting purpose in mind.'
    },
    {
      title: 'Review the account impact',
      description: 'Open the related ledger or report and check how the transaction has affected the balances.'
    },
    {
      title: 'Practise and refine',
      description: 'Compare the result, identify common errors and repeat the exercise with a similar example.'
    }
  ];

  readonly learnerGroups: LearnerGroup[] = [
    {
      index: '01',
      title: 'Students',
      description: 'Add an introduction to accounting software alongside your academic learning.'
    },
    {
      index: '02',
      title: 'Graduates',
      description: 'Become familiar with the transaction records and reports used in accounts work.'
    },
    {
      index: '03',
      title: 'Job seekers',
      description: 'Add practical software exposure to your existing education and other skills.'
    },
    {
      index: '04',
      title: 'Working learners',
      description: 'Refresh your accounting knowledge or explore more features in TallyPrime.'
    }
  ];

  readonly courseOptions: CourseOption[] = [
    {
      level: 'Foundation level',
      title: 'TallyPrime Fundamentals',
      description: 'A starting path for learners who are new to computerised accounting.',
      points: [
        'Accounting concepts and ledger groups',
        'Company creation and voucher basics',
        'Introduction to financial reports'
      ],
      route: '/tally-essential'
    },
    {
      level: 'GST learning path',
      title: 'TallyPrime with GST',
      description: 'For learners who want to connect accounting entries with common GST workflows.',
      points: [
        'Sales and purchase transaction practice',
        'Relevant GST settings and examples',
        'Tax-related reports and checks'
      ],
      route: '/tally-prime'
    },
    {
      level: 'Extended practice',
      title: 'Advanced Accounting Practice',
      description: 'A wider route that introduces inventory, banking and report interpretation.',
      points: [
        'Inventory-linked accounting work',
        'Banking and reconciliation concepts',
        'Reviewing financial reports'
      ],
      route: '/tally-professional'
    }
  ];

  readonly relatedTasks: string[] = [
    'Accounts assistant',
    'Billing executive',
    'Junior accountant',
    'Inventory assistant',
    'Accounts data entry',
    'GST documentation support'
  ];

  readonly certificatePoints: string[] = [
    'Confirm the certificate name linked to your selected course.',
    'Ask who issues it and whether an assessment is required.',
    'Check the attendance and completion conditions before enrolling.'
  ];

  readonly faqs: FaqItem[] = [
    {
      question: 'Which Tally course is suitable for a beginner in Namakkal?',
      answer: 'A learner who is new to accounting software can consider a foundation-level TallyPrime course. Look for a syllabus that starts with accounting concepts, company setup, ledgers and common voucher entries. The course team can help you choose a level based on your current knowledge.'
    },
    {
      question: 'Can I learn Tally without an accounting background?',
      answer: 'You can enquire about a beginner programme even if you have not worked in accounts before. Basic computer familiarity is useful, and the right learning path should introduce accounting concepts along with the software tasks.'
    },
    {
      question: 'Does Tally training include GST?',
      answer: 'GST-related topics may be included in a TallyPrime with GST programme. Ask for the current syllabus to confirm which settings, sample transactions and reports are covered.'
    },
    {
      question: 'How long does it take to complete Tally training?',
      answer: 'Duration depends on the selected programme, the topics covered and the batch schedule. Contact RLT Edzaro for the current course duration and available timings.'
    },
    {
      question: 'What is the fee for Tally classes in Namakkal?',
      answer: 'The fee may vary depending on the programme and current offers. Contact RLT Edzaro for the latest fee, payment details and course inclusions before enrolling.'
    },
    {
      question: 'Will I receive a certificate after completing the course?',
      answer: 'Certificate availability depends on the selected programme and its applicable eligibility or assessment requirements. Confirm the certificate name, issuing organisation and completion criteria with the course team.'
    },
    {
      question: 'Can students join Tally training after Class 12?',
      answer: 'Students who have completed Class 12 can ask about a foundation-level programme. A suitable starting point depends on their interests, computer familiarity and future study or work plans.'
    },
    {
      question: 'How can I confirm the training location and batch schedule?',
      answer: 'Contact RLT Edzaro before visiting to confirm the current training arrangements, available batches, timings, fees and enrolment process.'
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
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  submitEnquiry(): void {
    this.formMessage = '';
    this.formHasError = false;

    if (this.enquiryForm.invalid) {
      this.enquiryForm.markAllAsTouched();
      this.formMessage = 'Please review the required fields and try again.';
      this.formHasError = true;
      return;
    }

    this.isSubmitting = true;
    const values = this.enquiryForm.getRawValue();

    const payload = {
      name: values.name?.trim() ?? '',
      phone: values.phone?.trim() ?? '',
      email: values.email?.trim() ?? '',
      course: values.course ?? '',
      message: values.message?.trim() ?? '',
      enquiryLocation: 'Namakkal',
      pageName: 'Tally Training Institute in Namakkal'
    };

    this.apiService.contact(payload).subscribe({
      next: () => {
        this.formMessage = 'Thank you. Your enquiry has been submitted successfully.';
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
        this.formMessage = 'We could not submit your enquiry right now. Please try again or contact the institute directly.';
        this.formHasError = true;
        this.isSubmitting = false;
      }
    });
  }

  onCertificateImageError(): void {
    this.showCertificateImage = false;
  }

  private applySeoMetadata(): void {
    const pageTitle = 'Tally Training Institute in Namakkal | TallyPrime Course | RLT Edzaro';
    const description =
      'Explore Tally training in Namakkal at RLT Edzaro. Learn accounting basics, TallyPrime, GST-related entries, inventory and financial reports. Enquire about course options and certification.';
    const keywords =
      'Tally training institute in Namakkal, Tally course in Namakkal, Tally classes in Namakkal, TallyPrime training, Tally with GST, accounting software course Namakkal';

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
            name: 'Namakkal',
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
          name: 'Tally Training Institute in Namakkal',
          description: 'TallyPrime and computerised accounting training information for learners in Namakkal.',
          inLanguage: 'en-IN',
          about: { '@id': 'https://www.rltedzaro.com/#organization' }
        },
        {
          '@type': 'FAQPage',
          '@id': `${this.pageUrl}#faq`,
          mainEntity: this.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer }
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
