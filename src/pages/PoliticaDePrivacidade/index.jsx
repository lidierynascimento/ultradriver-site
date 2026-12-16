import LegalPageLayout from '../../components/LegalPageLayout'
import { legalInfo } from '../../data/legalInfo'

const P = ({ children }) => <p>{children}</p>
const H = ({ children }) => <h3>{children}</h3>
const Ul = ({ items }) => (
  <ul>
    {items.map((it, i) => (
      <li key={i}>{it}</li>
    ))}
  </ul>
)

const pending = (text) => <span className="legal-page__placeholder">{text}</span>

const sections = [
  {
    id: 'controlador',
    title: 'Identificação do controlador de dados',
    content: (
      <>
        <P>
          Esta Política de Privacidade descreve como a <strong>{legalInfo.platform.name}</strong> trata dados pessoais no
          contexto do site, dos aplicativos e das operações de atendimento realizadas por suas centrais e parceiros regionais.
        </P>
        <P>
          Para fins da Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD), o controlador dos dados pessoais tratados
          no âmbito da operação da Plataforma é <strong>{legalInfo.platform.legalName}</strong>, CNPJ{' '}
          {legalInfo.platform.cnpj}, {legalInfo.platform.address}.
        </P>
        <P>
          A infraestrutura tecnológica da Plataforma é fornecida pela <strong>{legalInfo.technologyProvider.name}</strong>.
          Dependendo do fluxo, a {legalInfo.technologyProvider.name} e outros fornecedores podem atuar como operadores ou como
          controladores independentes, conforme suas próprias políticas e responsabilidades.
        </P>
        <div className="legal-page__contact-card">
          <P>
            <strong>Canal de privacidade:</strong>{' '}
            <a href={`mailto:${legalInfo.contacts.privacyEmail}`}>{legalInfo.contacts.privacyEmail}</a>
          </P>
          <P>
            <strong>Canal de suporte geral:</strong>{' '}
            <a href={`mailto:${legalInfo.contacts.supportEmail}`}>{legalInfo.contacts.supportEmail}</a>
          </P>
        </div>
      </>
    ),
  },
  {
    id: 'dados-cadastrais',
    title: 'Dados cadastrais de passageiros, motoristas e entregadores',
    content: (
      <>
        <P>Podemos tratar, conforme o cadastro e o uso da Plataforma:</P>
        <H>Passageiros</H>
        <Ul
          items={[
            'Nome, telefone, e-mail, foto de perfil (quando fornecida), data de nascimento ou confirmação de maioridade (quando aplicável).',
            'Identificadores de conta, configurações, preferências e histórico de atendimento.',
            'Informações fornecidas em avaliações, comunicações com suporte e registros de ocorrências.',
          ]}
        />
        <H>Motoristas e entregadores parceiros</H>
        <Ul
          items={[
            'Dados de identificação e contato: nome, CPF e/ou outros dados cadastrais, telefone, e-mail e foto.',
            'Dados profissionais e operacionais: status de cadastro, área de atuação, disponibilidade e informações necessárias à intermediação.',
            'Dados bancários ou de repasse, quando aplicável à operação e conforme o fluxo de pagamento adotado.',
            'Informações de segurança e verificação, quando adotadas pela operação e permitidas por lei.',
          ]}
        />
      </>
    ),
  },
  {
    id: 'documentos-veiculos',
    title: 'Documentos, fotografias e informações dos veículos',
    content: (
      <>
        <P>Para parceiros que utilizam veículo ou que precisam de validação cadastral, podemos tratar:</P>
        <Ul
          items={[
            'Documento de identificação, CNH e outros documentos exigidos pela operação ou pela legislação aplicável.',
            'Fotografias do parceiro, do documento e do veículo, quando necessárias para verificação e segurança.',
            'Dados do veículo: placa, modelo, cor, ano, categoria, licenciamento/registro e informações de vistoria, quando aplicáveis.',
            'Registros de aprovação, reprovação, pendências e atualizações documentais.',
          ]}
        />
        <P>
          A coleta e o uso desses dados ocorrem para fins de cadastro, verificação de identidade, segurança, prevenção a fraudes,
          cumprimento de obrigações legais/regulatórias e viabilização da operação.
        </P>
      </>
    ),
  },
  {
    id: 'geolocalizacao',
    title: 'Geolocalização e histórico de viagens',
    content: (
      <>
        <P>Quando autorizado pelo dispositivo ou necessário para a prestação do serviço, podemos tratar:</P>
        <Ul
          items={[
            'Localização aproximada ou precisa do dispositivo, conforme permissões concedidas no sistema operacional.',
            'Pontos de embarque, destino, rotas realizadas, horários, distância, duração e status da viagem/entrega.',
            'Registros de deslocamento do parceiro durante a execução do serviço, quando o recurso estiver habilitado.',
            'Histórico de viagens/entregas, contatos operacionais e comunicações necessárias à execução do serviço.',
          ]}
        />
        <P>
          A geolocalização pode ser necessária para funcionalidades como encontrar parceiros próximos, calcular rotas e valores,
          apoiar segurança e registrar a execução do serviço. O usuário pode gerenciar permissões no próprio dispositivo, ciente
          de que a recusa pode limitar funcionalidades.
        </P>
      </>
    ),
  },
  {
    id: 'biometria',
    title: 'Dados biométricos',
    content: (
      <>
        <P>{legalInfo.operations.biometricNote}</P>
        <P>
          Quando utilizado, o tratamento de biometria (como foto para verificação facial ou prova de vida) será limitado às
          finalidades informadas no momento da coleta, com medidas reforçadas de segurança e observância da LGPD, incluindo a
          adoção de base legal adequada e avaliação de necessidade e proporcionalidade.
        </P>
        <P>
          Se a operação não utilizar biometria, esses dados não serão coletados para essa finalidade.
        </P>
      </>
    ),
  },
  {
    id: 'pagamentos',
    title: 'Informações sobre pagamentos e transações',
    content: (
      <>
        <P>Podemos tratar informações relacionadas a cobranças e transações, como:</P>
        <Ul
          items={[
            'Valores, tarifas, descontos, taxas, estornos, cancelamentos e status de pagamento.',
            'Meio de pagamento escolhido e identificadores de transação.',
            'Comprovantes, registros de contestação e histórico de cobrança.',
            'Dados necessários à prevenção de fraudes e à conciliação financeira.',
          ]}
        />
        <P>
          Dados sensíveis de pagamento (como número completo de cartão) podem ser coletados e processados diretamente por
          provedores de pagamento contratados, quando aplicável. Nesses casos, a Plataforma recebe apenas informações necessárias
          para confirmação, histórico e suporte da transação.
        </P>
      </>
    ),
  },
  {
    id: 'finalidades-bases',
    title: 'Finalidades do tratamento e respectivas bases legais',
    content: (
      <>
        <P>Tratamos dados pessoais para finalidades legítimas, com fundamento nas bases legais da LGPD, incluindo:</P>
        <Ul
          items={[
            'Execução de contrato ou de procedimentos preliminares (art. 7º, V): criação de conta, intermediação de viagens/entregas, processamento operacional e suporte.',
            'Cumprimento de obrigação legal ou regulatória (art. 7º, II): guarda de registros, atendimento a autoridades, obrigações fiscais/contábeis e regulatórias aplicáveis.',
            'Exercício regular de direitos (art. 7º, VI): defesa em reclamações, processos, cobranças e auditorias.',
            'Legítimo interesse (art. 7º, IX): prevenção a fraudes, segurança da plataforma, melhoria de serviços e proteção de usuários, sempre com avaliação de proporcionalidade.',
            'Proteção do crédito (art. 7º, X), quando aplicável a análises de cobrança e prevenção de inadimplência/fraude.',
            'Consentimento (art. 7º, I), quando exigido: por exemplo, permissões opcionais do dispositivo ou comunicações específicas, podendo ser revogado a qualquer momento.',
            'Proteção da vida e da incolumidade física (art. 7º, VII) e tutela da saúde (art. 11, II, f), em situações de emergência/incidente, quando aplicável.',
          ]}
        />
        <P>
          Quando houver tratamento de dados sensíveis, serão observadas as hipóteses do art. 11 da LGPD e as garantias
          específicas aplicáveis.
        </P>
      </>
    ),
  },
  {
    id: 'compartilhamento',
    title: 'Compartilhamento de dados',
    content: (
      <>
        <P>Podemos compartilhar dados pessoais, na medida do necessário, com:</P>
        <Ul
          items={[
            'Passageiros, motoristas e entregadores envolvidos na mesma viagem/entrega, para viabilizar a execução do serviço (ex.: nome, foto, ponto de encontro, placa/veículo e contato operacional).',
            'Centrais e parceiros regionais da operação, para atendimento local, suporte e execução operacional.',
            'Fornecedores de tecnologia e infraestrutura, incluindo a Machine Global, para hospedagem, suporte técnico, operação do sistema e segurança.',
            'Instituições de pagamento, gateways e serviços financeiros, para processar cobranças, repasses, estornos e prevenções a fraude.',
            'Seguradoras e reguladores de sinistro, quando houver cobertura contratada e necessidade de análise/acionamento.',
            'Autoridades públicas, órgãos reguladores e poder judiciário, quando houver obrigação legal, ordem ou requisição válida.',
            'Prestadores de serviços de verificação de identidade, prevenção a fraude e atendimento, quando contratados.',
          ]}
        />
        <P>Não vendemos dados pessoais.</P>
      </>
    ),
  },
  {
    id: 'armazenamento-seguranca',
    title: 'Armazenamento, retenção e segurança das informações',
    content: (
      <>
        <P>
          Adotamos medidas técnicas e administrativas razoáveis para proteger dados pessoais contra acesso não autorizado,
          destruição, perda, alteração, comunicação ou difusão indevida, como controles de acesso, registros, autenticação e
          boas práticas de segurança da informação.
        </P>
        <P>
          Os dados são armazenados pelo tempo necessário para cumprir as finalidades desta Política, observar prazos legais e
          regulatórios, preservar registros de segurança e exercer direitos em processos. Os prazos variam conforme o tipo de
          dado, a natureza da relação e a obrigação aplicável.
        </P>
        <P>
          Após o término da necessidade de tratamento, os dados poderão ser eliminados, anonimizados ou mantidos nas hipóteses
          permitidas pela LGPD (art. 16), como cumprimento de obrigação legal/regulatória e exercício regular de direitos.
        </P>
      </>
    ),
  },
  {
    id: 'transferencia-internacional',
    title: 'Transferência internacional de dados',
    content: (
      <>
        <P>
          Alguns fornecedores de tecnologia, armazenamento ou suporte utilizados pela Plataforma podem estar localizados fora do
          Brasil ou utilizar infraestrutura global. Nesses casos, a transferência internacional de dados poderá ocorrer conforme
          as hipóteses legais da LGPD (art. 33), com adoção de salvaguardas contratuais e técnicas adequadas.
        </P>
        <P>
          Quando aplicável, a operação buscará garantir que o parceiro internacional ofereça grau de proteção compatível com a
          legislação brasileira.
        </P>
      </>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies e tecnologias utilizadas no site',
    content: (
      <>
        <P>O site da Ultra Driver pode utilizar cookies e tecnologias semelhantes para:</P>
        <Ul
          items={[
            'Cookies necessários: funcionamento do site, segurança, balanceamento e preferências essenciais.',
            'Cookies de desempenho/analíticos: compreender uso do site e melhorar experiência (quando habilitados).',
            'Cookies de funcionalidade: lembrar escolhas e configurações.',
            'Cookies de comunicação/marketing: medir alcance de campanhas, quando utilizados e conforme consentimento aplicável.',
          ]}
        />
        <P>
          O usuário pode gerenciar cookies no navegador e, quando disponível, no banner/preferências do site. A desativação de
          cookies necessários pode afetar o funcionamento de algumas áreas.
        </P>
      </>
    ),
  },
  {
    id: 'direitos-titulares',
    title: 'Direitos dos titulares de dados',
    content: (
      <>
        <P>
          Nos termos da LGPD, o titular pode solicitar, mediante confirmação de identidade e observadas as hipóteses legais:
        </P>
        <Ul
          items={[
            'Confirmação da existência de tratamento e acesso aos dados.',
            'Correção de dados incompletos, inexatos ou desatualizados.',
            'Anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desconformidade.',
            'Portabilidade, quando aplicável e observadas as regras da autoridade competente.',
            'Eliminação de dados tratados com consentimento, ressalvadas as hipóteses de retenção legal.',
            'Informação sobre compartilhamento e sobre a possibilidade de não fornecer consentimento e suas consequências.',
            'Revogação do consentimento.',
            'Revisão de decisões tomadas unicamente com base em tratamento automatizado, quando aplicável.',
            'Petição à Autoridade Nacional de Proteção de Dados (ANPD) e a órgãos de defesa do consumidor, quando cabível.',
          ]}
        />
        <P>
          Para exercer seus direitos, utilize o canal de privacidade indicado nesta Política.
        </P>
      </>
    ),
  },
  {
    id: 'exclusao-conta',
    title: 'Solicitação de exclusão de conta',
    content: (
      <>
        <P>
          O titular pode solicitar a exclusão da conta pelos canais de suporte/privacidade ou, quando disponível, diretamente no
          aplicativo. A solicitação será avaliada com verificação de identidade.
        </P>
        <P>A exclusão da conta pode ser limitada ou postergada quando houver:</P>
        <Ul
          items={[
            'Pendências financeiras, contratuais ou de segurança em análise.',
            'Obrigação legal/regulatória de retenção de registros.',
            'Necessidade de preservação de dados para exercício regular de direitos em processo judicial, administrativo ou arbitral.',
            'Prevenção a fraudes e proteção da segurança dos usuários e da Plataforma, nas hipóteses legais.',
          ]}
        />
        <P>Quando a exclusão total não for possível, os dados serão mantidos de forma restrita e pelo prazo necessário.</P>
      </>
    ),
  },
  {
    id: 'incidentes-seguranca',
    title: 'Tratamento de incidentes de segurança',
    content: (
      <>
        <P>
          A Plataforma mantém procedimentos para identificação, contenção, avaliação e resposta a incidentes de segurança que
          possam afetar dados pessoais.
        </P>
        <P>
          Em caso de incidente com risco ou dano relevante aos titulares, serão adotadas medidas razoáveis para mitigação e, quando
          exigido pela LGPD, comunicação aos titulares e/ou à ANPD, com informações pertinentes sobre a natureza do incidente,
          dados afetados, medidas adotadas e orientações ao titular.
        </P>
      </>
    ),
  },
  {
    id: 'atualizacoes',
    title: 'Atualizações da política',
    content: (
      <>
        <P>
          Esta Política pode ser atualizada a qualquer momento para refletir mudanças legais, regulatórias, operacionais ou
          tecnológicas. A versão vigente será publicada nos canais oficiais com a data da última atualização.
        </P>
        <P>Recomendamos a revisão periódica deste documento.</P>
      </>
    ),
  },
  {
    id: 'canal-privacidade',
    title: 'Canal de atendimento sobre privacidade',
    content: (
      <>
        <P>Para dúvidas, solicitações ou exercício de direitos relacionados a dados pessoais, contate:</P>
        <div className="legal-page__contact-card">
          <P>
            <strong>E-mail de privacidade:</strong>{' '}
            <a href={`mailto:${legalInfo.contacts.privacyEmail}`}>{legalInfo.contacts.privacyEmail}</a>
          </P>
          <P>
            <strong>Suporte geral:</strong>{' '}
            <a href={`mailto:${legalInfo.contacts.supportEmail}`}>{legalInfo.contacts.supportEmail}</a>
          </P>
          <P>
            <strong>Canal adicional:</strong> {pending(legalInfo.contacts.privacyChannel)}
          </P>
          <P>
            <strong>Controlador:</strong> {pending(legalInfo.platform.legalName)} — CNPJ {pending(legalInfo.platform.cnpj)}
          </P>
          <P>
            <strong>Endereço:</strong> {pending(legalInfo.platform.address)}
          </P>
        </div>
      </>
    ),
  },
]

const notice = <Ul items={legalInfo.pendingConfirmation} />

export default function PoliticaDePrivacidade() {
  return (
    <LegalPageLayout
      eyebrow="Suporte / Documento legal"
      title="Política de Privacidade"
      description="Como a Ultra Driver coleta, utiliza, compartilha e protege dados pessoais no site, nos aplicativos e nas operações regionais, em conformidade com a LGPD."
      meta={[
        { label: 'Última atualização', value: legalInfo.documents.privacyUpdatedAt },
        { label: 'Controlador', value: legalInfo.platform.name },
        { label: 'Contato de privacidade', value: legalInfo.contacts.privacyEmail },
      ]}
      sections={sections}
      notice={notice}
    />
  )
}
