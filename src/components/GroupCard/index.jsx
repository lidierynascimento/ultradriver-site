import { Users, Clock, MapPin } from 'lucide-react'
import Button from '../Button'
import './style.css'

function GroupCard({ image, name, route, people, schedule }) {
  return (
    <article className="group-card">
      <div className="group-card__media">
        <img src={image} alt={name} className="group-card__image" />
      </div>
      <div className="group-card__body">
        <h3 className="group-card__name">{name}</h3>
        <p className="group-card__route">
          <MapPin size={16} />
          {route}
        </p>
        <div className="group-card__meta">
          <span>
            <Users size={16} />
            {people} pessoas
          </span>
          <span>
            <Clock size={16} />
            {schedule}
          </span>
        </div>
        <Button as="a" href="/rotas" className="group-card__btn" variant="primary">Ver grupo</Button>
      </div>
    </article>
  )
}

export default GroupCard
