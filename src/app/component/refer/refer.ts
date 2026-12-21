import { CommonModule, DOCUMENT } from '@angular/common';
import {
  Component,
  OnInit,
  OnDestroy,
  inject,
} from '@angular/core';

import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { Meta, Title } from '@angular/platform-browser';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-refer',
  standalone: true,

  imports: [
    CommonModule,
    ReactiveFormsModule,
  ],

  templateUrl: './refer.html',
  styleUrls: ['./refer.css'],
})

export class Refer implements OnInit, OnDestroy {

  // =========================================================
  // SEO / AEO / GEO SERVICES
  // =========================================================

  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);
  private readonly documentRef = inject(DOCUMENT);

  private schemaScript: HTMLScriptElement | null = null;
  private canonicalLink: HTMLLinkElement | null = null;
  private previousCanonicalHref: string | null = null;
  private createdCanonical = false;


  // =========================================================
  // FORM
  // =========================================================

  registerForm!: FormGroup;


  // =========================================================
  // FORM STATE
  // =========================================================

  submitted = false;

  isSubmitting = false;

  formError = '';

  formSuccess = '';


  // =========================================================
  // CATEGORY / COURSE DATA
  // =========================================================

  courseGroups = [

    {
      category: 'Software & IT Programs',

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

    {
      category: 'Tally & Accounting Programs',

      courses: [
        'Tally Essentials Comprehensive',
        'Tally Professional',
        'GST using TallyPrime',
        'GST Simulation',
        'Office Automation',
        'Payroll & Income Tax',
        'Master Accountant Using Tally',
        'Inventory Management',
        'TDL Essential',
      ],
    },

  ];


  // =========================================================
  // AVAILABLE COURSES
  // =========================================================

  availableCourses: string[] = [];


  // =========================================================
  // CONSTRUCTOR
  // =========================================================

  constructor(
    private fb: FormBuilder,
    private api: ApiService,
  ) { }


  // =========================================================
  // INITIALIZE COMPONENT
  // =========================================================

  ngOnInit(): void {

    this.initializeForm();

    this.setRegistrationPageSEO();

  }


  // =========================================================
  // INITIALIZE FORM
  // =========================================================

  private initializeForm(): void {

    this.registerForm = this.fb.group({

      // NAME
      name: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(50),
          Validators.pattern(
            '^[a-zA-Z][a-zA-Z .-]*$',
          ),
        ],
      ],

      // PHONE
      phone: [
        '',
        [
          Validators.required,
          Validators.pattern(
            '^[6-9][0-9]{9}$',
          ),
        ],
      ],

      // EMAIL
      email: [
        '',
        [
          Validators.required,
          Validators.email,
          Validators.maxLength(100),
        ],
      ],

      // CATEGORY
      category: [
        '',
        [
          Validators.required,
        ],
      ],

      // COURSE
      course: [
        '',
        [
          Validators.required,
        ],
      ],

      // COLLEGE
      college: [
        '',
        [
          Validators.required,
          Validators.minLength(2),
          Validators.maxLength(100),
        ],
      ],

      // QUALIFICATION
      qualification: [
        '',
        [
          Validators.maxLength(100),
        ],
      ],

      // STATE
      state: [
        '',
        [
          Validators.required,
          Validators.minLength(2),
          Validators.maxLength(50),
        ],
      ],

      // DISTRICT
      district: [
        '',
        [
          Validators.required,
          Validators.minLength(2),
          Validators.maxLength(50),
        ],
      ],

      // MESSAGE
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
  // SEO: PAGE TITLE AND META DESCRIPTION
  // =========================================================

  private setRegistrationPageSEO(): void {

    const title =
      'Course Registration for IT, Software & Tally Training | RLT Edzaro';

    const description =
      'Register at RLT Edzaro for Software and IT, Full Stack Development, AI & Machine Learning, Generative AI, Digital Marketing, IoT, Tally and Accounting training programmes. Submit your details to enquire about courses.';

    const currentLocation =
      this.documentRef.defaultView?.location;

    if (!currentLocation) {
      return;
    }

    const canonicalUrl =
      `${currentLocation.origin}${currentLocation.pathname}`;

    // Page title
    this.titleService.setTitle(title);

    // Meta description
    this.metaService.updateTag({
      name: 'description',
      content: description,
    });

    // Search engine indexing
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

    // Structured data for SEO, AEO and GEO
    this.addRegistrationStructuredData(
      canonicalUrl,
      description,
    );

  }


  // =========================================================
  // SEO: CANONICAL URL
  // =========================================================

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


  // =========================================================
  // SEO / AEO / GEO: STRUCTURED DATA
  // =========================================================

  private addRegistrationStructuredData(
    canonicalUrl: string,
    description: string,
  ): void {

    const organizationId =
      'https://rltedzaro.com/#organization';


    // -------------------------------------------------------
    // DYNAMIC COURSE DATA FROM EXISTING COURSE GROUPS
    // -------------------------------------------------------

    const allCourses = this.courseGroups.flatMap(
      (group) =>

        group.courses.map((course) => ({
          name: course,
          category: group.category,
        })),

    );


    // -------------------------------------------------------
    // STRUCTURED DATA GRAPH
    // -------------------------------------------------------

    const structuredData = {

      '@context': 'https://schema.org',

      '@graph': [

        // ===================================================
        // 1. EDUCATIONAL ORGANIZATION
        // ===================================================

        {
          '@type': 'EducationalOrganization',

          '@id': organizationId,

          name: 'RLT Edzaro',

          url: 'https://rltedzaro.com/',

          description:
            'RLT Edzaro offers Software and IT training, Full Stack Development, Artificial Intelligence, Generative AI, Digital Marketing, Internet of Things, Tally and Accounting programmes.',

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

            {
              '@type': 'AdministrativeArea',
              name: 'Tamil Nadu',
            },

            {
              '@type': 'Country',
              name: 'India',
            },

          ],

          contactPoint: [

            {
              '@type': 'ContactPoint',

              contactType: 'Course Registration Enquiries',

              telephone: '+919600681581',

              email: 'contact@rltedzaro.com',

              availableLanguage: [
                'English',
                'Tamil',
              ],
            },

            {
              '@type': 'ContactPoint',

              contactType: 'General Enquiries',

              telephone: '+918925500513',

              email: 'contact@rltedzaro.com',

              availableLanguage: [
                'English',
                'Tamil',
              ],
            },

          ],

          // GEO: BRANCH LOCATIONS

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

                streetAddress:
                  'No.1 School Road, Athur',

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

          // COURSE CATALOGUE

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


        // ===================================================
        // 2. REGISTRATION WEBPAGE
        // ===================================================

        {
          '@type': 'WebPage',

          '@id': `${canonicalUrl}#webpage`,

          url: canonicalUrl,

          name:
            'Register for Software, IT and Tally Courses | RLT Edzaro',

          description,

          inLanguage: 'en-IN',

          isPartOf: {
            '@type': 'WebSite',
            '@id': 'https://rltedzaro.com/#website',
            name: 'RLT Edzaro',
            url: 'https://rltedzaro.com/',
          },

          about: {
            '@id': organizationId,
          },

          mainEntity: {
            '@id': `${canonicalUrl}#course-list`,
          },

        },


        // ===================================================
        // 3. COURSE LIST
        // ===================================================

        {
          '@type': 'ItemList',

          '@id': `${canonicalUrl}#course-list`,

          name: 'RLT Edzaro Software, IT and Tally Training Courses',

          description:
            'Explore Software and IT programmes and Tally and Accounting programmes available through RLT Edzaro.',

          numberOfItems: allCourses.length,

          itemListElement: allCourses.map(
            (course, index) => ({

              '@type': 'ListItem',

              position: index + 1,

              item: {

                '@type': 'Course',

                name: course.name,

                description:
                  `${course.name} is offered under the ${course.category} category at RLT Edzaro.`,

                provider: {
                  '@id': organizationId,
                },

              },

            }),
          ),

        },


        // ===================================================
        // 4. BREADCRUMB STRUCTURED DATA
        // ===================================================

        {
          '@type': 'BreadcrumbList',

          '@id': `${canonicalUrl}#breadcrumb`,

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

              name: 'Register',

              item: canonicalUrl,
            },

          ],

        },

      ],

    };


    // -------------------------------------------------------
    // REMOVE OLD SCHEMA TO PREVENT DUPLICATES
    // -------------------------------------------------------

    this.documentRef
      .getElementById('rlt-edzaro-registration-structured-data')
      ?.remove();


    // -------------------------------------------------------
    // ADD JSON-LD TO DOCUMENT HEAD
    // -------------------------------------------------------

    const script =
      this.documentRef.createElement('script');

    script.id =
      'rlt-edzaro-registration-structured-data';

    script.type = 'application/ld+json';

    script.textContent =
      JSON.stringify(structuredData);

    this.documentRef.head.appendChild(script);

    this.schemaScript = script;

  }


  // =========================================================
  // FORM CONTROLS
  // =========================================================

  get f(): {
    [key: string]: AbstractControl
  } {

    return this.registerForm.controls;

  }


  // =========================================================
  // FIELD ERROR
  // =========================================================

  showError(field: string): boolean {

    const control = this.f[field];

    if (!control) {
      return false;
    }

    return (
      (control.touched || this.submitted) &&
      control.invalid
    );

  }


  // =========================================================
  // FIELD VALID
  // =========================================================

  isValid(field: string): boolean {

    const control = this.f[field];

    if (!control) {
      return false;
    }

    return (
      (control.touched || this.submitted) &&
      control.valid
    );

  }


  // =========================================================
  // CATEGORY CHANGE
  // =========================================================

  onCategoryChange(): void {

    const selectedCategory =
      this.registerForm.get('category')?.value;


    // Find selected category
    const selectedGroup =
      this.courseGroups.find(
        (group) => group.category === selectedCategory,
      );


    // Load corresponding courses
    this.availableCourses =
      selectedGroup?.courses ?? [];


    // Reset course whenever category changes
    this.registerForm
      .get('course')
      ?.reset('');


    // Mark course as untouched
    this.registerForm
      .get('course')
      ?.markAsUntouched();

  }


  // =========================================================
  // PHONE INPUT
  // =========================================================

  allowOnlyNumbers(event: Event): void {

    const input =
      event.target as HTMLInputElement;

    if (!input) {
      return;
    }

    const cleanedValue =
      input.value.replace(/[^0-9]/g, '');

    input.value = cleanedValue;

    this.f['phone'].setValue(
      cleanedValue,
      {
        emitEvent: false,
      },
    );

  }


  // =========================================================
  // FORM SUBMISSION
  // =========================================================

  onSubmit(): void {

    this.formError = '';

    this.formSuccess = '';

    this.submitted = true;


    // VALIDATION

    if (this.registerForm.invalid) {

      this.registerForm.markAllAsTouched();

      this.formError =
        'Please correct the highlighted fields before submitting.';

      return;

    }


    // PREVENT DUPLICATE SUBMISSION

    if (this.isSubmitting) {
      return;
    }


    // START LOADING

    this.isSubmitting = true;


    // FORM DATA

    const formData = {

      name:
        this.registerForm
          .get('name')
          ?.value
          ?.trim(),

      phone:
        this.registerForm
          .get('phone')
          ?.value
          ?.trim(),

      email:
        this.registerForm
          .get('email')
          ?.value
          ?.trim(),

      course:
        this.registerForm
          .get('course')
          ?.value,

      college:
        this.registerForm
          .get('college')
          ?.value
          ?.trim(),

      qualification:
        this.registerForm
          .get('qualification')
          ?.value
          ?.trim(),

      state:
        this.registerForm
          .get('state')
          ?.value
          ?.trim(),

      district:
        this.registerForm
          .get('district')
          ?.value
          ?.trim(),

      message:
        this.registerForm
          .get('message')
          ?.value
          ?.trim(),

    };


    // API REQUEST

    this.api.register(formData).subscribe({

      // SUCCESS

      next: (response) => {

        console.log(
          'Registration successful:',
          response,
        );

        this.isSubmitting = false;

        this.formSuccess =
          'Registration submitted successfully! Our team will contact you soon.';

        // Reset form
        this.registerForm.reset();

        // Reset course list
        this.availableCourses = [];

        this.submitted = false;

        // Hide success message
        setTimeout(() => {

          this.formSuccess = '';

        }, 4000);

      },


      // ERROR

      error: (error) => {

        console.error(
          'Registration error:',
          error,
        );

        this.isSubmitting = false;

        this.formError =
          'Unable to submit your registration right now. Please try again.';

      },

    });

  }


  // =========================================================
  // CLEANUP SEO STRUCTURED DATA AND CANONICAL LINK
  // =========================================================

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