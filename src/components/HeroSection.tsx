import { useState } from 'react';
import { ArrowRight, Code2 } from 'lucide-react';
import { HERO_METRICS, PROFILE, type SectionId } from '../data/portfolioData';

interface HeroSectionProps {
  onNavigate: (sectionId: SectionId) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-10 md:py-14"
    >
      <div className="portfolio-container">
        <div className="hero-split-grid">
          {/* Left Column: Typographic Hierarchy & Primary Action */}
          <div className="flex flex-col justify-between gap-8 py-2">
            <div className="space-y-5">
              <p className="text-sm font-medium text-[#475569]">
                <span>{PROFILE.role}</span>
                <span aria-hidden="true" className="mx-2 text-[#94A3B8]">
                  ·
                </span>
                <span>{PROFILE.location}</span>
              </p>

              <h1
                id="hero-heading"
                className="font-display text-4xl font-bold tracking-tight text-[#0F172A] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] max-w-2xl"
              >
                Building responsive web interfaces with clean HTML5 and CSS3.
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#334155] sm:text-lg">
                I design and engineer structured, accessible web layouts using
                semantic HTML5, CSS3 Flexbox, and CSS Grid—crafted in VS Code
                and verified pixel-by-pixel across desktop and mobile viewports
                in Google Chrome.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                onClick={() => onNavigate('projects')}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 min-h-[44px] text-sm font-semibold text-white hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 interactive-transition"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#about"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center justify-center rounded-lg border border-[#CBD5E1] bg-white px-5 py-3 min-h-[44px] text-sm font-semibold text-[#0F172A] hover:border-[#94A3B8] hover:bg-[#F1F5F9] whitespace-nowrap shrink-0 interactive-transition"
              >
                About Me
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Portrait Container */}
          <div className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white aspect-[4/4.2] lg:aspect-auto lg:min-h-[430px]">
            {!imageError ? (
              <img
                src={PROFILE.heroImage}
                alt={PROFILE.heroImageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover object-[50%_32%]"
              />
            ) : (
              <div className="flex h-full min-h-[340px] flex-col items-center justify-center gap-3 bg-[#E2E8F0]/50 p-8 text-center">
                <Code2 className="h-10 w-10 text-[#2563EB]" aria-hidden="true" />
                <p className="font-display text-lg font-semibold text-[#0F172A]">
                  {PROFILE.name}
                </p>
                <p className="text-sm text-[#475569]">{PROFILE.role}</p>
              </div>
            )}
          </div>
        </div>

        {/* Full-Width 4-Column Metric Strip below hero split */}
        <div
          aria-label="Portfolio Highlights"
          className="mt-10 border-t border-[#E2E8F0] pt-7"
        >
          <div className="metrics-grid">
            {HERO_METRICS.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <p className="font-mono-tabular text-2xl font-medium tracking-tight text-[#0F172A] sm:text-3xl">
                  {metric.value}
                </p>
                <p className="text-sm font-semibold text-[#0F172A]">
                  {metric.label}
                </p>
                <p className="text-xs leading-relaxed text-[#64748B]">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
