import { TemplateQuestion } from "../types";

export interface IntelligentQuestion extends TemplateQuestion {
  triggers: string[]; // Palavras-chave que ativam esta pergunta
  followUpQuestions?: string[]; // IDs de perguntas que devem vir depois
  skipConditions?: string[]; // Condições que fazem pular esta pergunta
  priority: number; // Prioridade da pergunta (1-10)
}

export const intelligentQuestions: IntelligentQuestion[] = [
  // PERGUNTAS DE NEGÓCIO (Alta Prioridade)
  {
    id: "business-value",
    question: "Qual o valor de negócio desta funcionalidade?",
    type: "textarea",
    required: true,
    placeholder: "Descreva como esta funcionalidade impacta positivamente o negócio...",
    help: "Ex: Aumentar conversão em 15%, reduzir tempo de processo em 30%, melhorar satisfação do cliente",
    category: "business",
    triggers: ["feature", "funcionalidade", "nova", "implementar", "desenvolver", "criar"],
    priority: 10
  },
  {
    id: "target-users",
    question: "Quem são os usuários principais desta funcionalidade?",
    type: "textarea",
    required: true,
    placeholder: "Descreva as personas e suas características...",
    help: "Ex: Usuários avançados, gerentes de projeto, analistas de dados",
    category: "business",
    triggers: ["usuário", "cliente", "persona", "público", "audience"],
    priority: 9
  },
  {
    id: "success-metrics",
    question: "Como mediremos o sucesso desta funcionalidade?",
    type: "multiselect",
    required: true,
    options: [
      "Aumento de conversão",
      "Redução de tempo de processo",
      "Satisfação do usuário",
      "Adoção da funcionalidade",
      "ROI positivo",
      "Redução de custos",
      "Aumento de receita",
      "Melhoria de eficiência"
    ],
    category: "business",
    triggers: ["métrica", "medir", "sucesso", "resultado", "impacto", "efetividade"],
    priority: 8
  },

  // PERGUNTAS TÉCNICAS
  {
    id: "technical-requirements",
    question: "Quais são os requisitos técnicos específicos?",
    type: "textarea",
    required: false,
    placeholder: "Descreva requisitos técnicos como performance, escalabilidade, integração...",
    help: "Ex: Tempo de resposta <2s, suporte a 10k usuários simultâneos, integração com API externa",
    category: "technical",
    triggers: ["técnico", "performance", "escalabilidade", "integração", "arquitetura", "tecnologia"],
    priority: 7
  },
  {
    id: "dependencies",
    question: "Quais são as dependências técnicas e de negócio?",
    type: "textarea",
    required: false,
    placeholder: "Liste sistemas, APIs, serviços ou processos que dependem desta funcionalidade...",
    help: "Ex: Sistema de pagamento, API de terceiros, processo de aprovação",
    category: "technical",
    triggers: ["dependência", "integração", "sistema", "API", "serviço", "processo"],
    priority: 6
  },
  {
    id: "platform-requirements",
    question: "Em quais plataformas esta funcionalidade deve funcionar?",
    type: "multiselect",
    required: false,
    options: [
      "Web (Desktop)",
      "Web (Mobile)",
      "iOS App",
      "Android App",
      "API",
      "Backend",
      "Desktop App",
      "IoT Device"
    ],
    category: "technical",
    triggers: ["plataforma", "dispositivo", "mobile", "web", "app", "aplicativo"],
    priority: 5
  },

  // PERGUNTAS DE QUALIDADE
  {
    id: "quality-standards",
    question: "Quais padrões de qualidade devem ser atendidos?",
    type: "multiselect",
    required: false,
    options: [
      "Cobertura de testes >80%",
      "Performance <3s",
      "Zero bugs críticos",
      "Acessibilidade WCAG AA",
      "Responsividade em todos os dispositivos",
      "Compatibilidade entre navegadores",
      "Segurança OWASP Top 10"
    ],
    category: "quality",
    triggers: ["qualidade", "padrão", "teste", "performance", "acessibilidade", "segurança"],
    priority: 7
  },
  {
    id: "testing-strategy",
    question: "Qual a estratégia de testes para esta funcionalidade?",
    type: "textarea",
    required: false,
    placeholder: "Descreva como será testada esta funcionalidade...",
    help: "Ex: Testes unitários, integração, E2E, testes de usuário, testes de performance",
    category: "quality",
    triggers: ["teste", "testar", "validação", "verificação", "qualidade", "QA"],
    priority: 6
  },

  // PERGUNTAS DE COMPLIANCE
  {
    id: "compliance-requirements",
    question: "Quais requisitos de compliance devem ser atendidos?",
    type: "multiselect",
    required: false,
    options: [
      "LGPD (Brasil)",
      "GDPR (Europa)",
      "HIPAA (Saúde)",
      "PCI DSS (Pagamentos)",
      "SOX (Financeiro)",
      "ISO 27001 (Segurança)",
      "Acessibilidade (Lei Brasileira de Inclusão)"
    ],
    category: "compliance",
    triggers: ["compliance", "regulamentação", "lei", "norma", "padrão", "LGPD", "GDPR"],
    priority: 8
  },
  {
    id: "data-privacy",
    question: "Esta funcionalidade lida com dados pessoais ou sensíveis?",
    type: "select",
    required: false,
    options: ["Sim", "Não", "Parcialmente"],
    category: "compliance",
    triggers: ["dados", "pessoal", "sensível", "privacidade", "confidencial", "pessoal"],
    priority: 9
  },

  // PERGUNTAS DE EXPERIÊNCIA DO USUÁRIO
  {
    id: "user-experience",
    question: "Como esta funcionalidade melhora a experiência do usuário?",
    type: "textarea",
    required: false,
    placeholder: "Descreva as melhorias na experiência do usuário...",
    help: "Ex: Interface mais intuitiva, processo mais rápido, menos cliques, melhor feedback visual",
    category: "business",
    triggers: ["UX", "experiência", "usabilidade", "interface", "design", "usuario"],
    priority: 6
  },
  {
    id: "accessibility",
    question: "Quais requisitos de acessibilidade devem ser atendidos?",
    type: "multiselect",
    required: false,
    options: [
      "Suporte a leitores de tela",
      "Navegação por teclado",
      "Contraste adequado",
      "Textos alternativos",
      "Estrutura semântica",
      "Tamanho de fonte ajustável"
    ],
    category: "compliance",
    triggers: ["acessibilidade", "inclusão", "deficiência", "leitor de tela", "navegação por teclado"],
    priority: 5
  },

  // PERGUNTAS DE IMPLEMENTAÇÃO
  {
    id: "estimated-effort",
    question: "Qual a estimativa de esforço para implementação?",
    type: "select",
    required: false,
    options: [
      "1-3 dias (Pequeno)",
      "1-2 semanas (Médio)",
      "3-4 semanas (Grande)",
      "1-2 meses (Muito Grande)",
      "3+ meses (Enorme)"
    ],
    category: "technical",
    triggers: ["estimativa", "esforço", "tempo", "prazo", "complexidade", "tamanho"],
    priority: 4
  },
  {
    id: "team-requirements",
    question: "Quais equipes ou especialistas são necessários?",
    type: "multiselect",
    required: false,
    options: [
      "Frontend Developer",
      "Backend Developer",
      "UX/UI Designer",
      "QA Engineer",
      "DevOps Engineer",
      "Security Specialist",
      "Data Analyst",
      "Product Manager"
    ],
    category: "technical",
    triggers: ["equipe", "especialista", "desenvolvedor", "designer", "QA", "DevOps"],
    priority: 4
  }
];

// Função para selecionar perguntas baseadas no contexto
export const selectQuestionsByContext = (
  description: string,
  type: string,
  platform: string,
  area: string
): IntelligentQuestion[] => {
  const context = `${description} ${type} ${platform} ${area}`.toLowerCase();
  
  // Filtrar perguntas baseadas em triggers
  const relevantQuestions = intelligentQuestions.filter(question =>
    question.triggers.some(trigger => context.includes(trigger))
  );

  // Ordenar por prioridade e retornar as mais relevantes
  return relevantQuestions
    .sort((a, b) => b.priority - a.priority)
    .slice(0, 8); // Retornar no máximo 8 perguntas
};

// Função para gerar perguntas de follow-up baseadas em respostas anteriores
export const generateFollowUpQuestions = (
  answers: Record<string, any>,
  baseQuestions: IntelligentQuestion[]
): IntelligentQuestion[] => {
  const followUps: IntelligentQuestion[] = [];

  // Se mencionou dados pessoais, adicionar perguntas de compliance
  if (answers["data-privacy"] === "Sim" || answers["data-privacy"] === "Parcialmente") {
    followUps.push(
      intelligentQuestions.find(q => q.id === "compliance-requirements")!
    );
  }

  // Se mencionou performance, adicionar perguntas técnicas
  if (answers["technical-requirements"] && 
      answers["technical-requirements"].toLowerCase().includes("performance")) {
    followUps.push(
      intelligentQuestions.find(q => q.id === "quality-standards")!
    );
  }

  // Se mencionou integração, adicionar perguntas de dependências
  if (answers["technical-requirements"] && 
      answers["technical-requirements"].toLowerCase().includes("integração")) {
    followUps.push(
      intelligentQuestions.find(q => q.id === "dependencies")!
    );
  }

  return followUps;
};
