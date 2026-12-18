import { ChevronDown, MapPin } from 'lucide-react';
import paraIllustration from '../../assets/illustrations/para-mapa.webp';
import './style.css';

const cities = ['Belém', 'Ananindeua'];

export default function OndeEstamos() {
  return (
    <section className="onde-estamos">
      <div className="onde-estamos__inner">
        <div className="onde-estamos__intro">
          <span className="onde-estamos__eyebrow"><MapPin size={16} aria-hidden="true" /> ULTRA DRIVER</span>
          <h1>Onde estamos</h1>
          <p>Conheça a região de atuação da Ultra Driver no Pará.</p>
        </div>
        <div className="onde-estamos__layout">
          <details className="onde-estamos__state">
            <summary><span>PARÁ</span><ChevronDown size={20} aria-hidden="true" /></summary>
            <ul>{cities.map((city) => <li key={city}>{city}</li>)}</ul>
          </details>
          <div className="onde-estamos__art">
            <img src={paraIllustration} alt="Mapa do Brasil com o Pará destacado em verde" />
          </div>
        </div>
      </div>
    </section>
  );
}
