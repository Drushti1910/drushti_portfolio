import { motion } from 'framer-motion'
import { ArrowDownRight, GraduationCap } from 'lucide-react'
import { reveal } from '../constants/animation'
import { EDUCATION_ITEMS } from '../constants/education'
import { EXPERIENCE_ITEMS } from '../constants/experience'
import { SectionHeading } from './SectionHeading'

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
            {EXPERIENCE_ITEMS.map(({ type, title, icon: Icon, description, tags }) => (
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
              {EDUCATION_ITEMS.map((education) => (
                <li className="education-entry" key={education.qualification}>
                  <div className="education-entry-top">
                    <span className="education-qualification">{education.qualification}</span>
                    <time dateTime={education.dateTime}>{education.dateLabel}</time>
                  </div>
                  <h4>{education.institution}</h4>
                  <div className="education-entry-meta">
                    <span>{education.location}</span>
                    <strong>{education.result}</strong>
                  </div>
                </li>
              ))}
            </ol>
            <div className="education-foot">A FOUNDATION FOR WHAT&apos;S NEXT.</div>
          </motion.aside>
        </div>
      </div>
    </section>
  )
}
