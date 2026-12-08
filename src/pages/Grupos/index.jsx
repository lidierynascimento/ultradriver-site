import SectionTitle from '../../components/SectionTitle'
import GroupCard from '../../components/GroupCard'
import './style.css'

const groups = [
  {
    image: '/images/group-estudantes.svg',
    name: 'Estudantes da Federal',
    route: 'Centro → Universidade',
    people: 128,
    schedule: 'Seg a Sex · 07h30',
  },
  {
    image: '/images/group-trabalho.svg',
    name: 'Turma da Faria Lima',
    route: 'Zona Sul → Faria Lima',
    people: 92,
    schedule: 'Seg a Sex · 08h00',
  },
  {
    image: '/images/group-empresa.svg',
    name: 'Tech Park',
    route: 'Norte → Distrito Tech',
    people: 64,
    schedule: 'Seg a Sex · 07h45',
  },
  {
    image: '/images/group-eventos.svg',
    name: 'Baladas e Shows',
    route: 'Toda a cidade → Eventos',
    people: 210,
    schedule: 'Fins de semana · 21h00',
  },
  {
    image: '/images/group-praia.svg',
    name: 'Rumo à Praia',
    route: 'Centro → Praia Grande',
    people: 87,
    schedule: 'Sáb e Dom · 06h30',
  },
]

function Grupos() {
  return (
    <section className="grupos">
      <div className="container">
        <SectionTitle
          eyebrow="Comunidades"
          title="Tem gente que faz o mesmo caminho que você."
          description="Junte-se a grupos de pessoas que compartilham os mesmos destinos e horários. Constância, companhia e economia no mesmo trajeto."
        />
      </div>

      <div className="grupos__hero-image">
        <img src="/images/grupos-hero.svg" alt="Grupo de jovens em uma caminhada" />
      </div>

      <div className="container">
        <div className="grupos__grid">
          {groups.map((g) => (
            <GroupCard key={g.name} {...g} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Grupos
