import { Link } from 'react-router-dom'
import './style.css'

function CategoryCard({ icon, label, to = '/grupos' }) {
  return (
    <Link to={to} className="category-card">
      <span className="category-card__icon">{icon}</span>
      <span className="category-card__label">{label}</span>
    </Link>
  )
}

export default CategoryCard
