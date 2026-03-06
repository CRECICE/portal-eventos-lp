export interface Corretor {
  creci: string
  primeiroNome: string
  nome: string
  status: "ativo" | "inativo" | "suspenso"
}

export interface Evento {
  id: string
  titulo: string
  data: string
  horario: string
  local: string
  descricao: string
  linkSympla: string
  imagem?: string
}

// Dados mock de corretores - sera substituido por API REST
export const corretoresMock: Corretor[] = [
  {
    creci: "12345",
    primeiroNome: "Maria",
    nome: "Maria da Silva",
    status: "ativo",
  },
  {
    creci: "67890",
    primeiroNome: "Joao",
    nome: "Joao Santos",
    status: "ativo",
  },
  {
    creci: "11111",
    primeiroNome: "Ana",
    nome: "Ana Oliveira",
    status: "inativo",
  },
  {
    creci: "22222",
    primeiroNome: "Carlos",
    nome: "Carlos Ferreira",
    status: "suspenso",
  },
]

// Lista de eventos mock - sera substituida por integracao com dashboard/admin
export const eventosMock: Evento[] = [
  {
    id: "evt-001",
    titulo: "MVI - Mulheres de Visao do Imobiliario - Edicao Mes da Mulher",
    data: "24 de Marco de 2026",
    horario: "13:30 - 19:00",
    local: "BS Design Corporate Towers, 1º Andar - Fortaleza/CE",
    descricao:
      "Encontro especial do programa Mulheres de Visão do Imobiliário em comemoração ao Mês da Mulher, com palestras, painéis e networking voltados ao protagonismo feminino no mercado imobiliário.",
    linkSympla:
      "https://www.sympla.com.br/evento/mvi-mulheres-de-visao-do-imobiliario-edicao-mes-da-mulher/3333840?algoliaID=5c5b271634a0b05b21f1e39627a9f61a",
    imagem: "/imagem-teste.jpg",
  },
  {
    id: "evt-002",
    titulo: "Nubank 20% - World Tour BT400 Balneario Camboriu 2026 - Quadra Central",
    data: "24 a 29 de Marco de 2026",
    horario: "09:00 - 19:00",
    local: "Arena BT400, Balneario Camboriu - SC",
    descricao:
      "Etapa do ITF Beach Tennis World Tour BT400 em Balneario Camboriu com beneficio exclusivo de 20% off para clientes Nubank na compra de ingressos da quadra central.",
    linkSympla: "https://www.sympla.com.br/evento/nubank-20-world-tour-bt400-balneario-camboriu-2026-ingressos-quadra-central/3295122",
    imagem: "/imagem-teste.jpg",
  },
  {
    id: "evt-003",
    titulo: "Sao Paulo Innovation Week - 1ª Edicao",
    data: "13 a 15 de Maio de 2026",
    horario: "10:00 - 21:00",
    local: "Mercado Livre Arena Pacaembu, Sao Paulo - SP",
    descricao:
      "Evento nacional com ambicao global que conecta inovacao, tecnologia e negocios, reunindo grandes nomes do ecossistema empreendedor brasileiro e internacional.",
    linkSympla: "https://www.sympla.com.br/evento/sao-paulo-innovation-week-1-edicao/3315673",
    imagem: "/imagem-teste.jpg",
  },
]

// Mantem a ideia de "proximo evento" para areas de destaque da landing page
// Em producao, este dado sera calculado/fornecido pelo sistema de administracao
export const eventoAtual: Evento = eventosMock[0]

// *** Fim dos mocks de eventos ***
