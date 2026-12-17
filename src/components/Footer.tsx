import { ArrowUp } from 'lucide-react';
import { ALL_SECTION_LINKS, PROFILE, type SectionId } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (sectionId: SectionId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const scrollToTop = () => {
    onNavigate('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-10">
      <div className="portfolio-container">
        <div className="footer-flex">
          <div className="space-y-1">
            <p className="font-display text-base font-bold text-[#0F172A]">
              {PROFILE.name}
            </p>
            <p className="text-xs text-[#64748B]">
              © 2026 {PROFILE.name} · Crafted with semantic HTML5 &amp; CSS3 Flexbox / Grid
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-4">
              {ALL_SECTION_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => onNavigate(item.id)}
                  className="text-xs font-medium text-[#475569] hover:text-[#0F172A] whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 min-h-[40px] text-xs font-semibold text-[#0F172A] hover:bg-[#F1F5F9] whitespace-nowrap shrink-0 interactive-transition"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
