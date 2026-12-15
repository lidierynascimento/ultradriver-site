import { Armchair, ArrowRight, LayoutGrid, ShieldCheck, Smartphone, Wallet } from 'lucide-react';

import PassengerComfortSection from '../../components/PassengerComfortSection';
import PartnerProfitSection from '../../components/PartnerProfitSection';
import CategorySelectionSection from '../../components/CategorySelectionSection';
import StoreBadges from '../../components/StoreBadges';
import './style.css';

const benefits = [
  { label: 'Segurança', icon: ShieldCheck },
  { label: 'Economia', icon: Wallet },
  { label: 'Conforto', icon: Armchair },
  { label: 'Categorias', icon: LayoutGrid },
  { label: 'Praticidade', icon: Smartphone },
];

export default function Home() {
  return (
    <div className="home">
      <section className="home-hero">
        <div className="home-hero__background" aria-hidden="true" />

        <div className="home-hero__content">
          <h1 className="home-hero__title">
            Seu destino,{' '}<strong>sua escolha</strong>
          </h1>

          <p className="home-hero__description">
            Conectamos pessoas a trajetos com opções de mobilidade para cada momento.
          </p>

          <ul className="home-hero__benefits" aria-label="Vantagens da Ultra Driver">
            {benefits.map(({ label, icon: Icon }) => (
              <li className="home-hero__benefit" key={label}>
                <span className="home-hero__sign" aria-hidden="true"><Icon /></span>
                <span>{label}</span>
              </li>
            ))}
          </ul>

          <a className="home-hero__cta" href="#categorias">
            Conheça as categorias <ArrowRight size={21} aria-hidden="true" />
          </a>

          <StoreBadges />
        </div>
      </section>

      <PassengerComfortSection />
      <PartnerProfitSection />
      <CategorySelectionSection />
    </div>
  );
}
