import { Link } from 'react-router-dom'
import { ClipboardList, ShieldCheck, Wallet, CreditCard, MapPin, Umbrella, Truck } from 'lucide-react'
import './style.css'

const steps = [
  { icon: ClipboardList, title: 'Cadastro', description: 'Cadastre-se pelo site ou pela nossa central de atendimento.' },
  { icon: Truck, title: 'Escolha seu perfil', description: 'Escolha atuar como entregador ou motorista de passageiros.', categories: 'Categorias de atuação: selecione as opções disponíveis para seu veículo e sua região.' },
  { icon: ShieldCheck, title: 'Análise e aprovação', description: 'Seus dados e documentos passam por uma análise para liberação do cadastro.' },
  { icon: Wallet, title: 'Sistema de créditos', description: 'Adicione créditos à sua conta e acompanhe seu saldo pelo aplicativo.' },
  { icon: CreditCard, title: 'Receba no Pix, cartão ou dinheiro', description: 'Receba o pagamento das viagens por Pix, cartão ou dinheiro.' },
  { icon: MapPin, title: 'Direcione corridas', description: 'Direcione suas corridas e seja favoritado pelos passageiros.' },
  { icon: Umbrella, title: 'Seguro de viagens', description: 'Conte com seguro de viagens, conforme as coberturas e condições da apólice.' },
]

function Pagina04() {
  return (
    <section className="partner-guide">
      <header className="partner-guide__intro">
        <h1>Como funciona <strong>para parceiros</strong></h1>
        <p>Da inscrição à sua primeira corrida na Ultra Driver.</p>
      </header>

      <div className="partner-guide__timeline">
        <svg className="partner-guide__road" viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true">
          <path d="M50 0 C95 45 5 120 50 170 S95 285 50 335 S5 450 50 500 S95 615 50 665 S5 780 50 830 S95 950 50 1000" />
          <path className="partner-guide__road-line" d="M50 0 C95 45 5 120 50 170 S95 285 50 335 S5 450 50 500 S95 615 50 665 S5 780 50 830 S95 950 50 1000" />
        </svg>
        <ol className="partner-guide__steps">
          {steps.map(({ icon: Icon, title, description, categories }, index) => (
            <li className="partner-guide__step" key={title}>
              <article className="partner-guide__card">
                <span className="partner-guide__icon" aria-hidden="true"><Icon strokeWidth={1.8} /></span>
                <div><h2>{title}</h2><p>{description}</p>{categories && <p className="partner-guide__categories">{categories}</p>}</div>
              </article>
              <span className="partner-guide__number" aria-hidden="true"><span>{String(index + 1).padStart(2, '0')}</span></span>
            </li>
          ))}
        </ol>
      </div>
      <section className="partner-guide__profiles" aria-labelledby="partner-profiles-title">
        <h2 id="partner-profiles-title">Categorias de atuação</h2>
        <div className="partner-guide__profiles-grid">
          <article><h3>Entregador</h3><p>Realize entregas de itens conforme as modalidades disponíveis na sua região.</p></article>
          <article><h3>Motorista</h3><p>Transporte passageiros nas categorias compatíveis com seu veículo e com a disponibilidade local.</p></article>
        </div>
      </section>
      <div className="partner-guide__action">
        <Link to="/parceiros/cadastro">Quero ser parceiro</Link>
      </div>
    </section>
  )
}

export default Pagina04
