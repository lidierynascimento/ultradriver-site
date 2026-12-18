import { Link } from 'react-router-dom'
import { legalInfo } from '../../data/legalInfo'
import './style.css'

export default function Cookies() {
  return (
    <section className="cookies-page">
      <div className="cookies-page__inner">
        <span>SUPORTE · PRIVACIDADE</span>
        <h1>Política de Cookies</h1>
        <p>Esta página explica o que são cookies e como você pode gerenciar suas preferências no navegador ao acessar o site da Ultra Driver.</p>
        <h2>O que são cookies?</h2>
        <p>São pequenos arquivos armazenados pelo navegador. Tecnologias semelhantes, como o armazenamento local, também podem guardar informações no dispositivo.</p>
        <h2>Cookies necessários</h2>
        <p>Podem ser usados para permitir recursos essenciais, proteger sessões e manter o funcionamento do site. Bloqueá-los pode afetar algumas funcionalidades.</p>
        <h2>Cookies opcionais</h2>
        <p>Cookies de análise e publicidade, quando utilizados, devem ser informados com suas finalidades e opções de controle aplicáveis. Esta página não ativa ferramentas de publicidade ou análise.</p>
        <h2>Como gerenciar</h2>
        <p>Nas configurações de privacidade do navegador, você pode consultar, bloquear ou excluir cookies e dados de sites. As opções variam conforme o navegador.</p>
        <h2>Saiba mais</h2>
        <p>Leia a <Link to="/suporte/politica-de-privacidade">Política de Privacidade</Link> ou envie suas dúvidas para <a href={'mailto:' + legalInfo.contacts.privacyEmail}>{legalInfo.contacts.privacyEmail}</a>.</p>
      </div>
    </section>
  )
}
