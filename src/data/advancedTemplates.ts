import { Template, TemplateCategory, TaskType } from "../types";

export const advancedTemplates: Template[] = [
  // PRODUCT MANAGEMENT TEMPLATES
  {
    id: "po-user-story-1",
    name: "User Story - Feature Principal",
    description: "Template completo para criação de user stories com critérios de aceite detalhados",
    type: "User Story",
    category: "Product Management",
    complexity: "Medium",
    contextRules: [
      "Como [usuário], eu quero [funcionalidade] para [benefício]",
      "Identificar persona principal e secundária",
      "Definir contexto de uso e cenários",
      "Mapear jornada do usuário"
    ],
    criteriaRules: [
      "Funcionalidade deve ser acessível para o usuário alvo",
      "Interface deve ser intuitiva e seguir padrões UX",
      "Performance deve estar dentro dos SLAs definidos",
      "Funcionalidade deve ser responsiva em todos os dispositivos"
    ],
    riskRules: [
      "Mudanças podem afetar fluxo de trabalho existente",
      "Nova funcionalidade pode conflitar com features existentes",
      "Implementação pode ser mais complexa que estimado",
      "Usuários podem resistir à mudança"
    ],
    testRules: [
      "Testar com usuários reais em cenários reais",
      "Validar usabilidade e acessibilidade",
      "Testar performance com dados reais",
      "Validar integração com sistema existente"
    ],
    businessRules: [
      "Funcionalidade deve agregar valor mensurável ao negócio",
      "ROI deve ser positivo dentro do prazo definido",
      "Deve alinhar com objetivos estratégicos da empresa",
      "Custos de manutenção devem ser sustentáveis"
    ],
    userExperienceRules: [
      "Interface deve seguir design system estabelecido",
      "Fluxo deve ser intuitivo e reduzir fricção",
      "Feedback deve ser claro e imediato",
      "Acessibilidade deve seguir padrões WCAG"
    ],
    technicalRules: [
      "Arquitetura deve ser escalável e manutenível",
      "Código deve seguir padrões de qualidade estabelecidos",
      "Integração deve ser robusta e com fallbacks",
      "Monitoramento e logs devem ser adequados"
    ],
    qualityRules: [
      "Cobertura de testes deve ser superior a 80%",
      "Performance deve estar dentro dos SLAs",
      "Segurança deve seguir OWASP Top 10",
      "Acessibilidade deve ser validada por ferramentas automatizadas"
    ],
    complianceRules: [
      "Deve seguir regulamentações aplicáveis (LGPD, GDPR)",
      "Auditoria deve ser possível e rastreável",
      "Dados sensíveis devem ser protegidos adequadamente",
      "Logs de auditoria devem ser mantidos conforme legislação"
    ],
    keywords: ["user story", "feature", "funcionalidade", "usuário", "benefício", "persona", "jornada"],
    questions: [
      {
        id: "business-value",
        question: "Qual o valor de negócio desta funcionalidade?",
        type: "textarea",
        required: true,
        placeholder: "Descreva como esta funcionalidade impacta positivamente o negócio...",
        help: "Ex: Aumentar conversão em 15%, reduzir tempo de processo em 30%",
        category: "business"
      },
      {
        id: "target-users",
        question: "Quem são os usuários principais desta funcionalidade?",
        type: "textarea",
        required: true,
        placeholder: "Descreva as personas e suas características...",
        help: "Ex: Usuários avançados que precisam de funcionalidades avançadas",
        category: "business"
      },
      {
        id: "success-metrics",
        question: "Como mediremos o sucesso desta funcionalidade?",
        type: "multiselect",
        required: true,
        options: ["Aumento de conversão", "Redução de tempo", "Satisfação do usuário", "Adoção da funcionalidade", "ROI positivo"],
        category: "business"
      }
    ],
    examples: [
      "Como um analista de dados, eu quero exportar relatórios em múltiplos formatos para compartilhar insights com stakeholders",
      "Como um gerente de projeto, eu quero visualizar o progresso em tempo real para tomar decisões informadas rapidamente"
    ]
  },

  // EPIC TEMPLATE
  {
    id: "po-epic-1",
    name: "Epic - Conjunto de Features",
    description: "Template para epics que agrupam múltiplas user stories relacionadas",
    type: "Epic",
    category: "Product Management",
    complexity: "Complex",
    contextRules: [
      "Definir visão macro do produto ou funcionalidade",
      "Mapear todas as user stories relacionadas",
      "Identificar dependências entre features",
      "Estabelecer critérios de sucesso do epic"
    ],
    criteriaRules: [
      "Todas as user stories devem estar implementadas",
      "Integração entre features deve funcionar perfeitamente",
      "Objetivo macro do epic deve ser alcançado",
      "Performance geral deve estar dentro dos SLAs"
    ],
    riskRules: [
      "Complexidade pode ser subestimada",
      "Dependências podem causar atrasos",
      "Integração pode revelar problemas inesperados",
      "Escopo pode crescer além do planejado"
    ],
    testRules: [
      "Testar integração entre todas as features",
      "Validar cenários end-to-end",
      "Testar performance com carga real",
      "Validar experiência do usuário completa"
    ],
    businessRules: [
      "Epic deve entregar valor significativo ao negócio",
      "ROI deve justificar o investimento",
      "Deve alinhar com roadmap estratégico",
      "Custos devem estar dentro do orçamento"
    ],
    userExperienceRules: [
      "Experiência deve ser consistente entre features",
      "Fluxo deve ser intuitivo do início ao fim",
      "Feedback deve ser claro em cada etapa",
      "Acessibilidade deve ser mantida em todo o epic"
    ],
    technicalRules: [
      "Arquitetura deve suportar todas as features",
      "Código deve ser consistente e manutenível",
      "Integrações devem ser robustas",
      "Monitoramento deve cobrir todo o epic"
    ],
    qualityRules: [
      "Qualidade deve ser consistente em todas as features",
      "Testes devem cobrir cenários de integração",
      "Performance deve ser adequada para o conjunto",
      "Segurança deve ser validada em todo o epic"
    ],
    complianceRules: [
      "Todas as features devem seguir regulamentações",
      "Auditoria deve cobrir todo o epic",
      "Rastreabilidade deve ser mantida",
      "Padrões devem ser consistentes"
    ],
    keywords: ["epic", "conjunto", "features", "integração", "visão macro", "roadmap"],
    questions: [
      {
        id: "epic-vision",
        question: "Qual é a visão macro deste epic?",
        type: "textarea",
        required: true,
        placeholder: "Descreva o objetivo principal e o valor agregado...",
        help: "Ex: Transformar completamente a experiência do usuário na plataforma",
        category: "business"
      },
      {
        id: "related-features",
        question: "Quais features estão incluídas neste epic?",
        type: "textarea",
        required: true,
        placeholder: "Liste todas as user stories e features relacionadas...",
        help: "Ex: Dashboard principal, relatórios avançados, notificações em tempo real",
        category: "technical"
      }
    ],
    examples: [
      "Epic de transformação digital da plataforma de e-commerce",
      "Epic de automação completa do processo de vendas"
    ]
  },

  // QUALITY ASSURANCE TEMPLATES
  {
    id: "qa-test-strategy-1",
    name: "Estratégia de Testes - Funcionalidade Crítica",
    description: "Template para definir estratégia completa de testes para funcionalidades críticas",
    type: "Testing",
    category: "Quality Assurance",
    complexity: "Complex",
    contextRules: [
      "Identificar funcionalidades críticas para o negócio",
      "Mapear cenários de uso de alto risco",
      "Definir critérios de qualidade aceitáveis",
      "Estabelecer ambiente de teste adequado"
    ],
    criteriaRules: [
      "Todos os cenários críticos devem estar cobertos por testes",
      "Testes automatizados devem cobrir pelo menos 90% do código",
      "Performance deve estar dentro dos SLAs definidos",
      "Segurança deve ser validada por testes especializados"
    ],
    riskRules: [
      "Funcionalidade crítica pode quebrar em produção",
      "Testes inadequados podem mascarar bugs graves",
      "Performance pode degradar com aumento de carga",
      "Vulnerabilidades de segurança podem ser introduzidas"
    ],
    testRules: [
      "Executar testes de regressão completos",
      "Validar performance com carga real",
      "Executar testes de segurança automatizados",
      "Validar integração com sistemas externos"
    ],
    businessRules: [
      "Qualidade deve atender aos padrões da empresa",
      "Riscos devem ser mitigados adequadamente",
      "Custos de teste devem ser justificáveis",
      "Prazo de entrega deve ser realista"
    ],
    userExperienceRules: [
      "Interface deve ser testada em múltiplos dispositivos",
      "Acessibilidade deve ser validada por usuários reais",
      "Usabilidade deve ser testada em cenários reais",
      "Performance percebida deve ser adequada"
    ],
    technicalRules: [
      "Arquitetura deve suportar testes automatizados",
      "Código deve ser testável e modular",
      "Integrações devem ter mocks adequados",
      "Ambiente de teste deve ser reproduzível"
    ],
    qualityRules: [
      "Cobertura de testes deve ser superior a 90%",
      "Testes devem ser executados em pipeline CI/CD",
      "Qualidade do código deve atender aos padrões",
      "Documentação de testes deve estar atualizada"
    ],
    complianceRules: [
      "Testes devem validar conformidade regulatória",
      "Auditoria de qualidade deve ser possível",
      "Rastreabilidade deve ser mantida",
      "Padrões de segurança devem ser seguidos"
    ],
    keywords: ["teste", "qualidade", "funcionalidade crítica", "risco", "performance", "segurança", "automação"],
    questions: [
      {
        id: "critical-scenarios",
        question: "Quais são os cenários críticos que devem ser testados?",
        type: "textarea",
        required: true,
        placeholder: "Liste os cenários de uso críticos para o negócio...",
        help: "Ex: Login de usuário, processamento de pagamento, geração de relatórios",
        category: "quality"
      },
      {
        id: "quality-standards",
        question: "Quais são os padrões de qualidade que devem ser atendidos?",
        type: "multiselect",
        required: true,
        options: ["Cobertura de testes >90%", "Performance <2s", "Zero vulnerabilidades críticas", "Acessibilidade WCAG AA"],
        category: "quality"
      }
    ],
    examples: [
      "Estratégia de testes para sistema de pagamento com alta disponibilidade",
      "Plano de testes para funcionalidade de relatórios críticos para compliance"
    ]
  },

  // SECURITY TEMPLATE
  {
    id: "security-audit-1",
    name: "Auditoria de Segurança - Sistema Crítico",
    description: "Template para auditoria completa de segurança de sistemas críticos",
    type: "Security",
    category: "Security",
    complexity: "Complex",
    contextRules: [
      "Identificar ativos críticos do sistema",
      "Mapear possíveis vetores de ataque",
      "Definir requisitos de compliance de segurança",
      "Estabelecer escopo da auditoria"
    ],
    criteriaRules: [
      "Todas as vulnerabilidades críticas devem ser identificadas",
      "Sistema deve estar em conformidade com padrões de segurança",
      "Testes de penetração devem ser executados",
      "Relatório de auditoria deve ser completo"
    ],
    riskRules: [
      "Vulnerabilidades podem ser exploradas por atacantes",
      "Sistema pode não estar em compliance",
      "Auditoria pode revelar problemas graves",
      "Correções podem ser complexas e custosas"
    ],
    testRules: [
      "Executar testes de penetração automatizados",
      "Validar conformidade com OWASP Top 10",
      "Testar cenários de ataque conhecidos",
      "Validar controles de segurança implementados"
    ],
    businessRules: [
      "Segurança deve atender aos padrões da empresa",
      "Compliance deve ser validado adequadamente",
      "Riscos devem ser quantificados e mitigados",
      "Custos de segurança devem ser justificáveis"
    ],
    userExperienceRules: [
      "Segurança não deve degradar experiência do usuário",
      "Autenticação deve ser robusta mas não intrusiva",
      "Feedback de segurança deve ser claro",
      "Acessibilidade deve ser mantida"
    ],
    technicalRules: [
      "Arquitetura deve seguir princípios de segurança",
      "Código deve ser livre de vulnerabilidades conhecidas",
      "Integrações devem ser seguras",
      "Monitoramento de segurança deve ser adequado"
    ],
    qualityRules: [
      "Qualidade de segurança deve ser validada",
      "Testes de segurança devem ser abrangentes",
      "Documentação de segurança deve estar atualizada",
      "Processos de segurança devem ser definidos"
    ],
    complianceRules: [
      "Sistema deve estar em compliance com regulamentações",
      "Auditoria de segurança deve ser possível",
      "Rastreabilidade de segurança deve ser mantida",
      "Padrões de segurança devem ser seguidos"
    ],
    keywords: ["segurança", "auditoria", "vulnerabilidade", "compliance", "OWASP", "penetração", "controles"],
    questions: [
      {
        id: "critical-assets",
        question: "Quais são os ativos críticos que devem ser protegidos?",
        type: "textarea",
        required: true,
        placeholder: "Liste os dados e sistemas críticos...",
        help: "Ex: Dados pessoais, informações financeiras, sistemas de pagamento",
        category: "compliance"
      },
      {
        id: "security-standards",
        question: "Quais padrões de segurança devem ser atendidos?",
        type: "multiselect",
        required: true,
        options: ["OWASP Top 10", "ISO 27001", "SOC 2", "PCI DSS", "LGPD", "GDPR"],
        category: "compliance"
      }
    ],
    examples: [
      "Auditoria de segurança para sistema de pagamento online",
      "Validação de compliance para aplicação de saúde"
    ]
  }
];
