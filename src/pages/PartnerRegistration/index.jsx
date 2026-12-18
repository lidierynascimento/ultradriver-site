import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, X } from 'lucide-react';
import illustration from '../../assets/illustrations/partner-registration.webp';
import './style.css';

const steps = ['Dados pessoais', 'Habilitação', 'Veículo', 'Documentos'];
const states = ['AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'];
const fields = [
  [
    { name: 'fullName', label: 'Nome completo', autoComplete: 'name', wide: true },
    { name: 'cpf', label: 'CPF', placeholder: 'Somente números', inputMode: 'numeric', maxLength: 14 },
    { name: 'birthDate', label: 'Data de nascimento', type: 'date', autoComplete: 'bday' },
    { name: 'email', label: 'E-mail', type: 'email', autoComplete: 'email' },
    { name: 'phone', label: 'Celular com DDD', type: 'tel', autoComplete: 'tel', maxLength: 20 },
    { name: 'postalCode', label: 'CEP', autoComplete: 'postal-code', maxLength: 9 },
    { name: 'state', label: 'UF', options: states, autoComplete: 'address-level1' },
    { name: 'city', label: 'Cidade', autoComplete: 'address-level2' },
    { name: 'district', label: 'Bairro', autoComplete: 'address-level3' },
    { name: 'street', label: 'Rua ou avenida', autoComplete: 'address-line1' },
    { name: 'addressNumber', label: 'Número' },
    { name: 'addressExtra', label: 'Complemento (opcional)', optional: true, wide: true, autoComplete: 'address-line2' },
  ],
  [
    { name: 'cnhNumber', label: 'Número da CNH', inputMode: 'numeric', maxLength: 11 },
    { name: 'cnhCategory', label: 'Categoria da CNH', options: ['A', 'B', 'AB', 'C', 'D', 'E', 'AC', 'AD', 'AE'] },
    { name: 'cnhExpiry', label: 'Validade da CNH', type: 'date' },
    { name: 'ear', label: 'Exerce atividade remunerada (EAR)?', options: ['Sim', 'Não'], wide: true },
  ],
  [
    { name: 'vehicleType', label: 'Tipo de veículo', options: ['Carro', 'Moto'], wide: true },
    { name: 'plate', label: 'Placa', placeholder: 'ABC1D23', maxLength: 8 },
    { name: 'brand', label: 'Marca' },
    { name: 'model', label: 'Modelo' },
    { name: 'color', label: 'Cor' },
    { name: 'modelYear', label: 'Ano do modelo', type: 'number', min: 1950, max: new Date().getFullYear() + 1 },
    { name: 'ownership', label: 'Vínculo com o veículo', options: ['Próprio', 'Alugado', 'Terceiro'], wide: true },
  ],
];

function validCpf(value) {
  const digits = value.replace(/\D/g, '');
  if (digits.length !== 11 || /^(\d)\1{10}$/.test(digits)) return false;
  const check = (length) => {
    const sum = [...digits.slice(0, length)].reduce((total, digit, index) => total + Number(digit) * (length + 1 - index), 0);
    const remainder = (sum * 10) % 11;
    return remainder === 10 ? 0 : remainder;
  };
  return check(9) === Number(digits[9]) && check(10) === Number(digits[10]);
}

function Field({ field, value, onChange }) {
  const { name, label, options, wide, optional, ...props } = field;
  return (
    <label className={'partner-field' + (wide ? ' partner-field--wide' : '')}>
      <span>{label}</span>
      {options ? (
        <select name={name} value={value || ''} required={!optional}
          autoComplete={props.autoComplete} onChange={(event) => onChange(name, event.target.value)}>
          <option value="">Selecione</option>
          {options.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
      ) : (
        <input {...props} name={name} type={props.type || 'text'} value={value || ''}
          required={!optional} onChange={(event) => onChange(name, event.target.value)} />
      )}
    </label>
  );
}

const documents = [
  { name: 'cnh', label: 'CNH legível', hint: 'Imagem ou PDF do documento.' },
  { name: 'crlv', label: 'CRLV do veículo', hint: 'Imagem ou PDF do documento do veículo.' },
  { name: 'photo', label: 'Foto de perfil (opcional)', hint: 'Imagem do rosto, se desejar adicionar.', optional: true },
];

function DriverStoreLinks() {
  const stores = [
    { name: 'App Store', url: import.meta.env.VITE_DRIVER_APP_STORE_URL, icon: 'apple' },
    { name: 'Google Play', url: import.meta.env.VITE_DRIVER_GOOGLE_PLAY_URL, icon: 'play' },
  ];
  return (
    <div className="partner-modal__store-icons">
      {stores.map(({ name, url, icon }) => {
        const graphic = icon === 'apple' ? (
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
            <path d="M17.1 12.4c0-2 1.6-3 1.7-3.1-1-1.5-2.6-1.7-3.2-1.8-1.4-.1-2.8.9-3.5.9-.7 0-1.8-.9-3-.8-1.6 0-3 1-3.8 2.4-1.6 2.8-.4 7 1.1 9.2.8 1.1 1.7 2.3 2.9 2.2 1.1 0 1.6-.7 3.1-.7s1.9.7 3.1.7 2-1.1 2.7-2.2c.9-1.2 1.3-2.4 1.3-2.5-.1 0-2.4-.9-2.4-4.3ZM14.7 6c.6-.8 1.1-1.9 1-3-.9.1-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1 .1 2.1-.5 2.8-1.4Z" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#00c9fc" d="M3 2.5 14.3 12 3 21.5Z" />
            <path fill="#00df78" d="M3 2.5 17.5 10l-3.2 2Z" />
            <path fill="#ffce00" d="m14.3 12 3.2-2 3.5 1.9c.7.4.7.8 0 1.2L17.5 15Z" />
            <path fill="#ff4157" d="M3 21.5 14.3 12l3.2 3Z" />
          </svg>
        );
        return url && /^https:\/\//i.test(url) ? (
          <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}>{graphic}</a>
        ) : (
          <button key={name} type="button" disabled aria-label={name} title={name}>{graphic}</button>
        );
      })}
    </div>
  );
}

export default function PartnerRegistration() {
  const dialogRef = useRef(null);
  const abortRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const [step, setStep] = useState(0);
  const [values, setValues] = useState({});
  const [files, setFiles] = useState({});
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      abortRef.current?.abort();
      dialog.close();
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    dialogRef.current?.querySelector('.partner-modal__form-panel')?.scrollTo({ top: 0 });
    dialogRef.current?.scrollTo({ top: 0 });
  }, [step]);

  const close = () => {
    if (location.state?.backgroundLocation) navigate(-1);
    else navigate('/', { replace: true });
  };

  const change = (name, value) => {
    setValues((previous) => ({ ...previous, [name]: value }));
    setError('');
  };

  const selectFile = (name, event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024 || !['image/jpeg', 'image/png', 'image/webp', 'application/pdf'].includes(file.type) || (name === 'photo' && !file.type.startsWith('image/'))) {
      event.target.value = '';
      setFiles((previous) => ({ ...previous, [name]: null }));
      setError('Use um arquivo permitido de até 5 MB.');
      return;
    }
    setFiles((previous) => ({ ...previous, [name]: file }));
    setError('');
  };

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    if (step === 0) {
      if (!validCpf(values.cpf || '')) { setError('Informe um CPF válido.'); return; }
      const birth = new Date((values.birthDate || '') + 'T00:00:00');
      const adultDate = new Date(birth);
      adultDate.setFullYear(adultDate.getFullYear() + 18);
      if (!Number.isFinite(birth.getTime()) || adultDate > new Date()) { setError('Informe uma data de nascimento válida para uma pessoa maior de 18 anos.'); return; }
      if ((values.phone || '').replace(/\D/g, '').length < 10) { setError('Informe o celular com DDD.'); return; }
    }
    if (step === 1) {
      if (!/^\d{11}$/.test(values.cnhNumber || '')) { setError('Informe os 11 números da CNH.'); return; }
      if (new Date((values.cnhExpiry || '') + 'T23:59:59') < new Date()) { setError('Informe uma CNH válida.'); return; }
      const category = values.cnhCategory || '';
      if (values.ear !== 'Sim') { setError('Para continuar, informe uma CNH com EAR.'); return; }
      if (values.vehicleType && ((values.vehicleType === 'Moto' && !category.includes('A')) || (values.vehicleType === 'Carro' && category === 'A'))) {
        setError('A categoria da CNH deve ser compatível com o veículo.'); return;
      }
    }
    if (step === 2) {
      if (!/^[A-Z]{3}\d[A-Z0-9]\d{2}$/.test((values.plate || '').replace(/[^a-z0-9]/gi, '').toUpperCase())) {
        setError('Informe uma placa válida.'); return;
      }
      if ((values.vehicleType === 'Moto' && !(values.cnhCategory || '').includes('A')) ||
          (values.vehicleType === 'Carro' && values.cnhCategory === 'A')) {
        setError('Volte à habilitação e confira a compatibilidade com o veículo.'); return;
      }
    }
    if (step < steps.length - 1) { setStep(step + 1); return; }
    if (!files.cnh || !files.crlv || !consent) { setError('Anexe os documentos obrigatórios e aceite os termos.'); return; }
    const endpoint = import.meta.env.VITE_PARTNER_REGISTRATION_URL;
    if (!endpoint || !(/^(https:\/\/|\/(?!\/))/.test(endpoint))) {
      setError('O envio online ainda não está disponível. Seus dados não foram enviados.');
      return;
    }
    const body = new FormData();
    Object.entries(values).forEach(([key, value]) => body.append(key, value));
    Object.entries(files).forEach(([key, file]) => { if (file) body.append(key, file); });
    body.append('consent', 'true');
    const controller = new AbortController();
    abortRef.current = controller;
    setSending(true);
    try {
      const response = await fetch(endpoint, { method: 'POST', body, signal: controller.signal });
      if (!response.ok) throw new Error('Falha no envio');
      setSent(true);
    } catch (cause) {
      if (cause.name !== 'AbortError') setError('Não foi possível enviar o cadastro. Tente novamente.');
    } finally {
      if (!controller.signal.aborted) setSending(false);
    }
  };

  return (
    <dialog ref={dialogRef} className="partner-modal" aria-labelledby="partner-modal-title"
      onCancel={(event) => { event.preventDefault(); close(); }}
      onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
      <div className="partner-modal__layout">
        <aside className="partner-modal__visual">
          <p className="partner-modal__eyebrow">Ultra Driver · Parceiros</p>
          <h2>Seu caminho começa aqui.</h2>
          <p>Faça parte de uma mobilidade criada por motoristas.</p>
          <img className="partner-modal__illustration" src={illustration} alt="" />
          <div className="partner-modal__stores">
            <p>Baixar app motorista</p>
            <DriverStoreLinks />
          </div>
        </aside>
        <div className="partner-modal__form-panel">
          <button type="button" className="partner-modal__close" aria-label="Fechar cadastro" onClick={close}><X size={22} /></button>
          <p className="partner-modal__eyebrow">Cadastro de motorista</p>
          <h2 id="partner-modal-title">{sent ? 'Cadastro enviado' : steps[step]}</h2>
          {sent ? (
            <div className="partner-modal__success">
              <Check size={28} />
              <p>Seu cadastro foi recebido para análise.</p>
              <button type="button" className="partner-modal__primary" onClick={close}>Concluir</button>
            </div>
          ) : (
            <>
              <ol className="partner-modal__steps" aria-label="Etapas do cadastro">
                {steps.map((label, index) => (
                  <li key={label} className={index <= step ? 'is-current' : ''} aria-current={index === step ? 'step' : undefined}>
                    <span>{index < step ? <Check size={15} /> : index + 1}</span>
                    <small>{label}</small>
                  </li>
                ))}
              </ol>
              <form onSubmit={submit}>
                <div className="partner-modal__fields">
                  {step < 3 ? fields[step].map((field) => (
                    <Field key={field.name} field={field} value={values[field.name]} onChange={change} />
                  )) : documents.map((doc) => (
                    <label className="partner-field partner-field--wide partner-field--file" key={doc.name}>
                      <span>{doc.label}</span>
                      <small>{doc.hint} Até 5 MB.</small>
                      <input type="file" accept={doc.name === 'photo' ? 'image/jpeg,image/png,image/webp' : 'image/jpeg,image/png,image/webp,application/pdf'}
                        required={!doc.optional && !files[doc.name]} onChange={(event) => selectFile(doc.name, event)} />
                      {files[doc.name] && <small>Selecionado: {files[doc.name].name}</small>}
                    </label>
                  ))}
                </div>
                {step === 3 && (
                  <label className="partner-modal__consent">
                    <input type="checkbox" checked={consent} required onChange={(event) => setConsent(event.target.checked)} />
                    <span>Li os <Link to="/suporte/termos-de-uso" target="_blank" rel="noopener noreferrer">Termos de Uso</Link> e a <Link to="/suporte/politica-de-privacidade" target="_blank" rel="noopener noreferrer">Política de Privacidade</Link>.</span>
                  </label>
                )}
                {error && <p className="partner-modal__error" role="alert">{error}</p>}
                <div className="partner-modal__actions">
                  {step > 0 && <button type="button" className="partner-modal__back" disabled={sending} onClick={() => { setStep(step - 1); setError(''); }}><ArrowLeft size={18} /> Voltar</button>}
                  <button type="submit" className="partner-modal__primary" disabled={sending}>
                    {sending ? 'Enviando…' : step === 3 ? 'Enviar cadastro' : 'Continuar'} <ArrowRight size={18} />
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}
