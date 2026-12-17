import { EDUCATION_ENTRIES } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 md:py-24"
    >
      <div className="portfolio-container">
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-wide text-[#2563EB]">
              02. Education
            </p>
            <h2
              id="education-heading"
              className="font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl"
            >
              Academic foundation &amp; web standards training.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#475569]">
            Formal computer science engineering combined with focused practice
            in semantic web markup, responsive layout systems, and accessibility.
          </p>
        </div>

        <div className="education-grid">
          {EDUCATION_ENTRIES.map((entry) => (
            <article
              key={entry.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6"
            >
              <div className="space-y-4">
                <div className="flex items-baseline justify-between gap-4 border-b border-[#E2E8F0] pb-3 text-xs text-[#64748B]">
                  <span className="font-mono-tabular font-medium text-[#0F172A]">
                    {entry.period}
                  </span>
                  <span className="font-mono-tabular font-medium text-[#2563EB]">
                    {entry.score}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-display text-xl font-bold tracking-tight text-[#0F172A]">
                    {entry.degree}
                  </h3>
                  <p className="text-sm font-medium text-[#334155]">
                    <span>{entry.institution}</span>
                    <span aria-hidden="true" className="mx-1.5 text-[#94A3B8]">
                      ·
                    </span>
                    <span className="text-[#64748B]">{entry.location}</span>
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[#475569]">
                  {entry.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-[#E2E8F0] pt-4">
                <p className="text-xs font-semibold text-[#0F172A]">
                  Key Coursework
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                  {entry.coursework.join(' · ')}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
