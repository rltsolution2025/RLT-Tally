import {
  Component,
  OnInit,
  AfterViewInit,
  OnDestroy,
  ElementRef,
  ViewChild
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Meta, Title } from '@angular/platform-browser';

import { ApiService } from '../../services/api.service';

import * as THREE from 'three';

@Component({
  selector: 'app-tally-kodambakkam',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    ReactiveFormsModule
  ],
  templateUrl: './tally-kodambakkam.component.html',
  styleUrl: './tally-kodambakkam.component.css'
})
export class TallyKodambakkamComponent
  implements OnInit, AfterViewInit, OnDestroy {

  // =========================================================
  // PARTICLE CANVAS
  // =========================================================

  @ViewChild('particleCanvas')
  particleCanvas!: ElementRef<HTMLCanvasElement>;

  // =========================================================
  // FORM
  // =========================================================

  enquiryForm!: FormGroup;

  submitting = false;

  formError = '';

  formSuccess = '';

  // =========================================================
  // ANIMATION VARIABLES
  // =========================================================

  private renderer?: THREE.WebGLRenderer;

  private scene?: THREE.Scene;

  private camera?: THREE.PerspectiveCamera;

  private particles?: THREE.Points;

  private animationFrame = 0;

  private resizeListener?: () => void;

  // =========================================================
  // STATS
  // =========================================================

  stats = [
    {
      value: 100,
      suffix: '%',
      label: 'Practical Sessions'
    },
    {
      value: 3,
      suffix: '+',
      label: 'Learning Modules'
    },
    {
      value: 1,
      suffix: '',
      label: 'Career Focus'
    }
  ];

  // =========================================================
  // ROADMAP
  // =========================================================

  roadmap = [
    {
      number: '01',
      title: 'Accounting Fundamentals',
      text: 'Learn accounting principles, journals, ledgers and business transactions.'
    },
    {
      number: '02',
      title: 'TallyPrime Practical Sessions',
      text: 'Understand company creation, vouchers and inventory systems.'
    },
    {
      number: '03',
      title: 'GST & Business Workflows',
      text: 'Gain exposure to taxation, GST concepts and reporting systems.'
    },
    {
      number: '04',
      title: 'Professional Development',
      text: 'Improve communication, practical thinking and career readiness.'
    }
  ];

  // =========================================================
  // TOOLS
  // =========================================================

  tools = [
    {
      icon: 'fa-solid fa-calculator',
      title: 'TallyPrime',
      text: 'Manage business accounting and financial activities.'
    },
    {
      icon: 'fa-solid fa-file-invoice',
      title: 'GST Workflow',
      text: 'Learn GST systems and taxation processes.'
    },
    {
      icon: 'fa-solid fa-chart-pie',
      title: 'Financial Reports',
      text: 'Generate and understand reporting systems.'
    },
    {
      icon: 'fa-solid fa-wallet',
      title: 'Payroll System',
      text: 'Handle employee payment workflows.'
    }
  ];

  // =========================================================
  // CAREER ROLES
  // =========================================================

  careerRoles = [
    'Junior Accountant',
    'Accounts Executive',
    'GST Assistant',
    'Finance Associate',
    'Accounts Assistant',
    'Payroll Executive',
    'Billing Executive',
    'Inventory Accountant'
  ];

  // =========================================================
  // FAQ
  // =========================================================

  faqs = [
    {
      question: 'Which is the best Tally training institute in Kodambakkam?',
      answer: 'Students generally look for practical training, real business examples, accounting fundamentals and GST workflow exposure when choosing an accounting training institute.'
    },
    {
      question: 'Can beginners learn TallyPrime?',
      answer: 'Yes. Learning usually starts from accounting basics before moving into practical implementation and business workflows.'
    },
    {
      question: 'Does Tally training help with jobs?',
      answer: 'Practical accounting knowledge, TallyPrime skills and GST understanding can support career development in accounting and finance-related roles.'
    },
    {
      question: 'Does the course include GST?',
      answer: 'The learning program covers GST concepts and accounting workflows using practical learning activities.'
    },
    {
      question: 'Are practical sessions included?',
      answer: 'Students learn through practical exercises, accounting activities and business-oriented scenarios.'
    }
  ];

  // =========================================================
  // CONSTRUCTOR
  // =========================================================

  constructor(
    private readonly fb: FormBuilder,
    private readonly api: ApiService,
    private readonly meta: Meta,
    private readonly title: Title
  ) {

    this.enquiryForm = this.fb.group({

      name: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(50),
          Validators.pattern(/^[a-zA-Z][a-zA-Z .-]*$/)
        ]
      ],

      mobile: [
        '',
        [
          Validators.required,
          Validators.pattern(/^[0-9]{10}$/)
        ]
      ],

      email: [
        '',
        [
          Validators.required,
          Validators.email,
          Validators.maxLength(100)
        ]
      ],

      course: [
        '',
        [
          Validators.required
        ]
      ],

      mode: [
        '',
        [
          Validators.required
        ]
      ],

      message: [
        '',
        [
          Validators.maxLength(500)
        ]
      ]

    });

  }

  // =========================================================
  // PAGE SEO
  // =========================================================

  ngOnInit(): void {

    this.setSEO();

  }

  private setSEO(): void {

    this.title.setTitle(
      'Tally Course in Kodambakkam, Chennai | Authorized Tally Training | Tally Class | Placement Assistance'
    );

    this.meta.updateTag({
      name: 'description',
      content:
        'Looking for a Tally training institute in Kodambakkam, Chennai? Learn TallyPrime, GST, accounting, inventory management, payroll and financial reporting through practical training.'
    });

    this.meta.updateTag({
      name: 'keywords',
      content:
        'Tally Training Institute Kodambakkam, Tally Course Kodambakkam, TallyPrime Training Kodambakkam, GST Training Kodambakkam, Accounting Training Kodambakkam, Tally Classes Chennai'
    });

    this.meta.updateTag({
      name: 'robots',
      content: 'index, follow'
    });

    this.meta.updateTag({
      name: 'author',
      content: 'RLT Edzaro'
    });

    this.meta.updateTag({
      name: 'geo.region',
      content: 'IN-TN'
    });

    this.meta.updateTag({
      name: 'geo.placename',
      content: 'Kodambakkam, Chennai'
    });

    this.meta.updateTag({
      name: 'geo.position',
      content: '13.0524;80.2257'
    });

    this.meta.updateTag({
      name: 'ICBM',
      content: '13.0524,80.2257'
    });

    // =========================================================
    // OPEN GRAPH
    // =========================================================

    this.meta.updateTag({
      property: 'og:title',
      content:
        'Tally Course in Kodambakkam, Chennai | Tally Training'
    });

    this.meta.updateTag({
      property: 'og:description',
      content:
        'Learn practical accounting, TallyPrime and GST through hands-on training in Kodambakkam, Chennai.'
    });

    this.meta.updateTag({
      property: 'og:type',
      content: 'website'
    });

    this.meta.updateTag({
      property: 'og:locale',
      content: 'en_IN'
    });

    this.meta.updateTag({
      property: 'og:site_name',
      content: 'RLT Edzaro'
    });

    this.meta.updateTag({
      property: 'og:image',
      content:
        'https://www.rltedzaro.com/SEO-IMAGES/Accounts-Image/Lab-3.jpeg'
    });

    // =========================================================
    // TWITTER
    // =========================================================

    this.meta.updateTag({
      name: 'twitter:card',
      content: 'summary_large_image'
    });

    this.meta.updateTag({
      name: 'twitter:title',
      content:
        'Tally Training Institute in Kodambakkam'
    });

    this.meta.updateTag({
      name: 'twitter:description',
      content:
        'Learn practical accounting skills, TallyPrime and GST.'
    });

    this.meta.updateTag({
      name: 'twitter:image',
      content:
        'https://www.rltedzaro.com/SEO-IMAGES/Accounts-Image/Lab-3.jpeg'
    });

    this.addStructuredData();

  }

  // =========================================================
  // STRUCTURED DATA
  // =========================================================

  private addStructuredData(): void {

    const schema = {

      '@context': 'https://schema.org',

      '@graph': [

        {

          '@type': 'EducationalOrganization',

          name: 'RLT Edzaro',

          description:
            'Practical TallyPrime, GST and accounting learning institute in Kodambakkam.',

          url: 'https://www.rltedzaro.com',

          logo:
            'https://www.rltedzaro.com/Logo/RLT-Logo-Final.png',

          address: {

            '@type': 'PostalAddress',

            addressLocality: 'Kodambakkam',

            addressRegion: 'Tamil Nadu',

            addressCountry: 'IN'

          },

          areaServed: [
            'Kodambakkam',
            'Chennai',
            'Vadapalani',
            'Ashok Nagar',
            'West Mambalam'
          ]

        },

        {

          '@type': 'Course',

          name: 'TallyPrime Training Course',

          description:
            'Practical TallyPrime training with GST, payroll, inventory management and accounting workflows.',

          provider: {

            '@type': 'EducationalOrganization',

            name: 'RLT Edzaro',

            url: 'https://www.rltedzaro.com'

          }

        },

        {

          '@type': 'LocalBusiness',

          name: 'RLT Edzaro',

          image:
            'https://www.rltedzaro.com/SEO-IMAGES/Accounts-Image/Lab-3.jpeg',

          url: 'https://www.rltedzaro.com',

          address: {

            '@type': 'PostalAddress',

            addressLocality: 'Kodambakkam',

            addressRegion: 'Tamil Nadu',

            addressCountry: 'IN'

          },

          geo: {

            '@type': 'GeoCoordinates',

            latitude: 13.0524,

            longitude: 80.2257

          }

        },

        {

          '@type': 'FAQPage',

          mainEntity: this.faqs.map(faq => ({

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

    // Remove old schema from this component if present.

    const existingSchema =
      document.getElementById('tk-page-schema');

    existingSchema?.remove();

    const script = document.createElement('script');

    script.id = 'tk-page-schema';

    script.type = 'application/ld+json';

    script.text = JSON.stringify(schema);

    document.head.appendChild(script);

  }

  // =========================================================
  // AFTER VIEW INIT
  // =========================================================

  ngAfterViewInit(): void {

    this.initializeThree();

  }

  // =========================================================
  // FORM GETTERS
  // =========================================================

  get formControls() {

    return this.enquiryForm.controls;

  }

  // =========================================================
  // FORM SUBMISSION
  // =========================================================

  submitEnquiry(): void {

    if (this.submitting) {
      return;
    }

    this.formError = '';

    this.formSuccess = '';

    if (this.enquiryForm.invalid) {

      this.enquiryForm.markAllAsTouched();

      this.formError =
        'Please complete all required fields correctly.';

      return;

    }

    const values = this.enquiryForm.getRawValue();

    const formData = {

      name: values.name.trim(),

      email: values.email.trim(),

      mobile: values.mobile.trim(),

      category: 'Tally & Accounting Programs',

      course: values.course,

      message:
        `Preferred Learning Mode: ${values.mode}. ` +
        (values.message?.trim() || 'Course enquiry from Kodambakkam landing page.')

    };

    this.submitting = true;

    this.api.contact(formData).subscribe({

      next: () => {

        this.submitting = false;

        this.formSuccess =
          'Your enquiry has been submitted successfully. Our team will contact you soon.';

        this.formError = '';

        this.enquiryForm.reset();

      },

      error: (error) => {

        console.error('Enquiry submission error:', error);

        this.submitting = false;

        this.formError =
          'Unable to submit your enquiry right now. Please try again.';

      }

    });

  }

  // =========================================================
  // SCROLL TO FORM
  // =========================================================

  scrollToForm(): void {

    const element =
      document.getElementById('tk-enquiry');

    if (!element) {
      return;
    }

    element.scrollIntoView({

      behavior: 'smooth',

      block: 'center'

    });

  }

  // =========================================================
  // THREE.JS PARTICLES
  // =========================================================

  private initializeThree(): void {

    const canvas =
      this.particleCanvas?.nativeElement;

    if (!canvas) {
      return;
    }

    this.scene = new THREE.Scene();

    this.camera = new THREE.PerspectiveCamera(

      75,

      window.innerWidth / window.innerHeight,

      0.1,

      1000

    );

    this.camera.position.z = 100;

    try {

      this.renderer = new THREE.WebGLRenderer({

        canvas: canvas,

        alpha: true,

        antialias: true

      });

    } catch (error) {

      console.warn(
        'Three.js initialization failed:',
        error
      );

      return;

    }

    this.renderer.setPixelRatio(

      Math.min(window.devicePixelRatio, 2)

    );

    this.renderer.setSize(

      window.innerWidth,

      window.innerHeight

    );

    const particleCount = 300;

    const positions =
      new Float32Array(particleCount * 3);

    for (
      let i = 0;
      i < particleCount * 3;
      i += 3
    ) {

      positions[i] =
        (Math.random() - 0.5) * 250;

      positions[i + 1] =
        (Math.random() - 0.5) * 180;

      positions[i + 2] =
        (Math.random() - 0.5) * 150;

    }

    const geometry =
      new THREE.BufferGeometry();

    geometry.setAttribute(

      'position',

      new THREE.BufferAttribute(
        positions,
        3
      )

    );

    const material =
      new THREE.PointsMaterial({

        color: 0x8b5cf6,

        size: 1.6,

        transparent: true,

        opacity: 0.7

      });

    this.particles =
      new THREE.Points(
        geometry,
        material
      );

    this.scene.add(this.particles);

    this.animateThree();

    this.resizeListener = () => {

      if (!this.camera || !this.renderer) {
        return;
      }

      this.camera.aspect =
        window.innerWidth / window.innerHeight;

      this.camera.updateProjectionMatrix();

      this.renderer.setSize(

        window.innerWidth,

        window.innerHeight

      );

    };

    window.addEventListener(
      'resize',
      this.resizeListener
    );

  }

  // =========================================================
  // PARTICLE ANIMATION
  // =========================================================

  private animateThree(): void {

    if (
      !this.scene ||
      !this.camera ||
      !this.renderer
    ) {
      return;
    }

    this.animationFrame =
      requestAnimationFrame(
        () => this.animateThree()
      );

    if (this.particles) {

      this.particles.rotation.y += 0.0008;

      this.particles.rotation.x += 0.0003;

    }

    this.renderer.render(

      this.scene,

      this.camera

    );

  }

  // =========================================================
  // CLEANUP
  // =========================================================

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animationFrame);
    if (this.resizeListener) {
      window.removeEventListener('resize', this.resizeListener);
    }
    if (this.particles) {
      this.particles.geometry.dispose();
      const material = this.particles.material;
      if (Array.isArray(material)) material.forEach(m => m.dispose());
      else material.dispose();
    }
    this.renderer?.dispose();
    document.getElementById('tk-page-schema')?.remove();
  }

}