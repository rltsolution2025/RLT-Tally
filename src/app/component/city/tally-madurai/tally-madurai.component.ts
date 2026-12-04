
import {
  Component,
  OnInit,
  AfterViewInit,
  OnDestroy,
  ElementRef,
  ViewChild,
  Inject,
  PLATFORM_ID
} from '@angular/core';

import {
  CommonModule,
  DOCUMENT,
  isPlatformBrowser
} from '@angular/common';

import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';

import { Meta, Title } from '@angular/platform-browser';
import { HttpErrorResponse } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import * as THREE from 'three';
import { ApiService } from '../../../services/api.service';

@Component({
  selector: 'app-tally-madurai',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './tally-madurai.component.html',
  styleUrl: './tally-madurai.component.css'
})
export class TallyMaduraiComponent implements OnInit, AfterViewInit, OnDestroy {

  @ViewChild('particleCanvas')
  particleCanvas!: ElementRef<HTMLCanvasElement>;

  enquiryForm: FormGroup;

  submitting = false;
  formError = '';
  formSuccess = '';

  private renderer?: THREE.WebGLRenderer;
  private scene?: THREE.Scene;
  private camera?: THREE.PerspectiveCamera;
  private particles?: THREE.Points;

  private animationFrame = 0;
  private resizeListener?: () => void;

  private schemaId = 'tm-page-schema';

  // SSR platform and document references
  private readonly isBrowser: boolean;

  courses = [
    {
      icon: '📘',
      tag: 'FOUNDATION',
      title: 'Tally Essential',
      description: 'Start with accounting fundamentals, company setup, ledgers and everyday voucher entry.',
      route: '/tally-essential'
    },
    {
      icon: '🧾',
      tag: 'CORE SOFTWARE',
      title: 'TallyPrime',
      description: 'Learn the core TallyPrime workflows used for day-to-day business accounting.',
      route: '/tally-prime'
    },
    {
      icon: '📈',
      tag: 'ADVANCED LEARNING',
      title: 'Tally Professional',
      description: 'Build broader accounting software skills through structured, practical learning.',
      route: '/tally-professional'
    },
    {
      icon: '🧮',
      tag: 'PRACTICAL GST',
      title: 'GST Simulation',
      description: 'Practise GST-related workflows and transaction scenarios in a learning environment.',
      route: '/gst-simulation'
    },
    {
      icon: '🎓',
      tag: 'CAREER PATH',
      title: 'Master Accountant',
      description: 'Explore an extended learning path covering accounting and business finance workflows.',
      route: '/master-accountant'
    },
    {
      icon: '💻',
      tag: 'OFFICE SKILLS',
      title: 'Office Automation',
      description: 'Develop useful office productivity skills for everyday workplace tasks.',
      route: '/office-automation'
    },
    {
      icon: '📑',
      tag: 'TAX & PAYROLL',
      title: 'Payroll and Income Tax',
      description: 'Explore payroll processes and income-tax-related concepts and practical activities.',
      route: '/payroll-and-income-tax'
    },
    {
      icon: '⚙️',
      tag: 'CUSTOMIZATION',
      title: 'TDL Essential',
      description: 'Get introduced to Tally Definition Language and customization fundamentals.',
      route: '/tdl-essential'
    },
    {
      icon: '📦',
      tag: 'INVENTORY',
      title: 'Complete Guide to Inventory Management',
      description: 'Understand stock records, inventory workflows and the connection between stock and accounts.',
      route: '/complete-guide-to-inventory-management'
    }
  ];

  trustPoints = [
    {
      icon: '👩‍🏫',
      title: 'Guided learning',
      text: 'Structured explanations and practice activities help learners work through topics step by step.'
    },
    {
      icon: '🧑‍💻',
      title: 'Practical exercises',
      text: 'Work on examples of accounting, billing, stock and reporting workflows.'
    },
    {
      icon: '📝',
      title: 'Career preparation',
      text: 'Get guidance on resume preparation, interview readiness and presenting your skills.'
    },
    {
      icon: '🤝',
      title: 'Learner support',
      text: 'Ask questions and seek guidance while working through course concepts and exercises.'
    }
  ];

  placementSupport = [
    'Guidance on preparing a professional resume',
    'Practice with common accounting and office tasks',
    'Career guidance for entry-level role options',
    'Interview preparation and communication practice',
    'Information about opportunities shared with the institute, where available'
  ];

  placementSteps = [
    {
      title: 'Build your skill base',
      text: 'Work through course topics and practice exercises.'
    },
    {
      title: 'Prepare your profile',
      text: 'Organise your skills, learning and experience into a resume.'
    },
    {
      title: 'Practise interviews',
      text: 'Prepare to explain common accounting tasks and your learning.'
    },
    {
      title: 'Explore opportunities',
      text: 'Review relevant openings and institute-shared opportunities, when available.'
    }
  ];

  features = [
    {
      icon: '📘',
      title: 'Start with the fundamentals',
      text: 'Build a working understanding of debit, credit, ledgers and common business transactions before moving into software practice.'
    },
    {
      icon: '🧾',
      title: 'Practise everyday entries',
      text: 'Work through sales, purchases, receipts, payments and journal entries using guided exercises.'
    },
    {
      icon: '🧮',
      title: 'Understand GST workflows',
      text: 'Explore GST-related accounting entries and learn how relevant reports are organised in TallyPrime.'
    },
    {
      icon: '📦',
      title: 'Learn inventory basics',
      text: 'Create stock items and groups, record movements and connect inventory activity with accounts.'
    },
    {
      icon: '📊',
      title: 'Read business reports',
      text: 'Become familiar with ledgers, trial balance, profit and loss, balance sheet and other useful reports.'
    },
    {
      icon: '🧑‍💻',
      title: 'Learn through practice',
      text: 'Use practical exercises to reinforce concepts and improve your familiarity with accounting tasks.'
    }
  ];

  learningPoints = [
    'Accounting basics and transaction recording',
    'Company setup and ledger creation',
    'Sales, purchase, receipt and payment vouchers',
    'Inventory and stock records',
    'GST-related entries and reports',
    'Financial reports and practical exercises'
  ];

  roadmap = [
    {
      number: '01',
      title: 'Accounting foundations',
      text: 'Understand the purpose of accounts, debit and credit, ledgers and the basic flow of transactions.'
    },
    {
      number: '02',
      title: 'TallyPrime essentials',
      text: 'Explore company setup, masters, voucher types and the routine process of recording transactions.'
    },
    {
      number: '03',
      title: 'Business transactions',
      text: 'Practise purchase, sales, payments, receipts, inventory and GST-related accounting activities.'
    },
    {
      number: '04',
      title: 'Reports and review',
      text: 'Review the reports produced from entries and practise checking records for accuracy.'
    }
  ];

  topics = [
    {
      icon: '🧾',
      title: 'Voucher entry',
      text: 'Record everyday sales, purchases, receipts, payments and journal transactions.'
    },
    {
      icon: '📦',
      title: 'Inventory',
      text: 'Learn stock groups, units, stock items and basic inventory movement.'
    },
    {
      icon: '🧮',
      title: 'GST',
      text: 'Explore GST configuration concepts, transaction entries and related reports.'
    },
    {
      icon: '📈',
      title: 'Reports',
      text: 'Work with ledger reports, trial balance and financial statements.'
    }
  ];

  careerRoles = [
    'Accounts Assistant',
    'Junior Accountant',
    'Billing Executive',
    'Accounts Executive',
    'GST Assistant',
    'Inventory Assistant',
    'Payroll Assistant',
    'Office Accounts Staff'
  ];

  faqs = [
    {
      question: 'Can a beginner join Tally training?',
      answer: 'Yes. Beginners can start with accounting basics and gradually learn the software through guided practice. Previous Tally experience is not essential for starting.'
    },
    {
      question: 'What will I learn in a TallyPrime course?',
      answer: 'The learning topics may include accounting fundamentals, company setup, ledgers, vouchers, inventory, GST concepts and reports. Ask the training team for the current syllabus.'
    },
    {
      question: 'Is GST included in Tally training?',
      answer: 'GST-related concepts and workflows are included in the course topics described on this page. The exact depth and practical exercises can be confirmed before enrolment.'
    },
    {
      question: 'Can learning Tally help me apply for accounting jobs?',
      answer: 'TallyPrime familiarity can be useful for entry-level accounting, billing and accounts-support roles. Hiring decisions also depend on your practical skills, education and employer expectations.'
    },
    {
      question: 'Does RLT Edzaro provide placement support?',
      answer: 'Career preparation and placement-related guidance may be available, including resume and interview preparation and information about opportunities when available. Placement assistance does not guarantee a job.'
    },
    {
      question: 'What Tally courses are available?',
      answer: 'Course options listed on this page include Tally Essential, TallyPrime, Tally Professional, GST Simulation, Master Accountant, Office Automation, Payroll and Income Tax, TDL Essential and Inventory Management.'
    },
    {
      question: 'How do I enquire about training in Madurai?',
      answer: 'Use the enquiry form on this page. Share your preferred course and learning mode so the team can respond with relevant details.'
    }
  ];

  constructor(
    private readonly fb: FormBuilder,
    private readonly api: ApiService,
    private readonly meta: Meta,
    private readonly title: Title,
    @Inject(DOCUMENT) private readonly document: Document,
    @Inject(PLATFORM_ID) platformId: object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);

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
      course: ['', Validators.required],
      mode: ['', Validators.required],
      message: ['', Validators.maxLength(500)]
    });
  }

  // =====================================================
  // COMPONENT INITIALIZATION
  // =====================================================

  ngOnInit(): void {
    this.setSEO();
  }

  ngAfterViewInit(): void {
    // Three.js requires browser APIs and WebGL.
    if (this.isBrowser) {
      this.initializeParticles();
    }
  }

  get formControls() {
    return this.enquiryForm.controls;
  }

  // =====================================================
  // SEO METADATA
  // =====================================================

  private setSEO(): void {
    const pageTitle =
      'Tally Training Institute in Madurai | TallyPrime & GST Courses';

    const description =
      'Explore Tally training in Madurai with TallyPrime, accounting fundamentals, GST, inventory, payroll, income tax and practical learning. Enquire about course options and career support.';

    this.title.setTitle(pageTitle);

    this.meta.updateTag({
      name: 'description',
      content: description
    });

    this.meta.updateTag({
      name: 'keywords',
      content: 'Tally training institute in Madurai, Tally course in Madurai, TallyPrime classes Madurai, GST accounting course Madurai, accounting training Madurai'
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
      property: 'og:title',
      content: pageTitle
    });

    this.meta.updateTag({
      property: 'og:description',
      content: description
    });

    this.meta.updateTag({
      property: 'og:type',
      content: 'website'
    });

    this.meta.updateTag({
      property: 'og:site_name',
      content: 'RLT Edzaro'
    });

    this.meta.updateTag({
      property: 'og:locale',
      content: 'en_IN'
    });

    this.meta.updateTag({
      property: 'og:image',
      content: 'https://www.rltedzaro.com/SEO-IMAGES/Accounts-Image/Lab-3.jpeg'
    });

    this.meta.updateTag({
      name: 'twitter:card',
      content: 'summary_large_image'
    });

    this.meta.updateTag({
      name: 'twitter:title',
      content: pageTitle
    });

    this.meta.updateTag({
      name: 'twitter:description',
      content: description
    });

    this.meta.updateTag({
      name: 'twitter:image',
      content: 'https://www.rltedzaro.com/SEO-IMAGES/Accounts-Image/Lab-3.jpeg'
    });

    this.addStructuredData();
  }

  // =====================================================
  // JSON-LD STRUCTURED DATA
  // =====================================================

  private addStructuredData(): void {
    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'EducationalOrganization',
          name: 'RLT Edzaro',
          url: 'https://www.rltedzaro.com',
          description: 'Accounting, TallyPrime and business software learning programs.',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Madurai',
            addressRegion: 'Tamil Nadu',
            addressCountry: 'IN'
          },
          areaServed: ['Madurai', 'Tamil Nadu']
        },
        {
          '@type': 'ItemList',
          name: 'Tally and accounting courses',
          itemListElement: this.courses.map((course, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: course.title,
            url: `https://www.rltedzaro.com${course.route}`
          }))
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

    // Use Angular's DOCUMENT token instead of the global document.
    const existing = this.document.getElementById(this.schemaId);

    if (existing) {
      this.document.head.removeChild(existing);
    }

    const script = this.document.createElement('script');

    script.id = this.schemaId;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schema);

    this.document.head.appendChild(script);
  }

  // =====================================================
  // ENQUIRY FORM SUBMISSION
  // =====================================================

  submitEnquiry(): void {
    if (this.submitting) {
      return;
    }

    this.formError = '';
    this.formSuccess = '';

    if (this.enquiryForm.invalid) {
      this.enquiryForm.markAllAsTouched();
      this.formError = 'Please check the required fields and try again.';
      return;
    }

    const values = this.enquiryForm.getRawValue();

    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      mobile: values.mobile.trim(),
      category: 'Tally & Accounting Programs',
      course: values.course,
      message: `Preferred Learning Mode: ${values.mode}. ${values.message?.trim() || 'Course enquiry from Madurai landing page.'}`
    };

    this.submitting = true;

    this.api.contact(payload).subscribe({
      next: () => {
        this.submitting = false;

        this.formSuccess =
          'Thank you. Your enquiry has been submitted. Our team will contact you soon.';

        this.formError = '';
        this.enquiryForm.reset();
      },

      error: (err: HttpErrorResponse) => {
        console.error('Madurai enquiry submission error:', err);

        this.submitting = false;

        this.formError =
          'We could not submit your enquiry right now. Please try again.';
      }
    });
  }

  // =====================================================
  // SCROLL TO ENQUIRY FORM
  // =====================================================

  scrollToForm(): void {
    if (!this.isBrowser) {
      return;
    }

    this.document
      .getElementById('tm-enquiry')
      ?.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
  }

  // =====================================================
  // THREE.JS PARTICLE ANIMATION
  // =====================================================

  private initializeParticles(): void {
    // Never initialize Three.js during server rendering.
    if (!this.isBrowser) {
      return;
    }

    const canvas = this.particleCanvas?.nativeElement;
    const host = canvas?.parentElement;

    if (!canvas || !host) {
      return;
    }

    try {
      this.scene = new THREE.Scene();

      this.camera = new THREE.PerspectiveCamera(70, 1, 0.1, 1000);
      this.camera.position.z = 100;

      this.renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true
      });

      this.renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, 2)
      );

      const count = 450;
      const positions = new Float32Array(count * 3);

      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 220;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 140;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 180;
      }

      const geometry = new THREE.BufferGeometry();

      geometry.setAttribute(
        'position',
        new THREE.BufferAttribute(positions, 3)
      );

      const material = new THREE.PointsMaterial({
        color: 0x9fb5ff,
        size: 1.5,
        transparent: true,
        opacity: 0.65
      });

      this.particles = new THREE.Points(geometry, material);

      this.scene.add(this.particles);

      const resize = () => {
        if (!this.renderer || !this.camera) {
          return;
        }

        const width = host.clientWidth || window.innerWidth;
        const height = host.clientHeight || window.innerHeight;

        this.camera.aspect = width / Math.max(height, 1);
        this.camera.updateProjectionMatrix();

        this.renderer.setSize(width, height, false);
      };

      this.resizeListener = resize;

      resize();

      window.addEventListener('resize', resize);

      const animate = () => {
        this.animationFrame = window.requestAnimationFrame(animate);

        if (this.particles) {
          this.particles.rotation.y += 0.0005;
          this.particles.rotation.x += 0.00015;
        }

        if (this.renderer && this.scene && this.camera) {
          this.renderer.render(this.scene, this.camera);
        }
      };

      animate();

    } catch (error) {
      console.warn(
        'Three.js particle background could not be initialized:',
        error
      );
    }
  }

  // =====================================================
  // COMPONENT CLEANUP
  // =====================================================

  ngOnDestroy(): void {

    // Browser-only animation and event cleanup.
    if (this.isBrowser) {

      if (this.animationFrame) {
        window.cancelAnimationFrame(this.animationFrame);
      }

      if (this.resizeListener) {
        window.removeEventListener('resize', this.resizeListener);
      }

      // Remove the page schema when navigating away in the browser.
      const schemaElement = this.document.getElementById(this.schemaId);

      if (schemaElement) {
        schemaElement.remove();
      }
    }

    // Dispose Three.js resources safely.
    if (this.particles) {
      this.particles.geometry.dispose();

      const material = this.particles.material;

      if (Array.isArray(material)) {
        material.forEach(m => m.dispose());
      } else {
        material.dispose();
      }

      this.scene?.remove(this.particles);
    }

    this.renderer?.dispose();

    this.renderer = undefined;
    this.scene = undefined;
    this.camera = undefined;
    this.particles = undefined;
  }
}
