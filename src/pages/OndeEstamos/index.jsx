import { ExternalLink, MapPin, Map } from 'lucide-react';
import './style.css';

const mapUrl = 'https://www.openstreetmap.org/#map=6/-3.5/-52.5';
const embedUrl = 'https://www.openstreetmap.org/export/embed.html?bbox=-59.1%2C-10.5%2C-46.0%2C3.0&layer=mapnik';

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
          <div className="onde-estamos__region">
            <span className="onde-estamos__icon"><MapPin size={26} aria-hidden="true" /></span>
            <h2>Pará, Brasil</h2>
            <p>Explore o mapa regional. A disponibilidade das viagens pode variar por município.</p>
            <a href={mapUrl} target="_blank" rel="noopener noreferrer">
              Abrir mapa <ExternalLink size={17} aria-hidden="true" />
            </a>
          </div>
          <div className="onde-estamos__map">
            <div className="onde-estamos__map-heading"><Map size={20} aria-hidden="true" /> Mapa regional</div>
            <iframe title="Mapa regional do Pará" src={embedUrl} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
          </div>
        </div>
      </div>
    </section>
  );
}
