import { type MouseEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Link2 } from 'lucide-react';
import { JOURNAL_ARTICLES, type JournalArticle } from '../data/hokaiData';
import { EditorialImage } from './EditorialImage';

interface BlogArticlePageProps {
  article: JournalArticle;
  onNavigate: (path: string) => void;
  onOpenWorld: () => void;
}

export function BlogArticlePage({
  article,
  onNavigate,
  onOpenWorld,
}: BlogArticlePageProps) {
  const relatedArticles = JOURNAL_ARTICLES.filter(
    (item) => item.slug !== article.slug,
  );

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(href);
  };

  const handleAnchorScroll = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `${article.urlPath}#${id}`);
    }
  };

  return (
    <article className="bg-[#F3EDE3] pt-24 text-[#211713] md:pt-28">
      {/* Dark Masthead Band for Breadcrumbs & Editorial Header */}
      <div className="bg-[#151515] pb-16 pt-10 text-[#F3EDE3] md:pb-24 md:pt-14">
        <div className="mx-auto max-w-[1160px] px-6 md:px-12">
          {/* Semantic Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2.5 text-[12px] tracking-[0.18em] text-[#D6C1A1]/70 uppercase"
          >
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="transition-colors hover:text-[#F3EDE3]"
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <a
              href="/#journal"
              onClick={(e) => handleLinkClick(e, '/#journal')}
              className="transition-colors hover:text-[#F3EDE3]"
            >
              HOKAI Journal
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-[#D6C1A1]">{article.category}</span>
          </nav>

          {/* Unboxed Metadata Line */}
          <div className="flex flex-wrap items-center gap-3 text-[12px] tracking-[0.2em] text-[#92734C] uppercase">
            <span>{article.category}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={article.isoDate} className="text-[#F3EDE3]/70">
              {article.date}
            </time>
            <span aria-hidden="true">·</span>
            <span className="text-[#F3EDE3]/70">{article.readTime}</span>
          </div>

          {/* Keyword-Optimized Page H1 */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 max-w-4xl font-serif text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.08] font-light text-[#F3EDE3]"
          >
            {article.h1Title}
          </motion.h1>

          <p className="mt-6 max-w-3xl font-serif text-xl leading-relaxed font-light italic text-[#D6C1A1]/90 md:text-2xl">
            {article.deck}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#D6C1A1]/18 pt-6 text-xs tracking-[0.16em] uppercase">
            <div>
              <span className="text-[#F3EDE3]">By {article.author}</span>
              <span className="mx-2.5 text-[#92734C]" aria-hidden="true">
                ·
              </span>
              <span className="text-[#F3EDE3]/60">{article.authorRole}</span>
            </div>
            <a
              href={`#${article.faqSectionId}`}
              onClick={(e) => handleAnchorScroll(e, article.faqSectionId)}
              className="text-[#D6C1A1] underline-offset-4 transition-colors hover:text-[#F3EDE3] hover:underline"
            >
              Jump to Q&amp;A Guide
            </a>
          </div>
        </div>
      </div>

      {/* Hero Editorial Photograph overlapping into Ivory Canvas */}
      <div className="mx-auto max-w-[1160px] px-6 md:px-12">
        <figure className="-mt-8 md:-mt-12">
          <div className="border border-[#211713]/12 bg-[#151515]">
            <EditorialImage
              src={article.image}
              alt={article.imageAlt}
              aspectClassName="aspect-[16/9]"
              priority
              fallbackTitle={article.title}
            />
          </div>
          <figcaption className="mt-3.5 font-serif text-sm italic text-[#211713]/65">
            {article.figureCaption}
          </figcaption>
        </figure>

        {/* Asymmetric Editorial Reading Layout: Main Essay (8 cols) + Table of Contents Anchor Rail (4 cols) */}
        <div className="grid grid-cols-1 gap-14 py-14 lg:grid-cols-12 lg:gap-16 lg:py-20">
          {/* Left Sticky Table of Contents with Anchor Links (4 cols on desktop, shown first on mobile) */}
          <aside className="lg:col-span-4 lg:order-2">
            <div className="border-y border-[#211713]/15 py-7 lg:sticky lg:top-28">
              <p className="text-[11px] font-medium tracking-[0.22em] text-[#92734C] uppercase">
                In This Guide
              </p>

              <nav aria-label="Article table of contents" className="mt-5">
                <ol className="space-y-3.5 text-sm leading-snug">
                  {article.sections.map((section, idx) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        onClick={(e) => handleAnchorScroll(e, section.id)}
                        className="group flex items-baseline gap-3 text-[#211713]/75 transition-colors hover:text-[#92734C]"
                      >
                        <span className="shrink-0 text-[11px] font-medium tracking-[0.16em] text-[#92734C] tabular-nums">
                          0{idx + 1}
                        </span>
                        <span className="group-hover:underline underline-offset-4">
                          {section.heading.replace(/^\d+\.\s*/, '')}
                        </span>
                      </a>
                    </li>
                  ))}
                  <li className="border-t border-[#211713]/10 pt-3.5">
                    <a
                      href={`#${article.faqSectionId}`}
                      onClick={(e) => handleAnchorScroll(e, article.faqSectionId)}
                      className="group flex items-baseline gap-3 font-medium text-[#211713] transition-colors hover:text-[#92734C]"
                    >
                      <span className="shrink-0 text-[11px] font-medium tracking-[0.16em] text-[#92734C]">
                        Q&amp;A
                      </span>
                      <span className="group-hover:underline underline-offset-4">
                        {article.faqHeading}
                      </span>
                    </a>
                  </li>
                </ol>
              </nav>

              {/* Quick Internal Navigation Links */}
              <div className="mt-8 border-t border-[#211713]/12 pt-6">
                <p className="text-[11px] font-medium tracking-[0.22em] text-[#92734C] uppercase">
                  Explore HOKAI
                </p>
                <ul className="mt-3.5 space-y-2.5 text-xs tracking-[0.12em] uppercase">
                  <li>
                    <a
                      href="/#collection"
                      onClick={(e) => handleLinkClick(e, '/#collection')}
                      className="text-[#211713]/75 transition-colors hover:text-[#92734C]"
                    >
                      Signature Coffee Collection
                    </a>
                  </li>
                  <li>
                    <a
                      href="/#origins"
                      onClick={(e) => handleLinkClick(e, '/#origins')}
                      className="text-[#211713]/75 transition-colors hover:text-[#92734C]"
                    >
                      Interactive Origins Atlas
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenWorld}
                      className="cursor-pointer text-left text-[#211713]/75 uppercase transition-colors hover:text-[#92734C]"
                    >
                      Visit Our Indian Flagship Cafés
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </aside>

          {/* Main Long-Form Reading Column (8 cols) */}
          <div className="lg:col-span-8 lg:order-1">
            {/* Opening Editorial Prose */}
            <div className="max-w-2xl space-y-6 text-[16.5px] leading-[1.9] text-[#211713]/88">
              {article.introParagraphs.map((paragraph, idx) => (
                <p key={idx} className={idx === 0 ? 'editorial-dropcap' : ''}>
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Pull Quote */}
            <figure className="my-12 max-w-2xl border-y border-[#211713]/15 py-8">
              <blockquote className="font-serif text-[clamp(1.45rem,2.4vw,1.95rem)] leading-[1.38] font-light italic text-[#211713]">
                “{article.pullQuote}”
              </blockquote>
            </figure>

            {/* Long-Form Numbered Sections with Anchor IDs */}
            <div className="max-w-2xl space-y-14">
              {article.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28 space-y-5"
                >
                  <div className="group flex items-baseline justify-between gap-4 border-b border-[#211713]/12 pb-3">
                    <h2 className="font-serif text-[clamp(1.75rem,2.8vw,2.35rem)] leading-[1.18] font-normal text-[#211713]">
                      {section.heading}
                    </h2>
                    <a
                      href={`#${section.id}`}
                      onClick={(e) => handleAnchorScroll(e, section.id)}
                      aria-label={`Anchor link to ${section.heading}`}
                      className="shrink-0 text-[#92734C]/60 transition-colors hover:text-[#92734C]"
                    >
                      <Link2 className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="space-y-5 text-[16px] leading-[1.88] text-[#211713]/84">
                    {section.paragraphs.map((text, pIdx) => (
                      <p key={pIdx}>{text}</p>
                    ))}
                  </div>

                  {section.image && (
                    <figure className="pt-3">
                      <div className="border border-[#211713]/12 bg-[#EDE5D8]">
                        <EditorialImage
                          src={section.image.src}
                          alt={section.image.alt}
                          aspectClassName="aspect-[4/3]"
                          fallbackTitle={section.heading}
                        />
                      </div>
                      <figcaption className="mt-3 font-serif text-sm italic text-[#211713]/65">
                        {section.image.caption}
                      </figcaption>
                    </figure>
                  )}

                  {section.relatedAnchor && (
                    <div className="pt-2">
                      <a
                        href={section.relatedAnchor.href}
                        onClick={(e) =>
                          handleLinkClick(e, section.relatedAnchor!.href)
                        }
                        className="inline-flex items-center gap-2 border-b border-[#92734C]/60 pb-1 text-[13px] font-medium tracking-[0.06em] text-[#211713] transition-colors hover:border-[#211713] hover:text-[#92734C]"
                      >
                        <span>{section.relatedAnchor.label}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </section>
              ))}

              {/* AEO & GEO Question-Answer H2 Section */}
              <section
                id={article.faqSectionId}
                aria-labelledby={`${article.faqSectionId}-heading`}
                className="scroll-mt-28 border-t border-[#211713]/20 pt-14"
              >
                <p className="text-[12px] font-medium tracking-[0.22em] text-[#92734C] uppercase">
                  Questions &amp; Answers
                </p>
                <h2
                  id={`${article.faqSectionId}-heading`}
                  className="mt-3 font-serif text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.14] font-normal text-[#211713]"
                >
                  {article.faqHeading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#211713]/70">
                  Direct, concise answers from HOKAI’s roasting and brewing specialists.
                </p>

                <div className="mt-8 divide-y divide-[#211713]/14 border-y border-[#211713]/14">
                  {article.faqs.map((faq) => (
                    <div key={faq.id} id={faq.id} className="scroll-mt-28 py-6">
                      <h3 className="font-serif text-[1.4rem] leading-snug font-medium text-[#211713]">
                        {faq.question}
                      </h3>
                      <p className="mt-2.5 text-[15.5px] leading-[1.82] text-[#211713]/82">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>

      {/* Continue Reading Cross-Links to Other Blog Pages */}
      <section
        aria-label="Continue reading HOKAI Journal"
        className="border-t border-[#211713]/12 bg-[#EDE5D8] py-20"
      >
        <div className="mx-auto max-w-[1160px] px-6 md:px-12">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#211713]/12 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-medium tracking-[0.22em] text-[#92734C] uppercase">
                Continue Reading
              </p>
              <h2 className="mt-2 font-serif text-3xl font-light text-[#211713]">
                More From the HOKAI Journal
              </h2>
            </div>

            <a
              href="/#journal"
              onClick={(e) => handleLinkClick(e, '/#journal')}
              className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.18em] text-[#211713] uppercase transition-colors hover:text-[#92734C]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to All Articles</span>
            </a>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            {relatedArticles.map((related) => (
              <a
                key={related.id}
                href={related.urlPath}
                onClick={(e) => handleLinkClick(e, related.urlPath)}
                className="group block"
              >
                <div className="overflow-hidden border border-[#211713]/10 bg-[#F3EDE3]">
                  <EditorialImage
                    src={related.image}
                    alt={related.imageAlt}
                    aspectClassName="aspect-[16/10]"
                    fallbackTitle={related.title}
                    hoverZoom
                  />
                </div>
                <div className="mt-5 flex items-center gap-2.5 text-[11px] tracking-[0.18em] text-[#92734C] uppercase">
                  <span>{related.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#211713]/60">{related.readTime}</span>
                </div>
                <h3 className="mt-2 font-serif text-2xl leading-snug font-normal text-[#211713] transition-colors group-hover:text-[#92734C]">
                  {related.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#211713]/75">
                  {related.deck}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
