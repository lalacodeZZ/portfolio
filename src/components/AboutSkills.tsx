import { useState } from 'react';
import { PROFILE, SKILL_GROUPS, SkillGroup } from '../data/portfolio';
import { TypedText } from './TypedOnScroll';

type FilterKey = 'all' | SkillGroup['id'];

const FILTER_TABS: { id: FilterKey; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'languages', label: 'Languages' },
  { id: 'frameworks', label: 'Frameworks' },
  { id: 'databases', label: 'Databases' },
  { id: 'ai-libs', label: 'AI & Data' },
  { id: 'core', label: 'Core CS' },
];

export function AboutSkills() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const visibleSkills =
    activeFilter === 'all'
      ? SKILL_GROUPS.flatMap((group) => group.items)
      : SKILL_GROUPS.find((group) => group.id === activeFilter)?.items ?? [];

  return (
    <section id="about" className="py-16 md:py-24 border-t border-[#233554]/50">
      <div className="max-w-[1160px] mx-auto px-6 md:px-10">
        <div className="flex items-center gap-5 mb-10">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#ccd6f6] tracking-tight lowercase whitespace-nowrap">
            <TypedText text="about me" maxDurationMs={320} />
          </h2>
          <div className="h-px flex-1 max-w-sm bg-[#233554]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Narrative Bio */}
          <div className="lg:col-span-6 space-y-5 text-lg text-[#8892b0] leading-relaxed">
            <p className="text-[#a8b2d1]">
              <TypedText
                text={PROFILE.bioParagraphs[0]}
                maxDurationMs={680}
                cursorWhileTyping={false}
              />
            </p>
            <p>
              <TypedText
                text={PROFILE.bioParagraphs[1]}
                delayMs={120}
                maxDurationMs={720}
                cursorWhileTyping={false}
              />
            </p>
            <p>
              <TypedText
                text="Beyond internships, I enjoy building hands-on developer tools—from interactive OOP concept visualizers to automated job recommendation engines."
                delayMs={240}
                maxDurationMs={620}
                cursorWhileTyping={false}
              />
            </p>
          </div>

          {/* Gazi-V2 Signature Tech List with Category Filter Tabs */}
          <div className="lg:col-span-6">
            <p className="text-lg text-[#a8b2d1] mb-4">
              <TypedText
                text="Here are the technologies from my resume I have been working with:"
                maxDurationMs={460}
                cursorWhileTyping={false}
              />
            </p>

            <div
              role="tablist"
              aria-label="Filter technical skills by category"
              className="flex flex-wrap items-center gap-1.5 mb-6 p-1 rounded-md bg-[#112240]/70 border border-[#233554] w-fit"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-3 py-1 text-sm rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#0a192f] text-[#64ffda]'
                        : 'text-[#8892b0] hover:text-[#ccd6f6]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2.5">
              {visibleSkills.map((skill) => (
                <li
                  key={skill}
                  className="flex items-start gap-2.5 text-base text-[#a8b2d1]"
                >
                  <span className="text-[#64ffda] text-xs mt-1.5 shrink-0" aria-hidden="true">
                    ▹
                  </span>
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
