import { useState } from 'react';
import { Check, Copy, FileText, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { EDUCATION, PROFILE } from '../data/portfolio';
import { TypedText } from './TypedOnScroll';

interface EducationContactFooterProps {
  onOpenResume: () => void;
}

export function EducationContactFooter({ onOpenResume }: EducationContactFooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* education */}
      <section id="education" className="py-16 md:py-24 border-t border-[#233554]/50">
        <div className="max-w-[1160px] mx-auto px-6 md:px-10">
          <div className="flex items-center gap-5 mb-10">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#ccd6f6] tracking-tight lowercase whitespace-nowrap">
              <TypedText text="education" maxDurationMs={320} />
            </h2>
            <div className="h-px flex-1 max-w-sm bg-[#233554]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {EDUCATION.map((edu, idx) => (
              <div
                key={edu.institution}
                className="rounded-xl bg-[#112240] border border-[#233554] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-3">
                    <span className="font-mono-code text-xs text-[#64ffda] tabular-nums">
                      {edu.period}
                    </span>
                    <span className="text-sm text-[#8892b0]">{edu.location}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#ccd6f6] mb-1">
                    <TypedText
                      text={edu.institution}
                      delayMs={idx * 90}
                      maxDurationMs={340}
                    />
                  </h3>
                  <p className="text-base text-[#a8b2d1]">
                    <TypedText
                      text={edu.degree}
                      delayMs={100 + idx * 90}
                      maxDurationMs={340}
                      cursorWhileTyping={false}
                    />
                  </p>
                </div>

                {edu.metric ? (
                  <p className="mt-5 pt-4 border-t border-[#233554] font-mono-code text-sm font-medium text-[#64ffda] tabular-nums">
                    {edu.metric}
                  </p>
                ) : (
                  <p className="mt-5 pt-4 border-t border-[#233554] text-sm text-[#8892b0]">
                    Senior Secondary / Secondary Board
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* get in touch */}
      <section id="contact" className="py-16 md:py-24 border-t border-[#233554]/50">
        <div className="max-w-[1160px] mx-auto px-6 md:px-10">
          <div className="rounded-xl bg-[#112240]/70 border border-[#233554] p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <h2
                className="font-display text-3xl md:text-4xl font-bold text-[#ccd6f6] tracking-tight lowercase mb-4"
                style={{ textWrap: 'balance' }}
              >
                <TypedText text="get in touch" maxDurationMs={340} keepCursor />
              </h2>
              <p className="text-[#8892b0] text-lg leading-relaxed max-w-xl mb-7">
                <TypedText
                  text="I am actively looking for software engineering internships, applied AI/NLP collaborations, and full-stack roles. Whether you have an opportunity or want to talk systems and algorithms, feel free to say hi."
                  delayMs={140}
                  maxDurationMs={680}
                  cursorWhileTyping={false}
                />
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded border border-[#64ffda] text-[#64ffda] text-base font-medium hover:bg-[#64ffda]/10 transition-colors whitespace-nowrap shrink-0"
                >
                  <Mail className="w-4 h-4" />
                  Say hi!
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded border border-[#233554] bg-[#0a192f] text-[#ccd6f6] text-base hover:border-[#64ffda]/60 hover:text-[#64ffda] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#64ffda]" />
                      Copied email
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy email
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3 border-t lg:border-t-0 lg:border-l border-[#233554] pt-6 lg:pt-0 lg:pl-8">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-3 py-1.5 text-base text-[#a8b2d1] hover:text-[#64ffda] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#64ffda] shrink-0" />
                <span className="truncate">{PROFILE.email}</span>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 py-1.5 text-base text-[#a8b2d1] hover:text-[#64ffda] transition-colors"
              >
                <Github className="w-4 h-4 text-[#64ffda] shrink-0" />
                <span>github.com/lalacodeZZ</span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 py-1.5 text-base text-[#a8b2d1] hover:text-[#64ffda] transition-colors"
              >
                <Linkedin className="w-4 h-4 text-[#64ffda] shrink-0" />
                <span>linkedin.com/in/ananya-chaudhary</span>
              </a>

              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 py-1.5 text-base text-[#a8b2d1] hover:text-[#64ffda] transition-colors font-mono-code tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#64ffda] shrink-0" />
                <span>{PROFILE.phone}</span>
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="flex items-center gap-3 py-1.5 text-base text-[#a8b2d1] hover:text-[#64ffda] transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[#64ffda] shrink-0" />
                <span>View / Download Resume PDF</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#233554]/80 py-8">
        <div className="max-w-[1160px] mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#8892b0]">
          <p>Built and designed by {PROFILE.name}.</p>
          <div className="flex items-center gap-5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#64ffda] transition-colors"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#64ffda] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="hover:text-[#64ffda] transition-colors"
            >
              Email
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
