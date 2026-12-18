import { useEffect, useRef } from 'react';
import { Armchair, BadgeCheck, Coins, Handshake, IdCard, ShieldCheck, Smartphone, Umbrella } from 'lucide-react';
import './style.css';

const benefits = [
  { label: 'Motoristas verificados', icon: BadgeCheck, position: 'top' },
  { label: 'Habilitados', icon: IdCard, position: 'right' },
  { label: 'Segurados', icon: Umbrella, position: 'right' },
  { label: 'Segurança', icon: ShieldCheck, position: 'right' },
  { label: 'Conforto', icon: Armchair, position: 'bottom' },
  { label: 'Preços justos', icon: Coins, position: 'left' },
  { label: 'Respeito', icon: Handshake, position: 'left' },
  { label: 'Praticidade', icon: Smartphone, position: 'left' },
];

const point = (angle, radius) => {
  const radians = angle * Math.PI / 180;
  return [110 + radius * Math.cos(radians), 110 + radius * Math.sin(radians)];
};

function segment(index) {
  const start = -112.5 + index * 45 + 0.8;
  const end = start + 43.4;
  const a = point(start, 108);
  const b = point(end, 108);
  const c = point(end, 73);
  const d = point(start, 73);
  return 'M ' + a.join(' ') + ' A 108 108 0 0 1 ' + b.join(' ') +
    ' L ' + c.join(' ') + ' A 73 73 0 0 0 ' + d.join(' ') + ' Z';
}

function BenefitsWheel() {
  const wheelRef = useRef(null);

  useEffect(() => {
    const wheel = wheelRef.current;
    if (!wheel) return;
    if (!('IntersectionObserver' in window)) {
      wheel.classList.add('is-visible');
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        wheel.classList.add('is-visible');
        observer.disconnect();
      }
    }, { threshold: 0.15 });
    observer.observe(wheel);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wheelRef} className="benefits-wheel" aria-label="Vantagens para passageiros">
      <svg className="benefits-wheel__spokes" viewBox="0 0 820 540" preserveAspectRatio="none" aria-hidden="true">
        {benefits.map(({ label }, index) => {
          const angle = (-90 + index * 45) * Math.PI / 180;
          return (
            <line key={label} x1={410 + 105 * Math.cos(angle)} y1={270 + 105 * Math.sin(angle)}
              x2={410 + 205 * Math.cos(angle)} y2={270 + 205 * Math.sin(angle)} />
          );
        })}
      </svg>
      <div className="benefits-wheel__ring">
        <svg className="benefits-wheel__segments" viewBox="0 0 220 220" aria-hidden="true">
          {benefits.map(({ label }, index) => (
            <path key={label} d={segment(index)} fill={index % 2 ? '#bde66c' : '#b3e600'} />
          ))}
        </svg>
        <span className="benefits-wheel__center">Vantagens para<br /> passageiros</span>
      </div>
      <ul className="benefits-wheel__signs">
        {benefits.map(({ label, icon: Icon, position }, index) => {
          const angle = (-90 + index * 45) * Math.PI / 180;
          return (
            <li key={label} className={'benefits-wheel__item benefits-wheel__item--' + position}
              style={{
                '--x': (410 + 205 * Math.cos(angle)) / 820 * 100 + '%',
                '--y': (270 + 205 * Math.sin(angle)) / 540 * 100 + '%',
                '--delay': index * 70 + 'ms',
              }}>
              <span className="benefits-wheel__sign" aria-hidden="true"><Icon /></span>
              <span className="benefits-wheel__label">{label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Passageiros() {
  return (
    <div className="passageiros-page">
      <section className="passageiros-hero">
        <div className="passageiros-hero__container">
          <h1 className="passageiros-hero__title">
            O diferencial da Ultra Driver é<br />
            <strong>a origem.</strong>
          </h1>
          <p className="passageiros-hero__description">
            Criada por um grupo de motoristas, a Ultra Driver nasceu para oferecer uma mobilidade mais justa, próxima e de qualidade.
          </p>
        </div>
        <BenefitsWheel />
      </section>
      <section className="passageiros-proposta">
        <div className="passageiros-proposta__container">
          <h2 className="passageiros-proposta__title">Respeito, conforto e preços justos.</h2>
          <p className="passageiros-proposta__description">
            Nossa proposta é unir respeito, conforto e preços justos, proporcionando uma excelente experiência para o passageiro e valorizando o trabalho de quem dirige.
          </p>
        </div>
      </section>
    </div>
  );
}
