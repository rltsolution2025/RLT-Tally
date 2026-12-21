import { Component, DOCUMENT, OnDestroy, OnInit, Renderer2, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-import-excel-data-into-tallyprime',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './import-excel-data-into-tallyprime.html',
  styleUrl: './import-excel-data-into-tallyprime.css',
})
export class ImportExcelDataIntoTallyprime implements OnInit, OnDestroy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly renderer = inject(Renderer2);
  private readonly document = inject(DOCUMENT);
  private jsonLdScript?: HTMLScriptElement;
  private canonicalLink?: HTMLLinkElement;

  private readonly pageUrl = 'https://rltedzaro.com/import-excel-data-into-tallyprime/';
  private readonly pageTitle = 'How to Import Excel Data into TallyPrime: Step-by-Step Guide';
  private readonly pageDescription = 'Learn how to import Excel data into TallyPrime step by step. Discover Excel templates, mapping, ledger imports, voucher imports, and common errors.';

  private readonly faqs = [
    {
      question: 'Can I import Excel data directly into TallyPrime?',
      answer: 'Yes. TallyPrime supports importing data from Excel files. You can use a predefined sample Excel template or create a mapping template for your own spreadsheet format.',
    },
    {
      question: 'How do I import an Excel file into TallyPrime?',
      answer: 'Open TallyPrime, select the company, press Alt+O (Import), and choose Masters or Transactions. Select the Excel file, configure the relevant template and settings, review the import summary, and proceed with the import.',
    },
    {
      question: 'Can I import multiple ledgers from Excel into TallyPrime?',
      answer: 'Yes. You can prepare ledger information in a supported Excel format and import multiple ledger records. Ensure that mandatory fields, including ledger names and group information, are correctly provided.',
    },
    {
      question: 'Can I import sales and purchase entries from Excel into TallyPrime?',
      answer: 'Yes. Supported sales and purchase transactions can be imported from Excel. Depending on the transaction, additional details such as invoice numbers, ledger allocations, inventory items, quantities, and tax information may be required.',
    },
    {
      question: 'Do I need to create a mapping template to import Excel data?',
      answer: 'Not always. When using a supported TallyPrime sample Excel file, you can generally use its corresponding predefined template. If you use your own spreadsheet format, you may need to create a mapping template.',
    },
    {
      question: 'What is a mapping template in TallyPrime?',
      answer: 'A mapping template connects the columns in an Excel spreadsheet to the corresponding fields in TallyPrime. It helps TallyPrime interpret the spreadsheet correctly during import.',
    },
    {
      question: 'Why is my Excel data not importing into TallyPrime?',
      answer: 'Common reasons include missing mandatory fields, incorrect column mapping, invalid dates, missing master records, duplicate data, and unsupported transaction structures. Review the import exceptions and correct the relevant information.',
    },
    {
      question: 'Can I import Excel data without changing my existing spreadsheet?',
      answer: 'Yes. You can often use a mapping template to map your existing spreadsheet columns to TallyPrime fields without rearranging the entire spreadsheet. The data must still meet the requirements for the selected master or transaction type.',
    },
    {
      question: 'Can I import stock items from Excel into TallyPrime?',
      answer: 'Yes. You can import supported stock item details from Excel. Ensure that required information, such as stock item names, units, and relevant groups, is available and configured correctly.',
    },
    {
      question: 'Is it necessary to back up TallyPrime before importing Excel data?',
      answer: 'Creating a backup before importing data is strongly recommended, particularly when importing large datasets or modifying existing masters and transactions.',
    },
    {
      question: 'Can I import Excel data into TallyPrime without accounting knowledge?',
      answer: 'You can learn the import procedure without being an experienced accountant, but understanding basic accounting concepts, ledgers, vouchers, and debit and credit entries will help you prepare and validate transaction data correctly.',
    },
    {
      question: 'Where can I learn TallyPrime in Chennai?',
      answer: 'You can explore Tally training at RLT Edzaro in Chennai. Visit the Tally training institute page to learn about the course and available training options.',
    },
  ];

  ngOnInit(): void {
    this.title.setTitle(this.pageTitle);
    this.meta.updateTag({ name: 'description', content: this.pageDescription });
    this.meta.updateTag({ name: 'keywords', content: 'How to import Excel data into TallyPrime, Import Excel to TallyPrime, TallyPrime Excel import, Import ledger from Excel to TallyPrime, Import sales vouchers from Excel, TallyPrime mapping template, Excel data import errors in TallyPrime' });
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

    const headerOffset = 24;
    const targetTop = section.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  }

  scrollToTop(event: Event): void {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  private setCanonicalUrl(): void {
    this.canonicalLink = this.document.querySelector('link[rel="canonical"]') ?? undefined;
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
          publisher: { '@type': 'Organization', name: 'RLT Edzaro', url: 'https://rltedzaro.com/' },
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
    this.renderer.appendChild(this.jsonLdScript, this.renderer.createText(JSON.stringify(structuredData)));
    this.renderer.appendChild(this.document.head, this.jsonLdScript);
  }
}
