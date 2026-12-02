import { useEffect, useMemo, useState } from 'react';
import { Github, Search, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

type OopConceptKey =
  | 'class'
  | 'object'
  | 'encapsulation'
  | 'abstraction'
  | 'inheritance'
  | 'polymorphism'
  | 'binding'
  | 'message';

interface OopConcept {
  id: OopConceptKey;
  label: string;
  tagline: string;
  summary: string;
  diagramLines: string[];
  cpp: string;
  java: string;
}

const OOP_CONCEPTS: OopConcept[] = [
  {
    id: 'class',
    label: 'Class',
    tagline: 'Blueprint & zero-memory template (Student)',
    summary:
      'A user-defined blueprint that declares attributes and methods without allocating object memory until instantiated.',
    diagramLines: [
      'Class: Student (0 bytes allocated)',
      '├── Attributes: id, name, cgpa',
      '└── Methods:    enroll(), getCgpa()',
    ],
    cpp: `class Student {\npublic:\n  int id;\n  string name;\n  double cgpa;\n};`,
    java: `class Student {\n  int id;\n  String name;\n  double cgpa;\n}`,
  },
  {
    id: 'object',
    label: 'Object',
    tagline: 'Real-world instance with identity, attributes & behaviour (Dog)',
    summary:
      'A runtime instance created from a class blueprint, holding its own state in memory and responding to method calls.',
    diagramLines: [
      'Object: dog1 (Instance of Dog)',
      '├── Identity:   @0x7f9a',
      '├── Attributes: breed="Beagle", age=3',
      '└── Behaviour:  bark() -> "Woof!"',
    ],
    cpp: `Dog dog1("Beagle", 3);\ndog1.bark();`,
    java: `Dog dog1 = new Dog("Beagle", 3);\ndog1.bark();`,
  },
  {
    id: 'encapsulation',
    label: 'Encapsulation',
    tagline: 'Wrapping private data & public methods',
    summary:
      'Bundles state and behavior inside a single unit while restricting direct external mutation through controlled getters/setters.',
    diagramLines: [
      '[ External Caller ]',
      '        │  setBalance(+500)',
      '        ▼',
      '[ Public Methods ] ──► validates & updates ──► [ private balance ]',
    ],
    cpp: `class Account {\nprivate:\n  double balance = 0;\npublic:\n  void deposit(double amt) { if (amt > 0) balance += amt; }\n};`,
    java: `class Account {\n  private double balance = 0;\n  public void deposit(double amt) {\n    if (amt > 0) balance += amt;\n  }\n}`,
  },
  {
    id: 'abstraction',
    label: 'Data Abstraction',
    tagline: 'Hiding internal implementation behind a simple interface',
    summary:
      'Exposes essential operations while shielding complex internal mechanics through abstract classes or interfaces.',
    diagramLines: [
      'Interface: PaymentGateway.pay(amount)',
      '   ├── Hidden: token handshake & signature check',
      '   └── Visible: true / false confirmation',
    ],
    cpp: `class Shape {\npublic:\n  virtual void draw() = 0; // Pure virtual\n};`,
    java: `abstract class Shape {\n  abstract void draw();\n}`,
  },
  {
    id: 'inheritance',
    label: 'Inheritance',
    tagline: 'Single, Multiple, Multilevel, Hierarchical & Hybrid diagrams',
    summary:
      'Enables new classes to reuse and extend properties of parent classes across 5 classic hierarchy topologies.',
    diagramLines: [
      'Single:       A ──► B',
      'Multilevel:   A ──► B ──► C',
      'Hierarchical: A ──► (B, C)',
      'Multiple:     (A, B) ──► C   [C++ classes | Java interfaces]',
      'Hybrid:       A ──► (B, C) ──► D',
    ],
    cpp: `class Car : public Vehicle {\n  // Inherits speed, fuelCapacity\n};`,
    java: `class Car extends Vehicle {\n  // Inherits speed, fuelCapacity\n}`,
  },
  {
    id: 'polymorphism',
    label: 'Polymorphism',
    tagline: 'Same function name, different forms',
    summary:
      'Allows one method signature to behave differently based on parameter types (compile-time) or runtime object type.',
    diagramLines: [
      'draw(shape)',
      ' ├── draw(Circle)   ──► renders arc radius r',
      ' ├── draw(Box)      ──► renders width × height',
      ' └── draw(Triangle) ──► renders 3 vertices',
    ],
    cpp: `void draw(Circle c);\nvoid draw(Box b);\nvoid draw(Triangle t);`,
    java: `void draw(Circle c) { ... }\nvoid draw(Box b) { ... }\nvoid draw(Triangle t) { ... }`,
  },
  {
    id: 'binding',
    label: 'Data Binding',
    tagline: 'Early (compile-time) vs. Late (runtime) binding',
    summary:
      'Links a function call to its concrete body either statically at compile time or dynamically via vtable / JVM dispatch.',
    diagramLines: [
      'Early Binding (Static):  resolved by compiler  (overloading)',
      'Late Binding (Dynamic):  resolved at runtime   (virtual / override)',
    ],
    cpp: `Base* ptr = new Derived();\nptr->show(); // Late binding if show() is virtual`,
    java: `Base ref = new Derived();\nref.show(); // Late binding by default in Java`,
  },
  {
    id: 'message',
    label: 'Message Passing',
    tagline: 'Object, Message, and Information flow',
    summary:
      'Objects communicate by sending structured messages containing the target receiver, method name, and payload arguments.',
    diagramLines: [
      'emp.find_salary(name)',
      ' ├── Object:      emp',
      ' ├── Message:     find_salary',
      ' └── Information: name ──► returns computed salary',
    ],
    cpp: `double sal = emp.find_salary("Ananya");`,
    java: `double sal = emp.findSalary("Ananya");`,
  },
];

const CPP_VS_JAVA_ROWS = [
  { topic: 'Multiple Inheritance', cpp: 'Supported directly via classes', java: 'Supported via interfaces only' },
  { topic: 'Method Binding Default', cpp: 'Early binding (virtual for late)', java: 'Late binding by default (unless final/static)' },
  { topic: 'Memory Management', cpp: 'Manual (new / delete) & destructors', java: 'Automatic Garbage Collection' },
  { topic: 'Default Access Specifier', cpp: 'private inside class', java: 'package-private inside class' },
];

const QUIZ_QUESTIONS = [
  {
    q: 'How much memory does a Class declaration (like Student) occupy before any Object is created?',
    options: ['Zero memory template', '64 bytes on stack', 'Allocated per method'],
    correct: 0,
  },
  {
    q: 'In emp.find_salary(name), what represents the "Message" being sent?',
    options: ['emp', 'find_salary', 'name'],
    correct: 1,
  },
  {
    q: 'Which binding resolves overridden virtual methods at runtime?',
    options: ['Early (compile-time) binding', 'Late (dynamic) binding', 'Static header binding'],
    correct: 1,
  },
];

function ObjOrientedDemoPanel() {
  const [subTab, setSubTab] = useState<'concepts' | 'compare' | 'quiz'>('concepts');
  const [activeConcept, setActiveConcept] = useState<OopConceptKey>('class');
  const [lang, setLang] = useState<'cpp' | 'java'>('cpp');
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const concept = OOP_CONCEPTS.find((c) => c.id === activeConcept) ?? OOP_CONCEPTS[0];
  const quizScore = QUIZ_QUESTIONS.reduce(
    (acc, item, idx) => (answers[idx] === item.correct ? acc + 1 : acc),
    0
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#0a192f] border border-[#233554]">
          {(
            [
              { id: 'concepts', label: '8 OOP Concepts' },
              { id: 'compare', label: 'C++ vs Java' },
              { id: 'quiz', label: 'Quick Quiz' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                subTab === tab.id
                  ? 'bg-[#112240] text-[#64ffda]'
                  : 'text-[#8892b0] hover:text-[#ccd6f6]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {subTab === 'concepts' && (
          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#0a192f] border border-[#233554]">
            <button
              type="button"
              onClick={() => setLang('cpp')}
              className={`px-2.5 py-1 text-xs font-mono-code rounded transition-colors cursor-pointer ${
                lang === 'cpp' ? 'bg-[#112240] text-[#64ffda]' : 'text-[#8892b0]'
              }`}
            >
              C++
            </button>
            <button
              type="button"
              onClick={() => setLang('java')}
              className={`px-2.5 py-1 text-xs font-mono-code rounded transition-colors cursor-pointer ${
                lang === 'java' ? 'bg-[#112240] text-[#64ffda]' : 'text-[#8892b0]'
              }`}
            >
              Java
            </button>
          </div>
        )}
      </div>

      {subTab === 'concepts' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {OOP_CONCEPTS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveConcept(item.id)}
                className={`px-2.5 py-1.5 rounded text-xs font-medium border transition-colors cursor-pointer ${
                  item.id === activeConcept
                    ? 'bg-[#0a192f] border-[#64ffda]/60 text-[#64ffda]'
                    : 'bg-[#0a192f]/60 border-[#233554] text-[#8892b0] hover:text-[#ccd6f6]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="rounded-lg bg-[#0a192f] border border-[#233554] p-5 space-y-4">
            <div>
              <h4 className="font-display text-base font-semibold text-[#ccd6f6]">
                {concept.label} <span className="text-[#64ffda] text-sm font-normal">· {concept.tagline}</span>
              </h4>
              <p className="text-sm text-[#a8b2d1] mt-1">{concept.summary}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-md bg-[#112240]/70 border border-[#233554] p-3.5">
                <p className="text-[11px] font-medium text-[#64ffda] mb-2">Visual Diagram</p>
                <pre className="font-mono-code text-xs text-[#ccd6f6] overflow-x-auto leading-relaxed">
                  {concept.diagramLines.join('\n')}
                </pre>
              </div>

              <div className="rounded-md bg-[#112240]/70 border border-[#233554] p-3.5">
                <p className="text-[11px] font-medium text-[#64ffda] mb-2">
                  {lang === 'cpp' ? 'C++ Example' : 'Java Example'}
                </p>
                <pre className="font-mono-code text-xs text-[#a8b2d1] overflow-x-auto leading-relaxed">
                  {lang === 'cpp' ? concept.cpp : concept.java}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}

      {subTab === 'compare' && (
        <div className="overflow-x-auto rounded-lg bg-[#0a192f] border border-[#233554]">
          <table className="w-full text-left border-collapse text-xs md:text-sm">
            <thead>
              <tr className="border-b border-[#233554] text-[#64ffda]">
                <th className="p-3.5 font-medium">Concept</th>
                <th className="p-3.5 font-medium">C++</th>
                <th className="p-3.5 font-medium">Java</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#233554] text-[#a8b2d1]">
              {CPP_VS_JAVA_ROWS.map((row) => (
                <tr key={row.topic}>
                  <td className="p-3.5 font-medium text-[#ccd6f6]">{row.topic}</td>
                  <td className="p-3.5">{row.cpp}</td>
                  <td className="p-3.5">{row.java}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {subTab === 'quiz' && (
        <div className="space-y-3">
          {QUIZ_QUESTIONS.map((item, qIdx) => (
            <div key={qIdx} className="rounded-lg bg-[#0a192f] border border-[#233554] p-4 space-y-2.5">
              <p className="text-sm font-medium text-[#ccd6f6]">
                {qIdx + 1}. {item.q}
              </p>
              <div className="flex flex-wrap gap-2">
                {item.options.map((opt, optIdx) => {
                  const chosen = answers[qIdx] === optIdx;
                  const isRight = optIdx === item.correct;
                  let cls = 'border-[#233554] text-[#a8b2d1] hover:border-[#64ffda]/50';
                  if (chosen) {
                    cls = isRight
                      ? 'border-[#64ffda] bg-[#64ffda]/15 text-[#64ffda]'
                      : 'border-rose-400/70 bg-rose-500/10 text-rose-300';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [qIdx]: optIdx }))}
                      className={`px-3 py-1.5 rounded border text-xs transition-colors cursor-pointer ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
          <p className="font-mono-code text-xs text-[#64ffda] tabular-nums">
            Quiz score: {quizScore} / {QUIZ_QUESTIONS.length}
          </p>
        </div>
      )}
    </div>
  );
}

interface SampleJob {
  id: number;
  title: string;
  company: string;
  domain: 'AI & NLP' | 'Full-Stack' | 'Backend';
  location: 'Pune' | 'Bengaluru' | 'Remote';
  postedHoursAgo: number;
  skills: string[];
}

const SAMPLE_JOBS: SampleJob[] = [
  {
    id: 1,
    title: 'NLP & Generative AI Intern',
    company: 'Applied Language Labs',
    domain: 'AI & NLP',
    location: 'Pune',
    postedHoursAgo: 2,
    skills: ['Python', 'NLP', 'Generative AI', 'Pandas'],
  },
  {
    id: 2,
    title: 'Backend Software Engineer (Java / Spring)',
    company: 'FinStack Systems',
    domain: 'Backend',
    location: 'Bengaluru',
    postedHoursAgo: 5,
    skills: ['Java', 'Spring Boot', 'MySQL', 'REST API'],
  },
  {
    id: 3,
    title: 'Full-Stack Developer (Node & React)',
    company: 'CloudPulse Studio',
    domain: 'Full-Stack',
    location: 'Remote',
    postedHoursAgo: 9,
    skills: ['JavaScript', 'Node.js', 'Tailwind CSS', 'SQLite'],
  },
  {
    id: 4,
    title: 'Data Augmentation & ML Engineer',
    company: 'IndicAI Research',
    domain: 'AI & NLP',
    location: 'Remote',
    postedHoursAgo: 14,
    skills: ['Python', 'SQLite', 'NLP', 'Pandas'],
  },
];

function JobRadarDemoPanel() {
  const [selectedDomain, setSelectedDomain] = useState<'All' | SampleJob['domain']>('AI & NLP');
  const [selectedLocation, setSelectedLocation] = useState<'Any' | SampleJob['location']>('Pune');
  const [alertFreq, setAlertFreq] = useState<'Every 3 hours' | 'Daily' | 'Weekly'>('Every 3 hours');
  const [query, setQuery] = useState('');

  const scoredJobs = useMemo(() => {
    return SAMPLE_JOBS.filter((job) =>
      query.trim()
        ? job.title.toLowerCase().includes(query.toLowerCase()) ||
          job.skills.some((s) => s.toLowerCase().includes(query.toLowerCase()))
        : true
    )
      .map((job) => {
        let score = 45;
        if (selectedDomain === 'All' || job.domain === selectedDomain) score += 32;
        if (selectedLocation === 'Any' || job.location === selectedLocation) score += 18;
        if (job.postedHoursAgo <= 6) score += 5;
        return { ...job, relevanceScore: Math.min(100, score) };
      })
      .sort((a, b) => b.relevanceScore - a.relevanceScore || a.postedHoursAgo - b.postedHoursAgo);
  }, [selectedDomain, selectedLocation, query]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <label className="sm:col-span-2 flex items-center gap-2 px-3 py-2 rounded-md bg-[#0a192f] border border-[#233554] text-xs text-[#ccd6f6]">
          <Search className="w-3.5 h-3.5 text-[#8892b0] shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by role or skill (e.g. Python, Spring)..."
            className="w-full bg-transparent outline-none placeholder:text-[#8892b0]"
          />
        </label>

        <select
          aria-label="Preferred domain"
          value={selectedDomain}
          onChange={(e) => setSelectedDomain(e.target.value as 'All' | SampleJob['domain'])}
          className="px-3 py-2 rounded-md bg-[#0a192f] border border-[#233554] text-xs text-[#ccd6f6] cursor-pointer"
        >
          <option value="All">Domain: All</option>
          <option value="AI & NLP">Domain: AI &amp; NLP</option>
          <option value="Backend">Domain: Backend</option>
          <option value="Full-Stack">Domain: Full-Stack</option>
        </select>

        <select
          aria-label="Preferred location"
          value={selectedLocation}
          onChange={(e) => setSelectedLocation(e.target.value as 'Any' | SampleJob['location'])}
          className="px-3 py-2 rounded-md bg-[#0a192f] border border-[#233554] text-xs text-[#ccd6f6] cursor-pointer"
        >
          <option value="Any">Location: Any</option>
          <option value="Pune">Location: Pune</option>
          <option value="Bengaluru">Location: Bengaluru</option>
          <option value="Remote">Location: Remote</option>
        </select>
      </div>

      <div className="divide-y divide-[#233554] rounded-lg bg-[#0a192f] border border-[#233554]">
        {scoredJobs.map((job) => (
          <div key={job.id} className="p-4 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h4 className="text-sm font-semibold text-[#ccd6f6]">{job.title}</h4>
              <p className="text-xs text-[#8892b0] mt-0.5">
                {job.company} · {job.location} · {job.postedHoursAgo}h ago
              </p>
              <p className="font-mono-code text-[11px] text-[#a8b2d1] mt-1.5">
                {job.skills.join(' · ')}
              </p>
            </div>

            <div className="text-right shrink-0">
              <p className="font-mono-code text-base font-semibold text-[#64ffda] tabular-nums">
                {job.relevanceScore} / 100
              </p>
              <p className="text-[11px] text-[#8892b0]">Rule match score</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-[#a8b2d1]">
        <span>Alert delivery cadence:</span>
        <div className="flex items-center gap-1 p-1 rounded-md bg-[#0a192f] border border-[#233554]">
          {(['Every 3 hours', 'Daily', 'Weekly'] as const).map((freq) => (
            <button
              key={freq}
              type="button"
              onClick={() => setAlertFreq(freq)}
              className={`px-2.5 py-1 rounded text-xs transition-colors cursor-pointer ${
                alertFreq === freq
                  ? 'bg-[#112240] text-[#64ffda]'
                  : 'text-[#8892b0] hover:text-[#ccd6f6]'
              }`}
            >
              {freq}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-[#020c1b]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl bg-[#112240] border border-[#233554] p-6 md:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#233554]">
          <div>
            <p className="text-xs font-medium text-[#64ffda] mb-1">
              {project.category} · {project.subtitle}
            </p>
            <h3 id="project-modal-title" className="font-display text-2xl font-semibold text-[#ccd6f6]">
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-md text-[#a8b2d1] hover:text-[#64ffda] hover:bg-[#0a192f] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-6 space-y-6">
          {project.demoMode === 'oop' && <ObjOrientedDemoPanel />}
          {project.demoMode === 'jobradar' && <JobRadarDemoPanel />}
          {project.demoMode === 'architecture' && project.architectureSteps && (
            <div className="space-y-3">
              {project.architectureSteps.map((step) => (
                <div
                  key={step.stage}
                  className="p-4 rounded-lg bg-[#0a192f] border border-[#233554]"
                >
                  <h4 className="font-display text-sm font-semibold text-[#64ffda] mb-1">
                    {step.stage}
                  </h4>
                  <p className="text-sm text-[#a8b2d1] leading-relaxed">{step.detail}</p>
                </div>
              ))}
            </div>
          )}

          <div>
            <h4 className="text-xs font-medium text-[#ccd6f6] mb-3">
              Key Implementation Highlights
            </h4>
            <ul className="space-y-2">
              {project.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-[#8892b0] leading-relaxed">
                  <span className="text-[#64ffda] mt-0.5 shrink-0" aria-hidden="true">▹</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-5 border-t border-[#233554] flex flex-wrap items-center justify-between gap-4">
          <div className="font-mono-code text-xs text-[#a8b2d1]">
            {project.techStack.join(' · ')}
          </div>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[#64ffda]/60 text-xs font-medium text-[#64ffda] hover:bg-[#64ffda]/10 transition-colors"
            >
              <Github className="w-4 h-4" />
              View GitHub Profile
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
