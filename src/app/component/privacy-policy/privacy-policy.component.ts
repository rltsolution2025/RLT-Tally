import { DOCUMENT } from '@angular/common';
import {
  Component,
  OnInit,
  OnDestroy,
  inject,
} from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-privacy-policy',
  standalone: true,
  imports: [],
  templateUrl: './privacy-policy.component.html',
  styleUrl: './privacy-policy.component.css',
})
export class PrivacyPolicyComponent implements OnInit, OnDestroy {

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
  // INITIALIZE COMPONENT
  // =========================================================

  ngOnInit(): void {
    this.setPrivacyPolicySEO();
  }


  // =========================================================
  // SEO: PAGE TITLE AND META TAGS
  // =========================================================

  private setPrivacyPolicySEO(): void {

    const title =
      'Privacy Policy | RLT Edzaro Tally Academy';

    const description =
      'Read the RLT Edzaro Tally Academy Privacy Policy to understand how we collect, use, store and protect personal information, manage cookies, share data and handle privacy requests.';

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

    // Relevant page keywords
    this.metaService.updateTag({
      name: 'keywords',
      content:
        'RLT Edzaro Privacy Policy, Tally Academy Privacy Policy, data protection, personal information, privacy and confidentiality, cookies policy, student data protection',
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
    this.addPrivacyPolicyStructuredData(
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

      canonical =
        this.documentRef.createElement('link');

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

  private addPrivacyPolicyStructuredData(
    canonicalUrl: string,
    description: string,
  ): void {

    const organizationId =
      'https://rltedzaro.com/#organization';

    const websiteId =
      'https://rltedzaro.com/#website';

    const structuredData = {

      '@context': 'https://schema.org',

      '@graph': [

        // ===================================================
        // 1. RLT EDZARO EDUCATIONAL ORGANIZATION
        // ===================================================

        {
          '@type': 'EducationalOrganization',

          '@id': organizationId,

          name: 'RLT Edzaro Tally Academy',

          alternateName: 'RLT Edzaro',

          url: 'https://rltedzaro.com/',

          description:
            'RLT Edzaro Tally Academy provides educational and training programmes and handles student enquiries, enrolment information and academic records.',

          email: 'contact@rltedzaro.com',

          telephone: [
            '+919600681581',
            '+918925500513',
          ],

          contactPoint: [
            {
              '@type': 'ContactPoint',

              contactType: 'General Enquiries',

              email: 'contact@rltedzaro.com',

              telephone: '+919600681581',
            },
            {
              '@type': 'ContactPoint',

              contactType: 'Privacy Policy Enquiries',

              email: 'contact@rltedzaro.com',

              telephone: '+918925500513',
            },
          ],

        },


        // ===================================================
        // 2. WEBSITE
        // ===================================================

        {
          '@type': 'WebSite',

          '@id': websiteId,

          name: 'RLT Edzaro',

          url: 'https://rltedzaro.com/',

          publisher: {
            '@id': organizationId,
          },

          inLanguage: 'en-IN',
        },


        // ===================================================
        // 3. PRIVACY POLICY WEBPAGE
        // ===================================================

        {
          '@type': 'WebPage',

          '@id': `${canonicalUrl}#webpage`,

          url: canonicalUrl,

          name: 'Privacy Policy | RLT Edzaro Tally Academy',

          description,

          abstract:
            'The RLT Edzaro Tally Academy Privacy Policy explains the collection, use, storage, sharing, retention and protection of personal and academic information. It also describes user rights, cookies, third-party links and how to contact the Academy about privacy matters.',

          keywords: [
            'Privacy Policy',
            'RLT Edzaro Tally Academy',
            'Personal Information',
            'Data Collection',
            'Data Protection',
            'Data Retention',
            'Cookies',
            'User Privacy Rights',
          ],

          isPartOf: {
            '@id': websiteId,
          },

          about: {
            '@id': organizationId,
          },

          publisher: {
            '@id': organizationId,
          },

          inLanguage: 'en-IN',

          mainEntity: {
            '@id': `${canonicalUrl}#privacy-policy`,
          },

        },


        // ===================================================
        // 4. PRIVACY POLICY CONTENT
        // ===================================================

        {
          '@type': 'CreativeWork',

          '@id': `${canonicalUrl}#privacy-policy`,

          name: 'RLT Edzaro Tally Academy Privacy Policy',

          description:
            'Privacy policy covering personal information collection, data usage, information sharing, data retention, security safeguards, user rights, cookies, third-party links and policy updates.',

          about: {
            '@id': organizationId,
          },

          author: {
            '@id': organizationId,
          },

          publisher: {
            '@id': organizationId,
          },

          inLanguage: 'en-IN',

          genre: 'Privacy Policy',

        },


        // ===================================================
        // 5. BREADCRUMB STRUCTURED DATA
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

              name: 'Privacy Policy',

              item: canonicalUrl,
            },

          ],

        },

      ],

    };


    // =======================================================
    // REMOVE PREVIOUS STRUCTURED DATA
    // =======================================================

    this.documentRef
      .getElementById(
        'rlt-edzaro-privacy-policy-structured-data',
      )
      ?.remove();


    // =======================================================
    // ADD JSON-LD TO DOCUMENT HEAD
    // =======================================================

    const script =
      this.documentRef.createElement('script');

    script.id =
      'rlt-edzaro-privacy-policy-structured-data';

    script.type = 'application/ld+json';

    script.textContent =
      JSON.stringify(structuredData);

    this.documentRef.head.appendChild(script);

    this.schemaScript = script;
  }


  // =========================================================
  // CLEANUP
  // =========================================================

  ngOnDestroy(): void {

    // Remove structured data
    this.schemaScript?.remove();

    // Restore or remove canonical URL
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