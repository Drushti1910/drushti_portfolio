import { motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Camera,
  Code2,
  ContactRound,
  MoveUpRight,
} from 'lucide-react'

const socialLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/drushti-madne-658843249/',
    icon: ContactRound,
  },
  { label: 'GitHub', href: 'https://github.com/Drushti1910', icon: Code2 },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/yourusername/',
    icon: Camera,
  },
]

export function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-grid container-wide">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <div className="availability">
            <span className="availability-dot" />
            TECHNOLOGY × CREATIVITY
          </div>
          <p className="hero-intro">Hi, I&apos;m Drushti Madne.</p>
          <h1>
            Building digital experiences through{' '}
            <span className="gradient-text">technology &amp; creativity.</span>
          </h1>
          <p className="hero-description">
            Frontend developer, IT support enthusiast, and digital marketer
            turning curious ideas into useful, thoughtful experiences.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="#projects">
              Explore my work <ArrowUpRight size={17} />
            </a>
            <a
              className="button-secondary"
              href="/drushti-madne-resume.txt"
              download
            >
              Download resume <ArrowDown size={16} />
            </a>
          </div>
          <div className="hero-socials" aria-label="Social profiles">
            <span>FIND ME ON</span>
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={`${label} profile (replace placeholder link)`}
                target="_blank"
                rel="noreferrer"
              >
                <Icon size={17} strokeWidth={1.7} />
              </a>
            ))}
            <span className="social-line" />
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.12, ease: 'easeOut' }}
        >
          <div className="portrait-orbit orbit-one" />
          <div className="portrait-orbit orbit-two" />
          <div className="portrait-card">
            <div className="portrait-topline">
              <span>CREATIVE MINDSET</span>
              <span className="portrait-sparkle">✳</span>
            </div>
            <div className="portrait-art" role="img" aria-label="Abstract portrait illustration placeholder">
              <div className="portrait-halo" />
              <div className="portrait-backdrop" />
              <div className="portrait-hair" />
              <div className="portrait-neck" />
              <div className="portrait-face">
                <div className="face-hairline" />
                <span className="face-eye eye-left" />
                <span className="face-eye eye-right" />
                <span className="face-nose" />
                <span className="face-mouth" />
              </div>
              <div className="portrait-body" />
              <span className="portrait-orb orb-a" />
              <span className="portrait-orb orb-b" />
              <span className="portrait-orb orb-c" />
            </div>
            <div className="portrait-caption">
              <div>
                <span className="caption-overline">DESIGNING WITH PURPOSE</span>
                <strong>Curious by nature.</strong>
              </div>
              <span className="caption-arrow"><MoveUpRight size={17} /></span>
            </div>
          </div>
          <div className="floating-note note-top">
            <span className="note-icon">✳</span>
            <span>Ideas into impact</span>
          </div>
          <div className="floating-note note-bottom">
            <span className="note-status" />
            <span>Currently learning</span>
            <ArrowDownRight size={15} />
          </div>
          <span className="visual-index">01 / 06</span>
        </motion.div>
      </div>
      <a className="scroll-cue" href="#about">
        <span>SCROLL TO EXPLORE</span>
        <span className="scroll-cue-line" />
      </a>
    </section>
  )
}
