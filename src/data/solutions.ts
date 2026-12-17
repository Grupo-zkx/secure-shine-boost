import { Banknote, Store, Route, TrainFront } from "lucide-react"

/**
 * Serviços focados nas operações efetivamente descritas pela ZKX.
 * Serviços não confirmados (vigilância patrimonial, escolta, monitoramento etc.)
 * não são anunciados como parte do portfólio da transportadora.
 */
export const solutions = [
  {
    icon: Banknote,
    slug: "transporte-de-valores",
    img: "/assets/solutions-icons/transporte-valores.png",
    title: "Transporte de Valores",
    description: "Recolhimento e transporte de numerário com veículos blindados, planejamento operacional e equipes especializadas.",
    features: [
      "Coletas programadas",
      "Transporte de numerário",
      "Equipe especializada",
      "Planejamento de rotas",
    ],
  },
  {
    icon: Store,
    slug: "atendimento-a-lotericas",
    img: "/assets/carroussel/loterica.jpg",
    title: "Atendimento a Casas Lotéricas",
    description: "Soluções desenvolvidas para a rotina das lotéricas, com foco em pontualidade, atendimento próximo e eficiência.",
    features: [
      "Especialização no segmento lotérico",
      "Coletas conforme a operação",
      "Atendimento comercial dedicado",
      "Organização dos recolhimentos",
    ],
  },
  {
    icon: Route,
    slug: "redes-comerciais",
    img: "/assets/carroussel/supermercado.jpg",
    title: "Atendimento a Redes Comerciais",
    description: "Transporte de valores para supermercados, farmácias, postos e redes de varejo com múltiplas unidades.",
    features: [
      "Operações em várias unidades",
      "Programação de recolhimentos",
      "Rotas conforme a necessidade",
      "Atendimento a grandes redes",
    ],
  },
  {
    icon: TrainFront,
    slug: "mobilidade-urbana",
    img: "/assets/carroussel/corporativo.jpg",
    title: "Mobilidade Urbana",
    description: "Serviços de recolhimento de valores para operações ferroviárias, BRT e metrô no Rio de Janeiro.",
    features: [
      "Atendimento a sistemas de transporte",
      "Planejamento por pontos de coleta",
      "Organização de horários",
      "Execução conforme contrato",
    ],
  },
]
