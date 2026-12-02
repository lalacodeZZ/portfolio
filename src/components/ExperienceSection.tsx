import { useState } from 'react';
import { EXPERIENCES } from '../data/portfolio';
import { TypedText } from './TypedOnScroll';

export function ExperienceSection() {
  const [selectedId, setSelectedId] = useState(EXPERIENCES[0].id);
  const current = EXPERIENCES.find((exp) => exp.id === selectedId) ?? EXPERIENCES[0];
  const fullRoleHeading = `${current.role} @ ${current.organization}`;
  const splitIdx = current.role.length + 1;

  return (
    <section id="experience" className="py-16 md:py-24 border-t border-[#233554]/50">
      <div className="max-w-[1160px] mx-auto px-6 md:px-10">
        <div className="flex items-center gap-5 mb-10">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#ccd6f6] tracking-tight lowercase whitespace-nowrap">
            <TypedText text="experience" maxDurationMs={320} />
          </h2>
          <div className="h-px flex-1 max-w-sm bg-[#233554]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div
            role="tablist"
            aria-label="Internship organizations"
            className="md:col-span-3 flex md:flex-col gap-2 overflow-x-auto pb-2 md:pb-0"
          >
            {EXPERIENCES.map((exp) => {
              const isSelected = exp.id === selectedId;
              return (
                <button
                  key={exp.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(exp.id)}
                  className={`text-left px-4 py-3 rounded border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#112240] border-[#64ffda]/60 text-[#64ffda]'
                      : 'bg-transparent border-[#233554] text-[#8892b0] hover:bg-[#112240]/50 hover:text-[#ccd6f6]'
                  }`}
                >
                  <span className="block text-base font-bold">{exp.shortLabel}</span>
                  <span className="block font-mono-code text-xs text-[#8892b0] mt-0.5 tabular-nums">
                    {exp.period}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            className="md:col-span-9 rounded-xl bg-[#112240]/60 border border-[#233554] p-6 md:p-8"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
              <h3 className="font-display text-2xl font-bold text-[#ccd6f6]">
                <TypedText
                  text={fullRoleHeading}
                  maxDurationMs={380}
                  renderTyped={(visible) => {
                    const rolePart = visible.slice(0, splitIdx);
                    const orgPart = visible.slice(splitIdx);
                    return (
                      <>
                        {rolePart}
                        {orgPart && <span className="text-[#64ffda]">{orgPart}</span>}
                      </>
                    );
                  }}
                />
              </h3>
              <span className="font-mono-code text-xs text-[#a8b2d1] tabular-nums">
                {current.period}
              </span>
            </div>

            <p className="text-lg text-[#a8b2d1] mb-6">
              <TypedText
                text={current.projectTitle}
                delayMs={100}
                maxDurationMs={420}
                cursorWhileTyping={false}
              />
            </p>

            <ul className="space-y-3.5 mb-7">
              {current.highlights.map((point, index) => (
                <li
                  key={`${current.id}-${index}`}
                  className="flex items-start gap-3 text-base md:text-lg text-[#8892b0] leading-relaxed"
                >
                  <span
                    className="text-[#64ffda] text-xs mt-2 shrink-0"
                    aria-hidden="true"
                  >
                    ▹
                  </span>
                  <TypedText
                    text={point}
                    delayMs={140 + index * 110}
                    maxDurationMs={620}
                    cursorWhileTyping={false}
                    className="flex-1 min-w-0"
                  />
                </li>
              ))}
            </ul>

            <div className="pt-5 border-t border-[#233554] flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono-code text-[#a8b2d1]">
              <span className="text-[#64ffda] mr-1">Tech Stack:</span>
              {current.techStack.map((tech, idx) => (
                <span key={tech} className="inline-flex items-center gap-2.5">
                  <span>{tech}</span>
                  {idx < current.techStack.length - 1 && (
                    <span className="text-[#8892b0]/50" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
