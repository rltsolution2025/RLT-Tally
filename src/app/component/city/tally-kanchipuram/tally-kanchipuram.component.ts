import { CommonModule } from '@angular/common';
import { Component, OnDestroy } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../../services/api.service';

@Component({
  selector: 'app-tally-kanchipuram',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './tally-kanchipuram.component.html',
  styleUrl: './tally-kanchipuram.component.css'
})
export class TallyKanchipuramComponent implements OnDestroy {

  enquiryForm: FormGroup;
  isSubmitting = false;
  formMessage = '';
  formError = '';
  activeFaq = -1;

  // Replace this value if your certificate image is stored in another public asset folder.
  readonly certificateImage = 'Cert/tally-authorised-certificate.jpg';

  readonly courseOptions = [
    'Tally Essential',
    'TallyPrime',
    'Tally Professional',
    'GST Simulation',
    'Master Accountant',
    'Payroll & Income Tax',
    'Not sure yet'
  ];

  readonly audiences = [
    {
      number: '01',
      symbol: '01',
      title: 'Students',
      description: 'Build a foundation in accounting terms and understand how business transactions are recorded in software.'
    },
    {
      number: '02',
      symbol: '02',
      title: 'Graduates',
      description: 'Add software familiarity to your education and explore how accounting records are maintained in organisations.'
    },
    {
      number: '03',
      symbol: '03',
      title: 'Job seekers',
      description: 'Become familiar with entries, billing processes, ledgers and reports that may be relevant to accounts work.'
    },
    {
      number: '04',
      symbol: '04',
      title: 'Working professionals',
      description: 'Refresh your knowledge of accounting software and explore topics that connect with your current responsibilities.'
    }
  ];

  readonly topics = [
    {
      number: '01',
      title: 'Accounting foundations',
      description: 'Understand transactions, debit and credit, account groups, ledgers and how financial information is organised.',
      label: 'FOUNDATION'
    },
    {
      number: '02',
      title: 'Company setup and configuration',
      description: 'Explore company creation, basic configuration, financial period settings and the preparation of an accounting environment.',
      label: 'SETUP'
    },
    {
      number: '03',
      title: 'Voucher entry and daily records',
      description: 'Study sales, purchase, receipt, payment, contra and journal entries through sample business activities.',
      label: 'BOOKKEEPING'
    },
    {
      number: '04',
      title: 'GST-related processes',
      description: 'Understand tax settings, GST-oriented entries, invoice information and the reports used to review transaction details.',
      label: 'GST'
    },
    {
      number: '05',
      title: 'Inventory and stock management',
      description: 'Explore stock groups, items, units, opening stock and the relationship between inventory and accounting records.',
      label: 'INVENTORY'
    },
    {
      number: '06',
      title: 'Reports and reconciliation',
      description: 'Become familiar with ledgers, trial balance, profit and loss, balance sheet and review processes.',
      label: 'REPORTING'
    },
    {
      number: '07',
      title: 'Payroll and employee information',
      description: 'Explore employee records, salary components and payroll concepts where included in the selected course.',
      label: 'PAYROLL'
    }
  ];

  readonly workflow = [
    {
      number: '01',
      title: 'Record the activity',
      description: 'Enter the purchase, sale, receipt or payment using the relevant voucher.'
    },
    {
      number: '02',
      title: 'Connect the accounts',
      description: 'Organise the transaction through the relevant ledgers and records.'
    },
    {
      number: '03',
      title: 'Review the information',
      description: 'Read the reports to understand how the transaction is reflected.'
    }
  ];

  readonly courses = [
    {
      number: '01',
      title: 'Tally Essential',
      level: 'BEGINNER PATH',
      description: 'An introductory route for learners who want to understand the basics of accounting and common Tally operations.',
      focus: 'Accounting basics, company setup, ledgers and voucher entries',
      route: '/tally-essential'
    },
    {
      number: '02',
      title: 'TallyPrime',
      level: 'SOFTWARE LEARNING',
      description: 'Explore how TallyPrime is used to record routine business transactions and review accounting information.',
      focus: 'TallyPrime navigation, day-to-day transactions and reports',
      route: '/tally-prime'
    },
    {
      number: '03',
      title: 'Tally Professional',
      level: 'EXTENDED STUDY',
      description: 'A broader learning option for learners who want to explore additional accounting topics and software workflows.',
      focus: 'Further accounting processes and business-oriented tasks',
      route: '/tally-professional'
    },
    {
      number: '04',
      title: 'GST Simulation',
      level: 'GST TOPICS',
      description: 'Connect GST concepts with accounting entries, invoice information and the review of tax-related reports.',
      focus: 'GST settings, transactions, tax details and report review',
      route: '/gst-simulation'
    },
    {
      number: '05',
      title: 'Master Accountant',
      level: 'COMBINED PATH',
      description: 'A combined pathway for learners interested in accounting software and related finance and office topics.',
      focus: 'Accounting, TallyPrime and related accounting subjects',
      route: '/master-accountant'
    },
    {
      number: '06',
      title: 'Payroll & Income Tax',
      level: 'SPECIALISED TOPICS',
      description: 'Understand employee information, salary structures and related accounting concepts covered by the programme.',
      focus: 'Payroll records and income-tax-related concepts',
      route: '/payroll-and-income-tax'
    }
  ];

  readonly certificatePoints = [
    {
      title: 'Know the certificate issuer',
      description: 'Confirm which organisation issues the certificate for your selected programme.'
    },
    {
      title: 'Understand eligibility',
      description: 'Ask about attendance, assessments and the course completion conditions that apply.'
    },
    {
      title: 'Check the programme coverage',
      description: 'Clarify whether the certificate relates to institute training, a partner programme or a separate assessment.'
    },
    {
      title: 'Keep the course details',
      description: 'Request the relevant programme information before enrolment so expectations are clear.'
    }
  ];

  readonly trustPoints = [
    {
      title: 'Partner status can be clarified',
      description: 'Ask RLT Edzaro for current Tally Education Partner information and the programmes covered.'
    },
    {
      title: 'Course scope is discussed',
      description: 'Review the topics and intended learning level before selecting a course.'
    },
    {
      title: 'Enrolment details are explained',
      description: 'Ask about fees, schedules, course format, assessment and available batches.'
    },
    {
      title: 'Certificate requirements are identified',
      description: 'Confirm the issuer, eligibility conditions and completion requirements for the course.'
    }
  ];

  readonly learningStages = [
    {
      number: '01',
      title: 'Understand the concept',
      description: 'Learn why a transaction is recorded and which accounting terms describe it.'
    },
    {
      number: '02',
      title: 'Practise the process',
      description: 'Follow the steps involved in entering and organising information in the software.'
    },
    {
      number: '03',
      title: 'Review the outcome',
      description: 'Check the account records and reports to see how the information is presented.'
    }
  ];

  readonly careerRoles = [
    'Accounts Assistant',
    'Junior Accountant',
    'Billing Executive',
    'Accounts and Office Assistant',
    'Inventory Accounts Assistant',
    'Payroll Assistant'
  ];

  readonly faqs = [
    {
      number: '01',
      question: 'What can I learn in a Tally course in Kanchipuram?',
      answer: 'Depending on the course, subjects may include accounting basics, company setup, ledgers, voucher entries, inventory, GST-related workflows and accounting reports. Request the current syllabus to confirm exactly what is included.'
    },
    {
      number: '02',
      question: 'Can I join Tally training if I am new to accounting?',
      answer: 'You can ask about an introductory course that explains accounting terms and basic transactions before moving into software tasks. The right starting level depends on your background and learning goal.'
    },
    {
      number: '03',
      question: 'Does TallyPrime training include practical accounting tasks?',
      answer: 'The course options are designed around software-related accounting topics. Ask the institute which practical exercises, sample transactions and practice arrangements are included in the current batch.'
    },
    {
      number: '04',
      question: 'Will I learn GST in Tally?',
      answer: 'GST-related topics are included in selected learning pathways. Coverage may involve tax settings, GST entries, invoice details and report review. Confirm the relevant modules before enrolment.'
    },
    {
      number: '05',
      question: 'Which is suitable for a beginner: Tally Essential or Tally Professional?',
      answer: 'Tally Essential is positioned as an introductory option, while Tally Professional has a broader learning scope. Compare the syllabus and entry requirements with the course team before choosing.'
    },
    {
      number: '06',
      question: 'Is Tally training useful after school or college?',
      answer: 'Learners who want to understand accounting and office-related processes can ask about beginner-level courses. The programme should be selected according to the learner’s prior knowledge and interests.'
    },
    {
      number: '07',
      question: 'What certificate will I receive after completing the course?',
      answer: 'The certificate, issuing organisation and eligibility requirements depend on the selected programme. Confirm whether the certificate relates to institute course completion, a partner programme or a separate assessment.'
    },
    {
      number: '08',
      question: 'Is RLT Edzaro an authorised Tally Education Partner?',
      answer: 'RLT Edzaro identifies as an authorised Tally Education Partner. Ask the institute to confirm its current partner status and explain which programme or certification the status applies to.'
    },
    {
      number: '09',
      question: 'Can Tally knowledge help me prepare for accounts-related roles?',
      answer: 'Accounting fundamentals and TallyPrime familiarity may be relevant to some accounts, billing and office roles. Employment depends on the role, employer expectations and the candidate’s wider skills and experience.'
    },
    {
      number: '10',
      question: 'How can I get the current course fees and batch timings?',
      answer: 'Submit the enquiry form with your contact details and course interest. The institute can share the latest available information about fees, schedules and enrolment.'
    }
  ];

  private readonly schemaScriptIds = [
    'tk-kanchipuram-organization-schema',
    'tk-kanchipuram-webpage-schema',
    'tk-kanchipuram-faq-schema'
  ];

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    private titleService: Title,
    private metaService: Meta
  ) {
    this.enquiryForm = this.fb.group({
      name: ['', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(80)
      ]],
      phone: ['', [
        Validators.required,
        Validators.pattern(/^[6-9][0-9]{9}$/)
      ]],
      email: ['', [
        Validators.required,
        Validators.email,
        Validators.maxLength(120)
      ]],
      course: ['', Validators.required],
      message: ['', Validators.maxLength(600)]
    });

    this.setSeoMetadata();
    this.addStructuredData();
  }

  scrollToEnquiry(): void {
    document.getElementById('tk-enquiry')?.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });

    window.setTimeout(() => {
      document.getElementById('tk-name')?.focus({ preventScroll: true });
    }, 450);
  }

  toggleFaq(index: number): void {
    this.activeFaq = this.activeFaq === index ? -1 : index;
  }

  submitEnquiry(): void {
    this.formMessage = '';
    this.formError = '';

    if (this.enquiryForm.invalid) {
      this.enquiryForm.markAllAsTouched();
      this.formError = 'Please review the highlighted fields and enter the required details.';
      return;
    }

    if (this.isSubmitting) {
      return;
    }

    this.isSubmitting = true;

    const formValue = this.enquiryForm.getRawValue();

    const payload = {
      name: String(formValue.name ?? '').trim(),
      phone: String(formValue.phone ?? '').trim(),
      email: String(formValue.email ?? '').trim(),
      course: String(formValue.course ?? '').trim(),
      message: String(formValue.message ?? '').trim(),
      enquiryLocation: 'Kanchipuram'
    };

    this.apiService.contact(payload).subscribe({
      next: () => {
        this.formMessage = 'Thank you. Your course enquiry has been submitted.';
        this.enquiryForm.reset();
        this.isSubmitting = false;
      },
      error: (error: HttpErrorResponse) => {
        this.formError =
          error?.error?.message ||
          'Your enquiry could not be submitted. Please try again.';
        this.isSubmitting = false;
      }
    });
  }

  private setSeoMetadata(): void {
    this.titleService.setTitle(
      'Tally Training Institute in Kanchipuram | TallyPrime, GST & Accounting | RLT Edzaro'
    );

    this.metaService.updateTag({
      name: 'description',
      content:
        'Explore Tally training in Kanchipuram at RLT Edzaro. Compare Tally Essential, TallyPrime, GST and accounting course options, review certificate information and enquire about current batches.'
    });

    this.metaService.updateTag({
      name: 'keywords',
      content:
        'Tally training institute in Kanchipuram, Tally course in Kanchipuram, Tally classes in Kanchipuram, TallyPrime training Kanchipuram, GST accounting course Kanchipuram'
    });

    this.metaService.updateTag({
      name: 'robots',
      content: 'index, follow'
    });

    this.metaService.updateTag({
      property: 'og:type',
      content: 'website'
    });

    this.metaService.updateTag({
      property: 'og:title',
      content: 'Tally Training Institute in Kanchipuram | RLT Edzaro'
    });

    this.metaService.updateTag({
      property: 'og:description',
      content:
        'Explore TallyPrime, accounting, GST and related course options for learners in Kanchipuram.'
    });

    this.metaService.updateTag({
      name: 'twitter:card',
      content: 'summary'
    });

    this.metaService.updateTag({
      name: 'twitter:title',
      content: 'Tally Training Institute in Kanchipuram | RLT Edzaro'
    });

    this.metaService.updateTag({
      name: 'twitter:description',
      content:
        'Compare Tally and accounting learning options, course topics and certificate information at RLT Edzaro.'
    });
  }

  private addStructuredData(): void {
    const organizationSchema = {
      '@context': 'https://schema.org',
      '@type': 'EducationalOrganization',
      name: 'RLT Edzaro',
      url: 'https://www.rltedzaro.com/',
      description:
        'RLT Edzaro provides learning programmes covering TallyPrime and accounting-related subjects.',
      areaServed: {
        '@type': 'City',
        name: 'Kanchipuram'
      }
    };

    const pageSchema = {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Tally Training Institute in Kanchipuram',
      description:
        'Information about Tally, TallyPrime, GST, accounting course options and certificate guidance for learners in Kanchipuram.',
      about: {
        '@type': 'Thing',
        name: 'Tally and Accounting Software Training'
      },
      inLanguage: 'en-IN'
    };

    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: this.faqs.map(faq => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer
        }
      }))
    };

    const schemas = [
      organizationSchema,
      pageSchema,
      faqSchema
    ];

    schemas.forEach((schema, index) => {
      const id = this.schemaScriptIds[index];
      document.getElementById(id)?.remove();

      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = id;
      script.text = JSON.stringify(schema);
      document.head.appendChild(script);
    });
  }

  ngOnDestroy(): void {
    this.schemaScriptIds.forEach(id => {
      document.getElementById(id)?.remove();
    });
  }
}
