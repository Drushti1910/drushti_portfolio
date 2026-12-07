import { ArrowUp, Camera, Code2, ContactRound } from 'lucide-react'

const socials = [
  ['LinkedIn', 'https://www.linkedin.com/in/drushti-madne-658843249/', ContactRound],
  ['GitHub', 'https://github.com/Drushti1910', Code2],
  ['Instagram', 'https://www.instagram.com/yourusername/', Camera],
]

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main container-wide">
        <a className="footer-brand" href="#home">Drushti<span>.</span></a>
        <p>Building digital experiences through technology &amp; creativity.</p>
        <div className="footer-socials">
          {socials.map(([label, href, Icon]) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={`${label} placeholder link`}>
              <Icon size={16} strokeWidth={1.7} />
            </a>
          ))}
          <a className="back-to-top" href="#home" aria-label="Back to top">
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
      <div className="footer-bottom container-wide">
        <span>© {new Date().getFullYear()} Drushti Madne. All rights reserved.</span>
        <span>DESIGNED WITH CURIOSITY <span className="footer-spark">✳</span></span>
      </div>
    </footer>
  )
}
