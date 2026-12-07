import { motion } from 'framer-motion'
import { reveal } from '../constants/animation'
import { SKILL_GROUPS } from '../constants/skills'
import { SectionHeading } from './SectionHeading'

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
          {SKILL_GROUPS.map(({ title, icon: Icon, description, skills }, index) => (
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
