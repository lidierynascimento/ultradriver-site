import { ArrowRight, CarFront, MessageCircle, Smartphone } from 'lucide-react';
import popularImage from '../../assets/categories/category-popular.webp';
import premiumImage from '../../assets/categories/category-premium.webp';
import womanImage from '../../assets/categories/category-woman.webp';
import petImage from '../../assets/categories/category-pet.webp';
import motoImage from '../../assets/categories/category-moto.webp';
import deliveryImage from '../../assets/categories/category-entregas.webp';
import './style.css';

const rideCategories = [
  {
    title: 'Popular',
    description: 'Uma opção econômica para os trajetos do cotidiano.',
    image: popularImage,
    alt: 'Carro compacto branco da categoria Popular',
  },
  {
    title: 'Premium',
    description: 'Mais espaço e conforto para os seus deslocamentos.',
    image: premiumImage,
    alt: 'Sedã executivo grafite da categoria Premium',
  },
  {
    title: 'Mulher',
    description: 'Uma opção para quem prefere viajar com uma motorista mulher.',
    image: womanImage,
    alt: 'Sedã branco com motorista mulher',
  },
  {
    title: 'Pet',
    description: 'Consulte a disponibilidade para seguir viagem com seu pet.',
    image: petImage,
    alt: 'Carro cinza com cachorro na janela traseira',
  },
  {
    title: 'Moto',
    description: 'Uma alternativa prática para deslocamentos individuais.',
    image: motoImage,
    imageClassName: 'ride-category__vehicle--moto',
    alt: 'Motocicleta urbana preta com detalhes verde-limão',
  },
  {
    title: 'Entregas',
    description: 'Envie encomendas e pequenos volumes com praticidade.',
    image: deliveryImage,
    imageClassName: 'ride-category__vehicle--delivery',
    alt: 'Motocicleta preta com bolsa de entregas e detalhes verde-limão',
  },
];

export default function CategorySelectionSection({ showDriverCta = true }) {
  return (
    <>
      <section className="ride-categories" id="categorias">
        <div className="ride-categories__inner">
          <div className="ride-categories__heading">
            <h2>Escolha sua categoria</h2>
            <p>Encontre a opção que combina com o seu trajeto.</p>
          </div>

          <div className="ride-categories__grid">
            {rideCategories.map(({ title, description, image, alt, imageClassName }) => (
              <article className="ride-category" key={title}>
                <div className="ride-category__image">
                  <img className={imageClassName} src={image} alt={alt} loading="lazy" />
                </div>
                <div className="ride-category__body">
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="ride-categories__channels">
            <div className="ride-categories__channels-copy">
              <strong>Como prefere solicitar?</strong>
              <span>Escolha seu canal de atendimento.</span>
            </div>
            <div className="ride-categories__channels-actions">
              <button type="button" className="ride-categories__channel ride-categories__channel--app">
                <Smartphone size={18} aria-hidden="true" /> Pelo aplicativo
              </button>
              <button type="button" className="ride-categories__channel ride-categories__channel--whatsapp">
                <MessageCircle size={18} aria-hidden="true" /> Pelo WhatsApp
              </button>
            </div>
          </div>
        </div>
      </section>

      {showDriverCta && <section className="driver-cta" aria-labelledby="driver-cta-title">
        <div className="driver-cta__mark" aria-hidden="true"><CarFront size={30} /></div>
        <div className="driver-cta__copy">
          <span>PARA MOTORISTAS</span>
          <h2 id="driver-cta-title">Dirija com a Ultra Driver</h2>
          <p>Faça parte da nossa rede e leve mais mobilidade para a sua cidade.</p>
        </div>
        <button type="button" className="driver-cta__button">
          Quero dirigir com a Ultra Driver <ArrowRight size={19} aria-hidden="true" />
        </button>
      </section>}
    </>
  );
}
