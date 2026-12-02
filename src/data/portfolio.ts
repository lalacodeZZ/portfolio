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
  id: 'dsa-visualizer' | 'job-radar' | 'genbhasha' | 'drone-gcs';
  title: string;
  subtitle: string;
  category: 'Personal Project' | 'Internship System';
  summary: string;
  highlights: string[];
  techStack: string[];
  githubUrl: string;
  demoMode: 'dsa' | 'jobradar' | 'architecture';
  architectureSteps?: {
    stage: string;
    detail: string;
  }[];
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
  resumePath: './assets/aistudio/Ananya_Chaudhary_nov_cv_6ebf881b.pdf',
  portraitPath: './assets/aistudio/WhatsApp_Image_2026-12-02_at_17.48.04_de1507d1.jpeg',
  bioParagraphs: [
    'I am a Computer Science undergraduate at Banasthali Vidyapith (9.1/10 CGPA) focused on building practical software across applied Generative AI, real-time web telemetry, and backend engineering.',
    'Most recently, I worked as a Project Intern at C-DAC Pune building GenBhasha, an LLM-powered synthetic data generation tool, and previously interned at IIT Ropar engineering a real-time Drone Control Ground Station.',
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
    role: 'Project Internship',
    projectTitle: 'GenBhasha — AI Powered Synthetic Data Generation Tool',
    period: 'July 2026 – Present',
    highlights: [
      'Engineered an LLM-powered synthetic data generation pipeline that transforms input sentences into multiple linguistically diverse variants using grammatical restructuring, semantic-preserving paraphrasing, and syntactic transformations.',
      'Implemented bulk dataset generation and document ingestion capabilities, enabling automated processing of large-scale text inputs for NLP data augmentation and downstream model training.',
      'Built an interactive Streamlit-based application with Python and Pandas for managing text inputs, configuring generation parameters, and processing generated datasets, with SQLite integration for data persistence.',
    ],
    techStack: ['Python', 'Streamlit', 'NLP', 'Pandas', 'Generative AI', 'SQLite'],
  },
  {
    id: 'iit-ropar',
    organization: 'IIT Ropar',
    shortLabel: 'IIT Ropar',
    role: 'Summer Internship',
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
    id: 'dsa-visualizer',
    title: 'DSA Visualizer',
    subtitle: 'Searching and Sorting Algorithms Visualizer',
    category: 'Personal Project',
    summary:
      'An interactive visualization platform for sorting and searching algorithms featuring real-time comparison highlights, adjustable animation speed, and a recursive Merge Sort tree breakdown.',
    highlights: [
      'Built an interactive platform to visualize sorting (Bubble, Insertion, Selection, Merge Sort) and searching (Linear, Binary) algorithms through real-time animations.',
      'Implemented a step-by-step Merge Sort visualizer with a recursive tree breakdown view, enabling intuitive understanding of algorithm execution.',
      'Added controls for animation speed and random array generation, with visual highlights for element comparisons and swaps.',
    ],
    techStack: ['JavaScript', 'HTML/CSS', 'Data Structures & Algorithms'],
    githubUrl: 'https://github.com/lalacodeZZ',
    demoMode: 'dsa',
  },
  {
    id: 'job-radar',
    title: 'JobRadar',
    subtitle: 'Intelligent Job Recommendation & Alert Platform',
    category: 'Personal Project',
    summary:
      'A job discovery and rule-based recommendation platform aggregating 200+ live listings with multi-parameter filtering, duplicate detection, 0–100 relevance scoring, and scheduled email alerts.',
    highlights: [
      'Developed a job discovery platform aggregating 200+ live job listings from leading companies, implementing centralized search, multi-parameter filtering, newest-first sorting, and duplicate job detection.',
      'Engineered a rule-based job recommendation engine that evaluates job listings against user-selected domains, roles, and location preferences, generating relevance scores (0–100) to identify suitable opportunities.',
      'Implemented automated job alert workflows with configurable delivery frequencies (every 3 hours, daily, and weekly), delivering personalized job recommendations through email notifications.',
    ],
    techStack: ['Python', 'Node.js', 'SQLite', 'JavaScript', 'Tailwind CSS'],
    githubUrl: 'https://github.com/lalacodeZZ',
    demoMode: 'jobradar',
  },
  {
    id: 'genbhasha',
    title: 'GenBhasha Pipeline',
    subtitle: 'LLM Synthetic Data Augmentation Tool · C-DAC Pune',
    category: 'Internship System',
    summary:
      'Bulk linguistic augmentation and synthetic dataset pipeline transforming input text into grammatical, syntactic, and semantic-preserving variants with persistent SQLite storage.',
    highlights: [
      'Transforms input sentences via grammatical restructuring, semantic-preserving paraphrasing, and syntactic transformations.',
      'Supports bulk document ingestion for large-scale NLP augmentation and downstream model training.',
      'Interactive parameter configuration and dataset inspection backed by Python, Pandas, and SQLite.',
    ],
    techStack: ['Python', 'Streamlit', 'NLP', 'Pandas', 'Generative AI', 'SQLite'],
    githubUrl: 'https://github.com/lalacodeZZ',
    demoMode: 'architecture',
    architectureSteps: [
      {
        stage: '01. Document Ingestion',
        detail: 'Parse raw sentences and bulk text corpora into structured Pandas dataframes for validation.',
      },
      {
        stage: '02. Linguistic Transformation',
        detail: 'Apply LLM-driven grammatical restructuring, syntactic shifts, and semantic-preserving paraphrasing.',
      },
      {
        stage: '03. Parameterized Export & Persistence',
        detail: 'Review variants in Streamlit, filter quality parameters, and persist curated datasets in SQLite.',
      },
    ],
  },
  {
    id: 'drone-gcs',
    title: 'Drone Control Ground Station',
    subtitle: 'Autonomous Telemetry & Control Interface · IIT Ropar',
    category: 'Internship System',
    summary:
      'Web-based Ground Control Station unifying autonomous drone telemetry, charging pad state, and mission control over low-latency REST API data flows.',
    highlights: [
      'Integrates drone unit, charging pad hardware state, and web control interface into one operational console.',
      'Visualizes live location, battery/charging status, and active mission telemetry in real time.',
      'Coordinates low-latency bidirectional API communication across distributed ground and aerial components.',
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'REST API'],
    githubUrl: 'https://github.com/lalacodeZZ',
    demoMode: 'architecture',
    architectureSteps: [
      {
        stage: '01. Distributed Telemetry Stream',
        detail: 'Poll and synchronize drone GPS coordinates, flight state, and charging pad readiness via REST APIs.',
      },
      {
        stage: '02. Mission Visualization Layer',
        detail: 'Render live operational metrics, status indicators, and mission progress in a responsive web dashboard.',
      },
      {
        stage: '03. Autonomous Dispatch Control',
        detail: 'Issue low-latency launch, return-to-pad, and mission state commands back to hardware endpoints.',
      },
    ],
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
