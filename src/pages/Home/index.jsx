import { Armchair, LayoutGrid, ShieldCheck, Smartphone, Wallet } from 'lucide-react';

import RegionalCareSection from '../../components/RegionalCareSection';
import CategorySelectionSection from '../../components/CategorySelectionSection';
import StoreBadges from '../../components/StoreBadges';
import heroIllustration from '../../assets/illustrations/hero-home-ultra.webp';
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
        <div className="home-hero__content">
          <h1 className="home-hero__title">
            Seu destino,{' '}<strong>sua escolha</strong>
          </h1>

          <p className="home-hero__description">
            Quem conhece nossos caminhos entende suas necessidades.
          </p>

          <ul className="home-hero__benefits" aria-label="Vantagens da Ultra Driver">
            {benefits.map(({ label, icon: Icon }) => (
              <li className="home-hero__benefit" key={label}>
                <span className="home-hero__sign" aria-hidden="true"><Icon /></span>
                <span>{label}</span>
              </li>
            ))}
          </ul>

          <p className="home-hero__store-label">Baixe nas lojas</p>

          <StoreBadges />
        </div>

        <div className="home-hero__art" aria-hidden="true">
          <img src={heroIllustration} alt="" fetchPriority="high" />
        </div>
      </section>

      <RegionalCareSection />
      <CategorySelectionSection />
    </div>
  );
}
