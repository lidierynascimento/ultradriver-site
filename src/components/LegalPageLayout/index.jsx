import { useEffect, useState } from 'react'
import './style.css'

export default function LegalPageLayout({ eyebrow, title, description, meta, sections }) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? '')

  useEffect(() => {
    const openFromHash = () => {
      const id = window.location.hash.slice(1)
      if (!sections.some((section) => section.id === id)) return
      const section = document.getElementById(id)
      if (section) {
        section.open = true
        setActiveId(id)
        section.scrollIntoView({ block: 'start' })
      }
    }
    openFromHash()
    window.addEventListener('hashchange', openFromHash)
    return () => window.removeEventListener('hashchange', openFromHash)
  }, [sections])

  const handleJump = (event, id) => {
    event.preventDefault()
    const section = document.getElementById(id)
    if (!section) return
    section.open = true
    setActiveId(id)
    window.history.replaceState(null, '', '#' + id)
    section.scrollIntoView({ behavior: 'smooth', block: 'start' })
    section.querySelector('summary')?.focus({ preventScroll: true })
  }

  return (
    <div className="legal-page">
      <div className="legal-page__hero">
        <div className="legal-page__hero-inner">
          <p className="legal-page__eyebrow">{eyebrow}</p>
          <h1 className="legal-page__title">{title}</h1>
          <p className="legal-page__description">{description}</p>
          {meta?.length ? (
            <div className="legal-page__meta">
              {meta.map((item) => (
                <span key={item.label} className="legal-page__meta-item">
                  <strong>{item.label}:</strong> {item.value}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </div>
      <div className="legal-page__body">
        <div className="legal-page__layout">
          <aside className="legal-page__aside" aria-label="Índice do documento">
            <div className="legal-page__aside-card">
              <p className="legal-page__aside-title">Neste documento</p>
              <nav className="legal-page__toc">
                {sections.map((section, index) => (
                  <a key={section.id} href={'#' + section.id}
                    onClick={(event) => handleJump(event, section.id)}
                    className={'legal-page__toc-link' + (activeId === section.id ? ' legal-page__toc-link--active' : '')}>
                    <span className="legal-page__toc-num">{String(index + 1).padStart(2, '0')}</span>
                    <span className="legal-page__toc-label">{section.title}</span>
                  </a>
                ))}
              </nav>
            </div>
          </aside>
          <article className="legal-page__content">
            {sections.map((section, index) => (
              <details key={section.id} id={section.id} className="legal-page__section"
                onToggle={(event) => { if (event.currentTarget.open) setActiveId(section.id) }}>
                <summary className="legal-page__section-heading">
                  <span className="legal-page__section-num">{String(index + 1).padStart(2, '0')}</span>
                  <h2 className="legal-page__section-title">{section.title}</h2>
                </summary>
                <div className="legal-page__section-body">{section.content}</div>
              </details>
            ))}
          </article>
        </div>
      </div>
    </div>
  )
}
