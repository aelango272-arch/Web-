import { useState } from 'react';
import { Monitor } from 'lucide-react';
import { PROFILE, WORKFLOW_HIGHLIGHTS } from '../data/portfolioData';

export function AboutSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[#E2E8F0] bg-white py-16 md:py-24"
    >
      <div className="portfolio-container">
        <div className="about-grid">
          {/* Left Column: Narrative & Workflow Principles */}
          <div className="flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-wide text-[#2563EB]">
                01. About Me
              </p>
              <h2
                id="about-heading"
                className="font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl"
              >
                Structure first, responsive across every screen.
              </h2>
              <p className="text-base leading-relaxed text-[#334155]">
                I am a computer science graduate and frontend engineer based in
                Pune who approaches web interfaces like architectural blueprints.
                Every build starts with meaningful HTML5 landmarks, clean document
                hierarchy, and predictable CSS3 layout primitives before adding
                interactive behaviors.
              </p>
              <p className="text-base leading-relaxed text-[#334155]">
                In my daily workflow inside Visual Studio Code and Google Chrome
                DevTools, I pair CSS Flexbox for linear component alignment with
                CSS Grid for adaptive multi-column page architecture—ensuring
                text stays legible and controls remain effortless to tap from
                375px phones to 1440px monitors.
              </p>
            </div>

            {/* Clean hairline-divided rows (no nested cards-within-cards) */}
            <dl className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
              {WORKFLOW_HIGHLIGHTS.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <dt className="text-sm font-semibold text-[#0F172A] shrink-0 sm:w-40">
                    {item.label}
                  </dt>
                  <dd className="text-sm leading-relaxed text-[#475569] sm:text-right">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Column: Workspace Visual */}
          <figure className="flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]">
            <div className="relative flex-1 min-h-[300px] lg:min-h-[380px]">
              {!imageError ? (
                <img
                  src={PROFILE.aboutImage}
                  alt={PROFILE.aboutImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[300px] flex-col items-center justify-center gap-3 p-8 text-center">
                  <Monitor className="h-9 w-9 text-[#2563EB]" aria-hidden="true" />
                  <p className="text-sm font-medium text-[#334155]">
                    VS Code &amp; Chrome DevTools Workspace
                  </p>
                </div>
              )}
            </div>
            <figcaption className="border-t border-[#E2E8F0] bg-white px-5 py-3.5 text-xs text-[#64748B]">
              <span>Development Environment</span>
              <span aria-hidden="true" className="mx-2">
                ·
              </span>
              <span>HTML5 &amp; CSS3 Authoring in VS Code</span>
              <span aria-hidden="true" className="mx-2">
                ·
              </span>
              <span>Grid Inspection in Google Chrome</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
