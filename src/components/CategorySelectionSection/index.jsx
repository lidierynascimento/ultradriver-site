import { ArrowRight, Bike, CarFront, Crown, Dog, MessageCircle, Smartphone, UserRound } from 'lucide-react';
import popularImage from '../../assets/categories/category-popular.webp';
import premiumImage from '../../assets/categories/category-premium.webp';
import womanImage from '../../assets/categories/category-woman.webp';
import petImage from '../../assets/categories/category-pet.webp';
import motoImage from '../../assets/categories/category-moto.webp';
import './style.css';

const rideCategories = [
  {
    title: 'Popular',
    note: 'Para o dia a dia',
    description: 'Uma opção econômica para os trajetos do cotidiano.',
    image: popularImage,
    alt: 'Carro compacto branco da categoria Popular',
    icon: CarFront,
  },
  {
    title: 'Premium',
    note: 'Mais conforto',
    description: 'Mais espaço e conforto para os seus deslocamentos.',
    image: premiumImage,
    alt: 'Sedã executivo grafite da categoria Premium',
    icon: Crown,
  },
  {
    title: 'Mulher',
    note: 'Motoristas mulheres',
    description: 'Uma opção para quem prefere viajar com uma motorista mulher.',
    image: womanImage,
    alt: 'Sedã branco com motorista mulher',
    icon: UserRound,
  },
  {
    title: 'Pet',
    note: 'Viaje com seu pet',
    description: 'Consulte a disponibilidade para seguir viagem com seu pet.',
    image: petImage,
    alt: 'Carro cinza com cachorro na janela traseira',
    icon: Dog,
  },
  {
    title: 'Moto',
    note: 'Trajeto ágil',
    description: 'Uma alternativa prática para deslocamentos individuais.',
    image: motoImage,
    alt: 'Motocicleta urbana preta com detalhes verde-limão',
    icon: Bike,
  },
];

export default function CategorySelectionSection({ showDriverCta = true }) {
  return (
    <>
      <section className="ride-categories" id="categorias">
        <div className="ride-categories__inner">
          <div className="ride-categories__heading">
            <span className="ride-categories__eyebrow">ULTRA DRIVER</span>
            <h2>Escolha sua categoria</h2>
            <p>Encontre a opção que combina com o seu trajeto.</p>
          </div>

          <div className="ride-categories__grid">
            {rideCategories.map(({ title, note, description, image, alt, icon: Icon }) => (
              <article className="ride-category" key={title}>
                <div className="ride-category__image">
                  <img src={image} alt={alt} loading="lazy" />
                </div>
                <div className="ride-category__body">
                  <span className="ride-category__note"><Icon size={15} aria-hidden="true" />{note}</span>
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
