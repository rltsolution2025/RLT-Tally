
import { CommonModule } from '@angular/common';
import { Component, DOCUMENT, Inject, inject, Input } from '@angular/core';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { ApiService } from '../../services/api.service';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
  ],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {

  // =========================================================
  // DISPLAY MODE
  // false = normal contact page
  // true  = popup containing only the contact form
  // =========================================================

  @Input() modalMode = false;

  // =========================================================
  // FORM
  // =========================================================

  contactForm: FormGroup;

  // =========================================================
  // FORM STATE
  // =========================================================

  submitted = false;
  isSubmitting = false;
  formError = '';
  formSuccess = '';

  // =========================================================
  // PROGRAM CATEGORIES AND COURSES
  // =========================================================

  courseGroups = [
    {
      category: 'Tally & Accounting Programs',
      courses: [
        'Tally Essentials Comprehensive',
        'GST using Tally Prime - ERP',
        'Tally Professional',
        'GST Simulation',
        'Office Automation',
        'Payroll & Income Tax',
        'Master Accountant Using Tally',
        'TDL Essential',
        'Inventory Management',
      ],
    },
    {
      category: 'IT & Emerging Technology Programs',
      courses: [
        'Python Full Stack Development',
        'Java Full Stack Development',
        '.NET Full Stack Development',
        'Cloud Computing & Database Management',
        'Data Science with AI',
        'AI with Machine Learning',
        'Digital Marketing & Business Development',
        'UI/UX Design & Development',
        'Power BI',
        'Networking & CCNA',
        'Robotics',
        'IoT',
        'Drone Technology',
        'Generative AI (GenAI)',
      ],
    },
  ];

  // =========================================================
  // AVAILABLE COURSES
  // =========================================================

  availableCourses: string[] = [];

  // =========================================================
  // CONSTRUCTOR AND FORM INITIALIZATION
  // =========================================================

  constructor(
    private readonly fb: FormBuilder,
    private readonly api: ApiService,
    private readonly title: Title,
    private readonly meta: Meta,
    @Inject(DOCUMENT) private readonly document: Document,
  ) {
    this.contactForm = this.fb.group({
      name: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(50),
          Validators.pattern('^[a-zA-Z][a-zA-Z .-]*$'),
        ],
      ],

      email: [
        '',
        [
          Validators.required,
          Validators.email,
          Validators.maxLength(100),
        ],
      ],

      mobile: [
        '',
        [
          Validators.required,
          Validators.pattern('^[0-9]{10}$'),
        ],
      ],

      category: [
        '',
        [
          Validators.required,
        ],
      ],

      course: [
        '',
        [
          Validators.required,
        ],
      ],

      message: [
        '',
        [
          Validators.required,
          Validators.minLength(10),
          Validators.maxLength(500),
        ],
      ],
    });
  }

  // =========================================================
  // FORM CONTROL GETTERS
  // =========================================================

  get nameControl() {
    return this.contactForm.get('name')!;
  }

  get emailControl() {
    return this.contactForm.get('email')!;
  }

  get mobileControl() {
    return this.contactForm.get('mobile')!;
  }

  get categoryControl() {
    return this.contactForm.get('category')!;
  }

  get courseControl() {
    return this.contactForm.get('course')!;
  }

  get messageControl() {
    return this.contactForm.get('message')!;
  }

  // =========================================================
  // CATEGORY CHANGE
  // =========================================================

  onCategoryChange(): void {
    const selectedCategory = this.categoryControl.value;

    const selectedGroup = this.courseGroups.find(
      (group) => group.category === selectedCategory,
    );

    this.availableCourses = selectedGroup?.courses ?? [];

    // Reset the selected course when category changes.
    this.courseControl.reset('');

    this.courseControl.markAsUntouched();
    this.courseControl.markAsPristine();
  }

  // =========================================================
  // SUBMIT CONTACT FORM
  // =========================================================

  onSubmit(): void {
    // Prevent multiple submissions.
    if (this.isSubmitting) {
      return;
    }

    // Clear previous messages.
    this.formError = '';
    this.formSuccess = '';
    this.submitted = true;

    // Validate the form.
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();

      this.formError =
        'Please correct the highlighted fields before submitting.';

      return;
    }

    // Prepare form data.
    const formData = {
      name: this.nameControl.value?.trim(),
      email: this.emailControl.value?.trim(),
      mobile: this.mobileControl.value?.trim(),
      category: this.categoryControl.value,
      course: this.courseControl.value,
      message: this.messageControl.value?.trim(),
    };

    this.isSubmitting = true;

    // Submit through the existing API service.
    this.api.contact(formData).subscribe({
      next: () => {
        this.isSubmitting = false;

        this.formSuccess =
          'Your message has been sent successfully. Our team will contact you soon.';

        this.contactForm.reset();
        this.availableCourses = [];
        this.submitted = false;
      },

      error: (err) => {
        console.error(
          'Contact form submission error:',
          err,
        );

        this.isSubmitting = false;

        this.formError =
          'Unable to submit your message right now. Please try again.';
      },
    });
  }


  // =======================================================
  // SEO / AEO / GEO SERVICES
  // =======================================================

  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);
  private readonly documentRef = inject(DOCUMENT);

  private schemaScript: HTMLScriptElement | null = null;
  private canonicalLink: HTMLLinkElement | null = null;
  private previousCanonicalHref: string | null = null;
  private createdCanonical = false;

  // Keep your existing properties, constructor,
  // courseGroups, form controls and methods unchanged.


  // =======================================================
  // 3. INITIALIZE SEO FOR THE NORMAL CONTACT PAGE
  // =======================================================

  ngOnInit(): void {
    // Do not change page metadata when the component
    // is being used inside a contact popup.
    if (this.modalMode) {
      return;
    }

    this.setContactPageSEO();
  }


  // =======================================================
  // 4. SEO META TAGS
  // =======================================================

  private setContactPageSEO(): void {
    const title =
      'Contact RLT Edzaro | IT & Tally Training Enquiries';

    const description =
      'Contact RLT Edzaro for enquiries about IT, AI, full-stack development, digital marketing, IoT and Tally courses. Visit our Chennai, Chengalpattu or Madurai branches.';

    const currentLocation = this.documentRef.defaultView?.location;

    if (!currentLocation) {
      return;
    }

    const canonicalUrl =
      `${currentLocation.origin}${currentLocation.pathname}`;

    // Page title
    this.titleService.setTitle(title);

    // Standard SEO metadata
    this.metaService.updateTag({
      name: 'description',
      content: description,
    });

    this.metaService.updateTag({
      name: 'robots',
      content:
        'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    });

    // Open Graph metadata
    this.metaService.updateTag({
      property: 'og:title',
      content: title,
    });

    this.metaService.updateTag({
      property: 'og:description',
      content: description,
    });

    this.metaService.updateTag({
      property: 'og:type',
      content: 'website',
    });

    this.metaService.updateTag({
      property: 'og:url',
      content: canonicalUrl,
    });

    this.metaService.updateTag({
      property: 'og:site_name',
      content: 'RLT Edzaro',
    });

    this.metaService.updateTag({
      property: 'og:locale',
      content: 'en_IN',
    });

    // Twitter metadata
    this.metaService.updateTag({
      name: 'twitter:card',
      content: 'summary',
    });

    this.metaService.updateTag({
      name: 'twitter:title',
      content: title,
    });

    this.metaService.updateTag({
      name: 'twitter:description',
      content: description,
    });

    // Canonical URL
    this.setCanonicalURL(canonicalUrl);

    // Structured data for search engines and answer engines
    this.addContactStructuredData(canonicalUrl, description);
  }


  // =======================================================
  // 5. CANONICAL URL
  // =======================================================

  private setCanonicalURL(url: string): void {
    let canonical =
      this.documentRef.head.querySelector<HTMLLinkElement>(
        'link[rel="canonical"]',
      );

    if (canonical) {
      this.previousCanonicalHref =
        canonical.getAttribute('href');
    } else {
      canonical = this.documentRef.createElement('link');
      canonical.rel = 'canonical';

      this.documentRef.head.appendChild(canonical);
      this.createdCanonical = true;
    }

    canonical.href = url;
    this.canonicalLink = canonical;
  }


  // =======================================================
  // 6. STRUCTURED DATA: ORGANIZATION + CONTACT PAGE
  // SEO: Organization and website identity
  // AEO: Clear organization and contact information
  // GEO: Branch addresses and locations
  // =======================================================

  private addContactStructuredData(
    canonicalUrl: string,
    description: string,
  ): void {

    const organizationId = 'https://rltedzaro.com/#organization';

    const structuredData = {
      '@context': 'https://schema.org',
      '@graph': [

        // -------------------------------------------------
        // RLT EDZARO EDUCATIONAL ORGANIZATION
        // -------------------------------------------------

        {
          '@type': 'EducationalOrganization',
          '@id': organizationId,
          name: 'RLT Edzaro',
          url: 'https://rltedzaro.com/',
          description:
            'RLT Edzaro is a software, IT and Tally training institute offering professional learning programmes in emerging technologies, full-stack development, digital marketing and accounting.',
          email: 'contact@rltedzaro.com',
          telephone: '+919600681581',

          areaServed: [
            {
              '@type': 'City',
              name: 'Chennai',
            },
            {
              '@type': 'City',
              name: 'Chengalpattu',
            },
            {
              '@type': 'City',
              name: 'Madurai',
            },
          ],

          knowsAbout: this.courseGroups.flatMap(
            (group) => group.courses,
          ),

          contactPoint: [
            {
              '@type': 'ContactPoint',
              contactType: 'Course Enquiries',
              telephone: '+919600681581',
              email: 'contact@rltedzaro.com',
              availableLanguage: ['English', 'Tamil'],
            },
            {
              '@type': 'ContactPoint',
              contactType: 'General Enquiries',
              telephone: '+918925500513',
              email: 'contact@rltedzaro.com',
              availableLanguage: ['English', 'Tamil'],
            },
            {
              '@type': 'ContactPoint',
              contactType: 'Branch Enquiries',
              telephone: '+917299515354',
              email: 'contact@rltedzaro.com',
              availableLanguage: ['English', 'Tamil'],
            },
          ],

          // -------------------------------------------------
          // BRANCH LOCATIONS
          // -------------------------------------------------

          location: [
            {
              '@type': 'Place',
              name: 'RLT Edzaro Kodambakkam Branch',
              address: {
                '@type': 'PostalAddress',
                streetAddress:
                  '2, 1st St, Corporation Colony, Rangarajapuram, Kodambakkam',
                addressLocality: 'Chennai',
                addressRegion: 'Tamil Nadu',
                postalCode: '600024',
                addressCountry: 'IN',
              },
            },
            {
              '@type': 'Place',
              name: 'RLT Edzaro Chengalpattu Branch',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'No.1 School Road, Athur',
                addressLocality: 'Chengalpattu',
                addressRegion: 'Tamil Nadu',
                postalCode: '603101',
                addressCountry: 'IN',
              },
            },
            {
              '@type': 'Place',
              name: 'RLT Edzaro Madurai Branch',
              address: {
                '@type': 'PostalAddress',
                streetAddress:
                  'First Floor, Kalai Nagar, Second Main Road, 1st Cross St, near Army Canteen',
                addressLocality: 'Madurai',
                addressRegion: 'Tamil Nadu',
                postalCode: '625017',
                addressCountry: 'IN',
              },
            },
          ],

          // -------------------------------------------------
          // TRAINING PROGRAM CATEGORIES
          // -------------------------------------------------

          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'RLT Edzaro Training Programmes',

            itemListElement: this.courseGroups.map(
              (group) => ({
                '@type': 'OfferCatalog',
                name: group.category,

                itemListElement: group.courses.map(
                  (course) => ({
                    '@type': 'Course',
                    name: course,
                    provider: {
                      '@id': organizationId,
                    },
                  }),
                ),
              }),
            ),
          },
        },

        // -------------------------------------------------
        // CONTACT PAGE
        // -------------------------------------------------

        {
          '@type': 'ContactPage',
          '@id': `${canonicalUrl}#contact-page`,
          url: canonicalUrl,
          name: 'Contact RLT Edzaro',
          description,
          inLanguage: 'en-IN',

          about: {
            '@id': organizationId,
          },

          mainEntity: {
            '@id': organizationId,
          },
        },
      ],
    };

    // Remove an earlier instance to prevent duplicate JSON-LD.
    this.documentRef
      .getElementById('rlt-edzaro-contact-structured-data')
      ?.remove();

    const script = this.documentRef.createElement('script');

    script.id = 'rlt-edzaro-contact-structured-data';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(structuredData);

    this.documentRef.head.appendChild(script);

    this.schemaScript = script;
  }


  // =======================================================
  // 7. CLEANUP
  // =======================================================

  ngOnDestroy(): void {
    this.schemaScript?.remove();

    if (this.canonicalLink) {
      if (this.createdCanonical) {
        this.canonicalLink.remove();
      } else if (this.previousCanonicalHref !== null) {
        this.canonicalLink.setAttribute(
          'href',
          this.previousCanonicalHref,
        );
      } else {
        this.canonicalLink.removeAttribute('href');
      }
    }
  }
}
