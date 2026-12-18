import { ChevronDown, CircleHelp } from 'lucide-react'
import './style.css'

const questions = [
  ['O que preciso para dirigir pela Ultra Driver?', 'Tenha CNH com EAR, veículo em boas condições e documentação em dia. A idade máxima do veículo e os demais requisitos podem variar conforme a categoria e as regras municipais. Consulte a equipe da sua região sobre o limite de 10 anos e os requisitos aplicáveis.'],
  ['Tem algum custo para começar a dirigir?', 'A Ultra Driver utiliza um sistema de créditos. Consulte a equipe da sua região sobre os valores, as condições de cadastro e a forma de utilização dos créditos antes de começar.'],
  ['Preciso parar de dirigir em outro aplicativo?', 'Você pode organizar sua rotina e avaliar as oportunidades disponíveis. Evite aceitar viagens simultâneas e conclua uma corrida antes de iniciar outra.'],
  ['Vou ficar parado esperando corrida?', 'O movimento varia conforme a cidade, o bairro e o horário. A equipe regional pode orientar sobre os períodos de maior procura.'],
  ['E se eu tiver um problema com um passageiro?', 'Procure o canal de atendimento da sua região e informe os dados da viagem. Em uma emergência, acione os serviços públicos de emergência.'],
  ['Como funciona o atendimento da Ultra Driver?', 'Consulte a equipe responsável pela operação na sua cidade para conhecer os canais e horários de atendimento disponíveis.'],
  ['Quanto vou ganhar?', 'Os ganhos dependem do número de viagens, dos horários, da região e dos custos de operação. A equipe regional pode explicar as condições locais para ajudar você a avaliar seus resultados.'],
  ['Como faço meu cadastro?', 'Acesse Cadastro no menu Parceiros e preencha seus dados, informações da habilitação e do veículo. O cadastro passa por análise antes da liberação.'],
  ['Quais formas de pagamento posso receber?', 'As viagens podem ser pagas por Pix, cartão ou dinheiro, conforme as opções disponíveis no aplicativo e na sua região.'],
]

export default function PerguntasFrequentes() {
  return (
    <section className="driver-faq">
      <div className="driver-faq__inner">
        <header>
          <span className="driver-faq__eyebrow"><CircleHelp size={17} aria-hidden="true" /> Dúvidas de quem dirige</span>
          <h1>Perguntas frequentes</h1>
          <p>Encontre respostas sobre cadastro e atuação na Ultra Driver.</p>
        </header>
        <div className="driver-faq__list">
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary><span>{question}</span><ChevronDown size={21} aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
