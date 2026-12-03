
import { CommonModule, DOCUMENT } from '@angular/common';
import {
  Component,
  Inject,
  OnInit,
  Renderer2,
} from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

// =====================================================
// FAQ INTERFACE
// =====================================================

interface AboutFaq {
  question: string;
  answer: string;
}

// =====================================================
// SOFTWARE TRAINING INTERFACE
// =====================================================

interface TrainingArea {
  title: string;
  description: string;
}

// =====================================================
// COMPONENT
// =====================================================

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About implements OnInit {

  // =====================================================
  // WEBSITE SETTINGS
  // =====================================================

  private readonly siteUrl = 'https://rltedzaro.com';

  private readonly pageTitle =
    'About RLT Group & RLT Edzaro | Software Training & Authorised Tally Education Partner';

  private readonly pageDescription =
    'Discover RLT Group, established in 1995, and RLT Edzaro, a software and IT training institute and authorised Tally Education partner offering TallyPrime, GST, accounting, Microsoft Office, SQL, Cybersecurity, AI and IoT training.';

  // =====================================================
  // RLT EDZARO SOFTWARE & IT TRAINING AREAS
  // =====================================================

  readonly softwareTrainingAreas: TrainingArea[] = [
    {
      title: 'AI & Machine Learning',
      description:
        'Learn artificial intelligence and machine learning concepts, data-driven models, predictive techniques and practical AI applications.',
    },
    {
      title: 'Generative AI (GenAI)',
      description:
        'Explore generative AI tools, prompt engineering, large language models (LLMs) and AI-powered content and productivity applications.',
    },
    {
      title: 'Digital Marketing',
      description:
        'Explore SEO, social media marketing, content marketing, paid advertising and AI-powered digital marketing strategies.',
    },
    {
      title: 'Java Full Stack Development with AI',
      description:
        'Develop full-stack web applications using Java, frontend technologies, backend development, database integration and AI-assisted development tools.',
    },
    {
      title: 'Python Full Stack with AI',
      description:
        'Build web applications using Python, frontend technologies, backend frameworks, database integration and AI integration.',
    },
    {
      title: 'Internet of Things (IoT)',
      description:
        'Learn about connected devices, sensors, microcontrollers, data communication and real-world IoT applications.',
    },
  ];

  // =====================================================
  // RLT EDZARO TALLY TRAINING AREAS
  // =====================================================

  readonly tallyTrainingAreas: TrainingArea[] = [

    {
      title: 'TallyPrime',
      description:
        'Learn company creation, ledger management, voucher entries and business accounting workflows.',
    },

    {
      title: 'GST Using TallyPrime',
      description:
        'Understand GST configuration, accounting entries, taxation concepts and GST-related reports.',
    },

    {
      title: 'Accounting Fundamentals',
      description:
        'Build an understanding of debit, credit, ledgers, journals and financial transactions.',
    },

    {
      title: 'Inventory Management',
      description:
        'Learn stock groups, stock items, units, godown management and inventory reporting.',
    },

    {
      title: 'Payroll Management',
      description:
        'Explore employee records, salary structures, payroll processing and payroll reports.',
    },

    {
      title: 'Taxation',
      description:
        'Develop an understanding of taxation concepts and related accounting processes.',
    },

  ];

  // =====================================================
  // AEO: FREQUENTLY ASKED QUESTIONS
  // Keep the FAQ content consistent with about.html.
  // =====================================================

  readonly faqs: AboutFaq[] = [

    {
      question: 'What is RLT Group?',

      answer:
        'RLT Group is a diversified organisation established in 1995, with activities across instrumentation, industrial automation, water management solutions and education.',
    },

    {
      question: 'When was RLT Group established?',

      answer:
        'RLT Group was established in 1995 by Dr. G. P. Thirumurugan.',
    },

    {
      question: 'Which industries does RLT Group work in?',

      answer:
        'RLT Group works across industrial automation, instrumentation, water and wastewater management, solar and renewable energy solutions, analytical instruments and education.',
    },

    {
      question: 'What does RL Technologies do?',

      answer:
        'RL Technologies works in industrial automation and control solutions, precision engineering and instrumentation systems.',
    },

    {
      question: 'What does RLT Solutions do?',

      answer:
        'RLT Solutions undertakes water and wastewater management projects, solar energy and renewable power solutions, and industrial automation and engineering projects.',
    },

    {
      question: 'What is RLT Instrumentation?',

      answer:
        'RLT Instrumentation is described as working in the manufacturing, sales, calibration and service of analytical instruments.',
    },

    {
      question: 'What is RLT Academy of Eexcellence?',

      answer:
        'RLT Academy of Eexcellence represents the education initiatives listed within the RLT Group profile, including schools, hotel management education, agriculture and horticulture education, and RLT Edzaro.',
    },

    {
      question: 'What is RLT Edzaro?',

      answer:
        'RLT Edzaro is the software and IT training division associated with RLT Group. It provides software and technology learning programmes and operates as an authorised partner of Tally Education for Tally-related training.',
    },

    {
      question: 'Is RLT Edzaro a software training institute?',

      answer:
        'Yes. RLT Edzaro provides software and IT training in areas including Microsoft Office, SQL, Cybersecurity, AI and Machine Learning, and Internet of Things (IoT). Course availability and syllabus details should be confirmed with the institute.',
    },

    {
      question: 'Is RLT Edzaro an authorised Tally training partner?',

      answer:
        'RLT Edzaro identifies as an authorised partner of Tally Education. Its Tally-related training areas include TallyPrime, GST, accounting, payroll and taxation. Certificate availability and assessment conditions depend on the selected programme.',
    },

    {
      question: 'What Tally courses are available at RLT Edzaro?',

      answer:
        'RLT Edzaro offers learning programmes covering TallyPrime, accounting fundamentals, GST, inventory management, payroll and taxation. Contact the institute for current course options and syllabus details.',
    },

    {
      question: 'What software courses can I learn at RLT Edzaro?',

      answer:
        'Software and IT learning areas include Microsoft Office, Structured Query Language (SQL), Cybersecurity, Artificial Intelligence and Machine Learning, and Internet of Things (IoT).',
    },

    {
      question: 'Who founded RLT Group?',

      answer:
        'RLT Group was founded by Dr. G. P. Thirumurugan in 1995.',
    },

    {
      question: 'What is the mission of RLT Group?',

      answer:
        'RLT Group aims to provide training across instrumentation, water management, schools and software education, supporting individuals with practical skills for their professional development.',
    },

  ];

  // =====================================================
  // CONSTRUCTOR
  // =====================================================

  constructor(
    private readonly meta: Meta,
    private readonly title: Title,
    private readonly renderer: Renderer2,
    @Inject(DOCUMENT) private readonly document: Document,
  ) { }

  // =====================================================
  // INITIALIZATION
  // =====================================================

  ngOnInit(): void {

    const pageUrl = this.getCurrentPageUrl();

    this.setSeoMetadata(pageUrl);

    this.setCanonicalUrl(pageUrl);

    this.addStructuredData(pageUrl);

  }

  // =====================================================
  // CURRENT PAGE URL
  // =====================================================

  private getCurrentPageUrl(): string {

    const location = this.document.defaultView?.location;

    if (!location) {
      return `${this.siteUrl}/about`;
    }

    return `${location.origin}${location.pathname}`;

  }

  // =====================================================
  // SEO: PAGE METADATA
  // =====================================================

  private setSeoMetadata(pageUrl: string): void {

    this.title.setTitle(this.pageTitle);

    this.meta.updateTag({
      name: 'description',
      content: this.pageDescription,
    });

    this.meta.updateTag({
      name: 'keywords',
      content:
        'About RLT Group, RLT Group of Companies, RLT Group History, RL Technologies, RLT Solutions, RLT Instrumentation, RLT Academy of Eexcellence, RLT Edzaro, Software Training Institute, IT Training Institute, Tally Training Institute, Authorised Tally Education Partner, TallyPrime Training, GST Training, Microsoft Office Training, SQL Training, Cybersecurity Training, AI Machine Learning Training, IoT Training',
    });

    this.meta.updateTag({
      name: 'robots',
      content: 'index, follow',
    });

    this.meta.updateTag({
      name: 'author',
      content: 'RLT Group',
    });

    this.meta.updateTag({
      name: 'content-language',
      content: 'en-IN',
    });

    // =================================================
    // OPEN GRAPH
    // =================================================

    this.meta.updateTag({
      property: 'og:title',
      content: this.pageTitle,
    });

    this.meta.updateTag({
      property: 'og:description',
      content: this.pageDescription,
    });

    this.meta.updateTag({
      property: 'og:type',
      content: 'website',
    });

    this.meta.updateTag({
      property: 'og:url',
      content: pageUrl,
    });

    this.meta.updateTag({
      property: 'og:site_name',
      content: 'RLT Group',
    });

    this.meta.updateTag({
      property: 'og:locale',
      content: 'en_IN',
    });

    // =================================================
    // TWITTER / X
    // =================================================

    this.meta.updateTag({
      name: 'twitter:card',
      content: 'summary_large_image',
    });

    this.meta.updateTag({
      name: 'twitter:title',
      content: this.pageTitle,
    });

    this.meta.updateTag({
      name: 'twitter:description',
      content: this.pageDescription,
    });

    // =================================================
    // BRAND THEME
    // =================================================

    this.meta.updateTag({
      name: 'theme-color',
      content: '#0b2a68',
    });

  }

  // =====================================================
  // CANONICAL URL
  // =====================================================

  private setCanonicalUrl(url: string): void {

    let link = this.document.querySelector<HTMLLinkElement>(
      "link[rel='canonical']",
    );

    if (!link) {

      link = this.renderer.createElement('link') as HTMLLinkElement;

      this.renderer.setAttribute(link, 'rel', 'canonical');

      this.renderer.appendChild(this.document.head, link);

    }

    this.renderer.setAttribute(link, 'href', url);

  }

  // =====================================================
  // STRUCTURED DATA
  // SEO + AEO + GEO
  // =====================================================

  private addStructuredData(pageUrl: string): void {

    const organizationId =
      `${this.siteUrl}/#organization`;

    const websiteId =
      `${this.siteUrl}/#website`;

    const edzaroId =
      `${this.siteUrl}/#rlt-edzaro`;

    const schemas: object[] = [

      // =================================================
      // RLT GROUP ORGANIZATION SCHEMA
      // =================================================

      {
        '@context': 'https://schema.org',

        '@type': 'Organization',

        '@id': organizationId,

        name: 'RLT Group',

        alternateName: 'RLT Groups',

        url: this.siteUrl,

        description:
          'RLT Group is a diversified organisation established in 1995, with work across instrumentation, industrial automation, water management solutions and education.',

        foundingDate: '1995',

        founder: {
          '@type': 'Person',
          name: 'Dr. G. P. Thirumurugan',
        },

        knowsAbout: [
          'Industrial automation and control solutions',
          'Precision engineering',
          'Instrumentation systems',
          'Water and wastewater management',
          'Solar energy and renewable power solutions',
          'Analytical instruments',
          'Calibration and instrument services',
          'Education and professional training',
          'Software and IT training',
          'TallyPrime',
          'GST accounting',
          'Payroll and taxation',
          'Microsoft Office',
          'SQL',
          'Cybersecurity',
          'Artificial Intelligence',
          'Machine Learning',
          'Internet of Things',
        ],

        subOrganization: [

          {
            '@type': 'Organization',

            name: 'RL Technologies',

            description:
              'Industrial automation and control solutions, precision engineering and instrumentation systems.',
          },

          {
            '@type': 'Organization',

            name: 'RLT Solutions',

            description:
              'Water and wastewater management projects, solar energy and renewable power solutions, and industrial automation and engineering projects.',
          },

          {
            '@type': 'Organization',

            name: 'RLT Instrumentation',

            description:
              'Manufacturing, sales, calibration and service of analytical instruments.',
          },

          {
            '@type': 'EducationalOrganization',

            name: 'RLT Academy of Eexcellence',

            description:
              'Education initiatives listed in the RLT Group profile, including schools, hotel management education, agriculture and horticulture education, and professional training.',
          },

          {
            '@type': 'EducationalOrganization',

            '@id': edzaroId,

            name: 'RLT Edzaro',

            url: this.siteUrl,

            description:
              'RLT Edzaro provides software and IT training and operates as an authorised partner of Tally Education for Tally-related training.',

            knowsAbout: [
              'Software training',
              'Information technology training',
              'Microsoft Office',
              'Structured Query Language',
              'Cybersecurity',
              'Artificial Intelligence',
              'Machine Learning',
              'Internet of Things',
              'TallyPrime',
              'GST accounting',
              'Accounting fundamentals',
              'Payroll management',
              'Taxation',
            ],

          },

        ],

      },

      // =================================================
      // RLT EDZARO EDUCATIONAL ORGANIZATION SCHEMA
      // =================================================

      {
        '@context': 'https://schema.org',

        '@type': 'EducationalOrganization',

        '@id': edzaroId,

        name: 'RLT Edzaro',

        url: this.siteUrl,

        description:
          'RLT Edzaro is a software and IT training institute and an authorised partner of Tally Education. Its learning areas include software applications, technology skills, TallyPrime, GST, accounting, payroll and taxation.',

        parentOrganization: {
          '@id': organizationId,
        },

        knowsAbout: [
          'Software training',
          'IT training',
          'Microsoft Office',
          'SQL',
          'Cybersecurity',
          'AI and Machine Learning',
          'Internet of Things',
          'TallyPrime',
          'GST',
          'Accounting',
          'Payroll',
          'Taxation',
        ],

      },

      // =================================================
      // WEBSITE SCHEMA
      // =================================================

      {
        '@context': 'https://schema.org',

        '@type': 'WebSite',

        '@id': websiteId,

        name: 'RLT Group',

        url: this.siteUrl,

        inLanguage: 'en-IN',

        publisher: {
          '@id': organizationId,
        },

      },

      // =================================================
      // ABOUT PAGE SCHEMA
      // =================================================

      {
        '@context': 'https://schema.org',

        '@type': 'AboutPage',

        '@id': `${pageUrl}#aboutpage`,

        name: 'About RLT Group and RLT Edzaro',

        url: pageUrl,

        description: this.pageDescription,

        inLanguage: 'en-IN',

        isPartOf: {
          '@id': websiteId,
        },

        mainEntity: {
          '@id': organizationId,
        },

        about: [
          {
            '@id': organizationId,
          },
          {
            '@id': edzaroId,
          },
        ],

      },

      // =================================================
      // FAQ SCHEMA: AEO
      // Must match FAQs visible in about.html.
      // =================================================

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

      // =================================================
      // BREADCRUMB SCHEMA
      // =================================================

      {
        '@context': 'https://schema.org',

        '@type': 'BreadcrumbList',

        itemListElement: [

          {
            '@type': 'ListItem',

            position: 1,

            name: 'Home',

            item: `${this.siteUrl}/`,
          },

          {
            '@type': 'ListItem',

            position: 2,

            name: 'About RLT Group',

            item: pageUrl,
          },

        ],

      },

    ];

    // =================================================
    // INJECT JSON-LD SCHEMAS
    // =================================================

    schemas.forEach((schema, index) => {

      const scriptId =
        `rlt-about-jsonld-${index}`;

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

  // =====================================================
  // SMOOTH SCROLL WITH HEADER OFFSET
  // =====================================================

  scrollToSection(
    sectionId: string,
    event?: Event,
  ): void {

    event?.preventDefault();

    const element =
      this.document.getElementById(sectionId);

    if (!element) {
      return;
    }

    const view =
      this.document.defaultView;

    if (!view) {
      element.scrollIntoView();
      return;
    }

    const headerOffset = 80;

    const elementPosition =
      element.getBoundingClientRect().top;

    const offsetPosition =
      elementPosition + view.scrollY - headerOffset;

    view.scrollTo({
      top: offsetPosition,
      behavior: 'smooth',
    });

  }

}
