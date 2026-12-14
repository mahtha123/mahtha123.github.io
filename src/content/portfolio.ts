import glacier from '../assets/glacier.webp'
import leo from '../assets/leo.webp'
import portrait from '../assets/portrait.webp'
import portraitSmall from '../assets/portrait-small.webp'
import soccer from '../assets/soccer.webp'

export const profile = {
  name: 'Mahesh Thapa Magar',
  initials: 'MT',
  title: 'Java Backend Engineer',
  introduction: 'I’m a software engineer with two years of experience building Java and Spring Boot backend services and integrating enterprise APIs in banking. I’m currently pursuing a master’s degree in Computer Science.',
  about: [
    'Most of my work has been in Java and Spring Boot, building REST APIs and maintaining SOAP services. I’ve worked across API design, database access, authentication, automated testing, and production support.',
    'Working on existing applications taught me to understand how a service is used before changing it. I enjoy tracing issues across application layers and writing tests that make the next change easier to verify.',
  ],
  portrait,
  portraitSmall,
  resume: `${import.meta.env.BASE_URL}mahesh-thapa-magar-resume.pdf`,
  email: 'thapamahesh13@gmail.com',
  github: 'https://github.com/mahtha123',
  linkedin: 'https://www.linkedin.com/in/maheshmagar2000/',
}

export const experience = [
  {
    title: 'Software Engineer I',
    employer: 'Bank of America',
    location: 'Plano, TX',
    dates: 'Aug 2025 – Jul 2026',
    highlights: [
      'Led backend development for an alert management application, implementing 12 REST endpoints in an existing Java codebase.',
      'Built persistence and validation logic with IBM DB2 and JPA/Hibernate, and reduced redundant database calls.',
      'Collaborated with frontend developers on API requirements and wrote JUnit and Mockito tests for business logic and regressions.',
    ],
  },
  {
    title: 'Junior Java Developer',
    employer: 'Bank of America',
    location: 'Addison, TX',
    dates: 'Sep 2024 – Jul 2025',
    highlights: [
      'Built and tested two REST endpoints using Java and Spring Boot, including request validation and structured JSON responses.',
      'Maintained backend services, implemented authorization with Spring Security, and improved error handling.',
      'Supported production troubleshooting and deployment verification, including Java 21 compatibility work.',
    ],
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

export const skills = [
  { category: 'Languages', items: ['Java', 'SQL', 'TypeScript'] },
  { category: 'Backend & integration', items: ['Spring Boot', 'REST APIs', 'SOAP', 'Apache Camel', 'Apache CXF', 'JPA/Hibernate'] },
  { category: 'Frontend & web', items: ['React', 'Angular', 'HTML', 'CSS', 'Tailwind CSS', 'Vite'] },
  { category: 'Databases', items: ['IBM DB2', 'PostgreSQL', 'MySQL'] },
  { category: 'Testing & API tools', items: ['JUnit', 'Mockito', 'Postman', 'Insomnia'] },
  { category: 'Security', items: ['Spring Security', 'OAuth 2.0', 'mTLS', 'SSO', 'MFA', 'PingFederate'] },
  { category: 'Build, delivery & support', items: ['Git', 'Maven', 'Jenkins', 'JFrog', 'Ansible', 'PuTTY', 'Splunk'] },
  { category: 'AI-assisted development', items: ['Codex', 'Prompting for implementation and verification'] },
]

type Project = {
  name: string
  description: string
  technologies: string[]
  repository: string
}

export const projects: Project[] = [
  {
    name: 'Personal Expense Tracker',
    description: 'A Java command-line app that records USD expenses and summarizes spending by month and category. It uses BigDecimal for exact-cent calculations and JUnit tests for validation and console workflows.',
    technologies: ['Java 17', 'Maven', 'JUnit 5'],
    repository: 'https://github.com/mahtha123/personal-expense-tracker',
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
