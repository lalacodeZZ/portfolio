import { useState } from 'react';
import { ArrowUpRight, Folder, Github, Play } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolio';
import { TypedText } from './TypedOnScroll';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

type ProjectFilter = 'all' | 'Personal Project' | 'Internship System';

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectFilter>('all');

  const visibleProjects =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  return (
    <section id="projects" className="py-16 md:py-24 border-t border-[#233554]/50">
      <div className="max-w-[1160px] mx-auto px-6 md:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div className="flex items-center gap-5">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#ccd6f6] tracking-tight lowercase whitespace-nowrap">
              <TypedText text="projects" maxDurationMs={320} />
            </h2>
            <div className="hidden sm:block h-px w-44 bg-[#233554]" />
          </div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex items-center gap-1 p-1 rounded-md bg-[#112240] border border-[#233554]"
          >
            {(
              [
                { id: 'all', label: 'All Builds' },
                { id: 'Personal Project', label: 'Personal Projects' },
                { id: 'Internship System', label: 'Internship Systems' },
              ] as const
            ).map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(tab.id)}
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
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleProjects.map((project, cardIdx) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between rounded-xl bg-[#112240] border border-[#233554] hover:border-[#64ffda]/50 transition-colors p-6 md:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="flex items-center gap-3 text-sm text-[#a8b2d1]">
                    <Folder className="w-6 h-6 text-[#64ffda] shrink-0" />
                    <span>{project.category}</span>
                  </div>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub profile`}
                      className="p-2 -mr-2 text-[#a8b2d1] hover:text-[#64ffda] transition-colors"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  )}
                </div>

                <h3 className="font-display text-2xl font-bold text-[#ccd6f6] group-hover:text-[#64ffda] transition-colors mb-1">
                  <TypedText
                    text={project.title}
                    delayMs={cardIdx * 70}
                    maxDurationMs={320}
                  />
                </h3>
                <p className="text-sm font-medium text-[#64ffda]/90 mb-3">
                  {project.subtitle}
                </p>

                <p className="text-base text-[#a8b2d1] leading-relaxed mb-5">
                  <TypedText
                    text={project.summary}
                    delayMs={100 + cardIdx * 70}
                    maxDurationMs={600}
                    cursorWhileTyping={false}
                  />
                </p>

                <ul className="space-y-2 mb-6">
                  {project.highlights.slice(0, 2).map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm md:text-base text-[#8892b0] leading-relaxed"
                    >
                      <span className="text-[#64ffda] text-xs mt-1.5 shrink-0" aria-hidden="true">
                        ▹
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#233554] flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono-code text-[#8892b0]">
                  {project.techStack.map((tech, idx) => (
                    <span key={tech} className="inline-flex items-center gap-2">
                      <span>{tech}</span>
                      {idx < project.techStack.length - 1 && (
                        <span className="text-[#8892b0]/40" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-[#64ffda]/60 text-sm font-medium text-[#64ffda] hover:bg-[#64ffda]/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {project.demoMode === 'architecture' ? (
                    <>
                      Architecture
                      <ArrowUpRight className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      Interactive demo
                    </>
                  )}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
