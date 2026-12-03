export interface ExperienceItem {
  id: string;
  organization: string;
  shortLabel: string;
  role: string;
  projectTitle: string;
  period: string;
  location?: string;
  highlights: string[];
  techStack: string[];
}

export interface ProjectItem {
  id: 'obj-oriented' | 'job-radar' | 'genbhasha' | 'drone-gcs';
  title: string;
  subtitle: string;
  group: 'personal' | 'internship';
  categoryLabel: string;
  summary: string;
  highlights: string[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface SkillGroup {
  id: 'languages' | 'frameworks' | 'databases' | 'ai-libs' | 'core';
  label: string;
  items: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  location: string;
  metric?: string;
}

export const PROFILE = {
  name: 'Ananya Chaudhary',
  greeting: 'hi, ananya here.',
  tagline: 'I build intelligent systems & full-stack software.',
  location: 'Mohali, Punjab, India',
  email: 'officialananyachaudhary@gmail.com',
  phone: '+91 9653333339',
  linkedin: 'https://www.linkedin.com/in/ananya-chaudhary-0abb95328',
  github: 'https://github.com/lalacodeZZ',
  resumePath: './assets/Ananya_Chaudhary_Resume.pdf',
  portraitPath: './assets/portrait.jpeg',
  bioParagraphs: [
    'I am a 4th-year B.Tech Computer Science & Engineering student at Banasthali Vidyapith (9.1/10 CGPA), focused on building practical applications across applied Generative AI, real-time web systems, and full-stack software.',
    'Currently, I am interning at C-DAC Pune building GenBhasha, a Gen AI dataset generator and synthetic data tool, after previously interning at IIT Ropar to engineer a real-time Drone Control Ground Station.',
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    label: 'Programming Languages',
    items: ['C++', 'Java', 'Python', 'TypeScript', 'JavaScript', 'SQL', 'HTML/CSS'],
  },
  {
    id: 'frameworks',
    label: 'Backend & Frameworks',
    items: ['FastAPI', 'React', 'Spring Boot', 'Flutter', 'Node.js', 'Tailwind CSS'],
  },
  {
    id: 'databases',
    label: 'Databases',
    items: ['MySQL', 'SQLite'],
  },
  {
    id: 'ai-libs',
    label: 'Libraries & Technologies',
    items: ['Ollama', 'NLP', 'Generative AI', 'Pandas'],
  },
  {
    id: 'core',
    label: 'Core Computer Science',
    items: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'cdac-pune',
    organization: 'C-DAC Pune',
    shortLabel: 'C-DAC Pune',
    role: 'AI-ML Project Intern',
    projectTitle: 'GenBhasha — Multilingual Gen AI Dataset Generator',
    period: 'July 2026 – Present',
    highlights: [
      'Built a full-stack multilingual synthetic data platform for English and 7 Indian languages, using locally hosted Ollama (Qwen2.5:7B) models with structured JSON prompting to produce meaning-preserving paraphrases and cross-language variations.',
      'Designed an asynchronous FastAPI ingestion and job execution pipeline supporting CSV, XLSX/XLS, JSON, JSONL, TXT, PDF, and DOCX uploads with live progress polling, cancellation, failed-record retries, and SQLite WAL persistence.',
      'Added an automated heuristic NLP quality and curation workflow combining Unicode script checks, TF-IDF cosine similarity duplicate detection, numerical/negation consistency verification, human-in-the-loop annotation, and structured dataset exports.',
    ],
    techStack: [
      'Python',
      'FastAPI',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'SQLite',
      'Ollama',
      'Qwen2.5:7B',
      'NLP',
      'REST APIs',
    ],
  },
  {
    id: 'iit-ropar',
    organization: 'IIT Ropar',
    shortLabel: 'IIT Ropar',
    role: 'R&D Summer Intern',
    projectTitle: 'Drone Control Ground Station Project',
    period: 'May 2025 – July 2025',
    highlights: [
      'Built a scalable web-based Ground Control Station integrating drone, charging pad, and user interface for real-time autonomous system control.',
      'Engineered a dynamic frontend dashboard for live telemetry visualization (location, status, mission data), improving operational monitoring and decision-making.',
      'Designed end-to-end data flow using APIs for real-time communication and control, ensuring low-latency interaction between distributed system components.',
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'REST API'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'obj-oriented',
    title: 'objOriented',
    subtitle: 'Object-Oriented Programming Visualizer (C++ & Java)',
    group: 'personal',
    categoryLabel: 'Personal Project',
    summary:
      'An interactive, beginner-friendly visualizer for Object-Oriented Programming concepts in C++ and Java, featuring visual diagrams, C++ vs. Java comparisons, quick revision notes, and an interactive quiz.',
    highlights: [
      'Covers 8 core OOP concepts: Class (zero-memory Student blueprint), Object (Dog instance), Encapsulation, Data Abstraction, Inheritance (Single, Multiple, Multilevel, Hierarchical, Hybrid), Polymorphism, Early vs. Late Data Binding, and Message Passing.',
      'Includes side-by-side C++ and Java syntax comparisons, visual memory & dispatch diagrams (draw(Circle/Box/Triangle), emp.find_salary(name)), and a Quick Revision view.',
      'Features a structured C++ vs. Java comparison table and an interactive Quick Quiz to test conceptual understanding.',
    ],
    techStack: ['C++', 'Java', 'JavaScript', 'Object-Oriented Programming'],
    githubUrl: 'https://github.com/lalacodeZZ/objOriented',
    liveUrl: 'https://obj-oriented.vercel.app/',
  },
  {
    id: 'job-radar',
    title: 'JobRadar',
    subtitle: 'CLI-Inspired Job Recommendation & Alert Platform',
    group: 'personal',
    categoryLabel: 'Personal Project',
    summary:
      'A minimalist, CLI-inspired job recommendation and email alert platform for India-located tech companies and startups, built entirely with Java 21 and Spring Boot serving a clean static frontend with curated internship and new-grad openings.',
    highlights: [
      'Features an interactive 4-step macOS terminal (zsh) signup flow with live IST timestamps and clickable role directories (India-Internships-2026, India-Tech-Positions) for internship and new-grad roles.',
      'Engineered with Spring Boot 3.4.5 REST endpoints, request validation, automated SMTP email digests, and vanilla HTML/CSS/JavaScript static assets served in a unified backend.',
      'Packaged with Maven and Docker for cloud deployment, delivering direct company application links across Indian tech companies and startups on a daily or weekly schedule.',
    ],
    techStack: [
      'Java 21',
      'Spring Boot',
      'HTML',
      'CSS',
      'JavaScript',
      'Maven',
      'Docker',
    ],
    githubUrl: 'https://github.com/lalacodeZZ/jobradar',
    liveUrl: 'https://jobradar-yr88.onrender.com/',
  },
  {
    id: 'genbhasha',
    title: 'GenBhasha',
    subtitle: 'Gen AI Dataset Generator · C-DAC Pune',
    group: 'internship',
    categoryLabel: 'AI-ML Project Intern',
    summary:
      'A full-stack multilingual synthetic data generator and curation platform supporting English and 7 Indian languages, pairing locally hosted Ollama (Qwen2.5:7B) inference with asynchronous FastAPI jobs and React UI.',
    highlights: [
      'Ingests single inputs or bulk CSV, XLSX/XLS, JSON, JSONL, TXT, PDF, and DOCX files into non-blocking FastAPI background jobs featuring progress polling, job cancellation, and failed-item retries backed by SQLite WAL.',
      'Enforces heuristic NLP quality controls—Unicode script validation, TF-IDF cosine similarity near-duplicate flagging, and numerical/negation checks—alongside human-in-the-loop annotation and clean dataset export.',
      'Produces meaning-preserving paraphrases and cross-language variations using structured prompt engineering and JSON generation via local Ollama (Qwen2.5:7B) endpoints.',
    ],
    techStack: [
      'Python',
      'FastAPI',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'SQLite',
      'Ollama',
      'Qwen2.5:7B',
      'NLP',
      'REST APIs',
    ],
  },
  {
    id: 'drone-gcs',
    title: 'Drone Control Ground Station',
    subtitle: 'Autonomous Telemetry & Control Interface · IIT Ropar',
    group: 'internship',
    categoryLabel: 'R&D Summer Intern',
    summary:
      'Web-based Ground Control Station unifying autonomous drone telemetry, charging pad state, and mission control over low-latency REST API data flows.',
    highlights: [
      'Integrates drone unit, charging pad hardware state, and web control interface into one operational console.',
      'Visualizes live location, battery/charging status, and active mission telemetry in real time.',
      'Coordinates low-latency bidirectional API communication across distributed ground and aerial components.',
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'REST API'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Banasthali Vidyapith',
    degree: 'B.Tech in Computer Science',
    period: 'July 2023 – May 2027',
    location: 'Niwai, Rajasthan',
    metric: 'CGPA: 9.1 / 10',
  },
  {
    institution: 'Bhavan Vidyalaya Chandigarh',
    degree: 'Class XII (CBSE)',
    period: '2023',
    location: 'Chandigarh, India',
  },
  {
    institution: 'Manav Mangal Smart School',
    degree: 'Class X (CBSE)',
    period: '2021',
    location: 'Mohali, Punjab',
  },
];
