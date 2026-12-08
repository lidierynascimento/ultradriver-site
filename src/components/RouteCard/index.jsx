import { Calendar, Users, ArrowRight, MapPin } from 'lucide-react'
import Button from '../Button'
import './style.css'

function RouteCard({ image, origin, destination, when, seats, price }) {
  return (
    <article className="route-card">
      <div className="route-card__media">
        <img src={image} alt={`${destination}`} className="route-card__image" />
        <span className="route-card__price">R$ {price}</span>
      </div>
      <div className="route-card__body">
        <div className="route-card__places">
          <span className="route-card__place">
            <MapPin size={16} />
            {origin}
          </span>
          <ArrowRight size={18} className="route-card__arrow" />
          <span className="route-card__place route-card__place--dest">
            <MapPin size={16} />
            {destination}
          </span>
        </div>
        <div className="route-card__meta">
          <span>
            <Calendar size={16} />
            {when}
          </span>
          <span>
            <Users size={16} />
            {seats} vagas
          </span>
        </div>
        <Button className="route-card__btn" variant="primary">Entrar na rota</Button>
      </div>
    </article>
  )
}

export default RouteCard
