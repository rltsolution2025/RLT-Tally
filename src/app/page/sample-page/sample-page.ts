
import {
  Component,
  AfterViewInit,
  OnDestroy,
  ElementRef,
  ViewChild
} from '@angular/core';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import {
  faArrowRight,
  faArrowUp,
  faArrowDown,
  faCalculator,
  faChartLine,
  faCheck,
  faCheckCircle,
  faFileInvoice,
  faBookOpen,
  faLaptop,
  faBuilding,
  faCoins,
  faBriefcase,
  faDatabase,
  faMoneyBillWave,
  faBoxesStacked,
  faReceipt,
  faScaleBalanced,
  faWallet,
  faChartPie,
  faUsers,
  faClipboardList,
  faPercent,
  faLayerGroup,
  faLandmark,
  faCreditCard,
  faGraduationCap,
  faBullseye,
  faLightbulb,
  faFileCircleCheck
} from '@fortawesome/free-solid-svg-icons';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-sample-page',
  standalone: true,
  imports: [FontAwesomeModule],
  templateUrl: './sample-page.html',
  styleUrl: './sample-page.css'
})
export class SamplePage implements AfterViewInit, OnDestroy {

  @ViewChild('pageRoot', { static: false })
  pageRoot!: ElementRef<HTMLElement>;

  /* =========================================================
     ICONS
  ========================================================= */

  faArrowRight = faArrowRight;
  faArrowUp = faArrowUp;
  faArrowDown = faArrowDown;

  faCalculator = faCalculator;
  faChartLine = faChartLine;
  faCheck = faCheck;
  faCheckCircle = faCheckCircle;
  faFileInvoice = faFileInvoice;

  faBookOpen = faBookOpen;
  faLaptop = faLaptop;
  faBuilding = faBuilding;
  faCoins = faCoins;
  faBriefcase = faBriefcase;

  faDatabase = faDatabase;
  faMoneyBillWave = faMoneyBillWave;
  faBoxesStacked = faBoxesStacked;
  faReceipt = faReceipt;
  faScaleBalanced = faScaleBalanced;
  faWallet = faWallet;
  faChartPie = faChartPie;
  faUsers = faUsers;
  faClipboardList = faClipboardList;
  faPercent = faPercent;
  faLayerGroup = faLayerGroup;
  faLandmark = faLandmark;
  faCreditCard = faCreditCard;
  faGraduationCap = faGraduationCap;
  faBullseye = faBullseye;
  faLightbulb = faLightbulb;
  faFileCircleCheck = faFileCircleCheck;

  /* =========================================================
     SKILLS
  ========================================================= */

  skills: string[] = [
    'Accounting Fundamentals',
    'Ledger & Groups',
    'Journal Entries',
    'Purchase & Sales',
    'Inventory Management',
    'GST Accounting',
    'Banking & Reconciliation',
    'Payroll Fundamentals',
    'Financial Statements',
    'Profit & Loss Analysis',
    'Balance Sheet',
    'Business Reporting'
  ];

  /* =========================================================
     CURRICULUM MODULES
  ========================================================= */

  modules = [
    {
      number: '01',
      title: 'Accounting Fundamentals',
      description:
        'Understand accounting principles, transactions, debit, credit and the accounting cycle.',
      icon: faBookOpen
    },
    {
      number: '02',
      title: 'Accounting Groups & Ledgers',
      description:
        'Learn ledger creation, account groups and the structure of accounting records.',
      icon: faLayerGroup
    },
    {
      number: '03',
      title: 'Business Transactions',
      description:
        'Practise journal entries, receipts, payments, sales and purchase transactions.',
      icon: faReceipt
    },
    {
      number: '04',
      title: 'Inventory Management',
      description:
        'Understand stock groups, stock items, units, purchases and inventory movement.',
      icon: faBoxesStacked
    },
    {
      number: '05',
      title: 'GST Accounting',
      description:
        'Explore GST configuration, tax transactions, GST sales and purchase entries.',
      icon: faPercent
    },
    {
      number: '06',
      title: 'Banking & Reconciliation',
      description:
        'Understand banking transactions, bank records and reconciliation processes.',
      icon: faLandmark
    },
    {
      number: '07',
      title: 'Financial Reporting',
      description:
        'Learn to understand Profit and Loss, Balance Sheet and financial reports.',
      icon: faChartPie
    },
    {
      number: '08',
      title: 'Payroll Fundamentals',
      description:
        'Explore employee records, payroll basics and salary-related accounting.',
      icon: faUsers
    },
    {
      number: '09',
      title: 'Business Analysis',
      description:
        'Understand business financial information and use reports for analysis.',
      icon: faChartLine
    }
  ];

  /* =========================================================
     CAREER ROLES
  ========================================================= */

  careerRoles: string[] = [
    'Junior Accountant',
    'Accounts Assistant',
    'Billing Executive',
    'Accounts Executive',
    'GST Assistant',
    'Inventory Accountant',
    'Payroll Assistant',
    'Finance Assistant'
  ];

  /* =========================================================
     GSAP VARIABLES
  ========================================================= */

  private gsapContext?: gsap.Context;

  private hoverListeners: Array<{
    element: HTMLElement;
    enter: EventListener;
    leave: EventListener;
  }> = [];

  private initialized = false;

  /* =========================================================
     INITIALIZATION
  ========================================================= */

  ngAfterViewInit(): void {

    if (this.initialized) {
      return;
    }

    this.initialized = true;

    gsap.registerPlugin(ScrollTrigger);

    const root = this.pageRoot?.nativeElement;

    if (!root) {
      console.warn('Landing page root element was not found.');
      return;
    }

    try {

      this.gsapContext = gsap.context(() => {

        this.heroAnimation();

        this.floatingAnimation();

        this.revealAnimation();

        this.staggerAnimation();

        this.chartAnimation();

        this.parallaxAnimation();

        this.hoverAnimation();

        this.progressAnimation();

        this.counterAnimation();

      }, root);

      ScrollTrigger.refresh();

    } catch (error) {

      console.error('GSAP initialization error:', error);

      this.makeContentVisible(root);

    }

  }

  /* =========================================================
     HERO ANIMATION
  ========================================================= */

  private heroAnimation(): void {

    const timeline = gsap.timeline({
      defaults: {
        ease: 'power3.out'
      }
    });

    timeline.fromTo(
      '.hero-label',
      {
        opacity: 0,
        y: 20
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.5
      }
    );

    timeline.fromTo(
      '.hero-title',
      {
        opacity: 0,
        y: 60
      },
      {
        opacity: 1,
        y: 0,
        duration: 1
      },
      '-=0.2'
    );

    timeline.fromTo(
      '.hero-description',
      {
        opacity: 0,
        y: 30
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.7
      },
      '-=0.5'
    );

    timeline.fromTo(
      '.hero-buttons',
      {
        opacity: 0,
        y: 25
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.6
      },
      '-=0.3'
    );

    timeline.fromTo(
      '.hero-stats',
      {
        opacity: 0,
        y: 25
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.6
      },
      '-=0.3'
    );

    timeline.fromTo(
      '.hero-visual',
      {
        opacity: 0,
        scale: 0.85,
        x: 40
      },
      {
        opacity: 1,
        scale: 1,
        x: 0,
        duration: 1.1
      },
      '-=0.8'
    );

  }

  /* =========================================================
     FLOATING ANIMATIONS
  ========================================================= */

  private floatingAnimation(): void {

    gsap.to('.float-one', {
      y: -18,
      rotation: 2,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    gsap.to('.float-two', {
      y: 15,
      rotation: -2,
      duration: 3.4,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    gsap.to('.float-three', {
      y: -12,
      rotation: 3,
      duration: 2.8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    gsap.to('.hero-orb', {
      scale: 1.12,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    gsap.to('.coin-stack', {
      y: -14,
      rotation: 4,
      duration: 2.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    gsap.to('.hero-decoration', {
      rotation: 360,
      duration: 40,
      repeat: -1,
      ease: 'none'
    });

  }

  /* =========================================================
     REVEAL ANIMATION
     DOWN SCROLL = SHOW
     UP SCROLL = REVERSE
  ========================================================= */

  private revealAnimation(): void {

    gsap.utils.toArray<HTMLElement>('.reveal').forEach((element) => {

      gsap.fromTo(
        element,
        {
          opacity: 0,
          y: 60
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',

          scrollTrigger: {
            trigger: element,
            start: 'top 88%',
            toggleActions: 'play reverse play reverse'
          }
        }
      );

    });

  }

  /* =========================================================
     STAGGER ANIMATION
  ========================================================= */

  private staggerAnimation(): void {

    gsap.utils.toArray<HTMLElement>('.stagger-container').forEach((container) => {

      const items = container.querySelectorAll('.stagger-item');

      if (!items.length) {
        return;
      }

      gsap.fromTo(
        items,
        {
          opacity: 0,
          y: 45
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',

          scrollTrigger: {
            trigger: container,
            start: 'top 85%',
            toggleActions: 'play reverse play reverse'
          }
        }
      );

    });

  }

  /* =========================================================
     CHART ANIMATION
  ========================================================= */

  private chartAnimation(): void {

    gsap.fromTo(
      '.chart-line',
      {
        strokeDasharray: 1200,
        strokeDashoffset: 1200
      },
      {
        strokeDashoffset: 0,
        duration: 2.4,
        ease: 'power2.out',

        scrollTrigger: {
          trigger: '.dashboard',
          start: 'top 80%',
          toggleActions: 'play reverse play reverse'
        }
      }
    );

    gsap.fromTo(
      '.chart-bar',
      {
        scaleY: 0,
        transformOrigin: 'bottom'
      },
      {
        scaleY: 1,
        stagger: 0.12,
        duration: 0.8,
        ease: 'power3.out',

        scrollTrigger: {
          trigger: '.chart-bars',
          start: 'top 85%',
          toggleActions: 'play reverse play reverse'
        }
      }
    );

  }

  /* =========================================================
     PARALLAX
  ========================================================= */

  private parallaxAnimation(): void {

    gsap.to('.about-orb', {
      y: -100,
      rotation: 20,
      ease: 'none',

      scrollTrigger: {
        trigger: '.about-section',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
      }
    });

    gsap.to('.curriculum-orb', {
      y: -100,
      ease: 'none',

      scrollTrigger: {
        trigger: '.curriculum-section',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
      }
    });

    gsap.to('.practical-orb', {
      y: -80,
      rotation: -15,
      ease: 'none',

      scrollTrigger: {
        trigger: '.practical-section',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
      }
    });

  }

  /* =========================================================
     HOVER ANIMATION
  ========================================================= */

  private hoverAnimation(): void {

    gsap.utils.toArray<HTMLElement>('.hover-card').forEach((card) => {

      const enter: EventListener = () => {

        gsap.to(card, {
          y: -8,
          duration: 0.25,
          ease: 'power2.out'
        });

      };

      const leave: EventListener = () => {

        gsap.to(card, {
          y: 0,
          duration: 0.25,
          ease: 'power2.out'
        });

      };

      card.addEventListener('mouseenter', enter);

      card.addEventListener('mouseleave', leave);

      this.hoverListeners.push({
        element: card,
        enter,
        leave
      });

    });

  }

  /* =========================================================
     SCROLL PROGRESS
  ========================================================= */

  private progressAnimation(): void {

    gsap.fromTo(
      '.scroll-progress',
      {
        scaleX: 0
      },
      {
        scaleX: 1,
        transformOrigin: 'left',
        ease: 'none',

        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.25
        }
      }
    );

  }

  /* =========================================================
     COUNTER ANIMATION
  ========================================================= */

  private counterAnimation(): void {

    gsap.utils.toArray<HTMLElement>('.counter').forEach((counter) => {

      const target = Number(counter.dataset['count'] || 0);

      if (!target) {
        return;
      }

      const number = {
        value: 0
      };

      gsap.to(number, {
        value: target,
        duration: 2,
        ease: 'power2.out',

        scrollTrigger: {
          trigger: counter,
          start: 'top 85%',
          toggleActions: 'play reverse play reverse'
        },

        onUpdate: () => {

          counter.textContent = Math.round(number.value).toString();

        }

      });

    });

  }

  /* =========================================================
     SCROLL TO ENROLLMENT
  ========================================================= */

  scrollToEnrollment(): void {

    const enrollment = document.getElementById('enrollment');

    if (enrollment) {

      enrollment.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });

    }

  }

  /* =========================================================
     FALLBACK VISIBILITY
  ========================================================= */

  private makeContentVisible(root: HTMLElement): void {

    const elements = root.querySelectorAll<HTMLElement>(
      '.hero-label, .hero-title, .hero-description, ' +
      '.hero-buttons, .hero-stats, .hero-visual, ' +
      '.dashboard, .floating-card, .coin-stack, .reveal, .stagger-item'
    );

    elements.forEach((element) => {

      element.style.opacity = '1';

      element.style.visibility = 'visible';

      element.style.transform = 'none';

    });

  }

  /* =========================================================
     CLEANUP
  ========================================================= */

  ngOnDestroy(): void {

    this.hoverListeners.forEach(({ element, enter, leave }) => {

      element.removeEventListener('mouseenter', enter);

      element.removeEventListener('mouseleave', leave);

    });

    this.hoverListeners = [];

    this.gsapContext?.revert();

    ScrollTrigger.getAll().forEach((trigger) => {

      if (this.pageRoot?.nativeElement.contains(trigger.trigger as Node)) {
        trigger.kill();
      }

    });

  }

}
