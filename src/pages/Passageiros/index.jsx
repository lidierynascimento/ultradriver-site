import PassengerComfortSection from '../../components/PassengerComfortSection';
import CategorySelectionSection from '../../components/CategorySelectionSection';
import './style.css';

export default function Passageiros() {
  return (
    <div className="passageiros-page">
      <div className="passageiros-page__intro container">
        <h1>Passageiros</h1>
        <p>Conheça as opções de mobilidade da Ultra Driver para o seu trajeto.</p>
      </div>
      <PassengerComfortSection standalone />
      <CategorySelectionSection showDriverCta={false} />
    </div>
  );
}
