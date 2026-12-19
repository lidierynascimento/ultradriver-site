import { socialLinks } from '../../data/socialLinks'
import { Link, useLocation } from 'react-router-dom'

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.5 11.8a8.5 8.5 0 0 1-12.7 7.4L3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 20.5 11.8Z" />
      <path d="M8.6 8.3c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .5.4l.8 1.9c.1.2.1.4 0 .6l-.6.8c-.1.2-.2.3 0 .5.4.8 1.1 1.5 1.9 2 .2.1.4.1.5-.1l.8-1c.2-.2.4-.3.6-.2l1.9.9c.3.1.4.3.4.5 0 .3-.1 1.3-.7 1.9-.6.6-1.4.8-2.3.6-1.2-.3-2.8-1-4.4-2.4-1.3-1.2-2.2-2.7-2.5-3.8-.3-.9-.1-1.6.3-2.2Z" />
    </svg>
  )
}

const socials = [
  {
    label: 'Instagram',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4V9h4v1.5A6 6 0 0 1 16 8z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3z" />
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
    svg: <WhatsAppIcon />,
  },
]

export function MegaMenuFooter() {
  const location = useLocation()
  return (
    <div className="header__mega-footer">
      {socials.map(({ label, svg }) => (
        socialLinks[label] ? (
          <a key={label} className="header__social-pill" href={socialLinks[label]} target="_blank" rel="noopener noreferrer">
            {svg}
            {label}
          </a>
        ) : (
          <span key={label} className="header__social-pill">
            {svg}
            {label}
          </span>
        )
      ))}
      <span aria-hidden className="header__mega-divider" />
      <span className="header__mega-help">
        <Link to="/suporte/perguntas-frequentes">Perguntas frequentes</Link>
        <Link to="/suporte/contato" state={{ backgroundLocation: location }}>Falar com o suporte</Link>
      </span>
    </div>
  )
}