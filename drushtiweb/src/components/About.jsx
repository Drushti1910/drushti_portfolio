import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react'
import { SectionHeading } from './SectionHeading'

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
