import { useState } from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { AboutSkills } from './components/AboutSkills';
import { EducationContactFooter } from './components/EducationContactFooter';
import { ExperienceSection } from './components/ExperienceSection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { PROFILE, ProjectItem } from './data/portfolio';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a192f] text-[#8892b0] flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-md focus:bg-[#64ffda] focus:text-[#0a192f] focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar onOpenResume={() => setResumeOpen(true)} />

      {/* Classic desktop-only left social rail inspired by gazijarin.com */}
      <aside
        aria-label="Social links"
        className="hidden 2xl:flex fixed left-8 bottom-0 z-30 flex-col items-center gap-5"
      >
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="text-[#8892b0] hover:text-[#64ffda] hover:-translate-y-0.5 transition-all"
        >
          <Github className="w-[18px] h-[18px]" />
        </a>
        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="text-[#8892b0] hover:text-[#64ffda] hover:-translate-y-0.5 transition-all"
        >
          <Linkedin className="w-[18px] h-[18px]" />
        </a>
        <a
          href={`mailto:${PROFILE.email}`}
          aria-label="Email"
          className="text-[#8892b0] hover:text-[#64ffda] hover:-translate-y-0.5 transition-all"
        >
          <Mail className="w-[18px] h-[18px]" />
        </a>
        <div className="w-px h-24 bg-[#233554]" aria-hidden="true" />
      </aside>

      <main id="main-content" className="flex-1">
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <AboutSkills />
        <ExperienceSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <EducationContactFooter onOpenResume={() => setResumeOpen(true)} />
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}
