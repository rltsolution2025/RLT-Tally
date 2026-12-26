import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  OnDestroy,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import type { AnimationItem } from 'lottie-web';

interface AudienceCard {
  title: string;
  description: string;
  number: string;
}

interface CurriculumModule {
  title: string;
  description: string;
  topics: string[];
}

interface BenefitCard {
  title: string;
  description: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-tally-course-for-working-professionals',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './tally-course-for-working-professionals.html',
  styleUrl: './tally-course-for-working-professionals.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TallyCourseForWorkingProfessionals implements OnDestroy {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  private gsapContext?: { revert: () => void };
  private lottieAnimation?: AnimationItem;
  private readonly removeTiltListeners: Array<() => void> = [];
  private destroyed = false;

  readonly audienceCards: AudienceCard[] = [
    {
      number: '01',
      title: 'Working Accountants',
      description:
        'Improve your knowledge of advanced accounting, GST and financial reporting.',
    },
    {
      number: '02',
      title: 'Accounts Executives',
      description:
        'Develop practical skills in purchase, sales, banking and accounting operations.',
    },
    {
      number: '03',
      title: 'Senior Accountants',
      description:
        'Strengthen your understanding of reconciliation, financial statements and compliance.',
    },
    {
      number: '04',
      title: 'Finance Professionals',
      description:
        'Improve your ability to analyse financial information and generate business reports.',
    },
    {
      number: '05',
      title: 'Business Owners',
      description:
        'Understand business accounting, inventory, taxation and financial management.',
    },
    {
      number: '06',
      title: 'Accounting Professionals',
      description:
        'Upgrade your TallyPrime knowledge to handle different business accounting requirements.',
    },
  ];

  readonly curriculum: CurriculumModule[] = [
    {
      title: 'Advanced Financial Accounting',
      description:
        'Develop a deeper understanding of accounting transactions and financial records.',
      topics: [
        'Company creation and configuration',
        'Chart of Accounts management',
        'Ledger and group management',
        'Purchase and sales accounting',
        'Debit note and credit note entries',
        'Journal, payment, receipt and contra vouchers',
        'Accounts payable and receivable management',
        'Cost centre and cost category accounting',
        'Fixed asset accounting',
      ],
    },
    {
      title: 'Advanced GST Using TallyPrime',
      description:
        'Understand GST accounting and learn to manage taxation requirements using TallyPrime.',
      topics: [
        'GST configuration and taxation setup',
        'Intra-state and inter-state transactions',
        'GST sales and purchase entries',
        'Input Tax Credit (ITC) management',
        'Reverse Charge Mechanism (RCM)',
        'GST on services and expenses',
        'GST on exempted and nil-rated supplies',
        'GST reconciliation',
        'GSTR-1 and GSTR-3B preparation',
        'E-Invoice and E-Way Bill processes',
      ],
    },
    {
      title: 'Banking and Reconciliation',
      description:
        'Learn to manage banking transactions and reconcile financial records.',
      topics: [
        'Bank account configuration',
        'Bank payment and receipt entries',
        'Bank Reconciliation Statement (BRS)',
        'Automatic and manual bank reconciliation',
        'Cheque management and printing',
        'Banking reports',
        'Identification of unreconciled transactions',
      ],
    },
    {
      title: 'Advanced Inventory Management',
      description:
        'Understand how to manage inventory and stock movements.',
      topics: [
        'Stock groups and stock categories',
        'Stock item creation and management',
        'Multiple godown management',
        'Batch-wise inventory tracking',
        'Stock transfers between godowns',
        'Reorder level configuration',
        'Stock valuation',
        'Stock ageing analysis',
        'Inventory reports',
      ],
    },
    {
      title: 'TDS, TCS and Payroll Management',
      description:
        'Learn important taxation and employee management functions.',
      topics: [
        'TDS configuration and transactions',
        'TDS calculation and reporting',
        'TCS accounting',
        'Employee creation and management',
        'Payroll configuration',
        'Pay heads and salary structures',
        'Salary processing',
        'Payslip generation',
        'Payroll reports',
      ],
    },
    {
      title: 'Financial Reporting and MIS',
      description:
        'Learn to generate and interpret financial reports for business operations.',
      topics: [
        'Trial Balance',
        'Profit and Loss Account',
        'Balance Sheet',
        'Cash Flow Statement',
        'Fund Flow Statement',
        'Ratio Analysis',
        'Day Book and Ledger Reports',
        'Outstanding Receivables and Payables',
        'Inventory Reports',
        'MIS Reports',
        'Financial data analysis',
      ],
    },
    {
      title: 'Business Data Management and Security',
      description:
        'Understand how to maintain and protect accounting data.',
      topics: [
        'Company data backup and restoration',
        'User roles and security controls',
        'Password management',
        'TallyVault',
        'Edit Log',
        'Company data management',
        'Data access controls',
      ],
    },
  ];

  readonly practicalScenarios: string[] = [
    'Recording complete purchase and sales transactions',
    'Managing GST-compliant accounting entries',
    'Handling reverse charge transactions',
    'Performing bank reconciliation',
    'Managing outstanding customer and supplier balances',
    'Tracking stock movements and inventory valuation',
    'Generating financial statements',
    'Preparing and reviewing GST reports',
    'Managing employee salary transactions',
  ];

  readonly benefits: BenefitCard[] = [
    {
      title: 'Tally Education Partnership',
      description:
        'Learn through a Tally-focused training institute that is an authorised partner of Tally Education.',
    },
    {
      title: 'Practical Learning',
      description:
        'Understand accounting concepts through TallyPrime-based exercises and business scenarios.',
    },
    {
      title: 'Experienced Training Support',
      description:
        'Get guidance while learning accounting and taxation concepts.',
    },
    {
      title: 'Online and Offline Classes',
      description:
        'Choose a suitable learning mode based on your schedule.',
    },
    {
      title: 'Professional Skill Development',
      description:
        'Strengthen your accounting, GST and financial reporting knowledge.',
    },
    {
      title: 'Structured Curriculum',
      description:
        'Learn important accounting and taxation topics in an organised manner.',
    },
  ];

  readonly faqs: FaqItem[] = [
    {
      question: 'Is Advanced TallyPrime training suitable for working professionals?',
      answer:
        'Yes. This training is suitable for working accountants, accounts executives, finance professionals and others who want to improve their practical accounting and taxation skills.',
    },
    {
      question: 'Do I need prior accounting knowledge?',
      answer:
        'Basic knowledge of accounting principles and financial transactions is recommended because this training focuses on advanced accounting applications.',
    },
    {
      question: 'What topics are covered in Advanced TallyPrime training?',
      answer:
        'The training covers advanced financial accounting, GST, TDS, TCS, inventory management, banking, payroll, reconciliation and financial reporting using TallyPrime.',
    },
    {
      question: 'Will I learn practical GST accounting?',
      answer:
        'Yes. The training covers GST configuration, sales and purchase transactions, Input Tax Credit, Reverse Charge Mechanism, GST reports, return preparation and other relevant GST processes.',
    },
    {
      question: 'Can working professionals attend classes online?',
      answer:
        'Yes. Online and offline training options are available. Contact RLT Edzaro to check the available schedules.',
    },
    {
      question: 'Is this course useful for experienced accountants?',
      answer:
        'Yes. Experienced accountants can strengthen their knowledge of advanced accounting features, taxation, reconciliation, inventory and financial reporting.',
    },
    {
      question: 'Will I learn bank reconciliation in TallyPrime?',
      answer:
        'Yes. You will learn banking transactions, manual and automatic bank reconciliation and related banking reports.',
    },
    {
      question: 'What is the duration and fee for Advanced TallyPrime training?',
      answer:
        'The course duration and fees depend on the training programme and selected learning mode. Contact RLT Edzaro for the latest course details.',
    },
    {
      question: 'Will I receive a certificate?',
      answer:
        'Certificate eligibility and details depend on the specific Tally Education course and assessment requirements. Contact our team for information about the applicable certification.',
    },
  ];


  constructor() {
    // Angular SSR/prerender runs this metadata setup against Angular's injected DOCUMENT.
    this.setPageMetadata();

    // Browser-only animation libraries are loaded only after the page is rendered.
    afterNextRender(() => {
      void this.initialiseBrowserEnhancements();
    });
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.gsapContext?.revert();
    this.lottieAnimation?.destroy();

    for (const removeListener of this.removeTiltListeners) {
      removeListener();
    }
    this.removeTiltListeners.length = 0;
  }

  private setPageMetadata(): void {
    const pageTitle =
      'Advanced TallyPrime Course in Chennai | RLT Edzaro';
    const description =
      'Learn advanced TallyPrime, GST, banking, inventory, TDS, payroll and financial reporting at RLT Edzaro. Online and offline training for working professionals in Chennai.';
    const canonicalUrl =
      'https://rltedzaro.com/tally-course-for-working-professionals';
    const keywords = [
      'Tally course for working professionals',
      'Advanced TallyPrime course in Chennai',
      'Advanced TallyPrime and GST training',
      'TallyPrime GST training Chennai',
      'advanced accounting training Chennai',
      'Tally training for accountants',
      'TallyPrime banking and inventory management',
    ].join(', ');

    this.title.setTitle(pageTitle);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'keywords', content: keywords });
    this.meta.updateTag({ name: 'author', content: 'RLT Edzaro' });
    this.meta.updateTag({ name: 'robots', content: 'index, follow, max-image-preview:large' });
    this.meta.updateTag({ name: 'googlebot', content: 'index, follow, max-image-preview:large' });

    // Open Graph metadata for social sharing.
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: 'RLT Edzaro' });
    this.meta.updateTag({ property: 'og:title', content: pageTitle });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
    this.meta.updateTag({ property: 'og:locale', content: 'en_IN' });

    // X/Twitter card metadata.
    this.meta.updateTag({ name: 'twitter:card', content: 'summary' });
    this.meta.updateTag({ name: 'twitter:title', content: pageTitle });
    this.meta.updateTag({ name: 'twitter:description', content: description });

    // Geographic metadata is supplementary. Visible location details and page content
    // remain the primary context for search engines and people.
    this.meta.updateTag({ name: 'geo.region', content: 'IN-TN' });
    this.meta.updateTag({ name: 'geo.placename', content: 'Chennai, Tamil Nadu' });

    const canonical = this.document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    const canonicalLink = canonical ?? this.document.createElement('link');
    canonicalLink.rel = 'canonical';
    canonicalLink.href = canonicalUrl;
    if (!canonical) {
      this.document.head?.appendChild(canonicalLink);
    }

    this.addStructuredData(canonicalUrl, pageTitle, description);
  }

  private addStructuredData(
    canonicalUrl: string,
    pageTitle: string,
    description: string,
  ): void {
    const organizationId = 'https://rltedzaro.com/#educational-organization';
    const courseId = `${canonicalUrl}#course`;

    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'EducationalOrganization',
          '@id': organizationId,
          name: 'RLT Edzaro',
          url: 'https://rltedzaro.com/',
          description:
            'RLT Edzaro provides professional training in accounting and technology, including TallyPrime and GST training.',
          areaServed: [
            { '@type': 'City', name: 'Chennai' },
            { '@type': 'AdministrativeArea', name: 'Tamil Nadu' },
          ],
          knowsAbout: [
            'TallyPrime',
            'Computerised accounting',
            'Goods and Services Tax',
            'Financial reporting',
          ],
        },
        {
          '@type': 'Course',
          '@id': courseId,
          name: 'Advanced TallyPrime & GST Training for Working Professionals',
          description,
          url: canonicalUrl,
          educationalLevel: 'Advanced',
          courseMode: ['Online', 'In-person'],
          coursePrerequisites:
            'Basic knowledge of accounting principles and financial transactions is recommended.',
          provider: { '@id': organizationId },
          teaches: this.curriculum.map((module) => module.title),
        },
        {
          '@type': 'WebPage',
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: pageTitle,
          description,
          inLanguage: 'en-IN',
          about: { '@id': courseId },
          breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
        },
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
              name: 'Advanced TallyPrime Training',
              item: canonicalUrl,
            },
          ],
        },
        {
          '@type': 'FAQPage',
          '@id': `${canonicalUrl}#faq`,
          mainEntity: this.faqs.map((faq) => ({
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

    const head = this.document.head;
    if (!head) return;

    let script = this.document.getElementById(
      'rlt-advanced-tally-course-schema',
    ) as HTMLScriptElement | null;

    if (!script) {
      script = this.document.createElement('script');
      script.id = 'rlt-advanced-tally-course-schema';
      script.type = 'application/ld+json';
      head.appendChild(script);
    }

    script.textContent = JSON.stringify(schema);
  }

  private async initialiseBrowserEnhancements(): Promise<void> {
    if (this.destroyed) return;

    const view = this.document.defaultView;
    const prefersReducedMotion =
      view?.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    await Promise.all([
      this.initialiseAos(prefersReducedMotion),
      this.initialiseGsap(prefersReducedMotion),
      this.initialiseLottie(prefersReducedMotion),
    ]);
  }

  private async initialiseAos(prefersReducedMotion: boolean): Promise<void> {
    try {
      const aosModule = await import('aos');
      if (this.destroyed) return;

      const aos = aosModule.default;
      aos.init({
        duration: 650,
        easing: 'ease-out-cubic',
        once: true,
        offset: 70,
        mirror: false,
        disable: prefersReducedMotion,
      });
      aos.refreshHard();
    } catch {
      // All page content remains visible if AOS is unavailable.
    }
  }

  private async initialiseGsap(prefersReducedMotion: boolean): Promise<void> {
    if (prefersReducedMotion || this.destroyed) return;

    try {
      const gsapModule = await import('gsap');
      if (this.destroyed) return;

      const gsap = gsapModule.gsap;
      // Explicitly type the root element because ElementRef.nativeElement may
      // be inferred as any in some Angular/TypeScript configurations.
      const root = this.host.nativeElement as HTMLElement;

      this.gsapContext = gsap.context(() => {
        const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });

        intro
          .from('[data-gsap="eyebrow"]', {
            y: 16,
            opacity: 0,
            duration: 0.45,
          })
          .from(
            '[data-gsap="title"]',
            { y: 30, opacity: 0, duration: 0.72 },
            '-=0.18',
          )
          .from(
            '[data-gsap="summary"]',
            { y: 18, opacity: 0, duration: 0.55 },
            '-=0.28',
          )
          .from(
            '[data-gsap="actions"]',
            { y: 14, opacity: 0, duration: 0.45 },
            '-=0.22',
          );

        gsap.to('[data-gsap="float"]', {
          y: -10,
          rotateZ: 1.5,
          duration: 3,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
          stagger: 0.25,
        });

        // A subtle 3D card tilt follows mouse position. Touch users keep the
        // normal hover/focus styling and are not forced into pointer tracking.
        // Convert the NodeList to a typed array without a generic DOM call.
        const tiltCards = Array.from(
          root.querySelectorAll('[data-tilt]'),
        ) as HTMLElement[];

        tiltCards.forEach((card: HTMLElement) => {
          gsap.set(card, { transformPerspective: 1000, transformStyle: 'preserve-3d' });
          const rotateX = gsap.quickTo(card, 'rotationX', {
            duration: 0.35,
            ease: 'power2.out',
          });
          const rotateY = gsap.quickTo(card, 'rotationY', {
            duration: 0.35,
            ease: 'power2.out',
          });

          const onPointerMove = (event: PointerEvent): void => {
            if (event.pointerType !== 'mouse') return;
            const bounds = card.getBoundingClientRect();
            const x = (event.clientX - bounds.left) / bounds.width;
            const y = (event.clientY - bounds.top) / bounds.height;
            rotateX((0.5 - y) * 7);
            rotateY((x - 0.5) * 9);
          };

          const onPointerLeave = (): void => {
            rotateX(0);
            rotateY(0);
          };

          card.addEventListener('pointermove', onPointerMove, { passive: true });
          card.addEventListener('pointerleave', onPointerLeave, { passive: true });
          this.removeTiltListeners.push(() => {
            card.removeEventListener('pointermove', onPointerMove);
            card.removeEventListener('pointerleave', onPointerLeave);
          });
        });
      }, root);
    } catch {
      // GSAP is progressive enhancement; content remains readable without it.
    }
  }

  private async initialiseLottie(prefersReducedMotion: boolean): Promise<void> {
    if (prefersReducedMotion || this.destroyed) return;

    const root = this.host.nativeElement as HTMLElement;
    const container = root.querySelector(
      '#advanced-accounting-lottie',
    ) as HTMLElement | null;
    if (!container) return;

    try {
      const lottieModule = await import('lottie-web');
      if (this.destroyed) return;

      this.lottieAnimation = lottieModule.default.loadAnimation({
        container,
        renderer: 'svg',
        loop: true,
        autoplay: true,
        path: '/assets/animations/advanced-accounting.json',
        rendererSettings: { preserveAspectRatio: 'xMidYMid meet' },
      });
    } catch {
      // The CSS accounting illustration remains as a no-JavaScript fallback.
    }
  }
}
