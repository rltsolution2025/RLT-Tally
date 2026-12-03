import { CommonModule, DOCUMENT } from '@angular/common';
import {
  Component,
  OnInit,
  OnDestroy,
  inject,
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-career',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './career.html',
  styleUrl: './career.css',
})
export class Career implements OnInit, OnDestroy {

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
  // CAREER FORM
  // =========================================================

  careerForm: FormGroup;
  submitted = false;

  constructor(
    private fb: FormBuilder,
    private api: ApiService,
  ) {
    this.careerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      mobile: [
        '',
        [
          Validators.required,
          Validators.pattern('^[0-9]{10}$'),
        ],
      ],
      message: ['', Validators.required],
    });
  }

  // =========================================================
  // FORM CONTROLS
  // =========================================================

  get f() {
    return this.careerForm.controls;
  }

  // =========================================================
  // INITIALIZE SEO
  // =========================================================

  ngOnInit(): void {
    this.setCareerPageSEO();
  }

  // =========================================================
  // SEO META TAGS
  // =========================================================

  private setCareerPageSEO(): void {
    const title =
      'Tally Training & Accounting Courses in Chennai | RLT Edzaro';

    const description =
      'Explore Tally Essential, Tally Professional, TallyPrime, GST Simulation and Master Accountant courses at RLT Edzaro. Learn practical accounting, GST, payroll and taxation skills with career guidance.';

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
    this.addCareerStructuredData(canonicalUrl, description);
  }

  // =========================================================
  // CANONICAL URL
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
  // STRUCTURED DATA: ORGANIZATION, COURSES, FAQ AND WEBPAGE
  // =========================================================

  private addCareerStructuredData(
    canonicalUrl: string,
    description: string,
  ): void {

    const organizationId =
      'https://rltedzaro.com/#organization';

    const courseData = [
      {
        name: 'Tally Essential',
        description:
          'Foundation programme covering Levels 1, 2 and 3, including accounting basics, voucher entries, ledger creation, inventory and financial reports using Tally.',
      },
      {
        name: 'Tally Professional',
        description:
          'Advanced accounting training covering Levels 4 and 5, including corporate accounting, GST compliance and financial analysis.',
      },
      {
        name: 'Tally Prime',
        description:
          'Learn TallyPrime software for business accounting, inventory management and GST reporting.',
      },
      {
        name: 'GST Simulation',
        description:
          'Practical GST training with real-time scenarios, return filing and tax compliance for businesses.',
      },
      {
        name: 'Master Accountant',
        description:
          'Professional accounting programme covering Tally, GST, taxation, payroll and financial reporting.',
      },
    ];

    // =======================================================
    // FAQ CONTENT FOR AEO
    // Keep these questions and answers aligned with career.html
    // =======================================================

    const faqData = [
      {
        question: 'What is the duration of the Tally course?',
        answer:
          'The duration depends on the course level. Most programs range from 2 to 6 months depending on the modules and practical training.',
      },
      {
        question: 'Do you provide placement support?',
        answer:
          'Yes. RLT Edzaro provides placement assistance including resume preparation, interview training and job referrals through its hiring network.',
      },
      {
        question: 'Can beginners join this course?',
        answer:
          'Yes. The courses start with basic accounting concepts and gradually move to advanced topics like GST, payroll and taxation.',
      },
      {
        question:
          'Will I receive a certificate after completing the course?',
        answer:
          'Students receive a Tally Education certification after passing the examination, validating their accounting and Tally skills.',
      },
      {
        question: 'Is practical training included in the program?',
        answer:
          'Yes. The programs include hands-on training, case studies and real accounting scenarios to support practical learning.',
      },
      {
        question: 'Do you offer flexible class timings?',
        answer:
          'Yes. RLT Edzaro offers weekday and weekend batches so students and working professionals can learn comfortably.',
      },
    ];

    const structuredData = {
      '@context': 'https://schema.org',
      '@graph': [

        // -------------------------------------------------
        // EDUCATIONAL ORGANIZATION
        // -------------------------------------------------

        {
          '@type': 'EducationalOrganization',
          '@id': organizationId,
          name: 'RLT Edzaro',
          url: 'https://rltedzaro.com/',
          description:
            'RLT Edzaro is a software and accounting training institute offering Tally, GST, accounting, taxation and professional skill development programmes. RLT Edzaro is an authorised training partner of Tally Education.',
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

          contactPoint: [
            {
              '@type': 'ContactPoint',
              contactType: 'Course Enquiries',
              telephone: '+919600681581',
              email: 'contact@rltedzaro.com',
            },
            {
              '@type': 'ContactPoint',
              contactType: 'General Enquiries',
              telephone: '+918925500513',
              email: 'contact@rltedzaro.com',
            },
            {
              '@type': 'ContactPoint',
              contactType: 'Branch Enquiries',
              telephone: '+917299515354',
              email: 'contact@rltedzaro.com',
            },
          ],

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

          // Training programmes
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Tally and Accounting Training Programmes',
            itemListElement: courseData.map((course) => ({
              '@type': 'Course',
              name: course.name,
              description: course.description,
              provider: {
                '@id': organizationId,
              },
            })),
          },
        },

        // -------------------------------------------------
        // CAREER WEBPAGE
        // -------------------------------------------------

        {
          '@type': 'WebPage',
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name:
            'Tally Training and Accounting Courses | RLT Edzaro',
          description,
          inLanguage: 'en-IN',
          about: {
            '@id': organizationId,
          },
          mainEntity: {
            '@id': `${canonicalUrl}#courses`,
          },
        },

        // -------------------------------------------------
        // COURSE LIST
        // -------------------------------------------------

        {
          '@type': 'ItemList',
          '@id': `${canonicalUrl}#courses`,
          name: 'Popular Accounting Courses at RLT Edzaro',
          itemListElement: courseData.map((course, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
              '@type': 'Course',
              name: course.name,
              description: course.description,
              provider: {
                '@id': organizationId,
              },
            },
          })),
        },

        // -------------------------------------------------
        // FAQ PAGE FOR ANSWER ENGINE OPTIMIZATION
        // -------------------------------------------------

        {
          '@type': 'FAQPage',
          '@id': `${canonicalUrl}#faq`,
          url: canonicalUrl,
          name: 'Frequently Asked Questions About Tally Courses',
          mainEntity: faqData.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    };

    // Remove earlier schema to avoid duplicate structured data
    this.documentRef
      .getElementById('rlt-edzaro-career-structured-data')
      ?.remove();

    const script = this.documentRef.createElement('script');

    script.id = 'rlt-edzaro-career-structured-data';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(structuredData);

    this.documentRef.head.appendChild(script);

    this.schemaScript = script;
  }

  // =========================================================
  // FORM SUBMISSION
  // =========================================================

  onSubmit(): void {
    this.submitted = true;

    if (this.careerForm.invalid) {
      this.careerForm.markAllAsTouched();
      return;
    }

    this.api.career(this.careerForm.value).subscribe({
      next: () => {
        alert('✅ Application Submitted');
        this.careerForm.reset();
        this.submitted = false;
      },
      error: (err) => {
        console.error('Career application submission error:', err);
        alert('❌ Submission Failed. Please try again properly.');
      },
    });
  }

  // =========================================================
  // CLEANUP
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