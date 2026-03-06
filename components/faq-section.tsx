import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqItems = [
  {
    question: "Quem pode se inscrever nos eventos do CRECI-CE?",
    answer:
      "Apenas corretores de imoveis com cadastro ativo no CRECI-CE podem realizar a inscricao. Estagiarios e profissionais com cadastro suspenso devem regularizar sua situacao antes de se inscrever.",
  },
  {
    question: "Onde encontro meu numero do CRECI?",
    answer:
      "O numero do CRECI esta presente na sua carteira profissional (CRECI) ou no certificado de inscricao. Caso nao localize, entre em contato com a sede pelo telefone (85) 3261-1811.",
  },
  {
    question: "O que fazer se meus dados nao forem encontrados?",
    answer:
      "Verifique se o numero do CRECI e o CPF foram digitados corretamente. Caso o problema persista, entre em contato com o CRECI-CE para verificar sua situacao cadastral.",
  },
  {
    question: "Os eventos sao gratuitos?",
    answer:
      "A maioria dos eventos promovidos pelo CRECI-CE sao gratuitos para os corretores adimplentes. Eventos especiais podem ter custos adicionais, que serao informados previamente.",
  },
  {
    question: "Posso cancelar minha inscricao?",
    answer:
      "Sim. O cancelamento pode ser feito diretamente pela plataforma Sympla ate 24 horas antes do inicio do evento. Apos esse prazo, entre em contato com a organizacao.",
  },
  {
    question: "Receberei certificado de participacao?",
    answer:
      "Sim, os participantes que comparecerem ao evento receberao um certificado digital de participacao, enviado por e-mail em ate 7 dias uteis apos o evento.",
  },
]

export function FAQSection() {
  return (
    <section id="faq" className="border-t border-border bg-muted/50 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl">
          <div className="mb-10 text-center">
            <h2 className="mb-2 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              Perguntas Frequentes
            </h2>
            <p className="text-muted-foreground">
              Tire suas duvidas sobre a inscricao e participacao nos eventos
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-border"
              >
                <AccordionTrigger className="text-left text-sm font-medium text-foreground hover:text-primary hover:no-underline md:text-base">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
