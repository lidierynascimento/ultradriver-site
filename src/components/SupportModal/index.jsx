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
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)

  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { dialog.close(); document.body.style.overflow = previous }
  }, [])

  const close = () => location.state?.backgroundLocation ? navigate(-1) : navigate('/', { replace: true })

  const submit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    data.set('kind', 'support')
    setSending(true)
    setStatus('')
    try {
      const response = await fetch('/api/submit', { method: 'POST', body: data })
      if (!response.ok) throw new Error('Falha no envio')
      setStatus('Mensagem enviada ao suporte.')
      form.reset()
      setRole('Motorista')
    } catch {
      setStatus('Não foi possível enviar. Tente novamente ou escreva para ultradrive.app@gmail.com.')
    } finally {
      setSending(false)
    }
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
          <div className="support-modal__channels" aria-label="Canais de atendimento">
            <a href={'mailto:' + legalInfo.contacts.supportEmail}><Mail size={16} aria-hidden="true" /> E-mail</a>
            <a href={'https://wa.me/55' + legalInfo.contacts.supportPhone.replace(/\D/g, '')} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20.5 11.8a8.5 8.5 0 0 1-12.7 7.4L3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 20.5 11.8Z" />
                <path d="m8.5 8.5 1.5-.3 1.1 2.4-1 1.1a9 9 0 0 0 2.6 2.6l1.1-1 2.4 1.1-.3 1.5c-3.2 1-8.2-4-7.4-7.4Z" />
              </svg>
              WhatsApp
            </a>
          </div>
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
                  <span className="support-modal__role-sign" aria-hidden="true"><Icon size={22} strokeWidth={2} /></span>
                  <span>{label}</span>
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
            <button className="support-modal__submit" type="submit" disabled={sending}><Mail size={18} /> {sending ? 'Enviando…' : 'Enviar'}</button>
            {status && <p role="status">{status}</p>}
          </form>
        </div>
      </div>
    </dialog>
  )
}
