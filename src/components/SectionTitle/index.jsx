import './style.css'

function SectionTitle({ eyebrow, title, description, align = 'center', className = '' }) {
  return (
    <div className={`section-title section-title--${align} ${className}`}>
      {eyebrow && <span className="section-title__eyebrow">{eyebrow}</span>}
      <h2 className="section-title__title">{title}</h2>
      {description && <p className="section-title__description">{description}</p>}
    </div>
  )
}

export default SectionTitle
