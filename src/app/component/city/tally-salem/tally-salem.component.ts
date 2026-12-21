
import {
  Component,
  Inject,
  OnInit,
  PLATFORM_ID
} from '@angular/core';

import { CommonModule, DOCUMENT, isPlatformBrowser } from '@angular/common';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { HttpClient } from '@angular/common/http';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-tally-salem',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './tally-salem.component.html',
  styleUrl: './tally-salem.component.css'
})
export class TallySalemComponent implements OnInit {

  enquiryForm!: FormGroup;

  isSubmitting = false;
  formSuccess = '';
  formError = '';

  private isBrowser: boolean;

  private readonly pageUrl =
    'https://rltedzaro.com/tally-training-in-salem';

  private readonly pageTitle =
    'Tally Training in Salem | TallyPrime, GST & Accounting Course';

  private readonly pageDescription =
    'Explore Tally training for learners in Salem. Learn TallyPrime, GST, accounting, inventory management and practical business finance skills with RLT Edzaro. Enquire about course details.';

  /*
   * Replace this with your actual enquiry API endpoint.
   * If your project already has an ApiService, connect
   * this form to its existing registration method instead.
   */
  private readonly enquiryApiUrl = '/api/enquiries';

  courseOptions = [
    'Tally Essentials Comprehensive',
    'Tally Professional',
    'GST Using TallyPrime',
    'GST Simulation',
    'Master Accountant Using Tally',
    'Inventory Management',
    'Payroll & Income Tax',
    'Office Automation',
    'TDL Essential'
  ];

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private title: Title,
    private meta: Meta,
    @Inject(DOCUMENT) private document: Document,
    @Inject(PLATFORM_ID) platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit(): void {
    this.initializeForm();
    this.setSEO();
  }

  private initializeForm(): void {
    this.enquiryForm = this.fb.group({
      name: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(80)
        ]
      ],

      phone: [
        '',
        [
          Validators.required,
          Validators.pattern(/^[6-9]\d{9}$/)
        ]
      ],

      email: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],

      course: [
        '',
        Validators.required
      ],

      learningMode: [
        'Need guidance'
      ],

      message: [
        '',
        Validators.maxLength(500)
      ]
    });
  }

  get f() {
    return this.enquiryForm.controls;
  }

  private setSEO(): void {

    this.title.setTitle(this.pageTitle);

    this.meta.updateTag({
      name: 'description',
      content: this.pageDescription
    });

    this.meta.updateTag({
      name: 'robots',
      content: 'index, follow, max-image-preview:large'
    });

    this.meta.updateTag({
      name: 'author',
      content: 'RLT Edzaro'
    });

    this.meta.updateTag({
      name: 'keywords',
      content: [
        'Tally training in Salem',
        'Tally course in Salem',
        'TallyPrime training',
        'Tally GST course',
        'Tally accounting course',
        'Tally classes',
        'GST using TallyPrime',
        'accounting training in Salem'
      ].join(', ')
    });

    // Open Graph
    this.meta.updateTag({
      property: 'og:type',
      content: 'website'
    });

    this.meta.updateTag({
      property: 'og:title',
      content: this.pageTitle
    });

    this.meta.updateTag({
      property: 'og:description',
      content: this.pageDescription
    });

    this.meta.updateTag({
      property: 'og:url',
      content: this.pageUrl
    });

    this.meta.updateTag({
      property: 'og:site_name',
      content: 'RLT Edzaro'
    });

    // Twitter
    this.meta.updateTag({
      name: 'twitter:card',
      content: 'summary_large_image'
    });

    this.meta.updateTag({
      name: 'twitter:title',
      content: this.pageTitle
    });

    this.meta.updateTag({
      name: 'twitter:description',
      content: this.pageDescription
    });

    // Canonical URL
    let canonical = this.document.querySelector(
      'link[rel="canonical"]'
    ) as HTMLLinkElement | null;

    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      this.document.head.appendChild(canonical);
    }

    canonical.setAttribute('href', this.pageUrl);

    // Structured data
    this.addStructuredData();
  }

  private addStructuredData(): void {

    const existingScript = this.document.getElementById(
      'tally-salem-jsonld'
    );

    if (existingScript) {
      existingScript.remove();
    }

    const structuredData = {
      '@context': 'https://schema.org',
      '@graph': [

        {
          '@type': 'WebPage',
          '@id': `${this.pageUrl}#webpage`,
          'url': this.pageUrl,
          'name': this.pageTitle,
          'description': this.pageDescription,
          'inLanguage': 'en-IN',
          'isPartOf': {
            '@type': 'WebSite',
            'name': 'RLT Edzaro',
            'url': 'https://rltedzaro.com/'
          },
          'about': {
            '@type': 'Thing',
            'name': 'TallyPrime training, GST and accounting education'
          },
          'breadcrumb': {
            '@type': 'BreadcrumbList',
            'itemListElement': [
              {
                '@type': 'ListItem',
                'position': 1,
                'name': 'Home',
                'item': 'https://rltedzaro.com/'
              },
              {
                '@type': 'ListItem',
                'position': 2,
                'name': 'Tally Training in Salem',
                'item': this.pageUrl
              }
            ]
          }
        },

        {
          '@type': 'Course',
          '@id': `${this.pageUrl}#tally-course`,
          'name': 'Tally Training Programme',
          'description':
            'Training covering TallyPrime, accounting fundamentals, GST workflows and business inventory management. Course content depends on the selected programme.',
          'provider': {
            '@type': 'Organization',
            'name': 'RLT Edzaro',
            'url': 'https://rltedzaro.com/'
          },
          'educationalLevel': 'Beginner to advanced',
          'inLanguage': 'en-IN',
          'courseMode': [
            'Online',
            'Offline'
          ],
          'audience': {
            '@type': 'EducationalAudience',
            'educationalRole': 'student'
          }
        },

        {
          '@type': 'FAQPage',
          '@id': `${this.pageUrl}#faq`,
          'mainEntity': [
            {
              '@type': 'Question',
              'name': 'What will I learn in a Tally course?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text':
                  'The selected Tally programme may cover accounting fundamentals, TallyPrime, GST transactions, inventory management, payroll and business reports.'
              }
            },
            {
              '@type': 'Question',
              'name': 'Can beginners learn Tally?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text':
                  'Yes. Beginners can start with accounting fundamentals and progress to TallyPrime operations through a structured learning programme.'
              }
            },
            {
              '@type': 'Question',
              'name': 'Is Tally useful for accounting jobs?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text':
                  'TallyPrime skills can be relevant to accounting, billing, GST documentation, inventory and bookkeeping responsibilities, depending on the employer and role.'
              }
            },
            {
              '@type': 'Question',
              'name': 'Can students from Salem enquire about Tally training?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text':
                  'Yes. Learners from Salem can contact RLT Edzaro to enquire about available Tally training programmes, learning modes, schedules and enrolment details.'
              }
            },
            {
              '@type': 'Question',
              'name': 'Will I receive a certificate after completing the Tally course?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text':
                  'Certificate availability depends on the selected programme and its applicable assessment or certification requirements. Ask the admissions team for the exact certificate details before enrolling.'
              }
            }
          ]
        }

      ]
    };

    const script = this.document.createElement('script');

    script.id = 'tally-salem-jsonld';
    script.type = 'application/ld+json';
    script.text = JSON.stringify(structuredData);

    this.document.head.appendChild(script);
  }

  scrollToSection(sectionId: string): void {
    if (!this.isBrowser) return;

    const element = this.document.getElementById(sectionId);

    element?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  submitEnquiry(): void {

    this.formSuccess = '';
    this.formError = '';

    if (this.enquiryForm.invalid) {
      this.enquiryForm.markAllAsTouched();

      this.formError =
        'Please complete the required fields correctly.';

      return;
    }

    this.isSubmitting = true;

    const formData = {
      ...this.enquiryForm.value,
      page: 'Tally Training in Salem',
      source: 'RLT Edzaro Website',
      sourceUrl: this.pageUrl
    };

    this.http.post<any>(
      this.enquiryApiUrl,
      formData
    ).subscribe({

      next: (response) => {

        this.isSubmitting = false;

        this.formSuccess =
          response?.message ||
          'Thank you for your enquiry. Our team will contact you.';

        this.enquiryForm.reset({
          name: '',
          phone: '',
          email: '',
          course: '',
          learningMode: 'Need guidance',
          message: ''
        });
      },

      error: (error) => {

        console.error('Tally Salem enquiry error:', error);

        this.isSubmitting = false;

        this.formError =
          error?.error?.message ||
          'We could not submit your enquiry. Please try again later.';
      }

    });
  }

}
