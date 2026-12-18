import appStore from '../../assets/icons/appstore-hero-badge.png';
import googlePlay from '../../assets/icons/googleplay-hero-badge.png';
import './style.css';

const stores = [
  { name: 'App Store', image: appStore, url: import.meta.env.VITE_APP_STORE_URL },
  { name: 'Google Play', image: googlePlay, url: import.meta.env.VITE_GOOGLE_PLAY_URL },
];

export default function StoreBadges({ driver = false }) {
  const urls = driver ? [import.meta.env.VITE_DRIVER_APP_STORE_URL, import.meta.env.VITE_DRIVER_GOOGLE_PLAY_URL] : stores.map((store) => store.url);
  return (
    <div className="store-badges" aria-label="Lojas do aplicativo">
      {stores.map(({ name, image }, index) => {
        const url = urls[index];
        const badge = <img src={image} alt={name} />;
        return url && /^https:\/\//i.test(url) ? (
          <a key={name} className="store-badges__item" href={url} target="_blank" rel="noopener noreferrer">
            {badge}
          </a>
        ) : (
          <button key={name} className="store-badges__item" type="button" disabled title="Link de download ainda não informado">
            {badge}
          </button>
        );
      })}
    </div>
  );
}
