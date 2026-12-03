
import { CommonModule, DOCUMENT } from '@angular/common';
import {
  Component,
  Inject,
  OnInit,
  Renderer2,
  inject,
} from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Meta, Title } from '@angular/platform-browser';
import { ApiService } from '../../services/api.service';


// =====================================================
// INTERFACES
// =====================================================

interface CourseModule {
  title: string;
  topics: string[];
}

interface LearningAudience {
  title: string;
  description: string;
}

interface CourseProgram {
  title: string;
  description: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

// =====================================================
// COMPONENT
// =====================================================

@Component({
  selector: 'app-tally-chennai',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,

  ],
  templateUrl: './tally-chennai.component.html',
  styleUrl: './tally-chennai.component.css',
})
export class TallyChennaiComponent implements OnInit {

  // =====================================================
  // DEPENDENCY INJECTION
  // Fix for TS2729: FormBuilder initialized using inject()
  // =====================================================

  private readonly formBuilder = inject(FormBuilder);

  // =====================================================
  // BASIC PAGE SETTINGS
  // =====================================================

  readonly pageUrl =
    'https://rltedzaro.com/tally-course-in-chennai/';

  readonly certificateImage =
    '/Cert/tally-authorised-certificate.jpg';

  // Keep image files inside the Angular public folder at these paths.
  // Example: public/SEO-IMAGES/Tally/tallyprime-practice.jpg
  readonly pageImages = {
    heroTraining: '/SEO-IMAGES/Mentorship/Training.jpeg',
    tallyPrimePractice: '/SEO-IMAGES/Tally/tallyprime-practice.jpg',
    gstPractice: '/SEO-IMAGES/Tally/gst-accounting-practice.jpg',
    inventoryPractice: '/SEO-IMAGES/Tally/inventory-management.jpg',
    masterAccountant: '/SEO-IMAGES/Tally/master-accountant-training.jpg',
  };

  // Focus areas highlighted in the Master Accountant Using Tally programme.
  readonly masterAccountantSkills = [
    'Accounting fundamentals and company setup',
    'Ledger creation and voucher management',
    'GST-related accounting entries and reports',
    'Inventory records and stock management',
    'Payroll concepts and employee records',
    'Financial statements and business reports',
  ];

  isSubmitting = false;
  submitMessage = '';
  submitSuccess = false;
  certificateImageError = false;

  // =====================================================
  // COURSE OPTIONS
  // =====================================================

  readonly courseOptions = [
    'Tally Essential Comprehensive',
    'Tally Professional',
    'GST Using TallyPrime',
    'GST Simulation',
    'Payroll & Income Tax',
    'Master Accountant Using Tally',
    'Complete Guide to Inventory Management',
    'Not sure yet - please guide me',
  ];

  // =====================================================
  // ENQUIRY FORM
  // =====================================================

  readonly enquiryForm = this.formBuilder.group({
    name: [
      '',
      [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(80),
      ],
    ],

    phone: [
      '',
      [
        Validators.required,
        Validators.pattern(/^[6-9][0-9]{9}$/),
      ],
    ],

    email: [
      '',
      [
        Validators.email,
        Validators.maxLength(120),
      ],
    ],

    course: [
      '',
      Validators.required,
    ],

    message: [
      '',
      [
        Validators.maxLength(600),
      ],
    ],
  });

  // =====================================================
  // TALLY COURSE CURRICULUM
  // =====================================================

  readonly curriculum: CourseModule[] = [

    {
      title: 'TallyPrime Fundamentals',
      topics: [
        'Introduction to TallyPrime',
        'Accounting fundamentals',
        'Company creation and configuration',
        'Interface, navigation and software settings',
      ],
    },

    {
      title: 'Accounting & Voucher Management',
      topics: [
        'Ledger creation and management',
        'Accounting groups',
        'Payment, receipt, contra and journal vouchers',
        'Sales, purchase, debit and credit notes',
      ],
    },

    {
      title: 'GST Using TallyPrime',
      topics: [
        'GST fundamentals and company setup',
        'GST ledger creation',
        'GST sales and purchase entries',
        'Taxable, exempt transactions and reports',
      ],
    },

    {
      title: 'Inventory Management',
      topics: [
        'Stock groups and stock items',
        'Units of measurement',
        'Godown management',
        'Stock tracking and inventory reports',
      ],
    },

    {
      title: 'Banking & Financial Reports',
      topics: [
        'Bank accounts and reconciliation',
        'Cash and bank transactions',
        'Profit and loss statement',
        'Balance sheet and financial reporting',
      ],
    },

    {
      title: 'Payroll Management',
      topics: [
        'Employee records',
        'Payroll configuration',
        'Salary structures and processing',
        'Payroll reports',
      ],
    },

    {
      title: 'Business Accounting & Reports',
      topics: [
        'Day-to-day business accounting',
        'Business transaction management',
        'Outstanding receivables and payables',
        'Accounting reports and financial data',
      ],
    },

  ];

  // =====================================================
  // WHO CAN JOIN
  // =====================================================

  readonly audiences: LearningAudience[] = [

    {
      title: 'Commerce students',
      description:
        'Connect classroom accounting concepts with computerised accounting tasks.',
    },

    {
      title: 'Graduates & freshers',
      description:
        'Build familiarity with ledgers, vouchers, GST entries and business records.',
    },

    {
      title: 'Job seekers',
      description:
        'Develop software skills relevant to entry-level accounts and office responsibilities.',
    },

    {
      title: 'Working professionals',
      description:
        'Strengthen your understanding of accounting workflows and financial operations.',
    },

    {
      title: 'Business owners',
      description:
        'Understand how business transactions, stock details and financial records are organised.',
    },

    {
      title: 'Career changers',
      description:
        'Explore computerised accounting as an additional professional skill.',
    },

  ];

  // =====================================================
  // AVAILABLE COURSE PROGRAMS
  // =====================================================

  readonly coursePrograms: CourseProgram[] = [

    {
      title: 'Tally Essential Comprehensive',
      description:
        'Build a foundation in accounting concepts, business transactions, ledger management and voucher entry.',
    },

    {
      title: 'Tally Professional',
      description:
        'Explore Tally, GST, payroll, inventory management and financial reporting in a broader programme.',
    },

    {
      title: 'GST Using TallyPrime',
      description:
        'Understand GST-related accounting transactions and relevant features within TallyPrime.',
    },

    {
      title: 'GST Simulation',
      description:
        'Practise GST-related accounting workflows through guided exercises.',
    },

    {
      title: 'Payroll & Income Tax',
      description:
        'Learn about employee records, payroll processes, salary calculations and income tax concepts.',
    },

    {
      title: 'Master Accountant Using Tally',
      description:
        'Develop wider accounting and software knowledge for business financial management.',
    },

    {
      title: 'Complete Guide to Inventory Management',
      description:
        'Explore stock records, inventory concepts and the processes used to organise stock information.',
    },

  ];

  // =====================================================
  // CAREER OPPORTUNITIES
  // =====================================================

  readonly careerRoles = [
    'Junior Accountant',
    'Accounts Assistant',
    'Billing Executive',
    'GST Accounts Assistant',
    'Inventory Executive',
    'Payroll Assistant',
  ];

  // =====================================================
  // FREQUENTLY ASKED QUESTIONS
  // =====================================================

  readonly faqs: FaqItem[] = [

    {
      question: 'What is a Tally course?',
      answer:
        'A Tally course introduces learners to accounting software used to record business transactions and organise information such as GST-related entries, inventory, payroll and financial reports. TallyPrime is used for computerised accounting and business financial management.',
    },

    {
      question: 'Where can I learn Tally in Chennai?',
      answer:
        'RLT EDZARO offers Tally training at its Kodambakkam centre in Chennai. Course options cover TallyPrime, GST, accounting, inventory management and payroll.',
    },

    {
      question: 'Can I learn Tally without accounting knowledge?',
      answer:
        'Yes. Beginners can start with accounting fundamentals and become familiar with TallyPrime step by step. Learning the concepts alongside software practice can make the process easier to follow.',
    },

    {
      question: 'Does the Tally course include GST?',
      answer:
        'RLT EDZARO has Tally training and GST-related learning options. Depending on the selected programme, topics may include GST configuration, accounting entries, tax-related transactions and GST reports in TallyPrime.',
    },

    {
      question: 'Is Tally useful for getting an accounting job?',
      answer:
        'TallyPrime skills can be relevant to roles such as accounts assistant, junior accountant and billing executive. Employers may also look for accounting fundamentals, Excel skills, communication and business documentation knowledge.',
    },

    {
      question: 'How long does it take to learn Tally?',
      answer:
        'Duration depends on the selected syllabus, training schedule and your previous knowledge. Basic software concepts can be introduced first, while GST, inventory, payroll and advanced accounting topics need further practice.',
    },

    {
      question: 'Who can join a Tally course?',
      answer:
        'Students, commerce graduates, freshers, job seekers, business owners and working professionals can learn TallyPrime to develop accounting software skills.',
    },

    {
      question: 'What is the difference between Tally and TallyPrime?',
      answer:
        'TallyPrime is the business accounting software platform from Tally Solutions. It supports accounting, inventory, taxation and business reporting, with an interface and features that differ from older Tally versions.',
    },

    {
      question: 'Does Tally training include practical exercises?',
      answer:
        'Practical activities may include company creation, ledger setup, voucher entry, GST transactions, inventory records and report generation, depending on the programme.',
    },

    {
      question: 'What are the career opportunities after learning Tally?',
      answer:
        'Learners may explore accounting, billing, bookkeeping, inventory, payroll and business administration roles. Career outcomes depend on individual qualifications, practical knowledge and experience.',
    },

    {
      question: 'Where is RLT EDZARO located in Chennai?',
      answer:
        'The Chennai training centre is at 2, 1st Street, Corporation Colony, Rangarajapuram, Kodambakkam, Chennai, Tamil Nadu 600024.',
    },

    {
      question: 'Is RLT EDZARO associated with Tally Education?',
      answer:
        'RLT EDZARO identifies as an authorised partner of Tally Education. Confirm the certification route, assessment requirements and course-specific conditions with the institute before enrolment.',
    },

  ];

  // =====================================================
  // CONSTRUCTOR
  // =====================================================

  constructor(
    private readonly apiService: ApiService,
    private readonly meta: Meta,
    private readonly title: Title,
    private readonly renderer: Renderer2,
    @Inject(DOCUMENT) private readonly document: Document,
  ) { }

  // =====================================================
  // COMPONENT INITIALIZATION
  // =====================================================

  ngOnInit(): void {
    this.setSeoMetadata();
    this.setCanonicalUrl(this.pageUrl);
    this.addStructuredData();
  }

  // =====================================================
  // SMOOTH SCROLL
  // =====================================================

  scrollToSection(
    sectionId: string,
    event?: Event,
  ): void {

    event?.preventDefault();

    const target =
      this.document.getElementById(sectionId);

    if (!target) {
      return;
    }

    target.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }

  // =====================================================
  // COURSE SELECTION
  // =====================================================

  selectCourse(
    course: string,
    event?: Event,
  ): void {

    event?.preventDefault();

    this.enquiryForm.controls.course.setValue(course);

    this.scrollToSection('tc-enquiry');
  }

  // =====================================================
  // CERTIFICATE IMAGE ERROR
  // =====================================================

  onCertificateImageError(): void {
    this.certificateImageError = true;
  }

  // Hide a missing image and reveal the designed CSS fallback in its frame.
  onContentImageError(event: Event): void {
    const image = event.target as HTMLImageElement | null;

    if (!image) {
      return;
    }

    image.style.display = 'none';
    image.closest('.tc-image-frame')?.classList.add('tc-image-missing');
  }

  // =====================================================
  // PHONE NUMBER NORMALIZATION
  // =====================================================

  private normalizePhoneNumber(value: unknown): string {
    return String(value ?? '').replace(/\D/g, '').trim();
  }

  // =====================================================
  // ENQUIRY FORM SUBMISSION
  // =====================================================

  submitEnquiry(): void {
    if (this.enquiryForm.invalid) {
      this.enquiryForm.markAllAsTouched();
      this.submitSuccess = false;
      this.submitMessage =
        'Please check the required fields and try again.';
      return;
    }

    if (this.isSubmitting) {
      return;
    }

    this.isSubmitting = true;
    this.submitMessage = '';
    this.submitSuccess = false;

    const formValue = this.enquiryForm.getRawValue();
    const mobileNumber = this.normalizePhoneNumber(formValue.phone);

    // Validate the mobile number before sending it to the API.
    if (!/^[6-9][0-9]{9}$/.test(mobileNumber)) {
      this.isSubmitting = false;
      this.submitSuccess = false;
      this.submitMessage =
        'Please enter a valid 10-digit Indian mobile number.';
      this.enquiryForm.controls.phone.markAsTouched();
      return;
    }

    // IMPORTANT:
    // The Mongoose contact schema stores the number in `mobile`.
    // Keep the form control named `phone`, but send `mobile` to the backend.
    const payload = {
      name: String(formValue.name ?? '').trim(),
      email: String(formValue.email ?? '').trim(),
      mobile: mobileNumber,
      course: String(formValue.course ?? '').trim(),
      message: String(formValue.message ?? '').trim(),
      enquiryLocation: 'Chennai',
      pageName: 'Tally Course in Chennai',
    };

    // Debug safely: do not print the visitor's complete phone number.
    console.log('Tally enquiry payload:', {
      ...payload,
      mobile: `******${mobileNumber.slice(-4)}`,
      mobileLength: mobileNumber.length,
    });

    this.apiService.contact(payload).subscribe({
      next: (response: any) => {
        console.log('Tally enquiry API response:', response);

        this.isSubmitting = false;
        this.submitSuccess = true;
        this.submitMessage =
          'Thank you. Your course enquiry has been submitted successfully.';

        this.enquiryForm.reset({
          name: '',
          phone: '',
          email: '',
          course: '',
          message: '',
        });
      },

      error: (error: any) => {
        console.error('Tally enquiry API error:', error);

        this.isSubmitting = false;
        this.submitSuccess = false;
        this.submitMessage =
          'We could not submit your enquiry right now. Please call +91 96006 81581 or try again.';
      },
    });
  }

  // =====================================================
  // SEO METADATA
  // =====================================================

  private setSeoMetadata(): void {

    this.title.setTitle(
      'Tally Course in Chennai with GST | RLT EDZARO',
    );

    const description =
      'Join Tally training in Chennai at RLT EDZARO. Learn TallyPrime, GST, accounting, payroll and inventory management through practical training.';

    this.meta.updateTag({
      name: 'description',
      content: description,
    });

    this.meta.updateTag({
      name: 'keywords',
      content:
        'Tally Course in Chennai, Tally Training in Chennai, Tally Institute in Chennai, Tally Classes in Chennai, TallyPrime Course in Chennai, Tally with GST Course in Chennai, Accounting Course with Tally in Chennai, Tally Training for Beginners in Chennai, Tally Course for Job Seekers in Chennai',
    });

    this.meta.updateTag({
      name: 'robots',
      content: 'index, follow',
    });

    this.meta.updateTag({
      name: 'author',
      content: 'RLT EDZARO',
    });

    this.meta.updateTag({
      name: 'content-language',
      content: 'en-IN',
    });

    // GEO METADATA

    this.meta.updateTag({
      name: 'geo.region',
      content: 'IN-TN',
    });

    this.meta.updateTag({
      name: 'geo.placename',
      content: 'Chennai, Tamil Nadu',
    });

    // BRAND THEME

    this.meta.updateTag({
      name: 'theme-color',
      content: '#0b2a68',
    });

    this.meta.updateTag({
      name: 'viewport',
      content: 'width=device-width, initial-scale=1',
    });

    // OPEN GRAPH

    this.meta.updateTag({
      property: 'og:title',
      content: 'Tally Course in Chennai with GST | RLT EDZARO',
    });

    this.meta.updateTag({
      property: 'og:description',
      content:
        'Learn TallyPrime, GST, accounting, payroll and inventory management through practical Tally training at RLT EDZARO in Chennai.',
    });

    this.meta.updateTag({
      property: 'og:type',
      content: 'website',
    });

    this.meta.updateTag({
      property: 'og:url',
      content: this.pageUrl,
    });

    this.meta.updateTag({
      property: 'og:image',
      content:
        'https://rltedzaro.com/SEO-IMAGES/Mentorship/Training.jpeg',
    });

    this.meta.updateTag({
      property: 'og:site_name',
      content: 'RLT EDZARO',
    });

    this.meta.updateTag({
      property: 'og:locale',
      content: 'en_IN',
    });

    // TWITTER METADATA

    this.meta.updateTag({
      name: 'twitter:card',
      content: 'summary_large_image',
    });

    this.meta.updateTag({
      name: 'twitter:title',
      content: 'Tally Course in Chennai with GST | RLT EDZARO',
    });

    this.meta.updateTag({
      name: 'twitter:description',
      content:
        'Learn TallyPrime, GST, accounting and practical financial reporting at RLT EDZARO in Chennai.',
    });

    this.meta.updateTag({
      name: 'twitter:image',
      content:
        'https://rltedzaro.com/SEO-IMAGES/Mentorship/Training.jpeg',
    });

  }

  // =====================================================
  // CANONICAL URL
  // =====================================================

  private setCanonicalUrl(url: string): void {

    let link =
      this.document.querySelector<HTMLLinkElement>(
        "link[rel='canonical']",
      );

    if (!link) {

      link =
        this.renderer.createElement('link') as HTMLLinkElement;

      this.renderer.setAttribute(
        link,
        'rel',
        'canonical',
      );

      this.renderer.appendChild(
        this.document.head,
        link,
      );

    }

    this.renderer.setAttribute(
      link,
      'href',
      url,
    );

  }

  // =====================================================
  // JSON-LD STRUCTURED DATA
  // =====================================================

  private addStructuredData(): void {

    const schemas: object[] = [

      // FAQ SCHEMA

      {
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

      },

      // EDUCATIONAL ORGANIZATION SCHEMA

      {
        '@context': 'https://schema.org',
        '@type': 'EducationalOrganization',

        name: 'RLT EDZARO',

        url: 'https://rltedzaro.com/',

        logo: 'https://rltedzaro.com/assets/logo.png',

        description:
          'RLT EDZARO provides TallyPrime, GST, accounting, inventory, payroll and financial reporting training in Chennai.',

        email: 'contact@rltedzaro.com',

        telephone: [
          '+91 96006 81581',
          '+91 89255 00513',
        ],

        address: {
          '@type': 'PostalAddress',

          streetAddress:
            '2, 1st Street, Corporation Colony, Rangarajapuram, Kodambakkam',

          addressLocality: 'Chennai',

          addressRegion: 'Tamil Nadu',

          postalCode: '600024',

          addressCountry: 'IN',
        },

        areaServed: {
          '@type': 'City',
          name: 'Chennai',
        },

      },

      // COURSE SCHEMA

      {
        '@context': 'https://schema.org',
        '@type': 'Course',

        name: 'Tally Course in Chennai with GST',

        description:
          'Learn TallyPrime fundamentals, accounting, voucher management, GST-related transactions, inventory, banking, payroll and financial reporting.',

        provider: {
          '@type': 'Organization',
          name: 'RLT EDZARO',
          sameAs: 'https://rltedzaro.com/',
        },

        inLanguage: 'en',

        courseMode: 'Onsite',
      },

      // BREADCRUMB SCHEMA

      {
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
            name: 'Tally Course in Chennai',
            item: this.pageUrl,
          },

        ],

      },

      // WEBPAGE SCHEMA

      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',

        name: 'Tally Course in Chennai with GST | RLT EDZARO',

        url: this.pageUrl,

        description:
          'TallyPrime, GST, accounting, inventory, payroll and financial reporting training at RLT EDZARO, Kodambakkam, Chennai.',

        isPartOf: {
          '@type': 'WebSite',
          name: 'RLT EDZARO',
          url: 'https://rltedzaro.com/',
        },

        about: {
          '@type': 'Course',
          name: 'Tally Course in Chennai with GST',
        },

      },

    ];

    // REMOVE OLD SCHEMAS AND INSERT UPDATED SCHEMAS

    schemas.forEach((schema, index) => {

      const scriptId =
        `rlt-tally-chennai-jsonld-${index}`;

      const existing =
        this.document.getElementById(scriptId);

      if (existing) {
        this.renderer.removeChild(
          this.document.head,
          existing,
        );
      }

      const script =
        this.renderer.createElement('script') as HTMLScriptElement;

      this.renderer.setAttribute(
        script,
        'type',
        'application/ld+json',
      );

      this.renderer.setAttribute(
        script,
        'id',
        scriptId,
      );

      this.renderer.setProperty(
        script,
        'text',
        JSON.stringify(schema),
      );

      this.renderer.appendChild(
        this.document.head,
        script,
      );

    });

  }

}
