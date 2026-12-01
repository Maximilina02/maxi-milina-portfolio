export const about =
  "I'm an Electronics and Communication Engineering graduate with hands-on experience in full-stack web development through internships and academic projects. I have experience building database-driven applications, developing RESTful APIs, and implementing software solutions using object-oriented programming principles. I'm passionate about learning new technologies and developing scalable, user-focused applications."

export const skills = [
  { title: 'Programming Languages', items: ['Java', 'JavaScript', 'SQL'] },
  {
    title: 'Frontend Development',
    items: ['HTML5', 'CSS3', 'React.js', 'Bootstrap'],
  },
  {
    title: 'Backend Development',
    items: [
      'Spring Boot',
      'Node.js',
      'Flask',
      'RESTful APIs',
      'JWT Authentication',
    ],
  },
  { title: 'Databases', items: ['MySQL', 'MongoDB'] },
  {
    title: 'Developer Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Eclipse', 'Vite', 'Arduino IDE'],
  },
  {
    title: 'Additional Skills',
    items: [
      'Object-Oriented Programming',
      'CRUD Operations',
      'API Integration',
    ],
  },
]

type Project = {
  title: string
  date: string
  summary: string
  tags: string[]
  details: string[]
  github?: string
  demo?: string
}

export const projects: Project[] = [
  {
    title: 'Mini Attendance Management System',
    date: 'September 2026',
    summary:
      'A full-stack application for managing employee records, tracking attendance, and calculating overtime.',
    tags: [
      'Java 21',
      'Spring Boot',
      'Spring Data JPA',
      'Hibernate',
      'MySQL 8',
      'Maven',
      'REST APIs',
      'Swagger',
    ],
    details: [
      'Developed a full-stack attendance management application.',
      'Implemented employee records and attendance tracking.',
      'Built RESTful APIs using Spring Boot.',
      'Integrated MySQL using Hibernate and Spring Data JPA.',
      'Implemented pagination, attendance summaries, late arrival tracking, and overtime calculations.',
    ],
  },
  {
    title: 'Trandit – Restaurant Website',
    date: 'July 2026',
    summary:
      'A responsive restaurant website with interactive navigation and a focus on accessibility and performance.',
    tags: ['HTML', 'CSS', 'JavaScript', 'WCAG', 'Docker', 'CI/CD'],
    details: [
      'Built a responsive restaurant website.',
      'Implemented interactive navigation and smooth scrolling.',
      'Developed reusable UI components.',
      'Applied responsive design for desktop and mobile devices.',
      'Focused on web accessibility and performance.',
    ],
  },
  {
    title: 'Environmental Monitoring System Using IoT and AI',
    date: 'Final Year Project – May 2026',
    summary:
      'An IoT prototype that visualizes live temperature, humidity, and air quality readings in a web dashboard.',
    tags: ['Python', 'HTML', 'CSS', 'JavaScript', 'IoT'],
    details: [
      'Developed an IoT-based environmental monitoring prototype.',
      'Integrated sensors to monitor temperature, humidity, and air quality.',
      'Designed a web-based dashboard for environmental readings.',
      'Implemented real-time data visualization.',
    ],
  },
]

export const experience = [
  {
    title: 'Full Stack Development Intern',
    company: 'Besant Technologies',
    date: 'December 2025 – June 2026',
    details: [
      'Developed responsive frontend components using React.js, JavaScript, HTML5, CSS3, and Bootstrap.',
      'Practiced REST API integration and SQL database connectivity.',
      'Worked on database operations and full-stack application workflows.',
    ],
  },
  {
    title: 'Java Development Intern',
    company: 'Pyroferus Technologies Pvt. Ltd.',
    date: 'February 2024 – March 2024',
    details: [
      'Completed a 45-day Java development internship.',
      'Practiced Java programming and object-oriented programming.',
      'Built and tested Java applications.',
      'Worked on debugging, testing, and code optimization.',
    ],
  },
]

export const education = [
  {
    title:
      'Bachelor of Engineering – Electronics and Communication Engineering',
    school: 'Dhaanish Ahmed College of Engineering, Chennai',
    date: '2022–2026',
    mark: '89%',
  },
  {
    title: 'Higher Secondary Certificate',
    school: 'S.U.M. Higher Secondary School, Theni',
    date: '2021–2022',
    mark: '88%',
  },
]

export const certifications = [
  { title: 'Java Full Stack Development', issuer: 'Besant Technologies' },
  { title: 'The Joy of Computing Using Python', issuer: 'IIT Madras NPTEL' },
  { title: 'MongoDB Certification', issuer: 'MongoDB Platform' },
]

export const achievements = [
  {
    title: 'President – Placement Department',
    issuer: 'Dhaanish Ahmed College of Engineering',
  },
  {
    title: 'Student Executive Member',
    issuer: 'Indian Society for Technical Education (ISTE)',
  },
  { title: 'Top 25 Competitor', issuer: 'Smart India Hackathon 2023' },
  { title: 'Best Athlete Award (Running)', issuer: '2023' },
]
