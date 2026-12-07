import { motion } from 'framer-motion'
import resumeBuilderPreview from '../assets/IMG-20210125-WA0018.jpg'
import prototypesPreview from '../assets/img 2.jpg'
import committeePreview from '../assets/img 3.jpg'
import portfolioPreview from '../assets/img 4.jpg'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  ExternalLink,
  GraduationCap,
  Layers3,
  Mail,
  MonitorCog,
  PenTool,
  Send,
  Sparkles,
} from 'lucide-react'



const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

function SectionHeading({ eyebrow, title, description, number }) {
  return (
    <motion.div
      className="section-heading"
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
    >
      <div className="section-heading-top">
        <span className="eyebrow"><span />{eyebrow}</span>
        <span className="section-number">{number}</span>
      </div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </motion.div>
  )
}

export function About() {
  return (
    <section className="section-block about-section" id="about">
      <div className="container-wide">
        <SectionHeading
          eyebrow="A LITTLE ABOUT ME"
          number="01 — ABOUT"
          title={<>Curiosity is where<br />great work <span className="gradient-text">begins.</span></>}
          description="I bring technology and creativity together to make the digital world feel a little more human."
        />
        <div className="about-grid">
          <div className="about-story">
            <p>
              My background is in Computer Science and Engineering, with a
              genuine interest in how people experience technology. My work
              spans frontend development, IT support, UI/UX design, and digital
              marketing — a mix that helps me see a challenge from more than
              one angle.
            </p>
            <p>
              I enjoy learning new tools, untangling problems, and building
              user-friendly digital experiences. Whether I&apos;m shaping an
              interface or helping someone get unstuck, I care about making
              technology feel clear, useful, and considered.
            </p>
            <a className="text-link" href="#contact">
              Let&apos;s get to know each other <ArrowRight size={16} />
            </a>
          </div>
          <div className="about-aside">
            <div className="about-aside-icon"><Sparkles size={19} /></div>
            <span className="aside-label">MY APPROACH</span>
            <h3>Thoughtful by design.<br />Curious by default.</h3>
            <p>
              I believe the best solutions start by listening, stay open to
              learning, and finish with the details that make a difference.
            </p>
            <div className="about-aside-bottom">
              <span>CSE × DIGITAL</span>
              <span>ALWAYS EVOLVING <ArrowUpRight size={13} /></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const skillGroups = [
  {
    title: 'Frontend development',
    icon: Code2,
    description: 'Crafting responsive, accessible interfaces.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS'],
  },
  {
    title: 'Tools & technologies',
    icon: Layers3,
    description: 'The toolkit behind ideas that ship.',
    skills: ['Git & GitHub', 'VS Code', 'Vercel', 'Node.js', 'MySQL', 'Power BI'],
  },
  {
    title: 'IT support',
    icon: MonitorCog,
    description: 'Helping technology work for people.',
    skills: ['Windows troubleshooting', 'Basic networking', 'Active Directory', 'ServiceNow'],
  },
  {
    title: 'Digital marketing',
    icon: Sparkles,
    description: 'Connecting the right message to the right people.',
    skills: ['Social media marketing', 'Email marketing', 'Klaviyo', 'Lead generation'],
  },
]

export function Skills() {
  return (
    <section className="section-block skills-section" id="skills">
      <div className="container-wide">
        <SectionHeading
          eyebrow="WHAT I BRING"
          number="02 — SKILLS"
          title={<>A toolkit for <span className="gradient-text">what&apos;s next.</span></>}
          description="A growing set of skills across development, technology, and communication."
        />
        <div className="skills-grid">
          {skillGroups.map(({ title, icon: Icon, description, skills }, index) => (
            <motion.article
              className="skill-card"
              key={title}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.07 }}
            >
              <div className="skill-card-top">
                <span className="skill-icon"><Icon size={19} strokeWidth={1.7} /></span>
                <span className="skill-count">0{index + 1}</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <div className="skill-tags">
                {skills.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

const projects = [
  {
    number: '01',
    category: 'WEB APPLICATION',
    title: 'Resume Builder & Score Predictor',
    description: 'Built and deployed a responsive resume and CV builder designed to help users showcase their skills, experience, and projects cleanly. Crafted a modern, mobile-friendly UI for optimized content presentation and hosted it on Vercel for instant live sharing.',
    technologies: ['React.js', 'JavaScript', 'CSS'],
    accent: 'project-violet',
    visual: 'resume-visual',
    image: resumeBuilderPreview,
    github: 'https://github.com/yourusername/resume-builder',
    demo: 'https://build-dk.netlify.app/',
  },
  {
    number: '02',
    category: 'E-COMMERCE / FASHION',
    title: 'Prototypes of Websites⁠',
    description: 'I created prototypes of different websites such as MangoesOrange, The Muse, Three Across, GenNext, Caliber Apparels, Francis Remedies, etc. using Figma. Also created flowcharts of the website using FigJam and there features list as well.',
    technologies: ['Figma'],
    accent: 'project-blue',
    visual: 'wardrobe-visual',
    image: prototypesPreview,
    github: 'https://github.com/yourusername/wardrobe-website',
    demo: 'https://www.figma.com/design/sQEc4llOWZRpMPhGYUwQMb/Prototypes-of-different-websites?node-id=0-1&p=f',
  },
  {
    number: '03',
    category: 'COMMUNITY / WEB',
    title: 'CSE Department Committee Website',
    description: 'Developed the official, responsive web hub for ACSES to centralize event updates, news, galleries, and team directories. Designed to drive student engagement with an interactive UI and real-time announcements.',
    technologies: ['React.js', 'JavaScript', 'CSS'],
    accent: 'project-pink',
    visual: 'committee-visual',
    image: committeePreview,
    github: 'https://github.com/yourusername/cse-committee',
    demo: 'https://acses.vercel.app/',
  },
  {
    number: '04',
    category: 'PERSONAL BRAND',
    title: 'Portfolio Website',
    description: 'A personal portfolio concept bringing development, design, and marketing experience together.',
    technologies: ['React.js', 'Tailwind CSS', 'Framer Motion'],
    accent: 'project-green',
    visual: 'portfolio-visual',
    image: portfolioPreview,
    github: 'https://github.com/yourusername/portfolio',
    demo: 'https://your-portfolio-demo.vercel.app',
  },
]

export function Projects() {
  return (
    <section className="section-block projects-section" id="projects">
      <div className="container-wide">
        <SectionHeading
          eyebrow="SELECTED PROJECTS"
          number="03 — PROJECTS"
          title={<>A few things I&apos;ve <span className="gradient-text">made.</span></>}
          description="Projects and turn ideas into something real."
        />
        <div className="projects-grid">
          {projects.map((project) => (
            <motion.article
              className="project-card"
              key={project.number}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
            >
              <div className={`project-preview ${project.accent}`}>
                <div className="preview-toolbar">
                  <span className="preview-dots"><i /><i /><i /></span>
                  <span>drushti / {project.number}</span>
                  <a
                    className="preview-demo-arrow"
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.title} live demo`}
                  >
                    <ArrowUpRight size={14} />
                  </a>
                </div>
                <div className={`preview-art ${project.visual}`}>
                  {project.image ? (
                    <img
                      className="preview-image"
                      src={project.image}
                      alt={`Preview artwork for ${project.title}`}
                    />
                  ) : (
                    <>
                      <div className="preview-window">
                        <span className="preview-window-line" />
                        <span className="preview-window-block" />
                        <span className="preview-window-line short" />
                        <span className="preview-window-button" />
                      </div>
                      <span className="preview-orbit" />
                      <span className="preview-accent-shape" />
                      <span className="preview-label">{project.category}</span>
                    </>
                  )}
                </div>
                <span className="project-index">{project.number}</span>
              </div>
              <div className="project-info">
                <div className="project-heading-row">
                  <div>
                    <span className="project-category">{project.category}</span>
                    <h3>{project.title}</h3>
                  </div>
                  <a
                    className="project-arrow-link"
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.title} live demo`}
                  >
                    <ArrowUpRight className="project-arrow" size={18} />
                  </a>
                </div>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                </div>
                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noreferrer">
                    GitHub <ExternalLink size={13} />
                  </a>
                  <a href={project.demo} target="_blank" rel="noreferrer">
                    Live demo <ArrowUpRight size={14} />
                  </a>
              </div>
              </div>
            </motion.article>
          ))}
        </div>
        <p className="placeholder-note">
          <span /> Project links are placeholders — replace them with your live URLs.
        </p>
      </div>
    </section>
  )
}

const experienceItems = [
  {
    type: 'MangosOrange Pvt. Ltd.- Internship',
    title: 'Software Development Intern',
    icon: PenTool,
    description: 'Designed and developed responsive websites by translating client requirements into Figma wireframes and functional web interfaces. Additionally, partnered with HR to assist in candidate screening and technical interviews.',
    tags: ['UI/UX', 'Design thinking', 'Prototyping'],
  },
  {
    type: 'Ascent Media Agency',
    title: 'Executive',
    icon: BriefcaseBusiness,
    description: 'Built experience across social media and email marketing. Add campaign scope, platforms, and responsibilities here.',
    tags: ['Social media', 'Email marketing', 'Klaviyo'],
  },
  {
    type: 'XDBS ',
    title: 'Senior Executive',
    icon: Code2,
    description: 'Applied frontend skills to personal and academic projects, with a focus on approachable, user-friendly web experiences.',
    tags: ['React.js', 'Responsive design', 'Web development'],
  },
]

export function Experience() {
  return (
    <section className="section-block experience-section" id="experience">
      <div className="container-wide">
        <SectionHeading
          eyebrow="THE JOURNEY SO FAR"
          number="04 — EXPERIENCE"
          title={<>Growing through <span className="gradient-text">doing.</span></>}
          description="A snapshot of the experiences shaping my perspective. Details are yours to update."
        />
        <div className="journey-grid">
          <div className="timeline">
            {experienceItems.map(({ type, title, icon: Icon, description, tags }) => (
              <motion.article
                className="timeline-item"
                key={title}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
              >
                <span className="timeline-marker"><Icon size={16} /></span>
                <div className="timeline-content">
                  <span className="timeline-type">{type}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <div className="timeline-tags">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </div>
              </motion.article>
            ))}
          </div>
          <motion.aside
            className="education-card"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <div className="education-top">
              <span className="education-icon"><GraduationCap size={21} /></span>
              <span className="education-label">EDUCATION</span>
              <ArrowDownRight size={17} className="education-arrow" />
            </div>
            <span className="education-degree">ACADEMIC JOURNEY</span>
            <h3>Education</h3>
            <ol className="education-list">
              <li className="education-entry">
                <div className="education-entry-top">
                  <span className="education-qualification">B.E.</span>
                  <time dateTime="2025-06">06/2025</time>
                </div>
                <h4>Government College of Engineering Chandrapur</h4>
                <div className="education-entry-meta">
                  <span>Chandrapur</span>
                  <strong>CGPA · 8.69</strong>
                </div>
              </li>
              <li className="education-entry">
                <div className="education-entry-top">
                  <span className="education-qualification">HSC</span>
                  <time dateTime="2020-03">03/2020</time>
                </div>
                <h4>St. Francis De&apos;Sales</h4>
                <div className="education-entry-meta">
                  <span>Nagpur</span>
                  <strong>70.77%</strong>
                </div>
              </li>
              <li className="education-entry">
                <div className="education-entry-top">
                  <span className="education-qualification">SSC</span>
                  <time dateTime="2018-03">03/2018</time>
                </div>
                <h4>St. Joseph&apos;s Convent</h4>
                <div className="education-entry-meta">
                  <span>Nagpur</span>
                  <strong>84.20%</strong>
                </div>
              </li>
            </ol>
            <div className="education-foot">A FOUNDATION FOR WHAT&apos;S NEXT.</div>
          </motion.aside>
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const subject = encodeURIComponent(formData.get('subject'))
    const body = encodeURIComponent(
      `From: ${formData.get('name')} (${formData.get('email')})\n\n${formData.get('message')}`,
    )
    window.location.href = `mailto:your.email@example.com?subject=${subject}&body=${body}`
  }

  return (
    <section className="section-block contact-section" id="contact">
      <div className="container-wide">
        <SectionHeading
          eyebrow="LET'S CONNECT"
          number="05 — CONTACT"
          title={<>Have a good one in <span className="gradient-text">mind?</span></>}
          description="Have a project, opportunity, or just want to say hello? My inbox is open."
        />
        <div className="contact-grid">
          <div className="contact-aside">
            <div className="contact-aside-icon"><Mail size={20} /></div>
            <span className="aside-label">DROP ME A LINE</span>
            <h3>Good things<br />start with a hello.</h3>
            <p>I&apos;m happy to chat about ideas, opportunities, or whatever you&apos;re working on.</p>
            <a className="contact-email" href="mailto:your.email@example.com">
              your.email@example.com <ArrowUpRight size={15} />
            </a>
            <span className="contact-placeholder-note">Replace with your professional email</span>
            <div className="contact-aside-bottom">
              <span>ELSEWHERE ON THE WEB</span>
              <div>
                <a href="https://www.linkedin.com/in/drushti-madne-658843249/" target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><ArrowUpRight size={16} /></a>
                <a href="https://github.com/Drushti1910" target="_blank" rel="noreferrer" aria-label="GitHub profile"><Code2 size={16} /></a>
              </div>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-heading">
              <div>
                <span className="aside-label">SEND A MESSAGE</span>
                <h3>Tell me what&apos;s on your mind.</h3>
              </div>
              <span className="form-index">01 / 01</span>
            </div>
            <div className="form-row">
              <label>
                <span>Your name</span>
                <input type="text" name="name" placeholder="Jane Smith" autoComplete="name" required />
              </label>
              <label>
                <span>Email address</span>
                <input type="email" name="email" placeholder="jane@example.com" autoComplete="email" required />
              </label>
            </div>
            <label>
              <span>Subject</span>
              <input type="text" name="subject" placeholder="What's this about?" required />
            </label>
            <label>
              <span>Your message</span>
              <textarea name="message" rows="4" placeholder="A little context goes a long way..." required />
            </label>
            <button className="button-primary form-submit" type="submit">
              Send message <Send size={15} />
            </button>
            <p className="form-note">Opens your email app to send — no information is stored on this site.</p>
          </form>
        </div>
      </div>
    </section>
  )
}
