import { ArrowUpRight, Code2, Mail, Send } from 'lucide-react'
import { CONTACT_EMAIL } from '../constants/contact'
import { SectionHeading } from './SectionHeading'

export function Contact() {
  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const subject = encodeURIComponent(formData.get('subject'))
    const body = encodeURIComponent(
      `From: ${formData.get('name')} (${formData.get('email')})\n\n${formData.get('message')}`,
    )
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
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
            <a className="contact-email" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL} <ArrowUpRight size={15} />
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
