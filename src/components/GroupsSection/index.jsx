import {
  Users,
  GraduationCap,
  BriefcaseBusiness,
  Dumbbell,
  Church,
  ShoppingBag,
  Palmtree,
  Trees,
  TreePine,
  Ticket,
  MapPin,
  CalendarDays,
  ArrowRight,
} from 'lucide-react';

import grupoCity from '../../assets/illustrations/grupo-city.png';
import './style.css';

const categories = [
  { label: 'Estudos', icon: GraduationCap },
  { label: 'Trabalho', icon: BriefcaseBusiness },
  { label: 'Academia', icon: Dumbbell },
  { label: 'Igreja', icon: Church },
  { label: 'Shopping', icon: ShoppingBag },
  { label: 'Praia', icon: Palmtree },
  { label: 'Praças', icon: Trees },
  { label: 'Eventos', icon: Ticket },
];

const groups = [
  {
    title: 'Estudantes — UFPA',
    route: 'Icoaraci → Campus',
    agenda: 'Seg - Sex · manhã',
    members: 24,
    tone: 'students',
    Icon: GraduationCap,
  },
  {
    title: 'Trabalho — Centro',
    route: 'Icoaraci → Centro',
    agenda: 'Seg - Sex · 07h',
    members: 18,
    tone: 'commute',
    Icon: BriefcaseBusiness,
  },
  {
    title: 'Igreja — Comunidade',
    route: 'Icoaraci → Centro',
    agenda: 'Dom · manhã',
    members: 12,
    tone: 'church',
    Icon: Church,
  },
  {
    title: 'Praia — Outeiro',
    route: 'Icoaraci → Praia do Outeiro',
    agenda: 'Finais de semana',
    members: 28,
    tone: 'beach',
    Icon: Palmtree,
  },
  {
    title: 'Praça — Ver-o-Peso',
    route: 'Icoaraci → Ver-o-Peso',
    agenda: 'Finais de semana',
    members: 16,
    tone: 'plaza',
    Icon: TreePine,
  },
  {
    title: 'Eventos — Shows e Festas',
    route: 'Icoaraci → Estação das Docas',
    agenda: 'Em dias de evento',
    members: 20,
    tone: 'events',
    Icon: Ticket,
  },
];

export default function GroupsSection() {
  return (
    <section className="groups-section" style={{ '--groups-bg': `url(${grupoCity})` }}>
      <div className="groups-section__background" aria-hidden="true" />

      <div className="groups-section__inner">
        <div className="groups-section__content">
          <h2 className="groups-section__title">
            <span>Tem gente que faz</span>
            <span>o mesmo caminho</span>
            <span className="groups-section__title-accent">que você.</span>
          </h2>

          <p className="groups-section__description">
            Encontre ou crie rotas para trajetos que fazem parte da sua rotina. Mais economia,
            mais segurança e novas conexões.
          </p>
        </div>

        <ul className="groups-section__categories">
          {categories.map(({ label, icon: Icon }) => (
            <li key={label} className="groups-section__category">
              <Icon aria-hidden="true" />
              <span>{label}</span>
            </li>
          ))}
        </ul>

        <div className="groups-grid">
          {groups.map((group) => (
            <article className="groups-section__card" key={group.title}>
              <div className={`groups-section__cover groups-section__cover--${group.tone}`}>
                <div className="groups-section__cover-placeholder">
                  <group.Icon aria-hidden="true" />
                </div>
                <span className="groups-section__members">
                  <span className="groups-section__members-icon">
                    <Users aria-hidden="true" />
                  </span>
                  {group.members} membros
                </span>
              </div>

              <div className="groups-section__card-body">
                <h3 className="groups-section__card-title">{group.title}</h3>
                <p className="groups-section__route">
                  <MapPin aria-hidden="true" />
                  <span>{group.route}</span>
                </p>
                <p className="groups-section__agenda">
                  <CalendarDays aria-hidden="true" />
                  <span>{group.agenda}</span>
                </p>

                <button type="button" className="groups-section__cta">
                  Ver rota
                  <ArrowRight aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}