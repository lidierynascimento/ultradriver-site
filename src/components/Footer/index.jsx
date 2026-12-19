import { socialLinks } from '../../data/socialLinks'
﻿import { Link, useLocation } from 'react-router-dom'
import { Leaf, ChevronUp } from 'lucide-react'
import appStoreIcon from '../../assets/icons/appstore-icon.png'
import googlePlayIcon from '../../assets/icons/googleplay-icon.png'
import logoUltraDriver from '../../assets/logo-ultradriver.png'
import './style.css'

const institutionalLinks = [
  { label: 'Como funciona', href: '/pagina-04' },
]

const personalLinks = [
  { label: 'Onde estamos', href: '/onde-estamos' },
  { label: 'Dúvidas frequentes', href: '/suporte/perguntas-frequentes' },
  { label: 'Fale conosco', href: '/suporte/contato' },
]

const partnerLinks = [
  { label: 'Seja um parceiro', href: '/parceiros/cadastro' },
]

const socials = [
  {
    label: 'Instagram',
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4V9h4v1.5A6 6 0 0 1 16 8z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3z" />
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
    svg: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20.5 11.8a8.5 8.5 0 0 1-12.7 7.4L3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 20.5 11.8Z" />
        <path d="M8.6 8.3c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .5.4l.8 1.9c.1.2.1.4 0 .6l-.6.8c-.1.2-.2.3 0 .5.4.8 1.1 1.5 1.9 2 .2.1.4.1.5-.1l.8-1c.2-.2.4-.3.6-.2l1.9.9c.3.1.4.3.4.5 0 .3-.1 1.3-.7 1.9-.6.6-1.4.8-2.3.6-1.2-.3-2.8-1-4.4-2.4-1.3-1.2-2.2-2.7-2.5-3.8-.3-.9-.1-1.6.3-2.2Z" />
      </svg>
    ),
  },
]

const legalLinks = [
  { label: 'Política de Privacidade', href: '/suporte/politica-de-privacidade' },
  { label: 'Termos de Uso', href: '/suporte/termos-de-uso' },
  { label: 'Cookies', href: '/cookies' },
]

function Footer() {
  const location = useLocation()
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__top-inner">
          <div className="footer__brand">
            <Link to="/" className="footer__logo" aria-label="Ultra Driver">
              <img src={logoUltraDriver} alt="Ultra Driver" className="footer__logo-img" />
            </Link>

            <p className="footer__description">
              Mobilidade para conectar pessoas e trajetos no Pará.
            </p>

            <div className="footer__socials">
              {socials.map(({ label, svg }) => (
                <a
                  key={label}
                  href={socialLinks[label] || "#"}
                  target={socialLinks[label] ? "_blank" : undefined}
                  rel={socialLinks[label] ? "noopener noreferrer" : undefined}
                  className={`footer__social${label === 'WhatsApp' ? ' footer__social-whatsapp' : ''}`}
                  aria-label={label}
                >
                  {svg}
                </a>
              ))}
            </div>
          </div>

          <div className="footer__column">
            <h3>Institucional</h3>
            <ul>
              {institutionalLinks.map((l) => (
                <li key={l.label}>
                  {l.href.startsWith('/') ? <Link to={l.href} state={l.href === '/suporte/contato' ? { backgroundLocation: location } : undefined}>{l.label}</Link> : <a href={l.href}>{l.label}</a>}
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__column">
            <h3>Para você</h3>
            <ul>
              {personalLinks.map((l) => (
                <li key={l.label}>
                  {l.href.startsWith('/') ? <Link to={l.href} state={l.href === '/suporte/contato' ? { backgroundLocation: location } : undefined}>{l.label}</Link> : <a href={l.href}>{l.label}</a>}
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__column">
            <h3>Para parceiros</h3>
            <ul>
              {partnerLinks.map((l) => (
                <li key={l.label}>
                  {l.href.startsWith('/') ? <Link to={l.href} state={l.href === '/suporte/contato' ? { backgroundLocation: location } : undefined}>{l.label}</Link> : <a href={l.href}>{l.label}</a>}
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__column footer__download">
            <h3>Baixe o app</h3>
            <p className="footer__download-text">
              Sua próxima rota
              <br />
              tá aqui.
            </p>
            <div className="footer__stores">
              <a href="#" className="footer__store-link footer__store-link--apple">
                <img src={appStoreIcon} alt="Disponível na App Store" />
              </a>
              <a href="#" className="footer__store-link footer__store-link--google">
                <img src={googlePlayIcon} alt="Disponível no Google Play" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="footer__bottom-inner">
          <div className="footer__copy">
            <p>© 2026 Ultra Driver Pará.</p>
            <p>Todos os direitos reservados.</p>
          </div>

          <div className="footer__legal">
            {legalLinks.map(({ label, href }, i) => (
              <span key={label} className="footer__legal-item">
                {i > 0 && <span className="footer__legal-sep" aria-hidden="true">|</span>}
                <Link to={href}>{label}</Link>
              </span>
            ))}
          </div>

          <div className="footer__sustainability">
            <span className="footer__leaf" aria-hidden="true">
              <Leaf size={24} />
            </span>
            <p>
              Mobilidade que conecta o Pará.
            </p>
          </div>

          <button
            type="button"
            className="footer__top-btn"
            aria-label="Voltar ao topo"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <ChevronUp size={26} />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer

