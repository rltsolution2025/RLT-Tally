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
  selector: 'app-tally-coimbatore',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './tally-coimbatore.component.html',
  styleUrl: './tally-coimbatore.component.css'
})
export class TallyCoimbatoreComponent implements OnDestroy {

  enquiryForm: FormGroup;
  isSubmitting = false;
  formMessage = '';
  formError = '';
  activeFaq = -1;

  // Update this path if the certificate image is stored elsewhere in your Angular assets.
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
      description: 'Build a foundation in bookkeeping and understand how software records everyday business transactions.'
    },
    {
      number: '02',
      symbol: '02',
      title: 'Graduates',
      description: 'Add accounting software familiarity to your education and explore how financial records are maintained.'
    },
    {
      number: '03',
      symbol: '03',
      title: 'Job seekers',
      description: 'Become familiar with ledgers, vouchers, billing activity and reports relevant to some accounts roles.'
    },
    {
      number: '04',
      symbol: '04',
      title: 'Working professionals',
      description: 'Refresh your knowledge of accounting software and explore topics related to your workplace responsibilities.'
    }
  ];

  readonly topics = [
    {
      number: '01',
      title: 'Accounting fundamentals',
      description: 'Understand business transactions, debit and credit, account groups, ledgers and the purpose of organised records.',
      category: 'FOUNDATION'
    },
    {
      number: '02',
      title: 'Company setup and configuration',
      description: 'Explore company creation, financial year settings and the initial configuration of an accounting environment.',
      category: 'SETUP'
    },
    {
      number: '03',
      title: 'Voucher entry and bookkeeping',
      description: 'Become familiar with sales, purchase, receipt, payment, contra and journal entries using sample activities.',
      category: 'BOOKKEEPING'
    },
    {
      number: '04',
      title: 'GST-related accounting',
      description: 'Explore tax settings, GST-oriented transactions, invoice information and tax-related report review.',
      category: 'GST'
    },
    {
      number: '05',
      title: 'Inventory and stock records',
      description: 'Understand stock groups, stock items, units of measurement, opening stock and inventory transactions.',
      category: 'INVENTORY'
    },
    {
      number: '06',
      title: 'Reports and account review',
      description: 'Learn the purpose of ledgers, trial balance, profit and loss, balance sheet and related reports.',
      category: 'REPORTING'
    },
    {
      number: '07',
      title: 'Payroll and employee records',
      description: 'Explore employee details, salary components and payroll concepts where they are part of the syllabus.',
      category: 'PAYROLL'
    }
  ];

  readonly processSteps = [
    {
      number: '01',
      title: 'Record the business activity',
      description: 'Enter a purchase, sale, receipt or payment using the relevant voucher.'
    },
    {
      number: '02',
      title: 'Organise the account records',
      description: 'Connect the transaction with its ledgers and related information.'
    },
    {
      number: '03',
      title: 'Review the accounting result',
      description: 'Read the reports to understand how the entry is reflected.'
    }
  ];

  readonly courses = [
    {
      number: '01',
      title: 'Tally Essential',
      level: 'BEGINNER',
      description: 'An introductory learning path for learners who want to understand basic accounting and common Tally operations.',
      focus: 'Accounting concepts, company setup, ledgers and voucher entries',
      route: '/tally-essential'
    },
    {
      number: '02',
      title: 'TallyPrime',
      level: 'SOFTWARE FOCUS',
      description: 'Explore how TallyPrime is used to record business transactions and review accounting information.',
      focus: 'TallyPrime navigation, daily transactions and reports',
      route: '/tally-prime'
    },
    {
      number: '03',
      title: 'Tally Professional',
      level: 'FURTHER LEARNING',
      description: 'A broader pathway for learners interested in additional accounting subjects and detailed software workflows.',
      focus: 'Further accounting processes and business-oriented activities',
      route: '/tally-professional'
    },
    {
      number: '04',
      title: 'GST Simulation',
      level: 'GST TOPICS',
      description: 'Connect GST concepts with accounting entries, invoice details and tax-related report review.',
      focus: 'GST settings, transactions, tax details and reports',
      route: '/gst-simulation'
    },
    {
      number: '05',
      title: 'Master Accountant',
      level: 'COMBINED PATH',
      description: 'A combined pathway for learners interested in accounting software and related finance subjects.',
      focus: 'Accounting, TallyPrime and connected accounting topics',
      route: '/master-accountant'
    },
    {
      number: '06',
      title: 'Payroll & Income Tax',
      level: 'SPECIALISED TOPICS',
      description: 'Understand employee information, salary structures and associated accounting concepts covered by the programme.',
      focus: 'Payroll records and income-tax-related concepts',
      route: '/payroll-and-income-tax'
    }
  ];

  readonly certificatePoints = [
    {
      title: 'Check the issuing organisation',
      description: 'Confirm which organisation issues the certificate for the programme you select.'
    },
    {
      title: 'Understand completion requirements',
      description: 'Ask about attendance, assessment and any other eligibility conditions.'
    },
    {
      title: 'Know what the certificate covers',
      description: 'Clarify whether it relates to institute training, a partner programme or a separate assessment.'
    },
    {
      title: 'Request programme details',
      description: 'Keep the current course and certificate information before you enrol.'
    }
  ];

  readonly trustItems = [
    {
      title: 'Partner information can be confirmed',
      description: 'Ask RLT Edzaro for current Tally Education Partner status and the programmes covered.'
    },
    {
      title: 'Course scope is discussed',
      description: 'Review the subject areas and intended learning level before selecting a pathway.'
    },
    {
      title: 'Enrolment information is clarified',
      description: 'Ask about the syllabus, fees, class timings, format and upcoming batches.'
    },
    {
      title: 'Certificate requirements are explained',
      description: 'Confirm the issuer, assessment process and eligibility rules for your course.'
    }
  ];

  readonly learningStages = [
    {
      number: '01',
      title: 'Understand the reason',
      description: 'Learn what the transaction represents and which accounting idea applies.'
    },
    {
      number: '02',
      title: 'Follow the software steps',
      description: 'Explore how the information is entered and organised in the accounting software.'
    },
    {
      number: '03',
      title: 'Review the records',
      description: 'Check the resulting account information and reports to understand the outcome.'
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
      question: 'What can I learn in a Tally course in Coimbatore?',
      answer: 'Depending on the programme, subjects may include accounting basics, company setup, ledgers, voucher entries, inventory, GST-related processes and accounting reports. Ask for the latest syllabus to confirm the exact topics.'
    },
    {
      number: '02',
      question: 'Can a beginner join Tally training?',
      answer: 'A beginner can ask about an introductory pathway that explains accounting terms and basic transactions before moving into software tasks. The right starting level depends on previous knowledge and the learner’s goals.'
    },
    {
      number: '03',
      question: 'Do I need accounting knowledge before learning TallyPrime?',
      answer: 'Prior accounting knowledge can be useful, but beginner-level learning may introduce the fundamentals alongside software operation. Confirm the sequence and depth of the course with the institute.'
    },
    {
      number: '04',
      question: 'Does Tally training include GST topics?',
      answer: 'GST-related subjects are included in selected course pathways. They may cover tax settings, transaction entries, invoice details and report review. Check the current module list for the course you choose.'
    },
    {
      number: '05',
      question: 'What is the difference between Tally Essential and Tally Professional?',
      answer: 'They have different learning scopes. Tally Essential is positioned as an introductory option, while Tally Professional offers a broader set of topics. Compare the current syllabuses before deciding.'
    },
    {
      number: '06',
      question: 'Is Tally training suitable after school or college?',
      answer: 'Learners exploring accounting or office-related skills after school or college can ask about beginner-level options. The suitable course depends on their background and learning objectives.'
    },
    {
      number: '07',
      question: 'Will I receive a certificate after completing the course?',
      answer: 'Certificate availability, issuing organisation and eligibility depend on the selected programme. Ask whether the certificate relates to institute course completion, a partner programme or a separate assessment.'
    },
    {
      number: '08',
      question: 'Is RLT Edzaro an authorised Tally Education Partner?',
      answer: 'RLT Edzaro identifies as an authorised Tally Education Partner. Ask the institute to confirm current partner status and explain which courses or certification pathways it applies to.'
    },
    {
      number: '09',
      question: 'Can Tally knowledge help with accounting-related jobs?',
      answer: 'Accounting fundamentals and TallyPrime familiarity may be relevant to some accounts, billing and office roles. Employment depends on the employer, job requirements and the candidate’s wider skills and experience.'
    },
    {
      number: '10',
      question: 'How can I get course fees and batch timings?',
      answer: 'Submit the enquiry form with your contact details and course interest. The institute can respond with current information about fees, schedules and enrolment.'
    }
  ];

  private readonly schemaScriptIds = [
    'tc-coimbatore-organization-schema',
    'tc-coimbatore-page-schema',
    'tc-coimbatore-faq-schema'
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
    document.getElementById('tc-enquiry')?.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });

    window.setTimeout(() => {
      document.getElementById('tc-name')?.focus({ preventScroll: true });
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
      this.formError = 'Please review the highlighted fields and enter the required information.';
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
      enquiryLocation: 'Coimbatore'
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
      'Tally Training Institute in Coimbatore | TallyPrime, GST & Accounting | RLT Edzaro'
    );

    this.metaService.updateTag({
      name: 'description',
      content:
        'Explore Tally training in Coimbatore at RLT Edzaro. Compare Tally Essential, TallyPrime, GST and accounting course options, review certificate information and enquire about current batches.'
    });

    this.metaService.updateTag({
      name: 'keywords',
      content:
        'Tally training institute in Coimbatore, Tally course in Coimbatore, Tally classes in Coimbatore, TallyPrime training Coimbatore, GST accounting course Coimbatore'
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
      content: 'Tally Training Institute in Coimbatore | RLT Edzaro'
    });

    this.metaService.updateTag({
      property: 'og:description',
      content:
        'Explore TallyPrime, accounting, GST and related course options for learners in Coimbatore.'
    });

    this.metaService.updateTag({
      name: 'twitter:card',
      content: 'summary'
    });

    this.metaService.updateTag({
      name: 'twitter:title',
      content: 'Tally Training Institute in Coimbatore | RLT Edzaro'
    });

    this.metaService.updateTag({
      name: 'twitter:description',
      content:
        'Compare accounting and Tally course options, learning topics and certificate information at RLT Edzaro.'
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
        name: 'Coimbatore'
      }
    };

    const pageSchema = {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Tally Training Institute in Coimbatore',
      description:
        'Information about Tally, TallyPrime, GST, accounting course options and certificate guidance for learners in Coimbatore.',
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
