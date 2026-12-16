import { ArrowRight, Handshake, Headset, Route, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../PassengerComfortSection/style.css';
import './style.css';

const differentiators = [
  {
    title: 'Suporte regional',
    description: 'Atendimento humanizado, próximo de você e da realidade da sua cidade.',
    icon: Headset,
    accent: true,
  },
  {
    title: 'Valorização dos profissionais locais',
    description: 'Fortalecemos quem trabalha na nossa região e movimenta nossas cidades.',
    icon: Handshake,
  },
  {
    title: 'Corridas direcionadas',
    description: 'Alternativas de deslocamento para destinos específicos, conforme a disponibilidade regional.',
    icon: Route,
  },
  {
    title: 'Seguro contra acidentes',
    description: 'Proteção para motoristas e passageiros em viagens cobertas pelo seguro, conforme as condições da cobertura.',
    icon: ShieldCheck,
    accent: true,
  },
];

export default function RegionalCareSection() {
  return (
    <section className="passenger-comfort regional-care" aria-labelledby="regional-care-title">
      <div className="passenger-comfort__inner">
        <div className="passenger-comfort__content">
          <h2 id="regional-care-title" className="passenger-comfort__title">
            Cuidar de quem dirige é cuidar de <span>quem viaja.</span>
          </h2>
          <p className="passenger-comfort__description">
            Descubra como a colaboração entre motoristas e parceiros locais pode fazer a diferença nos seus deslocamentos, construindo uma mobilidade mais próxima, humana e conectada à nossa região.
          </p>
          <Link to="/pagina-04" className="passenger-comfort__cta">
            Quero dirigir com a Ultra Driver <ArrowRight size={20} aria-hidden="true" />
          </Link>
        </div>

        <div className="passenger-comfort__grid">
          {differentiators.map(({ title, description, icon: Icon, accent }) => (
            <article
              className={`passenger-comfort__card${accent ? ' passenger-comfort__card--accent' : ''}`}
              key={title}
            >
              <span className="home-hero__sign regional-care__sign" aria-hidden="true">
                <Icon />
              </span>
              <h3 className="passenger-comfort__card-title">{title}</h3>
              <p className="passenger-comfort__card-desc">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
