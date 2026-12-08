import {
  ArrowRight,
  TrendingUp,
  Clock3,
  MapPin,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import './style.css';

const cards = [
  {
    id: 'demanda',
    title: 'Demanda recorrente',
    description:
      'Receba chamadas frequentes nas rotas com maior procura.',
    accent: false,
  },
  {
    id: 'ocupacao',
    title: 'Ocupação otimizada',
    description:
      'Preencha melhor os assentos e reduza viagens ociosas.',
    accent: true,
  },
  {
    id: 'ganhos',
    title: 'Ganhos por rota',
    description:
      'Visualize o retorno de cada trajeto com mais clareza.',
    accent: false,
  },
  {
    id: 'ociosidade',
    title: 'Menos ociosidade',
    description:
      'Aproveite melhor sua rotina e reduza tempo parado.',
    accent: true,
  },
  {
    id: 'rotas',
    title: 'Rotas programadas',
    description:
      'Organize viagens por horários, regiões e perfis.',
    accent: false,
  },
  {
    id: 'previsibilidade',
    title: 'Mais previsibilidade',
    description:
      'Tenha mais controle sobre demanda, horários e receita.',
    accent: true,
  },
];

function PartnerProfitSection() {
  return (
    <section className="partner-profit">
      <div className="partner-profit__inner">
        <div className="partner-profit__grid">
          {cards.map((card) => (
            <div
              className={`partner-profit__card${card.accent ? ' partner-profit__card--accent' : ''}`}
              key={card.id}
            >
              <h3 className="partner-profit__card-title">{card.title}</h3>
              <p className="partner-profit__card-desc">{card.description}</p>
            </div>
          ))}
        </div>

        <div className="partner-profit__content">
          <h2 className="partner-profit__title">
            Sua jornada diária pode ser
            <br />
            <span>mais curta e rentável.</span>
          </h2>

          <p className="partner-profit__description">
            Rotas programadas, mais ocupação e menos ociosidade para você
            ganhar em cada trajeto.
          </p>

          <Link to="/parceiros" className="partner-profit__cta">
            Saiba mais
            <ArrowRight size={20} aria-hidden="true" />
          </Link>

          <div className="partner-profit__benefits">
            <span className="partner-profit__benefit">
              <span className="partner-profit__benefit-icon">
                <TrendingUp size={14} strokeWidth={2} aria-hidden="true" />
              </span>
              Mais ocupação
            </span>
            <span className="partner-profit__benefit-sep" aria-hidden="true" />
            <span className="partner-profit__benefit">
              <span className="partner-profit__benefit-icon">
                <Clock3 size={14} strokeWidth={2} aria-hidden="true" />
              </span>
              Menos ociosidade
            </span>
            <span className="partner-profit__benefit-sep" aria-hidden="true" />
            <span className="partner-profit__benefit">
              <span className="partner-profit__benefit-icon">
                <MapPin size={14} strokeWidth={2} aria-hidden="true" />
              </span>
              Rotas organizadas
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PartnerProfitSection;