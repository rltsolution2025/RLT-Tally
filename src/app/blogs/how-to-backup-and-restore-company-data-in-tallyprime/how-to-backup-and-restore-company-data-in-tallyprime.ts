import { Component, DOCUMENT, OnDestroy, OnInit, Renderer2, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-how-to-backup-and-restore-company-data-in-tallyprime',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './how-to-backup-and-restore-company-data-in-tallyprime.html',
  styleUrl: './how-to-backup-and-restore-company-data-in-tallyprime.css',
})
export class HowToBackupAndRestoreCompanyDataInTallyprime implements OnInit, OnDestroy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly renderer = inject(Renderer2);
  private readonly document = inject(DOCUMENT);
  private jsonLdScript?: HTMLScriptElement;
  private canonicalLink?: HTMLLinkElement;

  private readonly pageUrl =
    'https://rltedzaro.com/how-to-backup-and-restore-company-data-in-tallyprime/';
  private readonly pageTitle =
    'How to Backup and Restore Company Data in TallyPrime: Step-by-Step Guide';
  private readonly pageDescription =
    'Learn how to backup and restore company data in TallyPrime with step-by-step instructions, practical tips, scheduled backups, and data security best practices.';

  private readonly faqs = [
    {
      question: "How do I take a backup in TallyPrime?",
      answer: "In TallyPrime Release 7.0, go to Alt+Y (Data) → Backup & Restore → Backup. Select the company, choose the destination, and confirm the operation. The menu may differ in earlier releases.",
    },
    {
      question: "How do I restore company data in TallyPrime?",
      answer: "Go to Alt+Y (Data) → Backup & Restore → Restore in Release 7.0. Select the backup source, company, and appropriate backup version. Choose a destination and confirm the restore operation.",
    },
    {
      question: "Can I restore TallyPrime data on another computer?",
      answer: "Yes. You can generally restore compatible company data on another computer by making the backup available on that system and using TallyPrime's restore feature. Check compatibility, data paths, and any required passwords before restoring.",
    },
    {
      question: "How often should I back up TallyPrime data?",
      answer: "The frequency depends on how often your company data changes. Daily backups may suit many businesses, while businesses with high transaction volumes may need more frequent backups. Scheduled backups can help maintain consistency.",
    },
    {
      question: "Can I back up multiple companies in TallyPrime?",
      answer: "Yes. TallyPrime supports backing up multiple companies, subject to the available options in your version. Select the required companies or use the relevant option to include all companies.",
    },
    {
      question: "Can I restore a backup without deleting my existing company data?",
      answer: "You can reduce the risk of overwriting existing data by restoring to a separate destination, where supported. If TallyPrime prompts you to replace an existing company folder, review the implications before proceeding.",
    },
    {
      question: "Does TallyPrime support cloud backup?",
      answer: "TallyPrime Release 7.0 supports TallyDrive backup and restore, subject to applicable service and account requirements. Other releases may have different backup options.",
    },
    {
      question: "What should I do if my TallyPrime backup fails?",
      answer: "Check the destination path, available storage, folder permissions, and any error messages. Confirm whether the backup completed and consult the relevant TallyHelp documentation if the issue continues.",
    },
    {
      question: "Is taking a backup the same as exporting data?",
      answer: "No. A backup is intended to preserve company data for recovery, while exporting is generally used to share reports or data in supported formats. Exported reports should not be treated as a complete replacement for a company backup.",
    },
    {
      question: "Why should accounting students learn backup and restore in TallyPrime?",
      answer: "Accountants need to understand not only how to record transactions but also how to protect and recover accounting data. Backup and restore skills are useful for practical accounting work and routine data management.",
    },
  ];

  ngOnInit(): void {
    this.title.setTitle(this.pageTitle);
    this.meta.updateTag({ name: 'description', content: this.pageDescription });
    this.meta.updateTag({
      name: 'keywords',
      content:
        'How to backup and restore company data in TallyPrime, TallyPrime data backup and restore, how to take backup in TallyPrime, how to restore company data in TallyPrime, TallyPrime company data recovery, TallyPrime backup settings, TallyPrime accounting data security',
    });
    this.meta.updateTag({ name: 'robots', content: 'index, follow' });
    this.meta.updateTag({ property: 'og:type', content: 'article' });
    this.meta.updateTag({ property: 'og:title', content: this.pageTitle });
    this.meta.updateTag({ property: 'og:description', content: this.pageDescription });
    this.meta.updateTag({ property: 'og:url', content: this.pageUrl });
    this.meta.updateTag({ property: 'og:site_name', content: 'RLT Edzaro' });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: this.pageTitle });
    this.meta.updateTag({ name: 'twitter:description', content: this.pageDescription });

    this.setCanonicalUrl();
    this.addStructuredData();
  }

  ngOnDestroy(): void {
    if (this.jsonLdScript?.parentNode) {
      this.renderer.removeChild(this.document.head, this.jsonLdScript);
    }
  }

  scrollToSection(event: Event, sectionId: string): void {
    event.preventDefault();
    const section = this.document.getElementById(sectionId);
    if (!section) return;

    const view = this.document.defaultView;
    if (!view) return;

    const headerOffset = 24;
    const targetTop = section.getBoundingClientRect().top + view.scrollY - headerOffset;
    view.scrollTo({ top: targetTop, behavior: 'smooth' });
  }

  scrollToTop(event: Event): void {
    event.preventDefault();
    this.document.defaultView?.scrollTo({ top: 0, behavior: 'smooth' });
  }

  private setCanonicalUrl(): void {
    this.canonicalLink =
      this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]') ?? undefined;

    if (!this.canonicalLink) {
      this.canonicalLink = this.renderer.createElement('link') as HTMLLinkElement;
      this.renderer.setAttribute(this.canonicalLink, 'rel', 'canonical');
      this.renderer.appendChild(this.document.head, this.canonicalLink);
    }

    this.renderer.setAttribute(this.canonicalLink, 'href', this.pageUrl);
  }

  private addStructuredData(): void {
    const structuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          headline: this.pageTitle,
          description: this.pageDescription,
          mainEntityOfPage: this.pageUrl,
          url: this.pageUrl,
          author: { '@type': 'Organization', name: 'RLT Edzaro' },
          publisher: {
            '@type': 'Organization',
            name: 'RLT Edzaro',
            url: 'https://rltedzaro.com/',
          },
          articleSection: 'TallyPrime Accounting and Data Management',
          keywords: [
            'TallyPrime data backup and restore',
            'How to take backup in TallyPrime',
            'How to restore company data in TallyPrime',
            'TallyPrime company data recovery',
            'TallyPrime accounting data security',
          ],
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://rltedzaro.com/' },
            { '@type': 'ListItem', position: 2, name: 'Blogs', item: 'https://rltedzaro.com/blogs' },
            { '@type': 'ListItem', position: 3, name: this.pageTitle, item: this.pageUrl },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: this.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        },
      ],
    };

    this.jsonLdScript = this.renderer.createElement('script') as HTMLScriptElement;
    this.renderer.setAttribute(this.jsonLdScript, 'type', 'application/ld+json');
    this.renderer.appendChild(
      this.jsonLdScript,
      this.renderer.createText(JSON.stringify(structuredData)),
    );
    this.renderer.appendChild(this.document.head, this.jsonLdScript);
  }
}
