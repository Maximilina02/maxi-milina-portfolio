import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState, type ReactNode } from 'react'
import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Braces,
  Briefcase,
  CalendarCheck,
  CodeXml,
  Cpu,
  Database,
  Download,
  Globe,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Phone,
  Terminal,
  Utensils,
  Wrench,
} from 'lucide-react'
import { ContactForm } from '../components/ContactForm'
import { LinkedInIcon, Wordmark } from '../components/SiteHeader'
import {
  about,
  achievements,
  certifications,
  education,
  experience,
  projects,
  skills,
} from '../lib/portfolio'
import { site } from '../lib/site'

export const Route = createFileRoute('/')({ component: PortfolioHome })

const roles = [
  'Java Developer',
  'Full Stack Developer',
  'React.js Developer',
  'Software Engineer',
]

function TypingRole() {
  const [text, setText] = useState(roles[0])

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let timer: number
    let roleIndex = 0
    let length = roles[0].length
    let deleting = true

    function step() {
      const role = roles[roleIndex]
      length += deleting ? -1 : 1
      setText(role.slice(0, length))
      if (deleting && length === 0) {
        roleIndex = (roleIndex + 1) % roles.length
        deleting = false
        timer = window.setTimeout(step, 230)
      } else if (!deleting && length === role.length) {
        deleting = true
        timer = window.setTimeout(step, 2100)
      } else {
        timer = window.setTimeout(step, deleting ? 40 : 78)
      }
    }

    function syncMotion() {
      window.clearTimeout(timer)
      roleIndex = 0
      length = roles[0].length
      deleting = true
      setText(roles[0])
      if (!motion.matches) timer = window.setTimeout(step, 2300)
    }

    syncMotion()
    motion.addEventListener('change', syncMotion)
    return () => {
      window.clearTimeout(timer)
      motion.removeEventListener('change', syncMotion)
    }
  }, [])

  return (
    <div className="typing" aria-hidden="true">
      <span className="prompt">&gt;</span> {text}
      <span className="cursor" />
    </div>
  )
}

function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="shell hero-inner">
        <div className="hero-copy">
          <p className="status-pill">
            <span /> OPEN TO OPPORTUNITIES
          </p>
          <h1 id="hero-title">
            Hi, I&apos;m
            <br />
            <span>Maxi Milina I</span>
          </h1>
          <p className="hero-role">{site.role}</p>
          <TypingRole />
          <p className="hero-summary">{site.summary}</p>
          <div className="actions">
            <a
              className="button button-primary"
              href="/maxi-milina-resume.pdf"
              download
            >
              <Download size={17} /> Download Resume
            </a>
            <a className="button button-outline" href="#projects">
              View Projects <ArrowRight size={17} />
            </a>
          </div>
          <div className="hero-socials">
            <a
              className="icon-link"
              href={site.linkedin}
              aria-label="LinkedIn profile"
            >
              <LinkedInIcon />
            </a>
            <a
              className="icon-link"
              href={`mailto:${site.email}`}
              aria-label="Email Maxi"
            >
              <Mail size={18} />
            </a>
            <span className="social-rule" />
            <span className="hero-location">
              <MapPin size={14} /> India
            </span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="profile-card">
            <div className="profile-top">
              <span>
                <i /> DEVELOPER PROFILE
              </span>
              <span>01 / 01</span>
            </div>
            <div className="profile-art">
              <img
                src="/profile-placeholder.svg"
                width="420"
                height="300"
                alt="Illustrated profile image placeholder"
                fetchPriority="high"
              />
              <span className="floating-code">
                <CodeXml size={22} />
              </span>
              <span className="floating-db">
                <Database size={20} />
              </span>
            </div>
            <div className="profile-bottom">
              <div>
                <strong>Maxi Milina I</strong>
                <small>JAVA FULL STACK DEVELOPER</small>
              </div>
              <Terminal size={22} />
            </div>
          </div>
        </div>
      </div>
      <div className="shell hero-end">
        <a href="#about">
          <ArrowDown size={14} /> SCROLL TO EXPLORE
        </a>
        <span>PORTFOLIO / 2026</span>
      </div>
    </section>
  )
}

function SectionHeading({
  number,
  label,
  title,
  children,
}: {
  number: string
  label: string
  title: string
  children?: ReactNode
}) {
  return (
    <div className="section-heading">
      <p className="section-label">
        <span>{number} /</span> {label}
      </p>
      <h2>{title}</h2>
      {children && <p className="section-description">{children}</p>}
    </div>
  )
}

const skillIcons = [Braces, Globe, Layers, Database, Wrench, Cpu]
const projectIcons = [CalendarCheck, Utensils, Activity]

function ProjectCards() {
  return (
    <div className="project-grid">
      {projects.map((project, index) => {
        const Icon = projectIcons[index]
        return (
          <article className="glass project-card" key={project.title}>
            <div className={`project-art art-${index}`} aria-hidden="true">
              <span className="project-index">0{index + 1}</span>
              <div className="project-orbit">
                <Icon size={37} strokeWidth={1.5} />
              </div>
            </div>
            <div className="project-body">
              <p className="item-date">{project.date}</p>
              <h3>{project.title}</h3>
              <p className="project-summary">{project.summary}</p>
              <div className="tags">
                {project.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <details>
                <summary>
                  Project details <ArrowDown size={15} />
                </summary>
                <ul>
                  {project.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </details>
              {(project.github || project.demo) && (
                <div className="project-links">
                  {project.github && (
                    <a className="button button-outline" href={project.github}>
                      GitHub <ArrowUpRight size={15} />
                    </a>
                  )}
                  {project.demo && (
                    <a className="button button-outline" href={project.demo}>
                      Live Demo <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
        )
      })}
    </div>
  )
}

function PortfolioHome() {
  useEffect(() => {
    if (
      !('IntersectionObserver' in window) ||
      !('animate' in Element.prototype) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.animate(
              [
                { opacity: 0.65, transform: 'translateY(12px)' },
                { opacity: 1, transform: 'translateY(0)' },
              ],
              { duration: 420, easing: 'ease-out' },
            )
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.08 },
    )
    document
      .querySelectorAll('[data-reveal]')
      .forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Hero />
      <section className="section shell" id="about" data-reveal>
        <SectionHeading number="01" label="INTRODUCTION" title="About Me" />
        <div className="about-grid">
          <div className="glass about-copy">
            <div className="tile-icon">
              <CodeXml size={22} />
            </div>
            <p>{about}</p>
          </div>
          <div className="about-facts">
            <div className="glass fact">
              <CodeXml size={22} />
              <div>
                <strong>Java Full Stack</strong>
                <span>Development focus</span>
              </div>
            </div>
            <div className="glass fact">
              <GraduationCap size={23} />
              <div>
                <strong>B.E. in ECE</strong>
                <span>Engineering graduate</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section section-tint" id="skills" data-reveal>
        <div className="shell">
          <SectionHeading number="02" label="TOOLKIT" title="Technical Skills">
            The languages, frameworks, and tools I build with.
          </SectionHeading>
          <div className="skill-grid">
            {skills.map(({ title, items }, index) => {
              const Icon = skillIcons[index]
              return (
                <article className="glass skill-card" key={title}>
                  <div className="tile-icon">
                    <Icon size={21} />
                  </div>
                  <h3>{title}</h3>
                  <div className="tags">
                    {items.map((item) => (
                      <span className="tag" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>
      <section className="section shell" id="projects" data-reveal>
        <SectionHeading
          number="03"
          label="SELECTED WORK"
          title="Featured Projects"
        >
          Projects across full-stack development, accessible web design, and
          IoT.
        </SectionHeading>
        <ProjectCards />
      </section>
      <section className="section section-tint" id="experience" data-reveal>
        <div className="shell">
          <SectionHeading
            number="04"
            label="CAREER JOURNEY"
            title="Professional Experience"
          />
          <div className="timeline">
            {experience.map((job) => (
              <article className="glass timeline-card" key={job.company}>
                <div className="tile-icon">
                  <Briefcase size={20} />
                </div>
                <div>
                  <div className="item-date">{job.date}</div>
                  <h3>{job.title}</h3>
                  <p className="affiliation">{job.company}</p>
                  <ul>
                    {job.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section shell" id="education" data-reveal>
        <SectionHeading
          number="05"
          label="ACADEMIC BACKGROUND"
          title="Education"
        />
        <div className="education-grid">
          {education.map((item) => (
            <article className="glass education-card" key={item.title}>
              <div className="education-top">
                <div className="tile-icon">
                  <GraduationCap size={22} />
                </div>
                <span className="tag mark">{item.mark}</span>
              </div>
              <h3>{item.title}</h3>
              <p className="affiliation">{item.school}</p>
              <p className="item-date">{item.date}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section section-tint" id="credentials" data-reveal>
        <div className="shell">
          <SectionHeading
            number="06"
            label="BEYOND THE CLASSROOM"
            title="Credentials & Achievements"
          />
          <div className="education-grid">
            <article className="glass credentials-card">
              <div className="tile-icon">
                <BadgeCheck size={22} />
              </div>
              <h3>Certifications</h3>
              <ul>
                {certifications.map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}</strong>
                    <span>{item.issuer}</span>
                  </li>
                ))}
              </ul>
            </article>
            <article className="glass credentials-card">
              <div className="tile-icon">
                <Award size={22} />
              </div>
              <h3>Leadership & Achievements</h3>
              <ul>
                {achievements.map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}</strong>
                    <span>{item.issuer}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>
      <section className="section shell contact" id="contact" data-reveal>
        <SectionHeading number="07" label="CONTACT" title="Let’s Get in Touch">
          I’m open to software development opportunities and conversations about
          your next project.
        </SectionHeading>
        <div className="contact-grid">
          <div className="glass contact-info">
            <h3>Contact Details</h3>
            <p>Maxi Milina I</p>
            <ul>
              <li>
                <MapPin size={19} />
                <span>{site.location}</span>
              </li>
              <li>
                <Mail size={19} />
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <Phone size={19} />
                <a href={`tel:${site.phone.replace(' ', '')}`}>{site.phone}</a>
              </li>
            </ul>
            <div className="actions">
              <a
                className="button button-outline"
                href={`mailto:${site.email}`}
              >
                Email Me <ArrowUpRight size={15} />
              </a>
              <a className="button button-outline" href={site.linkedin}>
                <LinkedInIcon /> Connect on LinkedIn
              </a>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <Wordmark />
          <p>Designed and Developed by Maxi Milina I</p>
          <div className="footer-links">
            <a
              className="icon-link"
              href={site.linkedin}
              aria-label="LinkedIn profile"
            >
              <LinkedInIcon />
            </a>
            <a
              className="icon-link"
              href={`mailto:${site.email}`}
              aria-label="Email Maxi"
            >
              <Mail size={18} />
            </a>
            <a
              className="icon-link"
              href="#home"
              aria-label="Back to top"
              title="Back to top"
            >
              <ArrowUp size={18} />
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}
