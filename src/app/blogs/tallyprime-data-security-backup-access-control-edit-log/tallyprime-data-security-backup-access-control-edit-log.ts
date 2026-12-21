import { Component, OnInit } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { Inject } from '@angular/core';

@Component({
  standalone: true,
  imports: [RouterLink],
  selector: 'app-tallyprime-data-security-backup-access-control-edit-log',
  styleUrl: './tallyprime-data-security-backup-access-control-edit-log.css',
  templateUrl: './tallyprime-data-security-backup-access-control-edit-log.html',
})
export class TallyprimeDataSecurityBackupAccessControlEditLog implements OnInit {
  private readonly canonicalUrl = 'https://rltedzaro.com/tallyprime-data-security-backup-access-control-edit-log/';

  constructor(
    private readonly titleService: Title,
    private readonly metaService: Meta,
    @Inject(DOCUMENT) private readonly document: Document,
  ) { }

  ngOnInit(): void {
    const title = 'TallyPrime Data Security: Backup, Access Control & Edit Log';
    const description = 'Learn how to secure TallyPrime data using backups, user access control, and Edit Log. Follow these practical tips to protect your accounting records.';
    const keywords = 'TallyPrime data security, TallyPrime backup and restore, TallyPrime user access control, TallyPrime Edit Log, TallyPrime data backup, accounting data security';

    this.titleService.setTitle(title);
    this.metaService.updateTag({ name: 'description', content: description });
    this.metaService.updateTag({ name: 'keywords', content: keywords });
    this.metaService.updateTag({ name: 'robots', content: 'index, follow' });
    this.metaService.updateTag({ property: 'og:type', content: 'article' });
    this.metaService.updateTag({ property: 'og:title', content: title });
    this.metaService.updateTag({ property: 'og:description', content: description });
    this.metaService.updateTag({ property: 'og:url', content: this.canonicalUrl });
    this.metaService.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.metaService.updateTag({ name: 'twitter:title', content: title });
    this.metaService.updateTag({ name: 'twitter:description', content: description });
    this.setCanonicalUrl();
    this.setStructuredData();
  }

  scrollToSection(event: Event, sectionId: string): void {
    event.preventDefault();
    const section = this.document.getElementById(sectionId);
    section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  scrollToTop(event: Event): void {
    event.preventDefault();
    this.document.defaultView?.scrollTo({ top: 0, behavior: 'smooth' });
  }

  private setCanonicalUrl(): void {
    let canonical = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      this.document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', this.canonicalUrl);
  }

  private setStructuredData(): void {
    const articleSchema = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'TallyPrime Data Security: Backup, Access Control and Edit Log',
      description: 'Learn how to secure TallyPrime data using backups, user access control, and Edit Log.',
      mainEntityOfPage: this.canonicalUrl,
      publisher: {
        '@type': 'Organization',
        name: 'RLT Edzaro',
        url: 'https://rltedzaro.com/',
      },
    };

    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://rltedzaro.com/' },
        { '@type': 'ListItem', position: 2, name: 'TallyPrime Data Security', item: this.canonicalUrl },
      ],
    };

    const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{ "@type": "Question", "name": "How do I back up company data in TallyPrime?", "acceptedAnswer": { "@type": "Answer", "text": "Open TallyPrime, access the available Backup option, select the required company data, choose a destination folder, and complete the backup process. Verify that the backup was created successfully." } }, { "@type": "Question", "name": "What is the purpose of Edit Log in TallyPrime?", "acceptedAnswer": { "@type": "Answer", "text": "Edit Log helps users review recorded changes to supported transactions and records. It can support internal reviews and audit procedures, depending on the product version and configuration." } }, { "@type": "Question", "name": "Can I restrict employee access in TallyPrime?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. TallyPrime provides security controls that can be configured to manage user access and permissions. The available controls depend on the installed version and configuration." } }, { "@type": "Question", "name": "How often should I back up TallyPrime data?", "acceptedAnswer": { "@type": "Answer", "text": "For businesses that record transactions daily, an end-of-day backup is a sensible starting point. Businesses with high transaction volumes may need more frequent backups." } }, { "@type": "Question", "name": "Does TallyPrime Edit Log prevent unauthorized changes?", "acceptedAnswer": { "@type": "Answer", "text": "Edit Log is primarily intended to record or help review supported changes. It should not be treated as a substitute for user permissions, approval procedures, or other security controls." } }, { "@type": "Question", "name": "Can I restore deleted or lost TallyPrime data?", "acceptedAnswer": { "@type": "Answer", "text": "You may be able to recover data from an appropriate backup. The outcome depends on when the backup was created and which transactions were recorded afterward." } }, { "@type": "Question", "name": "Is TallyPrime data security important for small businesses?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Small businesses also handle sensitive financial records, customer information, supplier details, and tax-related data. Backups, controlled access, and transaction reviews can help protect this information." } }, { "@type": "Question", "name": "Should I learn TallyPrime data security as an accounting student?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Understanding backup procedures, user permissions, and transaction change history can help accounting students develop practical software skills that are useful in bookkeeping and accounting roles." } }] };
    this.upsertJsonLd('rlt-data-security-article-schema', articleSchema);
    this.upsertJsonLd('rlt-data-security-breadcrumb-schema', breadcrumbSchema);
    this.upsertJsonLd('rlt-data-security-faq-schema', faqSchema);
  }

  private upsertJsonLd(id: string, data: object): void {
    let script = this.document.getElementById(id) as HTMLScriptElement | null;
    if (!script) {
      script = this.document.createElement('script');
      script.type = 'application/ld+json';
      script.id = id;
      this.document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  }
}
