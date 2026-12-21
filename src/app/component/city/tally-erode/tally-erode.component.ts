import { CommonModule, DOCUMENT } from '@angular/common';
import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

import { ApiService } from '../../../services/api.service';

interface LearningArea {
  icon: string;
  title: string;
  description: string;
  category: string;
}

interface PracticeStep {
  title: string;
  description: string;
}

interface Audience {
  number: string;
  title: string;
  description: string;
}

interface CoursePath {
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
  selector: 'app-tally-erode',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './tally-erode.component.html',
  styleUrl: './tally-erode.component.css'
})
export class TallyErodeComponent implements OnInit, OnDestroy {
  private readonly fb = inject(FormBuilder);
  private readonly apiService = inject(ApiService);
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);
  private readonly document = inject(DOCUMENT);

  // Update this URL if the page uses a different published slug.
  private readonly pageUrl = 'https://www.rltedzaro.com/tally-training-in-erode';
  private readonly schemaScriptId = 'rlt-erode-tally-schema';

  isSubmitting = false;
  formMessage = '';
  formHasError = false;

  // Update this to the actual certificate image location in your Angular public assets.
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

  readonly learningAreas: LearningArea[] = [
    {
      icon: '▤',
      title: 'Accounting foundations',
      description: 'Get familiar with account groups, ledgers, debit and credit, and the way business transactions are classified.',
      category: 'Start here'
    },
    {
      icon: '⌘',
      title: 'Company and ledger setup',
      description: 'Understand company creation, basic settings and how ledgers organise information in an accounting file.',
      category: 'Organisation'
    },
    {
      icon: '↔',
      title: 'Voucher entry practice',
      description: 'Work through example receipt, payment, contra, journal, sales and purchase transactions.',
      category: 'Daily transactions'
    },
    {
      icon: '₹',
      title: 'GST-related workflows',
      description: 'Explore applicable GST settings and practise tax-related entries with sample sales and purchase data.',
      category: 'Tax concepts'
    },
    {
      icon: '▦',
      title: 'Inventory records',
      description: 'Learn how stock groups, stock items, units and inventory-linked transactions are organised.',
      category: 'Stock management'
    },
    {
      icon: '▥',
      title: 'Reports and reconciliation',
      description: 'Read common financial reports and understand the purpose of checking balances and bank records.',
      category: 'Review and verify'
    }
  ];

  readonly practiceProcess: PracticeStep[] = [
    {
      title: 'Understand the transaction',
      description: 'Identify what happened in the business and decide which accounts are involved.'
    },
    {
      title: 'Choose the right entry',
      description: 'Use the relevant voucher type and enter the details in the correct fields.'
    },
    {
      title: 'Follow the impact',
      description: 'Check the ledger or report to understand how the entry affects the account balances.'
    },
    {
      title: 'Review and improve',
      description: 'Compare the result with the example, identify mistakes and practise the task again.'
    }
  ];

  readonly audiences: Audience[] = [
    {
      number: '01',
      title: 'Students',
      description: 'Explore accounting software alongside your academic learning and build practical familiarity.'
    },
    {
      number: '02',
      title: 'Fresh graduates',
      description: 'Understand the structure of common accounting entries and office finance records.'
    },
    {
      number: '03',
      title: 'Job seekers',
      description: 'Add software-based accounting practice to your existing education and skills.'
    },
    {
      number: '04',
      title: 'Working learners',
      description: 'Refresh accounting concepts or become more comfortable with TallyPrime tasks.'
    }
  ];

  readonly coursePaths: CoursePath[] = [
    {
      level: 'Foundation',
      title: 'TallyPrime Fundamentals',
      description: 'A starting route for learners who are new to computerised accounting.',
      points: [
        'Accounting concepts and ledger groups',
        'Company setup and voucher basics',
        'Reading basic account reports'
      ],
      route: '/tally-essential'
    },
    {
      level: 'GST practice',
      title: 'TallyPrime with GST',
      description: 'A route for learners who want to understand accounting entries with GST workflows.',
      points: [
        'Sales and purchase transactions',
        'Relevant GST settings and examples',
        'Tax reports and entry checks'
      ],
      route: '/tally-prime'
    },
    {
      level: 'Broader practice',
      title: 'Advanced Accounting Practice',
      description: 'A broader learning route covering inventory, banking and report interpretation.',
      points: [
        'Inventory-linked accounting tasks',
        'Banking and reconciliation concepts',
        'Financial reports and review'
      ],
      route: '/tally-professional'
    }
  ];

  readonly possibleRoles: string[] = [
    'Accounts assistant',
    'Billing executive',
    'Junior accountant',
    'Inventory assistant',
    'Accounts data-entry operator',
    'GST documentation support'
  ];

  readonly certificateDetails: string[] = [
    'Ask which certificate is associated with your selected programme.',
    'Confirm the issuing organisation and any assessment requirements.',
    'Check the course completion criteria before you enrol.'
  ];

  readonly faqs: FaqItem[] = [
    {
      question: 'Which Tally course is suitable for beginners in Erode?',
      answer: 'A learner who is new to accounting software can ask about a foundation-level TallyPrime course. Look for coverage of accounting basics, company setup, ledgers and common voucher entries. The course team can help identify a suitable starting level based on your previous experience.'
    },
    {
      question: 'Can I learn Tally without an accounting background?',
      answer: 'You can discuss a beginner programme even if you have not worked in accounts before. Basic computer familiarity is helpful, and accounting concepts can be introduced as part of the learning process.'
    },
    {
      question: 'Are GST topics included in Tally training?',
      answer: 'GST-related topics may be included in a TallyPrime with GST programme. Ask for the current syllabus to confirm which settings, transaction examples and reports are covered.'
    },
    {
      question: 'How long does a Tally course take to complete?',
      answer: 'The duration depends on the programme, topics covered and batch schedule. Contact RLT Edzaro for the current course duration and available timings.'
    },
    {
      question: 'What is the fee for Tally training in Erode?',
      answer: 'Fees may vary according to the programme and current offers. Ask RLT Edzaro for the latest fee, payment options and course inclusions before enrolling.'
    },
    {
      question: 'Will I receive a certificate after completing the Tally course?',
      answer: 'Certificate availability depends on the selected programme and its eligibility or assessment requirements. Confirm the certificate name, issuing organisation and completion criteria with the course team.'
    },
    {
      question: 'Can I join Tally training after Class 12?',
      answer: 'Students who have completed Class 12 can ask about a foundation programme. The best starting point depends on their interests, computer familiarity and future study or work plans.'
    },
    {
      question: 'How can I confirm the Erode training arrangements?',
      answer: 'Contact RLT Edzaro to confirm the current training location, available batches, timings, learning format and enrolment process before visiting.'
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
      this.formMessage = 'Please check the required fields and try again.';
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
      enquiryLocation: 'Erode',
      pageName: 'Tally Training Institute in Erode'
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
    const pageTitle = 'Tally Training Institute in Erode | TallyPrime Course | RLT Edzaro';
    const description =
      'Explore Tally training in Erode at RLT Edzaro. Learn accounting basics, TallyPrime, GST workflows, inventory and financial reports. Enquire about course options and certification.';
    const keywords =
      'Tally training institute in Erode, Tally course in Erode, Tally classes in Erode, TallyPrime training, Tally with GST, accounting software course Erode';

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
            name: 'Erode',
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
          name: 'Tally Training Institute in Erode',
          description: 'TallyPrime and computerised accounting training information for learners in Erode.',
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
