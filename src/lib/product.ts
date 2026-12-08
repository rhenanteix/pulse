import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  CircleHelp,
  FileHeart,
  Globe,
  Layers3,
  Menu,
  MessageCircle,
  Radar,
  ShieldCheck,
  Sparkles,
  Wallet,
  X,
  Building2,
  Landmark,
  FileSignature,
  BarChart3,
  Stethoscope,
} from "lucide-react";

export const productModules = [
  {
    id: "agenda",
    name: "Agenda & recepção",
    category: "Operação",
    icon: CalendarDays,
    copy: "Do primeiro horário à chamada na recepção.",
    features: [
      "Agenda por profissional",
      "Confirmação e sinal no Pix",
      "Fila de atendimento e painel TV",
    ],
  },
  {
    id: "clinico",
    name: "Pacientes & prontuário",
    category: "Operação",
    icon: FileHeart,
    copy: "O histórico acompanha o cuidado, em cada consulta.",
    features: [
      "Ficha 360° e histórico clínico",
      "Triagem, exames e documentos",
      "Mapa corporal e registros de atendimento",
    ],
  },
  {
    id: "crm",
    name: "CRM & recuperação",
    category: "Crescimento",
    icon: Radar,
    copy: "Dê um próximo passo a cada oportunidade parada.",
    features: [
      "Funil de orçamentos",
      "Fila de faltas e retornos",
      "Ações de recuperação pelo WhatsApp",
    ],
  },
  {
    id: "conversas",
    name: "WhatsApp & equipe",
    category: "Crescimento",
    icon: MessageCircle,
    copy: "Conversas organizadas, com o contexto do paciente.",
    features: [
      "Caixa de entrada compartilhada",
      "Organização por setores",
      "Gestão de atendentes e conexões",
    ],
  },
  {
    id: "financeiro",
    name: "Financeiro & Pix",
    category: "Gestão",
    icon: Wallet,
    copy: "Entenda o que entrou, o que falta e o que cobrar.",
    features: [
      "Cobranças e sinal no Pix",
      "Conciliação e repasses",
      "Visão do caixa e recebimentos",
    ],
  },
  {
    id: "site",
    name: "Site & agendamento",
    category: "Crescimento",
    icon: Globe,
    copy: "Transforme a presença da clínica em uma porta de entrada.",
    features: [
      "Site próprio para cada clínica",
      "Editor com prévia ao vivo",
      "Agendamento público integrado",
    ],
  },
  {
    id: "ia",
    name: "Assistentes de IA",
    category: "Operação",
    icon: Sparkles,
    copy: "Configure assistência para as rotinas da sua equipe.",
    features: [
      "Gestão de agentes",
      "Configuração por clínica",
      "Acompanhamento de consumo de IA",
    ],
  },
  {
    id: "sus",
    name: "Inteligência SUS",
    category: "Gestão",
    icon: Landmark,
    copy: "Consulte referências e acompanhe mudanças do SUS.",
    features: [
      "Consulta CID-10 e SIGTAP",
      "Radar de atualizações DATASUS",
      "Apoio à análise de faturamento",
    ],
  },
  {
    id: "contratos",
    name: "Serviços & contratos",
    category: "Gestão",
    icon: FileSignature,
    copy: "Organize o que sua clínica oferece e os acordos que mantém.",
    features: [
      "Catálogo de serviços e preços",
      "Pacotes e contratos de pacientes",
      "Convênios e contratos com prefeituras",
    ],
  },
  {
    id: "relatorios",
    name: "Relatórios de gestão",
    category: "Gestão",
    icon: BarChart3,
    copy: "Conecte a rotina às decisões do negócio.",
    features: [
      "Atendimentos e faltas",
      "Indicadores financeiros",
      "Visão mensal da equipe",
    ],
  },
  {
    id: "agencia",
    name: "Multiclínicas & API",
    category: "Escala",
    icon: Building2,
    copy: "Uma operação preparada para atender mais de uma clínica.",
    features: [
      "Gestão de múltiplas clínicas",
      "Ambientes de demonstração",
      "Chaves de API e webhooks",
    ],
  },
];
export const productFaqs = [
  { question: "O que é a Eloa?", answer: "A Eloa é uma plataforma modular de gestão para clínicas e consultórios. Reúne agenda, prontuário, CRM, WhatsApp, financeiro, site com agendamento e recursos de gestão em um único ambiente. Pode ser apresentada como plataforma completa ou em uma proposta por módulos." },
  { question: "Posso contratar apenas um módulo?", answer: "Sim. A proposta pode começar por uma necessidade, como agenda, financeiro ou recuperação de pacientes. Na conversa comercial, definimos os módulos, suas dependências e o escopo de implantação. A seleção nesta página é uma solicitação de proposta, não uma contratação automática." },
  { question: "Para quais negócios a Eloa é indicada?", answer: "A Eloa atende a rotinas de clínicas, consultórios e operações com múltiplas unidades. Também oferece recursos para agências e parceiros que implantam sistemas para clínicas. A adequação a cada especialidade é avaliada na demonstração." },
  { question: "Como o agendamento com Pix funciona?", answer: "O paciente pode agendar pelo site da clínica e receber um código Pix para o sinal. O dinheiro vai para a conta da clínica. A confirmação automática depende de integração bancária; sem ela, a equipe confere o pagamento e registra a baixa no sistema." },
  { question: "A Eloa tem prontuário e histórico do paciente?", answer: "Sim. O módulo clínico reúne ficha do paciente, histórico, triagem, exames, documentos e registros de atendimento. O acesso é organizado pelos perfis e permissões da equipe." },
  { question: "Qual é o preço e o que entra na proposta?", answer: "O investimento é definido conforme módulos, implantação, integrações e serviços contratados. Solicite uma proposta pelo WhatsApp ou por e-mail. Custos de provedores externos, como IA e conexões, devem ser discriminados no escopo." },
  { question: "É possível integrar a Eloa a outros sistemas?", answer: "O projeto possui API e webhooks no módulo Multiclínicas & API. Cada integração precisa ser avaliada conforme os sistemas envolvidos, permissões e escopo técnico. Na demonstração, conte quais ferramentas sua operação já utiliza." },
  { question: "Como posso ver o sistema antes de decidir?", answer: "Explore as telas demonstrativas nesta página e solicite uma demonstração pelo WhatsApp ou e-mail. A conversa serve para conhecer sua rotina, apresentar os módulos relevantes e definir uma proposta. Não é necessário informar dados de pacientes." },
];
export const productTitle = "Eloa | Sistema para clínicas com agenda, CRM e financeiro";
export const productDescription = "Conecte agenda, prontuário, WhatsApp, CRM e financeiro da sua clínica com a Eloa. Conheça os módulos e solicite uma demonstração ou proposta pelo WhatsApp.";
export const sales = { whatsapp: "5541988950911", email: "rhenacontato@gmail.com", phoneLabel: "(41) 98895-0911" };
export const whatsappUrl = (message: string) => `https://wa.me/${sales.whatsapp}?text=${encodeURIComponent(message)}`;
export const emailUrl = (message: string) => `mailto:${sales.email}?subject=${encodeURIComponent("Demonstração e proposta — Eloa")}&body=${encodeURIComponent(message)}`;
