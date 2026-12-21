import {
  Component,
  AfterViewInit,
  OnDestroy,
  ElementRef,
  ViewChild
} from '@angular/core';

// IMPORTANT:
// Adjust this import path to the actual location of your Contact component.


import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Contact } from '../../component/contact/contact';

@Component({
  selector: 'app-sample-page-2',
  standalone: true,
  imports: [Contact],
  templateUrl: './sample-page-2.html',
  styleUrl: './sample-page-2.css'
})

export class SamplePage2 implements AfterViewInit, OnDestroy {

  @ViewChild('pageRoot')
  pageRoot!: ElementRef<HTMLElement>;

  contactModalOpen = false;

  private animationContext?: gsap.Context;

  /* =========================================================
     MARQUEE
  ========================================================= */

  marqueeItems = [
    'SEO',
    'GOOGLE ADS',
    'SOCIAL MEDIA',
    'CONTENT MARKETING',
    'AI MARKETING',
    'ANALYTICS',
    'EMAIL MARKETING',
    'PERFORMANCE MARKETING',

    'SEO',
    'GOOGLE ADS',
    'SOCIAL MEDIA',
    'CONTENT MARKETING',
    'AI MARKETING',
    'ANALYTICS',
    'EMAIL MARKETING',
    'PERFORMANCE MARKETING'
  ];

  /* =========================================================
     SKILLS
  ========================================================= */

  skills = [

    {
      number: '01',
      icon: '⌕',
      title: 'Search Engine Optimisation',
      text: 'Build organic visibility through keyword research, on-page optimisation, technical SEO and off-page strategies.',
      tag: 'SEO'
    },

    {
      number: '02',
      icon: '↗',
      title: 'Google Ads',
      text: 'Understand paid advertising, campaign structures, targeting, budget planning and optimisation.',
      tag: 'PPC'
    },

    {
      number: '03',
      icon: '◎',
      title: 'Social Media Marketing',
      text: 'Create social strategies, content calendars, engagement campaigns and platform-specific activities.',
      tag: 'SOCIAL'
    },

    {
      number: '04',
      icon: '✳',
      title: 'Content Marketing',
      text: 'Develop content ideas, storytelling, copywriting, creative planning and marketing calendars.',
      tag: 'CONTENT'
    },

    {
      number: '05',
      icon: '✉',
      title: 'Email Marketing',
      text: 'Understand email campaigns, audience segmentation, automation and communication strategies.',
      tag: 'EMAIL'
    },

    {
      number: '06',
      icon: '◈',
      title: 'Analytics & Reporting',
      text: 'Measure performance, analyse data, understand marketing KPIs and improve campaign outcomes.',
      tag: 'DATA'
    },

    {
      number: '07',
      icon: '✧',
      title: 'AI Marketing',
      text: 'Explore AI-assisted workflows for research, content ideation, campaign planning and productivity.',
      tag: 'AI'
    },

    {
      number: '08',
      icon: '▣',
      title: 'Marketing Strategy',
      text: 'Connect marketing channels, audience behaviour, campaign objectives and business outcomes.',
      tag: 'STRATEGY'
    }

  ];

  /* =========================================================
     PRACTICAL PROJECTS
  ========================================================= */

  projects = [

    'SEO website analysis',

    'Keyword research',

    'Social media content planning',

    'Google Ads campaign exercises',

    'Marketing analytics and reporting',

    'Digital campaign planning'

  ];

  /* =========================================================
     CURRICULUM
  ========================================================= */

  curriculum = [

    {
      number: '01',
      title: 'Digital Marketing Fundamentals',
      text: 'Understand the digital marketing ecosystem, customer journeys, online branding and digital strategy.'
    },

    {
      number: '02',
      title: 'Search Engine Optimisation',
      text: 'Explore keyword research, on-page SEO, technical SEO, off-page SEO and organic visibility.'
    },

    {
      number: '03',
      title: 'Social Media Marketing',
      text: 'Create social media strategies, content plans, engagement campaigns and platform-specific creatives.'
    },

    {
      number: '04',
      title: 'Google Ads & PPC',
      text: 'Learn campaign structures, search advertising, targeting, budget planning and optimisation.'
    },

    {
      number: '05',
      title: 'Content Marketing',
      text: 'Plan content, build marketing calendars, create compelling copy and develop content strategies.'
    },

    {
      number: '06',
      title: 'Email Marketing',
      text: 'Understand email campaigns, audience segmentation, automation and campaign performance.'
    },

    {
      number: '07',
      title: 'Analytics & Reporting',
      text: 'Track campaigns, interpret data, analyse audience behaviour and understand marketing KPIs.'
    },

    {
      number: '08',
      title: 'AI in Digital Marketing',
      text: 'Use AI-assisted workflows for research, content ideation, campaign planning and productivity.'
    },

    {
      number: '09',
      title: 'Real-Time Projects',
      text: 'Build campaign experience through practical assignments, projects and marketing simulations.'
    }

  ];

  /* =========================================================
     CAREER ROLES
  ========================================================= */

  careerRoles = [

    'Digital Marketing Executive',

    'SEO Specialist',

    'Social Media Manager',

    'Performance Marketing Executive',

    'Content Marketing Executive',

    'Google Ads Specialist',

    'Marketing Analyst',

    'Digital Marketing Freelancer'

  ];

  /* =========================================================
     INITIALIZATION
  ========================================================= */

  ngAfterViewInit(): void {

    gsap.registerPlugin(ScrollTrigger);

    this.initializeAnimations();

  }

  /* =========================================================
     GSAP ANIMATIONS
  ========================================================= */

  private initializeAnimations(): void {

    if (!this.pageRoot) {
      return;
    }

    const root = this.pageRoot.nativeElement;

    this.animationContext = gsap.context(() => {

      /* HERO ANIMATION */

      const heroTimeline = gsap.timeline({
        defaults: {
          ease: 'power3.out'
        }
      });

      heroTimeline

        .from('.dm-eyebrow', {
          y: 25,
          opacity: 0,
          duration: 0.7
        })

        .from('.dm-title-line', {
          y: 70,
          opacity: 0,
          stagger: 0.15,
          duration: 0.8
        }, '-=0.2')

        .from('.dm-hero-description', {
          y: 25,
          opacity: 0,
          duration: 0.7
        }, '-=0.3')

        .from('.dm-hero-actions', {
          y: 20,
          opacity: 0,
          duration: 0.6
        }, '-=0.2')

        .from('.dm-hero-bottom-note', {
          y: 20,
          opacity: 0,
          duration: 0.6
        }, '-=0.2');

      /* HERO VISUAL */

      gsap.from('.dm-hero-visual', {

        opacity: 0,

        scale: 0.9,

        duration: 1.2,

        ease: 'power3.out',

        delay: 0.2

      });

      /* GRAPHIC FLOAT */

      gsap.to('.dm-graphic-center', {

        y: -10,

        duration: 3,

        repeat: -1,

        yoyo: true,

        ease: 'sine.inOut'

      });

      gsap.to('.dm-graphic-node', {

        y: -8,

        duration: 3.5,

        repeat: -1,

        yoyo: true,

        stagger: 0.4,

        ease: 'sine.inOut'

      });

      /* ORBIT */

      gsap.to('.dm-orbit-2', {

        rotation: 360,

        duration: 40,

        repeat: -1,

        ease: 'none'

      });

      /* PERFORMANCE CARD */

      gsap.from('.dm-performance-card', {

        y: 40,

        opacity: 0,

        duration: 1,

        ease: 'power3.out',

        delay: 0.7

      });

      /* SECTION REVEALS */

      gsap.utils.toArray<HTMLElement>('.reveal').forEach((element) => {

        gsap.fromTo(

          element,

          {
            y: 40,
            opacity: 0
          },

          {
            y: 0,
            opacity: 1,

            duration: 0.8,

            ease: 'power3.out',

            scrollTrigger: {

              trigger: element,

              start: 'top 85%',

              toggleActions: 'play none none none'

            }

          }

        );

      });

      /* SKILL CARDS */

      gsap.utils.toArray<HTMLElement>('.dm-skill-card').forEach((card, index) => {

        gsap.from(card, {

          y: 50,

          opacity: 0,

          duration: 0.8,

          delay: index * 0.05,

          ease: 'power3.out',

          scrollTrigger: {

            trigger: card,

            start: 'top 85%',

            toggleActions: 'play none none none'

          }

        });

      });

      /* CURRICULUM CARDS */

      gsap.utils.toArray<HTMLElement>('.dm-module-card').forEach((card, index) => {

        gsap.from(card, {

          y: 40,

          opacity: 0,

          duration: 0.7,

          delay: index * 0.08,

          ease: 'power3.out',

          scrollTrigger: {

            trigger: card,

            start: 'top 85%',

            toggleActions: 'play none none none'

          }

        });

      });

      /* CAREER LIST */

      gsap.utils.toArray<HTMLElement>('.dm-career-item').forEach((item, index) => {

        gsap.from(item, {

          x: 40,

          opacity: 0,

          duration: 0.7,

          delay: index * 0.05,

          ease: 'power3.out',

          scrollTrigger: {

            trigger: item,

            start: 'top 85%',

            toggleActions: 'play none none none'

          }

        });

      });

      /* PROJECT VISUAL */

      gsap.from('.dm-project-window', {

        scale: 0.9,

        opacity: 0,

        duration: 1,

        ease: 'power3.out',

        scrollTrigger: {

          trigger: '.dm-project-visual',

          start: 'top 80%',

          toggleActions: 'play none none none'

        }

      });

      /* PROJECT NOTE FLOAT */

      gsap.to('.dm-project-floating-note', {

        y: -8,

        duration: 2.5,

        repeat: -1,

        yoyo: true,

        ease: 'sine.inOut'

      });

      /* CTA */

      gsap.from('.dm-final-cta-content', {

        y: 50,

        opacity: 0,

        duration: 1,

        ease: 'power3.out',

        scrollTrigger: {

          trigger: '.dm-final-cta',

          start: 'top 80%',

          toggleActions: 'play none none none'

        }

      });

      /* SCROLL PROGRESS */

      ScrollTrigger.create({

        trigger: root,

        start: 'top top',

        end: 'bottom bottom',

        onUpdate: (self) => {

          const progress = self.progress * 100;

          root.style.setProperty(
            '--dm-scroll-progress',
            `${progress}%`
          );

        }

      });

    }, root);

    ScrollTrigger.refresh();

  }

  /* =========================================================
     CONTACT MODAL
  ========================================================= */

  openContact(): void {

    this.contactModalOpen = true;

    document.body.style.overflow = 'hidden';

  }

  closeContact(): void {

    this.contactModalOpen = false;

    document.body.style.overflow = '';

  }

  /* =========================================================
     SCROLL TO ENROLLMENT
     Kept for convenience if you want to use it elsewhere.
  ========================================================= */

  scrollToEnrollment(): void {

    this.openContact();

  }

  /* =========================================================
     CLEANUP
  ========================================================= */

  ngOnDestroy(): void {

    this.animationContext?.revert();

    ScrollTrigger.getAll().forEach((trigger) => {

      trigger.kill();

    });

    document.body.style.overflow = '';

  }

}