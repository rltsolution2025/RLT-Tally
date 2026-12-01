import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnDestroy } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../../services/api.service';

@Component({
  selector: 'app-tally-trichy',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './tally-trichy.component.html',
  styleUrls: ['./tally-trichy.component.css']
})
export class TallyTrichyComponent implements OnDestroy {
  enquiryForm: FormGroup;
  isSubmitting = false;
  formMessage = '';
  formError = '';
  activeFaq = -1;

  courses = [
    {
      title: 'Tally Essential',
      description: 'Start with accounting basics, company creation, ledgers, vouchers and daily bookkeeping.',
      route: '/tally-essential',
      icon: '01',
      tag: 'Beginner'
    },
    {
      title: 'TallyPrime',
      description: 'Work with business transactions, accounting reports, inventory and essential TallyPrime workflows.',
      route: '/tally-prime',
      icon: '02',
      tag: 'Core skills'
    },
    {
      title: 'Tally Professional',
      description: 'Explore advanced accounting processes, reporting, GST workflows and practical business scenarios.',
      route: '/tally-professional',
      icon: '03',
      tag: 'Advanced'
    },
    {
      title: 'GST Simulation',
      description: 'Practise GST-oriented transactions, tax classifications, reports and reconciliation concepts.',
      route: '/gst-simulation',
      icon: '04',
      tag: 'Tax practice'
    },
    {
      title: 'Master Accountant',
      description: 'Bring accounting, TallyPrime, GST, payroll and workplace tasks together in a structured learning path.',
      route: '/master-accountant',
      icon: '05',
      tag: 'Career path'
    },
    {
      title: 'Payroll & Income Tax',
      description: 'Understand payroll records, employee details, salary components and related accounting workflows.',
      route: '/payroll-and-income-tax',
      icon: '06',
      tag: 'Specialisation'
    }
  ];

  learningModules = [
    { number: '01', title: 'Accounting fundamentals', details: 'Transactions, debit and credit, ledgers, accounting principles and financial records.', icon: '◈' },
    { number: '02', title: 'Company & ledger setup', details: 'Company configuration, groups, ledgers, opening balances and organisation of accounts.', icon: '⌘' },
    { number: '03', title: 'Voucher entry', details: 'Sales, purchases, receipts, payments, contra, journal and day-to-day entry practice.', icon: '▤' },
    { number: '04', title: 'GST workflows', details: 'GST-related entries, tax settings, invoice workflows and report review concepts.', icon: '₹' },
    { number: '05', title: 'Inventory operations', details: 'Stock groups, units, items, purchase and sales entries, and inventory reports.', icon: '▦' },
    { number: '06', title: 'Reports & reconciliation', details: 'Review ledgers, trial balance, profit and loss, balance sheet and supporting reports.', icon: '↗' },
    { number: '07', title: 'Payroll essentials', details: 'Employee records, salary structures and payroll-related accounting concepts.', icon: '♙' },
    { number: '08', title: 'Business practice', details: 'Practice tasks that connect software use with everyday business accounting scenarios.', icon: '✓' }
  ];

  benefits = [
    { title: 'Structured learning', text: 'Follow a clear progression from accounting basics to software-based business tasks.', icon: '01' },
    { title: 'Software-oriented practice', text: 'Connect concepts with transaction entry, report review and practical exercises.', icon: '02' },
    { title: 'Course-level guidance', text: 'Explore course options based on your current knowledge and learning objectives.', icon: '03' },
    { title: 'Career preparation', text: 'Build skills relevant to accounts, billing, payroll and administrative roles.', icon: '04' }
  ];

  roadmap = [
    { number: '01', title: 'Understand the basics', text: 'Learn accounting terminology, transaction types and how records are organised.' },
    { number: '02', title: 'Set up & record', text: 'Create company details, ledgers and practise common voucher entries.' },
    { number: '03', title: 'Apply business workflows', text: 'Explore GST concepts, stock records, billing and practical scenarios.' },
    { number: '04', title: 'Review & interpret', text: 'Read accounting reports and develop a process for checking transactions.' }
  ];

  careers = [
    'Accounts Assistant',
    'Junior Accountant',
    'Billing Executive',
    'Accounts Administrator',
    'Inventory Accounts Assistant',
    'Payroll Assistant'
  ];

  faqs = [
    {
      question: 'Who can join a Tally course in Trichy?',
      answer: 'Students, graduates, job seekers, business owners and working professionals can explore accounting software training. The right course level depends on your experience and goals.'
    },
    {
      question: 'Do I need accounting knowledge before joining?',
      answer: 'Prior accounting knowledge can be helpful, but beginner training can introduce accounting concepts progressively alongside software practice.'
    },
    {
      question: 'What topics are covered in Tally training?',
      answer: 'Depending on the selected course, topics may include company creation, ledgers, vouchers, inventory, GST workflows, payroll concepts and accounting reports.'
    },
    {
      question: 'Will I practise using TallyPrime?',
      answer: 'The course structure is intended to include software-oriented learning and practical exercises. Ask about the practice format and batch details when enquiring.'
    },
    {
      question: 'Is a course completion certificate provided?',
      answer: 'Certificate eligibility and issuance depend on the applicable course and certification requirements. Confirm the details before enrolment.'
    },
    {
      question: 'Can Tally training help with accounting jobs?',
      answer: 'TallyPrime knowledge, accounting fundamentals, GST workflows and report handling can support preparation for entry-level accounting-related roles. Employment depends on individual skills and employer requirements.'
    },
    {
      question: 'How do I choose the right course?',
      answer: 'Consider your existing accounting knowledge, career objective and the topics you need. Contact the institute to discuss a suitable course level.'
    },
    {
      question: 'How can I enquire about the batch?',
      answer: 'Use the enquiry form on this page to share your contact details and course interest. The institute can follow up with available information.'
    }
  ];

  constructor(
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private titleService: Title,
    private metaService: Meta
  ) {
    this.enquiryForm = this.formBuilder.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      email: ['', [Validators.required, Validators.email]],
      course: ['', Validators.required],
      message: ['']
    });

    this.titleService.setTitle(
      'Tally Training Institute in Trichy | TallyPrime, GST & Accounting | RLT Edzaro'
    );
    this.metaService.updateTag({
      name: 'description',
      content: 'Explore Tally training in Trichy at RLT Edzaro. Learn accounting fundamentals, TallyPrime, GST workflows, inventory, payroll concepts and reports through structured training.'
    });
    this.metaService.updateTag({
      name: 'keywords',
      content: 'Tally training institute in Trichy, Tally course in Trichy, Tally classes in Trichy, TallyPrime training Trichy, GST accounting course Trichy'
    });
    this.metaService.updateTag({ name: 'robots', content: 'index, follow' });

    this.addStructuredData();
  }

  ngOnDestroy(): void {
    if (typeof document !== 'undefined') {
      document.getElementById('tm-trichy-schema-0')?.remove();
      document.getElementById('tm-trichy-schema-1')?.remove();
    }
  }

  scrollToForm(): void {
    if (typeof document === 'undefined') return;

    document.getElementById('tm-trichy-enquiry')?.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
  }

  toggleFaq(index: number): void {
    this.activeFaq = this.activeFaq === index ? -1 : index;
  }

  submitEnquiry(): void {
    this.formMessage = '';
    this.formError = '';

    if (this.enquiryForm.invalid) {
      this.enquiryForm.markAllAsTouched();
      this.formError = 'Please complete the required fields and check your details.';
      return;
    }

    this.isSubmitting = true;
    const enquiryPayload = this.enquiryForm.getRawValue();

    this.apiService.contact(enquiryPayload).subscribe({
      next: () => {
        this.formMessage = 'Thank you! Your enquiry has been submitted.';
        this.enquiryForm.reset({
          name: '',
          phone: '',
          email: '',
          course: '',
          message: ''
        });
        this.isSubmitting = false;
      },
      error: (error: HttpErrorResponse) => {
        const serverMessage = error?.error?.message;
        this.formError = typeof serverMessage === 'string' && serverMessage.trim()
          ? serverMessage
          : 'Unable to submit your enquiry right now. Please try again.';
        this.isSubmitting = false;
      }
    });
  }

  private addStructuredData(): void {
    if (typeof document === 'undefined') return;

    // Remove older copies in case this route is re-entered without a full page reload.
    document.getElementById('tm-trichy-schema-0')?.remove();
    document.getElementById('tm-trichy-schema-1')?.remove();

    const organizationSchema = {
      '@context': 'https://schema.org',
      '@type': 'EducationalOrganization',
      name: 'RLT Edzaro',
      url: 'https://www.rltedzaro.com/',
      description: 'Accounting software and Tally training with practical learning support.',
      areaServed: {
        '@type': 'City',
        name: 'Tiruchirappalli'
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Tiruchirappalli',
        addressRegion: 'Tamil Nadu',
        addressCountry: 'IN'
      }
    };

    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: this.faqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer
        }
      }))
    };

    [organizationSchema, faqSchema].forEach((schema, index) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = `tm-trichy-schema-${index}`;
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });
  }
}
