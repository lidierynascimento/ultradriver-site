import './style.css';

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
