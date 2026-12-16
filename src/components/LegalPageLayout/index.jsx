import { useEffect, useState } from 'react'
import './style.css'

export default function LegalPageLayout({ eyebrow, title, description, meta, sections, notice }) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? '')

  useEffect(() => {
    const headings = sections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean)
    if (!headings.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (visible) setActiveId(visible.target.id)
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 },
    )
    headings.forEach((h) => observer.observe(h))
    return () => observer.disconnect()
  }, [sections])

  const handleJump = (e, id) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (!el) return
    const offset = 96
    const top = el.getBoundingClientRect().top + window.scrollY - offset
    window.scrollTo({ top, behavior: 'smooth' })
    setActiveId(id)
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
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    onClick={(e) => handleJump(e, section.id)}
                    className={`legal-page__toc-link${activeId === section.id ? ' legal-page__toc-link--active' : ''}`}
                  >
                    <span className="legal-page__toc-num">{String(index + 1).padStart(2, '0')}</span>
                    <span className="legal-page__toc-label">{section.title}</span>
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          <article className="legal-page__content">
            {notice ? (
              <details className="legal-page__notice">
                <summary className="legal-page__notice-summary">Itens pendentes de valida??o</summary>
                <div className="legal-page__notice-body">{notice}</div>
              </details>
            ) : null}
            {sections.map((section, index) => (
              <section key={section.id} id={section.id} className="legal-page__section">
                <div className="legal-page__section-heading">
                  <span className="legal-page__section-num">{String(index + 1).padStart(2, '0')}</span>
                  <h2 className="legal-page__section-title">{section.title}</h2>
                </div>
                <div className="legal-page__section-body">{section.content}</div>
              </section>
            ))}
            <p className="legal-page__footer-note">
              Este documento é informativo e não substitui orientação jurídica profissional. Recomenda-se validação jurídica e
              operacional antes de sua publicação definitiva.
            </p>
          </article>
        </div>
      </div>
    </div>
  )
}
