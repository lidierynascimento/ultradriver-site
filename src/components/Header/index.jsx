import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronDown, ChevronUp, Menu, X } from 'lucide-react'
import { MegaMenuFooter } from './MegaMenuFooter'
import './style.css'

const CLOSE_DELAY_MS = 300

const navItems = [
  { to: '/', label: 'Início' },
  { to: '/rotas', label: 'Rotas' },
  {
    label: 'Parceiros',
    links: [
      { label: 'Cadastro', to: '/pagina-04' },
      { label: 'Como funciona', to: '/pagina-04' },
      { label: 'Demanda', to: '/grupos' },
      { label: 'Montar minha rota', to: '/rotas' },
    ],
  },
  {
    label: 'Passageiros',
    links: [
      { label: 'Cadastro', to: '/pagina-04' },
      { label: 'Categorias', to: '/grupos' },
      { label: 'Como funciona', to: '/pagina-04' },
      { label: 'Demanda', to: '/grupos' },
      { label: 'Montar minha demanda', to: '/rotas' },
    ],
  },
  {
    label: 'Suporte',
    links: [
      { label: 'Onde estamos', to: '/pagina-04' },
      {
        label: 'Segurança',
        sublinks: [
          { label: 'Segurança na viagem', to: '/suporte/seguranca/viagem' },
          { label: 'Segurança para parceiros', to: '/suporte/seguranca/parceiros' },
          { label: 'Segurança para passageiros', to: '/suporte/seguranca/passageiros' },
        ],
      },
      { label: 'Fale conosco', to: '/pagina-04' },
      { label: 'Termos de Uso', to: '/pagina-04' },
      { label: 'Política de Privacidade', to: '/pagina-04' },
    ],
  },
]

function Header() {
  const { pathname } = useLocation()
  const [openMega, setOpenMega] = useState(null)
  const [hoverLabel, setHoverLabel] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState(null)
  const wrapRef = useRef(null)
  const closeTimeoutRef = useRef(null)

  const cancelClose = useCallback(() => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current)
      closeTimeoutRef.current = null
    }
  }, [])

  const scheduleClose = useCallback(() => {
    cancelClose()
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenMega(null)
    }, CLOSE_DELAY_MS)
  }, [cancelClose])

  const openMenu = useCallback(
    (label) => {
      cancelClose()
      setOpenMega(label)
    },
    [cancelClose],
  )

  const closeMenu = useCallback(() => {
    cancelClose()
    setOpenMega(null)
    setHoverLabel(null)
    setMobileOpen(false)
    setMobileExpanded(null)
  }, [cancelClose])

  useEffect(() => closeMenu, [closeMenu])

  useEffect(() => {
    // eslint-disable-next-line react/set-state-in-effect
    closeMenu()
  }, [pathname, closeMenu])

  useEffect(() => {
    if (!openMega) return
    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeMenu()
    }
    const onMouseDown = (event) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target)) closeMenu()
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onMouseDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onMouseDown)
    }
  }, [openMega, closeMenu])

  const activeLabel = navItems.find((item) => 'to' in item && pathname === item.to)?.label ?? null
  const highlightLabel = hoverLabel ?? openMega ?? activeLabel
  const currentMega = navItems.find((item) => 'links' in item && item.label === openMega)

  const clearHover = () => setHoverLabel(null)

  return (
    <header className="header">
      <div
        ref={wrapRef}
        className="header__wrap"
        onMouseEnter={cancelClose}
        onMouseLeave={scheduleClose}
      >
        <nav className="header__inner">
          <Link to="/" className="header__logo" onClick={closeMenu}>
            <span className="header__logo-mark">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="11" fill="#F75B24" />
                <path d="M7 15c2-4 4-6 5-6s3 2 5 6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="7.5" cy="16" r="1.3" fill="#fff" />
                <circle cx="16.5" cy="16" r="1.3" fill="#fff" />
              </svg>
            </span>
            <span className="header__logo-text">mobili<span className="header__logo-accent">d</span>ade</span>
          </Link>

          <div className="header__nav" onMouseLeave={clearHover}>
            {navItems.map((item) => {
              if (!('links' in item)) {
                const isActive = pathname === item.to
                const isHighlighted = highlightLabel === item.label

                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    aria-current={isActive ? 'page' : undefined}
                    onMouseEnter={() => {
                      setHoverLabel(item.label)
                      cancelClose()
                    }}
                    onClick={(event) => {
                      if (isActive) event.preventDefault()
                      closeMenu()
                    }}
                    className={`header__link${isHighlighted ? ' header__link--active' : ''}`}
                  >
                    {item.label}
                  </Link>
                )
              }

              const isOpen = openMega === item.label
              const isHighlighted = highlightLabel === item.label

              return (
                <div
                  key={item.label}
                  data-mega-trigger={item.label}
                  onMouseEnter={() => {
                    setHoverLabel(item.label)
                    openMenu(item.label)
                  }}
                  className={`header__trigger${isHighlighted ? ' header__trigger--strong' : ''}`}
                >
                  <button
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={isOpen}
                    aria-controls={`mega-panel-${item.label}`}
                    onClick={() => (isOpen ? closeMenu() : openMenu(item.label))}
                    onMouseEnter={cancelClose}
                    className="header__trigger-button"
                  >
                    {item.label}
                    {isOpen ? (
                      <ChevronUp className="header__chevron" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="header__chevron" aria-hidden="true" />
                    )}
                  </button>
                </div>
              )
            })}
          </div>

          <div className="header__actions">
            <button
              className="header__toggle"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Abrir menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        {currentMega && (
          <div
            id={`mega-panel-${currentMega.label}`}
            onMouseEnter={cancelClose}
            onFocus={cancelClose}
            className="header__mega"
          >
            <div className="header__mega-card">
              <div className="header__mega-body">
                <p className="header__mega-label">{currentMega.label}</p>
                <div
                  className={`header__mega-grid${currentMega.links.length <= 3 ? ' header__mega-grid--compact' : ''}`}
                >
                  {currentMega.links.map((link) =>
                    'sublinks' in link ? (
                      <div key={link.label} className="header__mega-group">
                        <span className="header__mega-group-title">{link.label}</span>
                        {link.sublinks.map((sub) => (
                          <Link key={sub.label} to={sub.to} onClick={closeMenu} className="header__mega-sub-link">
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <Link key={link.label} to={link.to} onClick={closeMenu} className="header__mega-link">
                        {link.label}
                      </Link>
                    ),
                  )}
                </div>
              </div>
              <MegaMenuFooter />
            </div>
          </div>
        )}

        {mobileOpen && (
          <nav className="header__mobile">
            {navItems.map((item) => {
              if (!('links' in item)) {
                const isActive = pathname === item.to

                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(event) => {
                      if (isActive) event.preventDefault()
                      closeMenu()
                    }}
                    className={`header__mobile-link${isActive ? ' header__mobile-link--active' : ''}`}
                  >
                    {item.label}
                  </Link>
                )
              }

              const isExpanded = mobileExpanded === item.label

              return (
                <div key={item.label}>
                  <div className="header__mobile-row">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={`mobile-panel-${item.label}`}
                      onClick={() => setMobileExpanded(isExpanded ? null : item.label)}
                      className={`header__mobile-accordion${isExpanded ? ' header__mobile-link--active' : ''}`}
                    >
                      {item.label}
                      {isExpanded ? (
                        <ChevronUp className="header__mobile-chevron" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="header__mobile-chevron" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  {isExpanded && (
                    <div id={`mobile-panel-${item.label}`} className="header__mobile-links">
                      {item.links.map((link) =>
                        'sublinks' in link ? (
                          <div key={link.label} className="header__mobile-group">
                            <span className="header__mobile-group-title">{link.label}</span>
                            {link.sublinks.map((sub) => (
                              <Link key={sub.label} to={sub.to} onClick={closeMenu} className="header__mobile-sub">
                                {sub.label}
                              </Link>
                            ))}
                          </div>
                        ) : (
                          <Link key={link.label} to={link.to} onClick={closeMenu} className="header__mobile-sub">
                            {link.label}
                          </Link>
                        ),
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </nav>
        )}
      </div>
    </header>
  )
}

export default Header