import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { ParticlePortraitCanvas } from './ParticlePortraitCanvas';
import { TypedText } from './TypedOnScroll';

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  return (
    <section id="top" className="pt-8 pb-16 md:pt-14 md:pb-24">
      <div className="max-w-[1160px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Interactive ASCII Silhouette Canvas */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <ParticlePortraitCanvas />
          </div>

          {/* Right Greeting & Intro */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center">
            <h1
              className="font-display text-[#ccd6f6] font-normal tracking-tight leading-[1.06] mb-5"
              style={{ fontSize: 'clamp(2.85rem, 5.4vw, 4.75rem)', textWrap: 'balance' }}
            >
              <TypedText
                text="hi, ananya here."
                immediate
                maxDurationMs={680}
                keepCursor
                renderTyped={(visible) => {
                  const prefix = visible.slice(0, 4);
                  const namePart = visible.slice(4, 10);
                  const suffix = visible.slice(10);
                  return (
                    <>
                      {prefix}
                      {namePart && (
                        <span className="text-[#64ffda] font-bold">{namePart}</span>
                      )}
                      {suffix}
                    </>
                  );
                }}
              />
            </h1>

            <p className="text-[#8892b0] text-lg md:text-xl leading-relaxed max-w-[54ch] mb-8">
              <TypedText
                text="I'm a 4th-year Computer Science & Engineering student at Banasthali Vidyapith with a knack for building applications that solve real-world problems. Currently interning at C-DAC Pune—and when I close my laptop, you'll probably find me painting or lost in a good book."
                immediate
                delayMs={240}
                maxDurationMs={780}
                cursorWhileTyping={false}
              />
            </p>

            <div className="flex flex-wrap items-center gap-5 mb-7">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded border border-[#64ffda] text-[#64ffda] text-base font-medium hover:bg-[#64ffda]/10 transition-colors whitespace-nowrap shrink-0"
              >
                <Mail className="w-4 h-4" />
                Say hi!
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="text-base text-[#a8b2d1] hover:text-[#64ffda] underline underline-offset-4 decoration-[#233554] hover:decoration-[#64ffda] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                View Resume PDF
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-sm text-[#8892b0]">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#64ffda] transition-colors whitespace-nowrap shrink-0"
              >
                <Github className="w-4 h-4" />
                github.com/lalacodeZZ
              </a>
              <span className="text-[#233554]" aria-hidden="true">·</span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#64ffda] transition-colors whitespace-nowrap shrink-0"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
              <span className="text-[#233554]" aria-hidden="true">·</span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="hover:text-[#64ffda] transition-colors truncate max-w-[260px]"
              >
                {PROFILE.email}
              </a>
            </div>
          </div>
        </div>

        {/* Full-width factual highlight strip below the hero split */}
        <div className="mt-14 pt-8 border-t border-[#233554]/80 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="font-mono-code text-lg font-medium text-[#ccd6f6] tabular-nums">9.1 / 10</p>
            <p className="text-sm text-[#8892b0] mt-0.5">B.Tech CS CGPA · Banasthali Vidyapith</p>
          </div>
          <div>
            <p className="font-display text-xl font-bold text-[#ccd6f6]">C-DAC Pune</p>
            <p className="text-sm text-[#8892b0] mt-0.5">GenBhasha · LLM Synthetic Data Intern</p>
          </div>
          <div>
            <p className="font-display text-xl font-bold text-[#ccd6f6]">IIT Ropar</p>
            <p className="text-sm text-[#8892b0] mt-0.5">Drone Ground Station · Summer Intern</p>
          </div>
          <div>
            <p className="font-mono-code text-lg font-medium text-[#ccd6f6] tabular-nums">200+</p>
            <p className="text-sm text-[#8892b0] mt-0.5">Live Job Listings Engine · JobRadar</p>
          </div>
        </div>
      </div>
    </section>
  );
}
