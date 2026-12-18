import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { X, Mail, Car, UserRound, MessageSquareText } from 'lucide-react'
import { legalInfo } from '../../data/legalInfo'
import illustration from '../../assets/illustrations/suporte.webp'
import './style.css'

export function SupportFab() {
  const location = useLocation()
  return (
    <Link className="support-fab" to="/suporte/contato" state={{ backgroundLocation: location }} aria-label="Abrir suporte" title="Fale com o suporte">
      <MessageSquareText size={32} strokeWidth={2.5} aria-hidden="true" />
    </Link>
  )
}

export default function SupportModal() {
  const ref = useRef(null)
  const location = useLocation()
  const navigate = useNavigate()
  const [role, setRole] = useState('Motorista')
  const [prepared, setPrepared] = useState(false)

  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { dialog.close(); document.body.style.overflow = previous }
  }, [])

  const close = () => location.state?.backgroundLocation ? navigate(-1) : navigate('/', { replace: true })

  const submit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = 'Suporte Ultra Driver · ' + role + ' · ' + data.get('subject')
    const body = ['Perfil: ' + role, 'Nome: ' + data.get('name'), 'E-mail: ' + data.get('email'), '', data.get('message')].join('\n')
    window.location.href = 'mailto:' + legalInfo.contacts.supportEmail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
    setPrepared(true)
  }

  return (
    <dialog ref={ref} className="support-modal" aria-labelledby="support-title"
      onCancel={(event) => { event.preventDefault(); close() }}
      onClick={(event) => { if (event.target === event.currentTarget) close() }}>
      <div className="support-modal__layout">
        <aside className="support-modal__visual">
          <span>ULTRA DRIVER · SUPORTE</span>
          <h2>Estamos aqui para ajudar.</h2>
          <p>Conte com a equipe Ultra Driver para orientar você no seu caminho.</p>
          <img src={illustration} alt="" />
        </aside>
        <div className="support-modal__panel">
          <button type="button" className="support-modal__close" onClick={close} aria-label="Fechar suporte"><X size={22} /></button>
          <p className="support-modal__eyebrow">Atendimento</p>
          <h2 id="support-title">Fale conosco</h2>
          <p>Escolha seu perfil e descreva sua dúvida.</p>
          <form onSubmit={submit}>
            <fieldset className="support-modal__roles">
              <legend>Eu sou</legend>
              {[[ 'Motorista', Car ], [ 'Passageiro', UserRound ]].map(([label, Icon]) => (
                <label key={label} className={role === label ? 'is-selected' : ''}>
                  <input type="radio" name="role" value={label} checked={role === label} onChange={() => setRole(label)} />
                  <Icon size={19} aria-hidden="true" /> {label}
                </label>
              ))}
            </fieldset>
            <label>Nome completo<input name="name" autoComplete="name" required maxLength={120} /></label>
            <label>E-mail para retorno<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
            <label>Assunto<select name="subject" required defaultValue="">
              <option value="" disabled>Selecione um assunto</option>
              <option>Cadastro e acesso</option><option>Viagem ou entrega</option>
              <option>Pagamento</option><option>Outro assunto</option>
            </select></label>
            <label>Mensagem<textarea name="message" rows={4} required maxLength={1500} /></label>
            <p className="support-modal__privacy">Consulte nossa <Link to="/suporte/politica-de-privacidade">Política de Privacidade</Link>. Evite incluir senhas ou dados de cartão.</p>
            <button className="support-modal__submit" type="submit"><Mail size={18} /> Preparar e-mail</button>
            {prepared && <p role="status">Finalize o envio no seu aplicativo de e-mail. Se ele não abrir, escreva para {legalInfo.contacts.supportEmail}.</p>}
          </form>
        </div>
      </div>
    </dialog>
  )
}
