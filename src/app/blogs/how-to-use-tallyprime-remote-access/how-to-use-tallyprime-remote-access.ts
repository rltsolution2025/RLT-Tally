import { Component, Inject, OnInit } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-how-to-use-tallyprime-remote-access',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './how-to-use-tallyprime-remote-access.html',
  styleUrl: './how-to-use-tallyprime-remote-access.css',
})
export class HowToUseTallyprimeRemoteAccess implements OnInit {
  private readonly pageTitle = 'How to Use TallyPrime Remote Access: Step-by-Step Guide';
  private readonly pageDescription = 'Learn how to use TallyPrime Remote Access with this step-by-step guide. Explore setup, user permissions, benefits, troubleshooting and security tips.';
  private readonly canonicalUrl = 'https://rltedzaro.com/how-to-use-tallyprime-remote-access/';

  constructor(
    private readonly title: Title,
    private readonly meta: Meta,
    @Inject(DOCUMENT) private readonly document: Document,
  ) { }

  ngOnInit(): void {
    this.title.setTitle(this.pageTitle);
    this.meta.updateTag({ name: 'description', content: this.pageDescription });
    this.meta.updateTag({ name: 'keywords', content: 'TallyPrime Remote Access, TallyPrime remote access setup, TallyPrime access from home, Tally.NET remote access, TallyPrime remote access problems' });
    this.meta.updateTag({ property: 'og:type', content: 'article' });
    this.meta.updateTag({ property: 'og:title', content: this.pageTitle });
    this.meta.updateTag({ property: 'og:description', content: this.pageDescription });
    this.meta.updateTag({ property: 'og:url', content: this.canonicalUrl });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: this.pageTitle });
    this.meta.updateTag({ name: 'twitter:description', content: this.pageDescription });

    let canonical = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      this.document.head.appendChild(canonical);
    }
    canonical.href = this.canonicalUrl;

    this.addStructuredData('remote-access-article-schema', this.getArticleSchema());
    this.addStructuredData('remote-access-breadcrumb-schema', this.getBreadcrumbSchema());
    this.addStructuredData('remote-access-faq-schema', this.getFaqSchema());
  }

  scrollToSection(event: Event, sectionId: string): void {
    event.preventDefault();
    const target = this.document.getElementById(sectionId);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  scrollToTop(event: Event): void {
    event.preventDefault();
    this.document.defaultView?.scrollTo({ top: 0, behavior: 'smooth' });
  }

  private addStructuredData(id: string, data: Record<string, unknown>): void {
    let script = this.document.getElementById(id) as HTMLScriptElement | null;
    if (!script) {
      script = this.document.createElement('script');
      script.type = 'application/ld+json';
      script.id = id;
      this.document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  }

  private getArticleSchema(): Record<string, unknown> {
    return {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: this.pageTitle,
      description: this.pageDescription,
      mainEntityOfPage: this.canonicalUrl,
      author: { '@type': 'Organization', name: 'RLT Edzaro' },
      publisher: { '@type': 'Organization', name: 'RLT Edzaro', url: 'https://rltedzaro.com/' },
    };
  }

  private getBreadcrumbSchema(): Record<string, unknown> {
    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://rltedzaro.com/' },
        { '@type': 'ListItem', position: 2, name: 'Blogs', item: 'https://rltedzaro.com/blogs' },
        { '@type': 'ListItem', position: 3, name: 'How to Use TallyPrime Remote Access', item: this.canonicalUrl },
      ],
    };
  }

  private getFaqSchema(): Record<string, unknown> {
    const questions = [
      ['Can I use TallyPrime Remote Access from home?', 'Yes. You can access your company data from home if remote access is configured, you have the required user permissions, and the office system and remote computer meet the connectivity requirements.'],
      ['Do I need an internet connection for TallyPrime Remote Access?', 'Yes. An internet connection is required on the office system and the remote computer to use this feature.'],
      ['Do I need TSS for TallyPrime Remote Access?', 'Yes. An active Tally Software Services (TSS) subscription is required for the standard Tally.NET Remote Access feature.'],
      ['Can multiple users access TallyPrime remotely?', 'Yes. Multiple authorised users can be configured for remote access. The number of users supported depends on the applicable licence, usage policy, and configuration.'],
      ['Can I access TallyPrime from a laptop?', 'Yes. You can use a laptop with TallyPrime installed and an internet connection, provided the required remote-access configuration and user permissions are in place.'],
      ['Is TallyPrime Remote Access secure?', 'TallyPrime provides controls for managing company access and user permissions. Businesses should also use strong passwords, restrict permissions, and regularly review authorised users to protect their accounting information.'],
      ['Can I access TallyPrime reports remotely?', 'Yes. You can view permitted reports through remote access. You can also use the separate Reports in Browser feature when you mainly need to view reports through a web browser.'],
      ['What should I do if TallyPrime Remote Access is not working?', "Check the internet connection, confirm that the company is connected to Tally.NET, verify the user's credentials and permissions, and ensure that the office and remote systems use compatible TallyPrime releases."],
    ];

    return {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: questions.map(([question, answer]) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    };
  }
}
