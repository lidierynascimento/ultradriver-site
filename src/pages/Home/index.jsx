import {
  GraduationCap,
  BriefcaseBusiness,
  Dumbbell,
  Church,
  ShoppingBag,
  TreePalm,
  Trees,
  Ticket,
  ArrowRight,
} from 'lucide-react';

import PassengerComfortSection from '../../components/PassengerComfortSection';
import PartnerProfitSection from '../../components/PartnerProfitSection';
import CategorySelectionSection from '../../components/CategorySelectionSection';
import './style.css';

const categories = [
  { label: 'Estudos', icon: GraduationCap },
  { label: 'Trabalho', icon: BriefcaseBusiness },
  { label: 'Academia', icon: Dumbbell },
  { label: 'Igreja', icon: Church },
  { label: 'Shopping', icon: ShoppingBag },
  { label: 'Praia', icon: TreePalm },
  { label: 'Praças', icon: Trees },
  { label: 'Eventos', icon: Ticket },
];

export default function Home() {
  return (
    <main className="home">
      <section className="home-hero">
        <div className="home-hero__background" aria-hidden="true" />

        <div className="home-hero__content">
          <h1 className="home-hero__title">
            <span>Sua rota em grupo</span>
            <strong>torna a cidade mais próxima.</strong>
          </h1>

          <p className="home-hero__description">
            Conectamos pessoas que vão para os mesmos lugares, com rotas
            seguras, econômicas e mais sustentáveis.
          </p>

          <div className="home-hero__categories">
            {categories.map(({ label, icon: Icon }) => (
              <div className="home-hero__category" key={label}>
                <Icon aria-hidden="true" />
                <span>{label}</span>
              </div>
            ))}
          </div>

          <div className="home-hero__cta-wrapper">
            <button type="button" className="home-hero__cta">
              Participe da fase teste
              <ArrowRight size={21} />
            </button>
          </div>
        </div>
      </section>

      <PassengerComfortSection />

      <PartnerProfitSection />

      <CategorySelectionSection />
    </main>
  );
}
