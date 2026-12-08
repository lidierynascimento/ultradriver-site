import {
  MapPinned,
  LocateFixed,
  UserCheck,
  BadgeCheck,
  Clock3,
  TimerReset,
  Check,
  ScanFace,
} from 'lucide-react';
import mapaRota from '../../assets/illustrations/mapa-rota.png';
import bagagemRota from '../../assets/illustrations/bagagem-rota.png';
import regrasRota from '../../assets/illustrations/regras-rota.png';
import verificandoEmbarque from '../../assets/illustrations/verificando-embarque.png';
import chegadaEmbarque from '../../assets/illustrations/chegada-embarque.png';
import atrasoEmbarque from '../../assets/illustrations/atraso-embarque.png';
import './style.css';

const steps = [
  {
    number: '01',
    side: 'left',
    icon: MapPinned,
    image: mapaRota,
    imageAlt: 'Mapa da rota',
    visualClass: 'routes-timeline__visual--map',
    title: 'Escolha a rota ideal',
    description:
      'Verifique se há rotas do seu interesse e entre na que melhor atende sua rotina. Antes de confirmar, veja origem, destino e horários disponíveis.',
    bullets: [
      'Encontre rotas compatíveis com seu trajeto',
      'Avalie origem, destino e horário',
      'Entre na rota certa para sua rotina',
    ],
  },
  {
    number: '02',
    side: 'right',
    icon: LocateFixed,
    image: bagagemRota,
    imageAlt: 'Bagagem permitida em viagens',
    stepClass: 'routes-timeline__step--align-top',
    title: 'Defina seu embarque e desembarque',
    description:
      'Escolha seu ponto de embarque se você já estiver no trecho da rota e informe se o seu desembarque será antes do destino final. Isso ajuda a viagem a seguir organizada.',
    bullets: [
      'Escolha onde vai embarcar',
      'Informe se desce antes do destino final',
      'Respeite o trecho e a lógica da rota',
    ],
  },
  {
    number: '03',
    side: 'left',
    icon: UserCheck,
    image: regrasRota,
    imageAlt: 'Regras da viagem',
    title: 'Escolha como quer viajar',
    description:
      'Defina o perfil da viagem de acordo com sua preferência. Você pode escolher o gênero do grupo, optar por viagens híbridas quando todos se conhecerem e selecionar a melhor categoria de assento e espaço.',
    bullets: [
      'Escolha o gênero da viagem',
      'Viagens híbridas só quando todos se conhecem',
      'Escolha frente ou banco traseiro',
      'Escolha a categoria conforme porte físico e quantidade',
      'Leve apenas bolsa ou mochila que caiba no colo ou joelhos',
    ],
  },
  {
    number: '04',
    side: 'right',
    icon: Clock3,
    image: chegadaEmbarque,
    imageAlt: 'Chegada no ponto de embarque',
    stepClass: 'routes-timeline__step--align-top',
    title: 'Esteja pronto para sair',
    description:
      'Fique pronto com no máximo 5 minutos de antecedência. Mantenha boa convivência durante o trajeto, evite barulho excessivo, preserve a limpeza do veículo e respeite origem, destino e regras da rota.',
    bullets: [
      'Esteja pronto até 5 minutos antes',
      'Não faça barulho em excesso',
      'Mantenha o veículo limpo',
      'Respeite origem, destino e paradas',
    ],
  },
  {
    number: '05',
    side: 'left',
    icon: BadgeCheck,
    image: verificandoEmbarque,
    imageAlt: 'Verificação de embarque e perfis',
    stepClass: 'routes-timeline__step--align-top',
    title: 'Confirme quem vai viajar com você',
    description:
      'Antes de embarcar, confira se a pessoa embarcando com você e o motorista são os mesmos exibidos no grupo da rota. A confirmação dos perfis é parte importante da segurança.',
    bullets: [
      'Confira motorista e passageiros',
      'Confirme se são os perfis do grupo',
      'Se houver divergência, não embarque',
      'Em caso de problema, acione o suporte',
    ],
    tone: 'wine',
  },
  {
    number: '06',
    side: 'right',
    icon: TimerReset,
    image: atrasoEmbarque,
    imageAlt: 'Procedimento em caso de atraso',
    stepClass: 'routes-timeline__step--align-top',
    title: 'Se houver atraso, a rota continua',
    description:
      'Em caso de atraso, o motorista pode abrir a vaga para um novo usuário interessado ou seguir viagem para não prejudicar os demais participantes. Nesses casos, o valor pago pelo passageiro atrasado será integralmente extornado.',
    bullets: [
      'A vaga pode ser liberada',
      'Outro passageiro pode entrar na rota',
      'O motorista pode seguir viagem',
      'O valor do passageiro atrasado é integralmente extornado',
    ],
  },
];

function RoutesTimelineSection() {
  return (
    <section className="routes-timeline">
      <div className="routes-timeline__decor" aria-hidden="true" />

      <div className="routes-timeline__inner">
        <header className="routes-timeline__header">
          <span className="routes-timeline__eyebrow">Como funciona</span>
          <h2 className="routes-timeline__title">
            Entenda sua rota do agendamento
            <br />
            ao <span>desembarque.</span>
          </h2>
          <p className="routes-timeline__description">
            Veja como escolher sua rota, definir seu embarque, viajar com mais
            conforto e agir em casos de atraso, tudo com regras claras e
            segurança para todos.
          </p>
        </header>

        <div className="routes-timeline__track">
          <span className="routes-timeline__line" aria-hidden="true" />

          <ol className="routes-timeline__list">

          {steps.map((step) => (
            <li
              className={`routes-timeline__step routes-timeline__step--${step.side}${
                step.stepClass ? ` ${step.stepClass}` : ''
              }`}
              key={step.number}
            >
              <span className="routes-timeline__node">
                {step.number}
              </span>

              <article
                className={`routes-timeline__card${step.tone === 'wine' ? ' routes-timeline__card--wine' : ''}`}
              >
                <div className="routes-timeline__card-top">
                  <span className="routes-timeline__icon">
                    <step.icon size={22} strokeWidth={2} aria-hidden="true" />
                  </span>
                </div>

                <h3 className="routes-timeline__card-title">{step.title}</h3>
                <p className="routes-timeline__card-desc">{step.description}</p>

                <ul className="routes-timeline__bullets">
                  {step.bullets.map((bullet) => (
                    <li className="routes-timeline__bullet" key={bullet}>
                      <span className="routes-timeline__bullet-check">
                        <Check
                          size={13}
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>

              {step.image && (
                <div
                  className={`routes-timeline__visual${
                    step.visualClass ? ` ${step.visualClass}` : ''
                  }`}
                >
                  <img src={step.image} alt={step.imageAlt} loading="lazy" />
                </div>
              )}
            </li>
          ))}
        </ol>
        </div>

        <div className="routes-more-strip">
          <div className="routes-more-strip__item">
            <span className="routes-more-strip__icon" aria-hidden="true">
              <UserCheck size={28} strokeWidth={2} />
            </span>
            <span className="routes-more-strip__text">
              <strong className="routes-more-strip__title">
                Só embarcam confirmados
              </strong>
              <span className="routes-more-strip__desc">
                nada de surpresas durante a viagem
              </span>
            </span>
          </div>

          <span className="routes-more-strip__divider" aria-hidden="true" />

          <div className="routes-more-strip__item">
            <span className="routes-more-strip__icon" aria-hidden="true">
              <ScanFace size={28} strokeWidth={2} />
            </span>
            <span className="routes-more-strip__text">
              <strong className="routes-more-strip__title">
                Biometria Facial
              </strong>
              <span className="routes-more-strip__desc">
                confirme no agendamento
              </span>
            </span>
          </div>

          <span className="routes-more-strip__divider" aria-hidden="true" />

          <div className="routes-more-strip__item">
            <span className="routes-more-strip__icon" aria-hidden="true">
              <MapPinned size={28} strokeWidth={2} />
            </span>
            <span className="routes-more-strip__text">
              <strong className="routes-more-strip__title">
                Proponha demanda
              </strong>
              <span className="routes-more-strip__desc">
                ajuda a surgir rotas
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default RoutesTimelineSection;