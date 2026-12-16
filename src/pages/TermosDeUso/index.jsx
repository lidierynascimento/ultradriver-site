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
    id: 'apresentacao',
    title: 'Apresentação da Ultra Driver',
    content: (
      <>
        <P>
          Estes Termos de Uso regulam o acesso e a utilização do site, dos aplicativos e dos demais canais digitais da{' '}
          <strong>{legalInfo.platform.name}</strong> (&quot;Plataforma&quot;), operada por{' '}
          <strong>{legalInfo.platform.legalName}</strong>, CNPJ {legalInfo.platform.cnpj}, com atuação regional em{' '}
          {legalInfo.platform.cityState}.
        </P>
        <P>
          A {legalInfo.platform.name} é uma {legalInfo.platform.description.toLowerCase()} A Plataforma aproxima pessoas que
          precisam se deslocar ou enviar itens de quem presta esses serviços de forma independente, conforme a disponibilidade
          local.
        </P>
        <P>
          A infraestrutura tecnológica da Plataforma é fornecida pela <strong>{legalInfo.technologyProvider.name}</strong> (
          {legalInfo.technologyProvider.role.toLowerCase()}). A {legalInfo.technologyProvider.name} não presta os serviços de
          transporte ou entrega, não define rotas operacionais e não assume a condição de transportadora ou entregadora.
        </P>
        <P>
          Ao criar conta, acessar ou utilizar a Plataforma, o usuário declara que leu e concorda com estes Termos. Caso não
          concorde, não deve utilizar os serviços.
        </P>
      </>
    ),
  },
  {
    id: 'cadastro-elegibilidade',
    title: 'Cadastro e elegibilidade',
    content: (
      <>
        <P>
          Para utilizar a Plataforma, o usuário deve fornecer informações verdadeiras, completas e atualizadas, e manter seus
          dados cadastrais corretos.
        </P>
        <H>Requisitos gerais</H>
        <Ul
          items={[
            'Ter capacidade civil para contratar, nos termos da legislação brasileira; menores de 18 anos somente podem utilizar a Plataforma quando autorizados ou assistidos por responsável legal, conforme a lei.',
            'Possuir número de telefone, e-mail e/ou outros dados necessários para criação e validação da conta.',
            'Não ter conta anteriormente suspensa ou encerrada por violação destes Termos, salvo liberação expressa pela operação.',
          ]}
        />
        <H>Passageiros</H>
        <P>
          O passageiro é responsável pelas informações fornecidas no pedido, pelo uso do próprio dispositivo e pela conduta
          durante a utilização do serviço.
        </P>
        <H>Motoristas e entregadores parceiros</H>
        <P>
          O cadastro de motoristas e entregadores parceiros está sujeito a análise e aprovação e pode incluir, conforme a
          modalidade e a exigência legal/local:
        </P>
        <Ul
          items={[
            'Documento de identificação válido e dados pessoais para verificação de identidade.',
            'Carteira Nacional de Habilitação (CNH) compatível, quando aplicável ao serviço de transporte.',
            'Documentação do veículo, condições de conservação e segurança, quando aplicável.',
            'Cadastro e regularidade exigidos pela legislação federal, estadual ou municipal aplicável à atividade.',
            'Comprovação de antecedentes e outras verificações, quando adotadas pela operação e permitidas por lei.',
          ]}
        />
        <P>
          A Plataforma pode solicitar atualização de documentos e realizar verificações periódicas. O envio de informações
          falsas ou documentos inválidos pode resultar em recusa, suspensão ou encerramento do cadastro.
        </P>
      </>
    ),
  },
  {
    id: 'servicos-categorias',
    title: 'Serviços e categorias',
    content: (
      <>
        <P>A Plataforma pode disponibilizar, conforme a localidade e os recursos efetivamente habilitados:</P>
        <Ul items={legalInfo.operations.serviceCategories} />
        <P>{legalInfo.operations.availabilityNote}</P>
        <P>
          A exibição de uma categoria no site ou no aplicativo não garante sua disponibilidade em todos os horários, cidades ou
          situações. A confirmação de cada solicitação depende de fatores como cobertura, disponibilidade de parceiros,
          condições de segurança e requisitos operacionais.
        </P>
        <P>
          A Ultra Driver pode testar, alterar, limitar ou descontinuar categorias, funcionalidades e áreas de atendimento,
          respeitando as obrigações legais e os contratos já firmados.
        </P>
      </>
    ),
  },
  {
    id: 'centrais-parceiros',
    title: 'Centrais e parceiros regionais',
    content: (
      <>
        <P>
          A {legalInfo.platform.name} atua com modelo de operação regional, podendo contar com centrais locais e parceiros
          regionais para apoio comercial, operacional e de atendimento em determinadas áreas.
        </P>
        <P>
          As centrais e parceiros regionais atuam conforme o escopo definido pela operação e pela legislação aplicável. A área
          de cobertura, os canais locais e a disponibilidade podem variar por município ou região. Informações sobre cobertura
          vigente podem ser consultadas pelos canais oficiais da Plataforma.
        </P>
        <P>
          Quando a operação local envolver central ou parceiro regional, o usuário poderá receber atendimento por canais locais
          informados no aplicativo, no site ou nos materiais oficiais da região, sem prejuízo dos canais gerais de suporte.
        </P>
      </>
    ),
  },
  {
    id: 'responsabilidades-passageiros',
    title: 'Responsabilidades dos passageiros',
    content: (
      <>
        <P>Ao utilizar a Plataforma, o passageiro se compromete a:</P>
        <Ul
          items={[
            'Fornecer informações corretas sobre local de embarque, destino, quantidade de volumes/itens (quando aplicável) e demais dados necessários à realização do serviço.',
            'Tratar motoristas, entregadores, atendentes e demais usuários com respeito, sem práticas discriminatórias, ameaças, assédio, violência ou condutas ilegais.',
            'Utilizar cinto de segurança e observar as regras de trânsito e de segurança aplicáveis.',
            'Conferir o valor, a categoria e os dados exibidos antes de confirmar a solicitação.',
            'Realizar o pagamento devido pelos meios disponibilizados e autorizados pela Plataforma.',
            'Não solicitar transporte ou entrega de itens proibidos, ilegais, perigosos ou que exijam autorização específica não apresentada.',
            'Cuidar de seus pertences pessoais; objetos esquecidos devem ser comunicados pelos canais de suporte.',
            'Não utilizar a Plataforma para fins fraudulentos, abusivos ou em desacordo com estes Termos.',
          ]}
        />
        <P>
          O passageiro reconhece que decisões de segurança podem exigir a interrupção da viagem/entrega, inclusive em caso de
          risco à integridade física, suspeita de ilícito ou descumprimento destes Termos.
        </P>
      </>
    ),
  },
  {
    id: 'responsabilidades-parceiros',
    title: 'Responsabilidades dos motoristas e entregadores',
    content: (
      <>
        <P>
          Motoristas e entregadores parceiros atuam de forma independente e são responsáveis por suas atividades, observadas a
          legislação aplicável e as regras da Plataforma. Entre outras obrigações:
        </P>
        <Ul
          items={[
            'Manter documentação pessoal, CNH e documentação do veículo válidas e compatíveis com a atividade exercida, quando aplicável.',
            'Manter veículo ou meio de transporte em condições adequadas de segurança, higiene e funcionamento.',
            'Cumprir as normas de trânsito, transporte, entrega, proteção ao consumidor, defesa civil e demais normas aplicáveis.',
            'Não aceitar ou realizar serviço sob efeito de álcool, substâncias ilícitas ou qualquer condição que comprometa a segurança.',
            'Tratar passageiros e destinatários com respeito, sem discriminação, assédio, violência ou cobrança indevida.',
            'Realizar o serviço conforme as informações confirmadas na Plataforma, respeitando rotas, condições e limites legais.',
            'Não utilizar a conta de terceiros, não ceder acesso e não permitir que pessoa não cadastrada execute viagens/entregas pela sua conta.',
            'Informar à Plataforma situações que afetem a segurança, a execução do serviço ou a conformidade do cadastro.',
          ]}
        />
        <P>
          A aprovação do cadastro não transfere à Plataforma a responsabilidade pela execução do serviço pelo parceiro, que
          permanece responsável por seus atos, obrigações legais, tributos, licenças e deveres decorrentes da sua atividade.
        </P>
      </>
    ),
  },
  {
    id: 'valores-pagamentos',
    title: 'Valores e pagamentos',
    content: (
      <>
        <P>{legalInfo.operations.paymentNote}</P>
        <Ul
          items={[
            'O valor estimado ou final, quando exibido, considera os critérios da modalidade selecionada, distância, tempo, tarifas locais, taxas aplicáveis e outros componentes informados no momento da solicitação.',
            'Promoções, cupons, descontos ou ajustes somente terão validade quando oficialmente disponibilizados pela Plataforma e dentro de suas condições.',
            'Taxas adicionais (como espera, pedágio, deslocamento, cancelamento ou outras) podem ser cobradas quando previstas na operação local e informadas pelos canais da Plataforma.',
            'Pagamentos podem ser processados por terceiros contratados (instituições de pagamento, gateways ou meios equivalentes). A Plataforma não solicita senhas bancárias fora dos fluxos autorizados.',
            'Em caso de cobrança indevida ou divergência, o usuário deve registrar contestação pelo suporte, com os dados da viagem/entrega.',
          ]}
        />
        <P>
          A emissão de recibos, comprovantes e documentos fiscais observará os fluxos disponíveis na operação e a legislação
          aplicável.
        </P>
      </>
    ),
  },
  {
    id: 'cancelamentos-estornos',
    title: 'Cancelamentos, estornos e reembolsos',
    content: (
      <>
        <P>
          Cancelamentos, taxas de cancelamento, estornos e reembolsos observarão as regras exibidas no aplicativo/site no
          momento da solicitação, as políticas operacionais vigentes e os direitos previstos no Código de Defesa do Consumidor e
          na legislação aplicável.
        </P>
        <Ul
          items={[
            'O usuário pode solicitar cancelamento pelos canais disponibilizados na Plataforma, quando a funcionalidade estiver disponível.',
            'Taxas de cancelamento podem ser aplicadas quando houver deslocamento, tempo de espera ou outros critérios informados pela operação local.',
            'Valores pagos indevidamente ou em duplicidade podem ser estornados após análise, observando o meio de pagamento utilizado e os prazos do operador financeiro.',
            'Quando o serviço não for prestado como contratado, o usuário poderá registrar contestação pelo suporte, apresentando os dados necessários para análise.',
            'A análise de reembolso considerará as evidências da viagem/entrega, o motivo da solicitação e as regras aplicáveis.',
          ]}
        />
        <P>
          Os prazos de processamento de estorno dependem do meio de pagamento e das instituições envolvidas, não sendo
          controlados integralmente pela Plataforma quando o processamento é feito por terceiros.
        </P>
      </>
    ),
  },
  {
    id: 'seguranca-seguro',
    title: 'Segurança e seguro',
    content: (
      <>
        <P>
          A segurança é prioridade na operação da Plataforma. São adotadas medidas como cadastro de usuários, registro de
          viagens/entregas e canais de suporte, conforme os recursos disponíveis na localidade.
        </P>
        <P>{legalInfo.operations.insuranceNote}</P>
        <P>Em caso de acidente, incidente de segurança ou situação de emergência:</P>
        <Ul
          items={[
            'Acione imediatamente os serviços de emergência competentes (como SAMU, Bombeiros ou Polícia), quando houver risco.',
            'Registre o ocorrido pelos canais de suporte da Plataforma assim que possível.',
            'Preserve e compartilhe informações relevantes para apuração, como horário, local, identificação da viagem e envolvidos, quando solicitado.',
          ]}
        />
        <P>
          A existência, o alcance e os procedimentos de acionamento de seguro podem variar conforme a operação local e a apólice
          vigente. A Plataforma divulgará pelos canais oficiais as informações aplicáveis quando houver cobertura contratada.
        </P>
      </>
    ),
  },
  {
    id: 'condutas-proibidas',
    title: 'Condutas proibidas',
    content: (
      <>
        <P>É proibido, sem prejuízo de outras hipóteses legais:</P>
        <Ul
          items={[
            'Utilizar a Plataforma para prática ilícita, fraude, lavagem de dinheiro, evasão, ameaça, violência ou qualquer ato contrário à lei.',
            'Criar conta com dados falsos, usar identidade de terceiros ou ceder conta própria a outra pessoa.',
            'Assediar, discriminar, ofender, intimidar ou expor passageiros, parceiros, atendentes ou terceiros.',
            'Solicitar ou transportar itens proibidos, drogas ilícitas, armas, produtos roubados, materiais perigosos ou qualquer item cuja circulação seja irregular.',
            'Manipular localização, pagamento, avaliações, promoções, quilometragem ou registros da Plataforma.',
            'Danificar, copiar, fazer engenharia reversa, explorar vulnerabilidades ou comprometer a segurança dos sistemas.',
            'Usar a marca, nome, conteúdo ou materiais da Plataforma sem autorização.',
            'Realizar contato indevido após o fim do serviço, fora dos canais e finalidades permitidos.',
          ]}
        />
      </>
    ),
  },
  {
    id: 'avaliacoes-denuncias',
    title: 'Avaliações e denúncias',
    content: (
      <>
        <P>
          A Plataforma pode disponibilizar recursos de avaliação, comentários operacionais e denúncia de ocorrências, conforme
          os recursos habilitados na localidade e na versão do aplicativo.
        </P>
        <Ul
          items={[
            'Avaliações devem ser baseadas em experiências reais e não podem conter conteúdo ofensivo, discriminatório, difamatório ou fraudulento.',
            'Denúncias de segurança, cobrança indevida, conduta inadequada ou irregularidade podem ser registradas pelos canais de suporte.',
            'A Plataforma pode analisar relatos, solicitar informações adicionais e adotar medidas preventivas ou corretivas, como mediação, bloqueio temporário ou encerramento de conta.',
            'Em situações graves, a Plataforma pode colaborar com autoridades competentes, nos limites da legislação aplicável e da proteção de dados.',
          ]}
        />
        <P>
          O registro de denúncia não substitui boletim de ocorrência ou comunicação a autoridades públicas quando a situação
          exigir providência policial, médica ou judicial.
        </P>
      </>
    ),
  },
  {
    id: 'suspensao-encerramento',
    title: 'Suspensão e encerramento de contas',
    content: (
      <>
        <P>A Plataforma pode suspender, limitar ou encerrar contas, de forma cautelar ou definitiva, quando houver:</P>
        <Ul
          items={[
            'Violação destes Termos, de políticas complementares ou da legislação aplicável.',
            'Suspeita de fraude, uso indevido, risco à segurança ou comprometimento da integridade da Plataforma.',
            'Descumprimento de requisitos cadastrais, documentais ou regulatórios.',
            'Determinação legal, regulatória ou ordem de autoridade competente.',
            'Solicitação do próprio titular, observadas obrigações pendentes e requisitos legais de retenção de dados.',
          ]}
        />
        <P>
          Sempre que possível e adequado, a Plataforma comunicará a medida pelos canais cadastrados, indicando o motivo geral e
          os canais para contestação. Em casos de risco grave, fraude ou exigência legal, a medida pode ser aplicada sem aviso
          prévio.
        </P>
        <P>
          O encerramento da conta não afasta obrigações pendentes, inclusive financeiras, nem o dever de cooperação em
          apurações legais.
        </P>
      </>
    ),
  },
  {
    id: 'propriedade-intelectual',
    title: 'Propriedade intelectual',
    content: (
      <>
        <P>
          A marca Ultra Driver, o site, aplicativos, layouts, textos, imagens, logotipos, códigos, bases de dados e demais
          conteúdos relacionados à Plataforma são protegidos pela legislação de propriedade intelectual e pertencem à operação da
          Plataforma ou aos respectivos licenciantes.
        </P>
        <P>
          O uso da Plataforma não concede ao usuário licença ou direito de propriedade sobre esses ativos. É vedada a
          reprodução, modificação, distribuição, engenharia reversa, exploração comercial ou criação de obras derivadas sem
          autorização prévia e por escrito, salvo nas hipóteses permitidas por lei.
        </P>
        <P>A tecnologia disponibilizada pela {legalInfo.technologyProvider.name} também é protegida pelos direitos de seus respectivos titulares.</P>
      </>
    ),
  },
  {
    id: 'responsabilidades-legais',
    title: 'Responsabilidades legais da plataforma e dos parceiros',
    content: (
      <>
        <P>
          A Plataforma atua como intermediadora tecnológica para conexão entre usuários e parceiros independentes, nos limites do
          modelo de negócio efetivamente praticado e da legislação aplicável, incluindo regras de mobilidade urbana e transporte
          remunerado privado individual quando incidentes.
        </P>
        <Ul
          items={[
            'A Plataforma se responsabiliza pelos seus próprios serviços digitais, pelo tratamento de dados sob sua gestão e pelas obrigações que lhe forem legalmente atribuídas.',
            'Motoristas e entregadores parceiros são responsáveis pela execução do serviço, pela observância das normas de trânsito e segurança, pela regularidade de documentos, veículo e licenças, e por seus atos e omissões.',
            'Passageiros são responsáveis pelas informações fornecidas, por sua conduta e pelo cumprimento de suas obrigações legais e contratuais.',
            'A Plataforma não se responsabiliza por fatos imprevisíveis ou inevitáveis, por atos de terceiros fora de seu controle razoável, por indisponibilidade causada por caso fortuito/força maior, nem por uso indevido da conta pelo próprio usuário.',
          ]}
        />
        <P>Nada nestes Termos exclui ou limita direitos do consumidor que não possam ser afastados por lei.</P>
      </>
    ),
  },
  {
    id: 'alteracoes',
    title: 'Alterações dos termos',
    content: (
      <>
        <P>
          Estes Termos podem ser atualizados para refletir mudanças operacionais, legais, regulatórias, técnicas ou de
          segurança. A versão vigente será publicada nos canais oficiais da Plataforma, com indicação da data de atualização.
        </P>
        <P>
          Quando a alteração for relevante, a Plataforma poderá adotar medidas razoáveis de comunicação, como aviso no
          aplicativo, no site ou por outros canais de contato cadastrados. O uso continuado da Plataforma após a atualização
          poderá indicar concordância com a nova versão, quando permitido pela lei.
        </P>
      </>
    ),
  },
  {
    id: 'legislacao-atendimento',
    title: 'Legislação aplicável e canais de atendimento',
    content: (
      <>
        <P>
          Estes Termos são regidos pelas leis da República Federativa do Brasil, incluindo, quando aplicáveis, a Lei nº
          13.709/2018 (LGPD), o Código de Defesa do Consumidor (Lei nº 8.078/1990), o Marco Civil da Internet (Lei nº
          12.965/2014) e a legislação federal, estadual e municipal de mobilidade urbana e transporte remunerado privado
          individual de passageiros.
        </P>
        <P>Eventuais controvérsias serão tratadas nos termos da legislação aplicável, observados os direitos do consumidor.</P>
        <H>Canais de atendimento</H>
        <div className="legal-page__contact-card">
          <P>
            <strong>Suporte geral:</strong>{' '}
            <a href={`mailto:${legalInfo.contacts.supportEmail}`}>{legalInfo.contacts.supportEmail}</a>
          </P>
          <P>
            <strong>Telefone/WhatsApp:</strong> {pending(legalInfo.contacts.supportPhone)}
          </P>
          <P>
            <strong>Canal no site:</strong> <a href={legalInfo.contacts.supportUrl}>Fale conosco</a>
          </P>
          <P>
            <strong>Responsável pela operação:</strong> {pending(legalInfo.platform.legalName)} — CNPJ{' '}
            {pending(legalInfo.platform.cnpj)}
          </P>
        </div>
      </>
    ),
  },
]

const notice = <Ul items={legalInfo.pendingConfirmation} />

export default function TermosDeUso() {
  return (
    <LegalPageLayout
      eyebrow="Suporte / Documento legal"
      title="Termos de Uso"
      description="Regras gerais para uso da plataforma Ultra Driver por passageiros, motoristas parceiros, entregadores parceiros e visitantes, com base na operação regional e na legislação brasileira aplicável."
      meta={[
        { label: 'Vigência', value: legalInfo.documents.termsEffectiveDate },
        { label: 'Última atualização', value: legalInfo.documents.termsUpdatedAt },
        { label: 'Área de atuação', value: legalInfo.platform.cityState },
      ]}
      sections={sections}
      notice={notice}
    />
  )
}
