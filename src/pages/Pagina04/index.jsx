import { ShieldCheck, Wallet, Leaf, Headset } from 'lucide-react'
import SectionTitle from '../../components/SectionTitle'
import Button from '../../components/Button'
import './style.css'

const benefits = [
  { icon: <ShieldCheck size={26} />, title: 'Segurança em primeiro lugar', desc: 'Perfis verificados, avaliações e suporte em cada etapa da sua viagem.' },
  { icon: <Wallet size={26} />, title: 'Economia real', desc: 'Divida os custos do trajeto e aproveite um transporte mais acessível.' },
  { icon: <Leaf size={26} />, title: 'Menos carros na rua', desc: 'Compartilhar o caminho reduz emissões e deixa a cidade mais leve.' },
  { icon: <Headset size={26} />, title: 'Suporte humano', desc: 'Uma equipe pronta para ajudar antes, durante e depois da rota.' },
]

function Pagina04() {
  return (
    <section className="pagina04">
      <div className="container">
        <SectionTitle
          eyebrow="Por que mobilidade"
          title="Um jeito mais inteligente de se mover."
          description="Nós conectamos pessoas que fazem os mesmos trajetos todos os dias. Junte-se a uma comunidade que torna cada caminho mais simples, seguro e prazeroso."
        />
      </div>

      <div className="container">
        <div className="pagina04__grid">
          {benefits.map((b) => (
            <div key={b.title} className="pagina04__card">
              <span className="pagina04__icon">{b.icon}</span>
              <h3 className="pagina04__card-title">{b.title}</h3>
              <p className="pagina04__card-desc">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="pagina04__cta">
          <h3 className="pagina04__cta-title">Pronto para começar?</h3>
          <p className="pagina04__cta-desc">Crie seu perfil e encontre sua primeira rota ainda hoje.</p>
          <div className="pagina04__cta-actions">
            <Button as="a" href="/rotas" variant="primary">Explorar rotas</Button>
            <Button as="a" href="/grupos" variant="secondary">Ver grupos</Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Pagina04
