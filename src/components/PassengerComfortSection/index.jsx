import {
  UsersRound,
  ArrowRight,
  Leaf,
  ShieldCheck,
  BadgeCheck,
  Venus,
  Mars,
  Users,
  Home,
  BriefcaseBusiness,
  MapPin,
  Armchair,
  GraduationCap,
  Church,
  Palmtree,
  CalendarDays,
  Ellipsis,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import './style.css';

const cards = [
  {
    id: 'gender',
    icon: UsersRound,
    title: 'Viagens por gênero',
    description:
      'Escolha grupos femininos, masculinos ou mistos, conforme sua preferência.',
    tags: [
      { label: 'Feminino', icon: Venus },
      { label: 'Masculino', icon: Mars },
      { label: 'Misto', icon: UsersRound },
    ],
    accent: false,
  },
  {
    id: 'hybrid',
    icon: Users,
    title: 'Híbrido para quem se conhece',
    description:
      'Monte rotas com colegas, vizinhos, amigos ou pessoas da mesma rotina.',
    tags: [
      { label: 'Colegas', icon: Home },
      { label: 'Amigos', icon: Users },
      { label: 'Mesmo destino', icon: MapPin },
    ],
    accent: true,
  },
  {
    id: 'verification',
    icon: ShieldCheck,
    title: 'Embarque com verificação',
    description:
      'Só participa do grupo quem estiver validado, trazendo mais confiança para a viagem.',
    tags: [
      { label: 'Perfis verificados', icon: BadgeCheck },
    ],
    accent: false,
  },
  {
    id: 'space',
    icon: Armchair,
    title: 'Categorias de espaço',
    description: 'Escolha o formato ideal para o seu conforto.',
    tags: [
      { label: 'Duplo', sub: '2 lugares' },
      { label: 'Triplo', sub: '3 lugares' },
      { label: 'Compartilhado', sub: 'até 4' },
    ],
    accent: true,
  },
  {
    id: 'categories',
    icon: GraduationCap,
    title: 'Categorias específicas',
    description: 'Encontre grupos organizados por perfil e objetivo.',
    tags: [
      { label: 'Estudo', icon: GraduationCap },
      { label: 'Trabalho', icon: BriefcaseBusiness },
      { label: 'Igreja', icon: Church },
      { label: 'Praia', icon: Palmtree },
      { label: 'Eventos', icon: CalendarDays },
      { label: 'E muito mais', icon: Ellipsis },
    ],
    accent: false,
  },
  {
    id: 'comfort',
    icon: Armchair,
    title: 'Mais conforto',
    description:
      'Escolha como compartilhar a rota sem abrir mão do espaço e da experiência que você prefere.',
    tags: [
      { label: 'Mais espaço', icon: Armchair },
      { label: 'Menos lotação', icon: Users },
      { label: 'Mais comodidade', icon: ShieldCheck },
    ],
    accent: true,
  },
];

function PassengerComfortSection({ standalone = false }) {
  return (
    <section className="passenger-comfort">
      <div className="passenger-comfort__inner">
        <div className="passenger-comfort__content">
          <h2 className="passenger-comfort__title">
            Estar junto também
            <br />
            pode ser <span>confortável.</span>
          </h2>

          <p className="passenger-comfort__description">
            Escolha como quer viajar: com mais privacidade, mais segurança e
            grupos que combinam com sua rotina. Aqui, compartilhar a rota não
            significa perder conforto.
          </p>

          {standalone ? (
            <a href="#categorias" className="passenger-comfort__cta">
              Conheça as categorias <ArrowRight size={20} aria-hidden="true" />
            </a>
          ) : (
            <Link to="/passageiros" className="passenger-comfort__cta">
              Saiba mais <ArrowRight size={20} aria-hidden="true" />
            </Link>
          )}

          <div className="passenger-comfort__benefits">
            <span className="passenger-comfort__benefit">
              <UsersRound size={16} aria-hidden="true" />
              Mais economia
            </span>
            <span className="passenger-comfort__benefit-sep" aria-hidden="true" />
            <span className="passenger-comfort__benefit">
              <Leaf size={16} aria-hidden="true" />
              Cidades mais acessíveis
            </span>
            <span className="passenger-comfort__benefit-sep" aria-hidden="true" />
            <span className="passenger-comfort__benefit">
              <ShieldCheck size={16} aria-hidden="true" />
              Um futuro em movimento
            </span>
          </div>
        </div>

        <div className="passenger-comfort__grid">
          {cards.map((card) => (
            <div
              className={`passenger-comfort__card${card.accent ? ' passenger-comfort__card--accent' : ''}`}
              key={card.id}
            >
              <h3 className="passenger-comfort__card-title">{card.title}</h3>
              <p className="passenger-comfort__card-desc">{card.description}</p>
              <div className="passenger-comfort__card-tags">
                {card.tags.map((tag) => (
                  <span className="passenger-comfort__tag" key={tag.label}>
                    <span className="passenger-comfort__tag-label">
                      {tag.label}
                    </span>
                    {tag.sub && (
                      <span className="passenger-comfort__tag-sub">
                        {tag.sub}
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PassengerComfortSection;
