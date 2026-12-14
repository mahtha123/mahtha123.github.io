import glacier from '../assets/glacier.webp'
import leo from '../assets/leo.webp'
import portrait from '../assets/portrait.webp'
import portraitSmall from '../assets/portrait-small.webp'
import portfolioPreview from '../assets/portfolio-preview.webp'
import soccer from '../assets/soccer.webp'

export const profile = {
  name: 'Mahesh Thapa Magar',
  initials: 'MT',
  title: 'Software Engineer',
  tagline: 'Building reliable, secure backend systems.',
  introduction: 'Software developer with two years of enterprise banking experience specializing in Java, Spring Boot, REST API development and system integration. Currently pursuing an M.S. in Computer Science.',
  location: 'Dallas–Fort Worth, Texas',
  availability: 'Open to software engineering opportunities',
  about: [
    'Working on existing applications taught me to understand how a service is used before changing it. I enjoy tracing issues across application layers and writing tests that make the next change easier to verify.',
  ],
  portrait,
  portraitSmall,
  resume: `${import.meta.env.BASE_URL}mahesh-thapa-magar-resume.pdf`,
  email: 'thapamahesh13@gmail.com',
  github: 'https://github.com/mahtha123',
  linkedin: 'https://www.linkedin.com/in/maheshmagar2000/',
}

export const careerHighlights = [
  { value: '2 Years', label: 'Enterprise experience' },
  { value: '2027', label: 'Expected MSCS graduation' },
]

export type Experience = {
  title: string
  employer: string
  client?: string
  location: string
  dates: string
  highlights: string[]
  technologies: string[]
}

export const experience: Experience[] = [
  {
    title: 'Software Engineer I',
    employer: 'Infosys',
    client: 'Bank of America',
    location: 'Plano, TX',
    dates: 'Aug 2025 – Jul 2026',
    highlights: [
      'Led backend development for an alert management application, adding 12 REST endpoints to a Java codebase that also supported SOAP services.',
      'Implemented API workflows and persistence with Apache Camel, JPA/Hibernate, and IBM DB2. Reused existing persistence operations to reduce redundant queries.',
      'Worked with Angular developers on API requirements and wrote JUnit and Mockito tests for business logic, failure paths, and regressions.',
    ],
    technologies: ['Java', 'REST APIs', 'SOAP', 'Apache Camel', 'IBM DB2', 'JPA/Hibernate', 'JUnit', 'Mockito'],
  },
  {
    title: 'Junior Java Developer',
    employer: 'Infosys',
    client: 'Bank of America',
    location: 'Addison, TX',
    dates: 'Sep 2024 – Jul 2025',
    highlights: [
      'Designed, built, and tested two Java and Spring Boot REST endpoints with request validation, business logic, and structured JSON responses.',
      'Implemented authentication and authorization with Spring Security and verified API behavior in Postman. Added JUnit and Mockito tests for business logic and failure scenarios.',
      'Investigated production defects, verified deployments, and assisted with Java 21 compatibility work.',
    ],
    technologies: ['Java', 'Spring Boot', 'Spring Security', 'REST APIs', 'JUnit', 'Mockito', 'Postman'],
  },
]

export const education = [
  {
    degree: 'M.S. in Computer Science',
    school: 'University of the Cumberlands',
    dates: 'Expected Dec 2027',
  },
  {
    degree: 'B.S. in Computer Science',
    school: 'East Central University',
    dates: '2023',
  },
]

export type SkillCategory = {
  kind: 'core' | 'tools' | 'additional' | 'exploring'
  category: string
  items: string[]
}

export const skills: SkillCategory[] = [
  { kind: 'core', category: 'Core Backend Engineering', items: ['Java', 'Spring Boot', 'REST APIs', 'SOAP', 'Apache Camel', 'Apache CXF', 'JPA/Hibernate', 'SQL', 'IBM DB2'] },
  { kind: 'tools', category: 'Security, Testing & Engineering Tools', items: ['Spring Security', 'OAuth 2.0', 'mTLS', 'SSO', 'MFA', 'PingFederate', 'JUnit', 'Mockito', 'Postman', 'Git', 'Maven', 'Jenkins', 'JFrog', 'Ansible', 'Splunk'] },
  { kind: 'additional', category: 'Frontend & Additional Technologies', items: ['React', 'Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'Vite', 'PostgreSQL', 'MySQL'] },
  { kind: 'exploring', category: 'Currently Exploring', items: ['AWS', 'Docker', 'Spring AI', 'LLM Integration', 'RAG', 'AI-assisted software engineering'] },
]

type ProjectPreview =
  | { kind: 'terminal'; caption: string; lines: string[] }
  | { kind: 'screenshot'; src: string; alt: string; width: number; height: number }

export type Project = {
  name: string
  description: string
  technologies: string[]
  repository: string
  architecture: string
  decisions: string[]
  demo?: string
  preview?: ProjectPreview
}

export const projects: Project[] = [
  {
    name: 'Personal Expense Tracker',
    description: 'A Java 17 command-line application for tracking USD expenses. It demonstrates object-oriented design, input validation, Java collections, financial calculations, and automated testing.',
    technologies: ['Java 17', 'Maven', 'JUnit 5', 'GitHub Actions'],
    repository: 'https://github.com/mahtha123/personal-expense-tracker',
    architecture: 'The console layer handles input and output, the service manages in-memory records and summaries, and the domain model enforces expense validation.',
    decisions: [
      'Use LinkedHashMap to preserve expense entry order, TreeMap to sort monthly summaries chronologically, and EnumMap to aggregate by category.',
      'Use BigDecimal for exact-cent USD calculations and inject console input and output for scripted JUnit 5 tests.',
      'Run Maven verification on pushes and pull requests with GitHub Actions.',
    ],
    preview: {
      kind: 'terminal',
      caption: 'Example terminal session · one expense already entered',
      lines: [
        'Personal Expense Tracker',
        '1. Add expense',
        '2. View all expenses',
        '3. Filter by category',
        '4. Show total expenses',
        '5. Show monthly summary',
        '6. Show category summary',
        '7. Delete expense',
        '0. Exit',
        '',
        'Choose an option: 5',
        'Monthly summary',
        '2026-12 | $12.50',
      ],
    },
  },
  {
    name: 'Personal Portfolio',
    description: 'A responsive professional portfolio that presents my Java backend experience, selected projects, and professional contact information.',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'GitHub Actions'],
    repository: 'https://github.com/mahtha123/mahtha123.github.io',
    demo: 'https://mahtha123.github.io/',
    preview: {
      kind: 'screenshot',
      src: portfolioPreview,
      alt: 'Portfolio homepage with a dark navy layout, professional introduction, and portrait.',
      width: 960,
      height: 506,
    },
    architecture: 'A static React site with typed portfolio content and reusable components. GitHub Actions builds the site for GitHub Pages.',
    decisions: [
      'Keep career and project updates in a centralized TypeScript module.',
      'Use responsive layouts, semantic HTML, keyboard navigation, and reduced-motion styles.',
      'Serve optimized WebP assets and include SEO metadata and profile structured data in the static HTML.',
    ],
  },
]

export const photos = [
  {
    image: glacier,
    alt: 'Mahesh overlooking a turquoise lake and glacier from a rocky mountain trail',
    title: 'Hiking, travel & photography',
    caption: 'A view from a glacier hike, the kind of stop that makes me reach for my camera.',
  },
  {
    image: soccer,
    alt: 'Mahesh holding the flag of Nepal in the stands at a soccer stadium',
    title: 'Soccer',
    caption: 'I brought the Nepal flag along to a World Cup match.',
  },
  {
    image: leo,
    alt: 'Mahesh and his dog Leo standing in front of a tent at a wooded campsite',
    title: 'Leo',
    caption: 'My dog and camping companion.',
  },
]
