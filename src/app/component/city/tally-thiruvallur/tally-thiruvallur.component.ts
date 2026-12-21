import { CommonModule, DOCUMENT } from '@angular/common';
import { Component, Inject, OnDestroy } from '@angular/core';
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

interface CourseItem {
  title: string;
  level: string;
  description: string;
  highlights: string[];
  route: string;
}
@Component({
  selector: 'app-tally-thiruvallur',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './tally-thiruvallur.component.html',
  styleUrl: './tally-thiruvallur.component.css'
})
export class TallyThiruvallurComponent implements OnDestroy {
  enquiryForm: FormGroup;
  isSubmitting = false;
  formMessage = '';
  formError = '';
  activeFaq = 0;

  private readonly schemaIds = [
    'rlt-thiruvallur-organization-schema',
    'rlt-thiruvallur-webpage-schema',
    'rlt-thiruvallur-faq-schema'
  ];

  audiences = [
    {
      title: 'Students and graduates',
      description: 'Build an introduction to accounting records and software workflows as part of your wider learning.'
    },
    {
      title: 'First-time learners',
      description: 'Start with basic terms, transaction types and the purpose of common accounting entries.'
    },
    {
      title: 'Job seekers',
      description: 'Develop familiarity with bookkeeping, billing, GST-related tasks and financial reports.'
    },
    {
      title: 'Business owners and staff',
      description: 'Understand how sales, purchases, stock information and payment records are organised.'
    }
  ];

  topics = [
    {
      number: '01',
      title: 'Accounting principles and transaction logic',
      description: 'Learn the purpose of debit and credit, account groups, ledgers and the relationship between business events and accounting records.',
      category: 'Foundations'
    },
    {
      number: '02',
      title: 'Company setup and financial year details',
      description: 'Explore company creation, configuration, opening balances and the information needed before recording transactions.',
      category: 'Configuration'
    },
    {
      number: '03',
      title: 'Sales, purchases and payment entries',
      description: 'Understand how common business transactions are recorded using suitable voucher types and supporting details.',
      category: 'Vouchers'
    },
    {
      number: '04',
      title: 'GST-related transactions and reports',
      description: 'Explore tax-related settings, invoice details, GST entries and the reports used to review recorded information.',
      category: 'GST workflows'
    },
    {
      number: '05',
      title: 'Stock groups, items and inventory records',
      description: 'See how stock details, units, purchase records and sales movements can be maintained in an accounting system.',
      category: 'Inventory'
    },
    {
      number: '06',
      title: 'Banking, reconciliation and account review',
      description: 'Build familiarity with bank-related entries and the process of comparing records for accuracy.',
      category: 'Review'
    },
    {
      number: '07',
      title: 'Payroll and employee-related records',
      description: 'Understand employee information, salary components and selected payroll-related accounting concepts.',
      category: 'Payroll'
    },
    {
      number: '08',
      title: 'Financial statements and business reports',
      description: 'Read commonly used reports such as trial balance, profit and loss, balance sheet and outstanding summaries.',
      category: 'Reporting'
    }
  ];

  courses: CourseItem[] = [
    {
      title: 'Tally Essential',
      level: 'Foundation level',
      description: 'A starting route for learners who want to understand accounting basics, company setup, ledger creation and routine voucher entries.',
      highlights: ['Accounting basics', 'Ledger setup', 'Voucher entry'],
      route: '/tally-essential'
    },
    {
      title: 'TallyPrime',
      level: 'Core software',
      description: 'Explore day-to-day TallyPrime operations, transaction recording, inventory information and report navigation.',
      highlights: ['TallyPrime tools', 'Inventory', 'Reports'],
      route: '/tally-prime'
    },
    {
      title: 'Tally Professional',
      level: 'Extended learning',
      description: 'Continue into broader accounting workflows, detailed reporting and selected business scenarios.',
      highlights: ['Advanced workflows', 'Reporting', 'Practice'],
      route: '/tally-professional'
    },
    {
      title: 'GST Simulation',
      level: 'GST-focused',
      description: 'Focus on GST-related transactions, invoice information, tax configuration and report review exercises.',
      highlights: ['GST entries', 'Tax reports', 'Reconciliation'],
      route: '/gst-simulation'
    },
    {
      title: 'Master Accountant',
      level: 'Combined pathway',
      description: 'Explore a wider collection of accounting and software topics, including TallyPrime and GST-related learning.',
      highlights: ['Accounting', 'TallyPrime', 'GST topics'],
      route: '/master-accountant'
    },
    {
      title: 'Payroll & Income Tax',
      level: 'Specialised topics',
      description: 'Study selected employee, salary and payroll-related records alongside the relevant accounting concepts.',
      highlights: ['Payroll records', 'Salary details', 'Tax concepts'],
      route: '/payroll-and-income-tax'
    }
  ];

  choiceSteps = [
    {
      number: '01',
      title: 'Think about your starting level',
      description: 'Tell us whether you are new to accounting, have studied commerce or already work with accounts.'
    },
    {
      number: '02',
      title: 'Identify the tasks you want to learn',
      description: 'For example, bookkeeping, billing, GST entries, inventory, payroll or report preparation.'
    },
    {
      number: '03',
      title: 'Compare the course outline',
      description: 'Ask for the current syllabus, duration, fees, batch timing and learning format before enrolling.'
    },
    {
      number: '04',
      title: 'Choose after getting the details',
      description: 'Select the programme that fits your objectives and the time you can commit to learning.'
    }
  ];

  roles = [
    {
      code: 'ROLE / 01',
      title: 'Accounts assistant',
      description: 'May help with routine entries, supporting documents and account records.'
    },
    {
      code: 'ROLE / 02',
      title: 'Billing executive',
      description: 'May work with sales invoices, purchase details and customer records.'
    },
    {
      code: 'ROLE / 03',
      title: 'Junior accountant',
      description: 'May assist with ledgers, transaction records and periodic reports.'
    },
    {
      code: 'ROLE / 04',
      title: 'Inventory accounts assistant',
      description: 'May support stock records and purchase or sales documentation.'
    },
    {
      code: 'ROLE / 05',
      title: 'Payroll assistant',
      description: 'May help maintain employee and salary-related information.'
    },
    {
      code: 'ROLE / 06',
      title: 'Accounts administrator',
      description: 'May organise financial documents and routine office records.'
    }
  ];

  faqs = [
    {
      question: 'What can I learn in a Tally course in Thiruvallur?',
      answer: 'Depending on the course, learning areas may include accounting fundamentals, company setup, ledgers, vouchers, TallyPrime operations, inventory, GST-related entries, payroll concepts and financial reports. Ask for the current syllabus of the course you are considering.'
    },
    {
      question: 'Can a beginner join Tally classes?',
      answer: 'A learner who is new to accounting can ask about a foundation-level option. Basic accounting terms and transaction concepts can be introduced before moving into software workflows.'
    },
    {
      question: 'Do I need to know accounting before learning TallyPrime?',
      answer: 'Previous accounting knowledge can be useful, but it is not always necessary for a beginner pathway. The suitable starting point depends on your background and the course structure.'
    },
    {
      question: 'Does Tally training include GST topics?',
      answer: 'Some course pathways cover GST-related configuration, invoice entries and report review. The topics and depth can differ, so confirm the GST coverage in the syllabus before enrolment.'
    },
    {
      question: 'Will the course cover inventory and stock records?',
      answer: 'Inventory topics may include stock groups, stock items, units and purchase or sales movements. Check the selected course outline to see which inventory activities are included.'
    },
    {
      question: 'How do I choose between Tally Essential and Tally Professional?',
      answer: 'Tally Essential is presented as a foundation option, while Tally Professional is intended for broader or more advanced learning. Ask the institute to compare the prerequisites, syllabus and expected learning level.'
    },
    {
      question: 'Is RLT Edzaro an authorised Tally Education Partner?',
      answer: 'RLT Edzaro identifies itself as an authorised Tally Education Partner. You can ask the institute for current partner details and the applicable programme or certificate information when making your enquiry.'
    },
    {
      question: 'Will I receive a certificate after completing the course?',
      answer: 'Certificate availability, assessment and eligibility depend on the specific programme and its requirements. Confirm the certificate name, issuing body and completion conditions before joining.'
    },
    {
      question: 'Does completing a Tally course guarantee an accounting job?',
      answer: 'No course can guarantee employment. Accounting software knowledge can support your preparation, but hiring decisions also depend on education, practical ability, communication, experience and employer requirements.'
    },
    {
      question: 'How can I get the current fees and batch schedule?',
      answer: 'Submit the enquiry form on this page and select the course you are interested in. Ask the RLT Edzaro team to confirm the current fee, duration, available batches and learning format.'
    }
  ];

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    private titleService: Title,
    private metaService: Meta,
    @Inject(DOCUMENT) private doc: Document
  ) {
    this.enquiryForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      phone: ['', [Validators.required, Validators.pattern(/^[6-9][0-9]{9}$/)]],
      email: ['', [Validators.required, Validators.email]],
      course: ['', Validators.required],
      message: ['']
    });

    this.setPageMetadata();
    this.addStructuredData();
  }

  showFieldError(controlName: string): boolean {
    const control = this.enquiryForm.get(controlName);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  scrollToEnquiry(): void {
    this.doc.getElementById('tt-enquiry')?.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
  }

  toggleFaq(index: number): void {
    this.activeFaq = this.activeFaq === index ? -1 : index;
  }

  submitEnquiry(): void {
    this.formError = '';
    this.formMessage = '';

    if (this.enquiryForm.invalid) {
      this.enquiryForm.markAllAsTouched();
      this.formError = 'Please review the highlighted fields and complete the required information.';
      return;
    }

    if (this.isSubmitting) {
      return;
    }

    this.isSubmitting = true;

    this.apiService.contact(this.enquiryForm.getRawValue()).subscribe({
      next: () => {
        this.formMessage = 'Thank you. Your course enquiry has been submitted successfully.';
        this.enquiryForm.reset();
        this.isSubmitting = false;
      },
      error: (error: HttpErrorResponse) => {
        const serverMessage = error?.error?.message;
        this.formError = typeof serverMessage === 'string' && serverMessage.trim()
          ? serverMessage
          : 'We could not submit your enquiry right now. Please try again or contact the institute directly.';
        this.isSubmitting = false;
      }
    });
  }

  private setPageMetadata(): void {
    const title = 'Tally Training Institute in Thiruvallur | TallyPrime & GST | RLT Edzaro';
    const description = 'Explore Tally training in Thiruvallur with course options covering accounting fundamentals, TallyPrime, GST-related entries, inventory and reports. Enquire with RLT Edzaro for current course details.';

    this.titleService.setTitle(title);
    this.metaService.updateTag({ name: 'description', content: description });
    this.metaService.updateTag({ name: 'robots', content: 'index, follow' });
    this.metaService.updateTag({ property: 'og:type', content: 'website' });
    this.metaService.updateTag({ property: 'og:title', content: title });
    this.metaService.updateTag({ property: 'og:description', content: description });
    this.metaService.updateTag({ name: 'twitter:card', content: 'summary' });
    this.metaService.updateTag({ name: 'twitter:title', content: title });
    this.metaService.updateTag({ name: 'twitter:description', content: description });
  }

  private addStructuredData(): void {
    const organizationSchema = {
      '@context': 'https://schema.org',
      '@type': 'EducationalOrganization',
      name: 'RLT Edzaro',
      url: 'https://www.rltedzaro.com/',
      description: 'Accounting software and Tally learning programmes covering TallyPrime and related accounting topics.',
      areaServed: {
        '@type': 'City',
        name: 'Thiruvallur',
        containedInPlace: {
          '@type': 'State',
          name: 'Tamil Nadu'
        }
      }
    };

    const webpageSchema = {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Tally Training Institute in Thiruvallur',
      description: 'Course information for Tally and accounting software learning options serving learners in Thiruvallur.',
      about: [
        { '@type': 'Thing', name: 'TallyPrime training' },
        { '@type': 'Thing', name: 'Accounting fundamentals' },
        { '@type': 'Thing', name: 'GST accounting workflows' }
      ],
      publisher: {
        '@type': 'EducationalOrganization',
        name: 'RLT Edzaro',
        url: 'https://www.rltedzaro.com/'
      }
    };

    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: this.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer
        }
      }))
    };

    const schemas = [organizationSchema, webpageSchema, faqSchema];

    schemas.forEach((schema, index) => {
      const id = this.schemaIds[index];
      this.doc.getElementById(id)?.remove();

      const script = this.doc.createElement('script');
      script.type = 'application/ld+json';
      script.id = id;
      script.textContent = JSON.stringify(schema);
      this.doc.head.appendChild(script);
    });
  }

  ngOnDestroy(): void {
    this.schemaIds.forEach((id) => this.doc.getElementById(id)?.remove());
  }
}
