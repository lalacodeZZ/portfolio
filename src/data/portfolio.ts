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
    items: ['C++', 'Java', 'Python', 'SQL', 'HTML/CSS', 'JavaScript'],
  },
  {
    id: 'frameworks',
    label: 'Backend & Frameworks',
    items: ['Spring Boot', 'Flutter', 'Node.js', 'Tailwind CSS'],
  },
  {
    id: 'databases',
    label: 'Databases',
    items: ['MySQL', 'SQLite'],
  },
  {
    id: 'ai-libs',
    label: 'Libraries & Technologies',
    items: ['Pandas', 'NLP', 'Generative AI'],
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
    projectTitle: 'GenBhasha — AI Powered Synthetic Data Generation Tool',
    period: 'July 2026 – Present',
    highlights: [
      'Engineered a Gen AI dataset generator and synthetic data pipeline that transforms input sentences into multiple linguistically diverse variants using grammatical restructuring, semantic-preserving paraphrasing, and syntactic transformations.',
      'Implemented bulk dataset generation and document ingestion capabilities, enabling automated processing of large-scale text inputs for NLP data augmentation and downstream model training.',
      'Built an interactive Streamlit-based application with Python and Pandas for managing text inputs, configuring generation parameters, and processing generated datasets, with SQLite integration for data persistence.',
    ],
    techStack: ['Python', 'Streamlit', 'NLP', 'Pandas', 'Generative AI', 'SQLite'],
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
      'A minimalist, CLI-inspired job recommendation and email alert platform for India-based tech companies and startups, delivering curated internship and new-grad openings with direct application links on a daily or weekly schedule.',
    highlights: [
      'Features an interactive 4-step macOS terminal (zsh) signup flow with live IST timestamps and clickable role directories (India-Internships-2026, India-Tech-Positions) for internship and new-grad roles.',
      'Powered by serverless REST APIs (/api/v1/jobs, /api/v1/alerts) and SMTP email digests alongside a companion Spring Boot backend with JPA persistence, skill/location scoring, and IST-scheduled cron jobs.',
      'Curates direct company application links across Indian product companies and startups including Razorpay, Zepto, Zerodha, CRED, Postman, Groww, Swiggy, PhonePe, and Atlassian India.',
    ],
    techStack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'Java',
      'Spring Boot',
      'Nodemailer',
    ],
    githubUrl: 'https://github.com/lalacodeZZ/jobradar',
    liveUrl: 'https://jobradar-henna.vercel.app/',
  },
  {
    id: 'genbhasha',
    title: 'GenBhasha',
    subtitle: 'Gen AI Dataset Generator · C-DAC Pune',
    group: 'internship',
    categoryLabel: 'AI-ML Project Intern',
    summary:
      'Bulk linguistic augmentation and synthetic dataset pipeline transforming input text into grammatical, syntactic, and semantic-preserving variants with persistent SQLite storage.',
    highlights: [
      'Transforms input sentences via grammatical restructuring, semantic-preserving paraphrasing, and syntactic transformations.',
      'Supports bulk document ingestion for large-scale NLP augmentation and downstream model training.',
      'Interactive parameter configuration and dataset inspection backed by Python, Pandas, and SQLite.',
    ],
    techStack: ['Python', 'Streamlit', 'NLP', 'Pandas', 'Generative AI', 'SQLite'],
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
