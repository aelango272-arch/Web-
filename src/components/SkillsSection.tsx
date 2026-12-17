import { useState } from 'react';
import {
  SKILL_GROUPS,
  type SkillGroupCategory,
} from '../data/portfolioData';
import { filterSkills } from '../utils/portfolio';

const SKILL_CATEGORIES: SkillGroupCategory[] = [
  'All',
  'Frontend',
  'Tools & Workflow',
];

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<SkillGroupCategory>('All');

  const visibleGroups = filterSkills(SKILL_GROUPS, selectedCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[#E2E8F0] bg-white py-16 md:py-24"
    >
      <div className="portfolio-container">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-wide text-[#2563EB]">
              03. Technical Skills
            </p>
            <h2
              id="skills-heading"
              className="font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl"
            >
              Core technologies &amp; development toolchain.
            </h2>
          </div>

          {/* Interactive Segmented Filter Control */}
          <div
            role="group"
            aria-label="Filter technical skills"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-1 self-start md:self-auto"
          >
            {SKILL_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isActive}
                  className={`rounded-md px-3.5 py-2 min-h-[40px] text-xs font-semibold whitespace-nowrap shrink-0 interactive-transition ${
                    isActive
                      ? 'bg-[#0F172A] text-white'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="skills-grid">
          {visibleGroups.map((group) => {
            const isSingleCard = visibleGroups.length === 1;
            return (
              <article
                key={group.id}
                className={`flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 ${
                  isSingleCard ? 'md:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-xl font-bold tracking-tight text-[#0F172A]">
                      {group.title}
                    </h3>
                    <span className="text-xs font-medium text-[#64748B] whitespace-nowrap shrink-0">
                      {group.category}
                    </span>
                  </div>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#475569]">
                    {group.description}
                  </p>
                </div>

                <ul
                  className={`mt-6 ${
                    isSingleCard
                      ? 'grid grid-cols-1 gap-6 md:grid-cols-3'
                      : 'space-y-5'
                  }`}
                >
                  {group.items.map((skill) => (
                    <li key={skill.name} className="space-y-1.5">
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="text-sm font-semibold text-[#0F172A]">
                          {skill.name}
                        </span>
                        <span className="font-mono-tabular text-xs font-medium text-[#2563EB]">
                          {skill.level}%
                        </span>
                      </div>
                      <div
                        role="progressbar"
                        aria-label={`${skill.name} proficiency`}
                        aria-valuenow={skill.level}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        className="h-1.5 w-full overflow-hidden rounded-full bg-[#E2E8F0]"
                      >
                        <div
                          className="h-full rounded-full bg-[#2563EB]"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                      <p className="text-xs text-[#64748B]">{skill.summary}</p>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
