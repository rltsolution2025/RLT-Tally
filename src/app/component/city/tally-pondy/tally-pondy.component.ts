import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule, DOCUMENT } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Meta, Title } from '@angular/platform-browser';
import { ApiService } from '../../../services/api.service';

@Component({
  selector: 'app-tally-pondy',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './tally-pondy.component.html',
  styleUrl: './tally-pondy.component.css'
})
export class TallyPondyComponent implements OnInit {
  readonly currentYear = new Date().getFullYear();
  isSubmitting = false;
  submitSuccess = false;
  submitError = false;
  certificateImageFailed = false;

  readonly courseOptions = [
    'TallyPrime with GST',
    'Tally Essential',
    'Tally Professional',
    'Accounting and TallyPrime',
    'I need course guidance'
  ];

  contactForm = new FormGroup({
    name: new FormControl('', [
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(80)
    ]),
    phone: new FormControl('', [
      Validators.required,
      Validators.pattern(/^[6-9][0-9]{9}$/)
    ]),
    email: new FormControl('', [Validators.email]),
    course: new FormControl('TallyPrime with GST', [Validators.required]),
    message: new FormControl('', [Validators.maxLength(600)])
  });

  private readonly pageTitle = 'Tally Training in Pondicherry | TallyPrime Course | RLT Edzaro';
  private readonly pageDescription =
    'Explore TallyPrime and practical accounting training with RLT Edzaro. Learn about GST entries, ledgers, inventory and financial reports. Enquire about Tally courses in Pondicherry.';
  private readonly canonicalUrl = 'https://www.rltedzaro.com/tally-training-in-pondicherry';

  constructor(
    private readonly apiService: ApiService,
    private readonly title: Title,
    private readonly meta: Meta,
    @Inject(DOCUMENT) private readonly document: Document
  ) { }

  ngOnInit(): void {
    this.applyPageMetadata();
    this.addStructuredData();
  }

  scrollToSection(sectionId: string, event?: Event): void {
    event?.preventDefault();

    const target = this.document.getElementById(sectionId);
    if (!target) return;

    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    target.setAttribute('tabindex', '-1');

    // Move keyboard focus after scrolling so anchor navigation remains accessible.
    target.focus({ preventScroll: true });
  }

  showError(controlName: string): boolean {
    const control = this.contactForm.get(controlName);
    return !!control && control.invalid && (control.dirty || control.touched);
  }

  onCertificateImageError(): void {
    this.certificateImageFailed = true;
  }

  onSubmit(): void {
    this.submitSuccess = false;
    this.submitError = false;

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    const formValue = this.contactForm.getRawValue();
    const payload = {
      name: formValue.name ?? '',
      phone: formValue.phone ?? '',
      email: formValue.email ?? '',
      course: formValue.course ?? '',
      message: formValue.message ?? '',
      enquiryLocation: 'Puducherry',
      pageName: 'Tally Training in Pondicherry'
    };

    this.isSubmitting = true;

    this.apiService.contact(payload).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.submitSuccess = true;
        this.contactForm.reset({
          name: '',
          phone: '',
          email: '',
          course: 'TallyPrime with GST',
          message: ''
        });
      },
      error: () => {
        this.isSubmitting = false;
        this.submitError = true;
      }
    });
  }

  private applyPageMetadata(): void {
    this.title.setTitle(this.pageTitle);

    this.meta.updateTag({ name: 'description', content: this.pageDescription });
    this.meta.updateTag({
      name: 'keywords',
      content: 'Tally training in Pondicherry, Tally course Pondicherry, TallyPrime training, Tally with GST, accounting software course, RLT Edzaro'
    });
    this.meta.updateTag({ name: 'robots', content: 'index, follow, max-image-preview:large' });
    this.meta.updateTag({ name: 'author', content: 'RLT Edzaro' });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:title', content: this.pageTitle });
    this.meta.updateTag({ property: 'og:description', content: this.pageDescription });
    this.meta.updateTag({ property: 'og:url', content: this.canonicalUrl });
    this.meta.updateTag({ property: 'og:site_name', content: 'RLT Edzaro' });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: this.pageTitle });
    this.meta.updateTag({ name: 'twitter:description', content: this.pageDescription });

    let canonical = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.rel = 'canonical';
      this.document.head.appendChild(canonical);
    }
    canonical.href = this.canonicalUrl;
  }

  private addStructuredData(): void {
    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'EducationalOrganization',
          '@id': 'https://www.rltedzaro.com/#organization',
          name: 'RLT Edzaro',
          url: 'https://www.rltedzaro.com/',
          description: 'RLT Edzaro provides IT, accounting and software training programmes, including learning options focused on TallyPrime and practical accounting workflows.',
          areaServed: {
            '@type': 'AdministrativeArea',
            name: 'Puducherry, India'
          },
          knowsAbout: [
            'TallyPrime',
            'Accounting fundamentals',
            'GST-related accounting entries',
            'Ledger management',
            'Inventory management',
            'Financial reports'
          ]
        },
        {
          '@type': 'WebPage',
          '@id': `${this.canonicalUrl}#webpage`,
          url: this.canonicalUrl,
          name: this.pageTitle,
          description: this.pageDescription,
          inLanguage: 'en-IN',
          about: {
            '@type': 'Thing',
            name: 'TallyPrime and practical accounting training'
          },
          publisher: { '@id': 'https://www.rltedzaro.com/#organization' }
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What can I learn in a TallyPrime course?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Depending on the selected programme, learning topics may include company setup, ledgers, voucher entries, GST-related transactions, inventory records and financial reports.'
              }
            },
            {
              '@type': 'Question',
              name: 'Do I need accounting experience before learning TallyPrime?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Prior accounting experience is not essential for every learning path. Beginners can ask for guidance on a suitable starting level and build their understanding step by step.'
              }
            },
            {
              '@type': 'Question',
              name: 'Is a certificate available after the course?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Certificate availability, issuing organisation and eligibility depend on the selected programme and its assessment requirements. Confirm the applicable details before enrolment.'
              }
            },
            {
              '@type': 'Question',
              name: 'How can I enquire about Tally training in Pondicherry?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Submit the enquiry form on this page with your name, phone number and preferred course. The RLT Edzaro team can guide you on the available learning options.'
              }
            }
          ]
        }
      ]
    };

    let script = this.document.getElementById('pondy-page-jsonld') as HTMLScriptElement | null;
    if (!script) {
      script = this.document.createElement('script');
      script.id = 'pondy-page-jsonld';
      script.type = 'application/ld+json';
      this.document.head.appendChild(script);
    }
    script.text = JSON.stringify(schema);
  }
}
