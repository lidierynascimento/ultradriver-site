import { Link } from 'react-router-dom'
import { ClipboardList, ShieldCheck, Wallet, CreditCard, MapPin, Umbrella } from 'lucide-react'
import './style.css'

const steps = [
  { icon: ClipboardList, title: 'Cadastro', description: 'Cadastre-se pelo site ou pela nossa central de atendimento.' },
  { icon: ShieldCheck, title: 'Análise e aprovação', description: 'Seus dados e documentos passam por uma análise para liberação do cadastro.' },
  { icon: Wallet, title: 'Sistema de créditos', description: 'Adicione créditos à sua conta e acompanhe seu saldo pelo aplicativo.' },
  { icon: CreditCard, title: 'Receba no Pix ou cartão', description: 'Ofereça ao passageiro opções práticas de pagamento para a viagem.' },
  { icon: MapPin, title: 'Direcione corridas', description: 'Direcione suas corridas e seja favoritado pelos passageiros.' },
  { icon: Umbrella, title: 'Seguro de viagens', description: 'Conte com seguro de viagens, conforme as coberturas e condições da apólice.' },
]

function RouteScene({ city }) {
  return (
    <svg className="partner-guide__scene" viewBox="0 0 300 120" aria-hidden="true">
      {city && <g fill="#b3cc86">
        <path d="M140 85V43h19v42h5V27h25v58h7V50h18v35h5V16h24v69h6V37h22v48z" />
        <path d="M170 35h4v6h-4zm10 0h4v6h-4zm44-10h4v7h-4zm10 0h4v7h-4zm-10 15h4v7h-4zm10 0h4v7h-4z" fill="#f7f5f1" />
      </g>}
      <path d="M0 91 Q40 42 92 78 Q135 52 182 88 Q225 57 300 88 L300 110H0Z" fill="#c7e778" />
      <path d="M0 106 Q80 67 175 88 T300 100 Q218 93 160 103 T0 116Z" fill="#a5c54d" />
      <path d="M10 116 Q112 78 212 94 Q267 104 250 112 Q228 119 185 120 L148 120 Q247 107 204 101 Q120 89 10 120Z" fill="#58604d" />
      <path d="M40 113 Q132 86 207 98 Q249 105 220 112" fill="none" stroke="#f7f5f1" strokeWidth="2" strokeDasharray="7 5" />
      <path d="M95 64c-4-8-13-15-13-24a13 13 0 1 1 26 0c0 9-9 16-13 24Z" fill="#c5f000" stroke="#303724" strokeWidth="2" />
      <circle cx="95" cy="40" r="5" fill="#f7f5f1" stroke="#303724" strokeWidth="2" />
    </svg>
  )
}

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
          {steps.map(({ icon: Icon, title, description }, index) => (
            <li className="partner-guide__step" key={title}>
              <article className="partner-guide__card">
                <span className="partner-guide__icon" aria-hidden="true"><Icon strokeWidth={1.8} /></span>
                <div><h2>{title}</h2><p>{description}</p></div>
              </article>
              <RouteScene city={index % 2 === 0} />
              <span className="partner-guide__number" aria-hidden="true"><span>{String(index + 1).padStart(2, '0')}</span></span>
            </li>
          ))}
        </ol>
      </div>
      <div className="partner-guide__action">
        <Link to="/parceiros/cadastro">Quero ser parceiro</Link>
      </div>
    </section>
  )
}

export default Pagina04
