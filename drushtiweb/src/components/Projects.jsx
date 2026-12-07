import { motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { reveal } from '../constants/animation'
import { PROJECTS } from '../constants/projects'
import { SectionHeading } from './SectionHeading'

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
          {PROJECTS.map((project) => (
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
