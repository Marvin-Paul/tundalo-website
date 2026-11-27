import Link from 'next/link';
import { supportEmail } from '@/data/site';

type LegalSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <section className="section" aria-labelledby="legal-title">
      <div className="shell">
        <div className="mx-auto max-w-3xl">
          <span className="eyebrow">Legal · Updated {updated}</span>
          <h1 id="legal-title" className="section-title">
            {title}
          </h1>
          <p className="section-lead">{intro}</p>

          <div className="mt-8 space-y-8">
            {sections.map((section) => (
              <section key={section.heading} className="card p-5 sm:p-6">
                <h2 className="text-base font-bold tracking-tight">{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--ink-soft)]">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2">
                        <span aria-hidden="true" className="text-[var(--accent)]">
                          •
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3 border-t border-[var(--line)] pt-6">
            <Link href="/" className="btn btn-primary">
              Back to Tundalo
            </Link>
            <a href={`mailto:${supportEmail}`} className="btn pill border border-[var(--line)] bg-[var(--surface)]">
              Contact support
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
