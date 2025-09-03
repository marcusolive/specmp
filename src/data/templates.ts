import { Template } from "../types";

// Função helper para adicionar campos obrigatórios aos templates
const addRequiredFields = (template: Partial<Template>): Template => {
  return {
    ...template,
    category: template.category || "Development",
    complexity: template.complexity || "Medium",
    businessRules: template.businessRules || [
      "Funcionalidade deve agregar valor ao negócio",
      "Implementação deve ser eficiente e sustentável",
      "ROI deve ser positivo"
    ],
    userExperienceRules: template.userExperienceRules || [
      "Interface deve ser intuitiva e responsiva",
      "Experiência do usuário deve ser priorizada",
      "Acessibilidade deve ser mantida"
    ],
    technicalRules: template.technicalRules || [
      "Código deve seguir padrões de qualidade",
      "Arquitetura deve ser escalável",
      "Performance deve estar dentro dos SLAs"
    ],
    qualityRules: template.qualityRules || [
      "Qualidade deve atender aos padrões estabelecidos",
      "Testes devem cobrir cenários críticos",
      "Cobertura de testes deve ser adequada"
    ],
    complianceRules: template.complianceRules || [
      "Deve seguir regulamentações aplicáveis",
      "Segurança deve ser priorizada",
      "Auditoria deve ser possível"
    ],
    keywords: template.keywords || [],
    questions: template.questions || [],
    examples: template.examples || []
  } as Template;
};

export const templates: Template[] = [
  // BUG TEMPLATES
  addRequiredFields({
    id: "bug-ui-1",
    name: "Bug de UI - Elemento Visual",
    description: "Problemas relacionados a elementos visuais, layout e interface",
    type: "Bug",
    category: "Quality Assurance",
    complexity: "Simple",
    contextRules: [
      "Identificar o elemento visual afetado",
      "Descrever o comportamento esperado vs atual",
      "Mencionar navegador/dispositivo afetado",
      "Incluir screenshots se disponível"
    ],
    criteriaRules: [
      "Elemento deve ser exibido corretamente",
      "Layout deve estar alinhado conforme design",
      "Responsividade deve funcionar em todos os breakpoints",
      "Cores e tipografia devem seguir o design system"
    ],
    riskRules: [
      "Mudanças podem afetar outros elementos da interface",
      "Possível quebra de responsividade em outros dispositivos",
      "Risco de inconsistência visual com o design system"
    ],
    testRules: [
      "Testar em diferentes navegadores",
      "Verificar responsividade em múltiplos dispositivos",
      "Validar contra o design system",
      "Testar com diferentes tamanhos de tela"
    ],
    keywords: ["bug", "ui", "visual", "layout", "interface", "elemento", "display"],
    examples: [
      "Botão de login não aparece na tela de login",
      "Menu dropdown não abre corretamente",
      "Imagem não carrega na galeria"
    ]
  }),

  addRequiredFields({
    id: "bug-ui-2",
    name: "Bug de UI - Interação",
    description: "Problemas com cliques, hovers, drags e outras interações",
    type: "Bug",
    category: "Quality Assurance",
    complexity: "Simple",
    contextRules: [
      "Descrever a interação que não está funcionando",
      "Mencionar o estado da aplicação durante o problema",
      "Incluir passos para reproduzir",
      "Descrever o comportamento esperado"
    ],
    criteriaRules: [
      "Interação deve responder imediatamente",
      "Feedback visual deve ser claro",
      "Estado deve ser atualizado corretamente",
      "Não deve haver conflitos com outras interações"
    ],
    riskRules: [
      "Mudanças podem afetar outras funcionalidades",
      "Risco de introduzir novos bugs de interação",
      "Possível impacto na performance"
    ],
    testRules: [
      "Testar em diferentes dispositivos",
      "Verificar com diferentes navegadores",
      "Testar cenários de stress (cliques rápidos)",
      "Validar acessibilidade"
    ],
    keywords: ["bug", "ui", "interação", "clique", "hover", "drag", "estado"],
    examples: [
      "Botão não responde ao clique",
      "Hover não ativa o estado correto",
      "Drag and drop não funciona"
    ]
  }),

  // FEATURE TEMPLATES
  addRequiredFields({
    id: "feature-auth-1",
    name: "Feature de Autenticação - Login Social",
    description: "Implementar login com redes sociais",
    type: "Feature",
    category: "Product Management",
    complexity: "Medium",
    contextRules: [
      "Definir quais redes sociais serão suportadas",
      "Descrever o fluxo de autenticação",
      "Mencionar integração com sistema existente",
      "Incluir requisitos de segurança"
    ],
    criteriaRules: [
      "Usuário deve conseguir fazer login com redes sociais",
      "Dados do usuário devem ser sincronizados",
      "Sessão deve ser mantida adequadamente",
      "Logout deve funcionar em todas as plataformas"
    ],
    riskRules: [
      "Risco de dependência de APIs externas",
      "Mudanças podem afetar autenticação existente",
      "Possível impacto na segurança"
    ],
    testRules: [
      "Testar fluxo completo de autenticação",
      "Verificar sincronização de dados",
      "Testar cenários de erro",
      "Validar segurança"
    ],
    keywords: ["feature", "autenticação", "login", "social", "redes", "segurança"],
    examples: [
      "Login com Google, Facebook e Apple",
      "Sincronização de perfil do usuário",
      "Integração com sistema de permissões"
    ]
  }),

  // TECH TASK TEMPLATES
  addRequiredFields({
    id: "tech-refactor-1",
    name: "Tech Task - Refatoração de Código",
    description: "Refatorar código para melhorar qualidade",
    type: "Refactoring",
    category: "Development",
    complexity: "Medium",
    contextRules: [
      "Identificar código que precisa ser refatorado",
      "Descrever problemas atuais",
      "Mencionar benefícios esperados",
      "Incluir escopo da refatoração"
    ],
    criteriaRules: [
      "Código deve estar mais limpo e legível",
      "Performance deve ser mantida ou melhorada",
      "Testes devem continuar passando",
      "Funcionalidade deve ser preservada"
    ],
    riskRules: [
      "Refatoração pode introduzir bugs",
      "Risco de afetar outras funcionalidades",
      "Possível impacto na performance"
    ],
    testRules: [
      "Executar todos os testes existentes",
      "Verificar funcionalidade",
      "Testar performance",
      "Validar qualidade do código"
    ],
    keywords: ["refatoração", "código", "qualidade", "limpeza", "performance"],
    examples: [
      "Refatorar classes muito grandes",
      "Simplificar lógica complexa",
      "Melhorar estrutura de arquivos"
    ]
  }),

  // DOCUMENTATION TEMPLATES
  addRequiredFields({
    id: "doc-wiki-1",
    name: "Documentação - Wiki",
    description: "Criar ou atualizar documentação da wiki",
    type: "Documentation",
    category: "Product Management",
    complexity: "Simple",
    contextRules: [
      "Identificar tópico que precisa de documentação",
      "Descrever público-alvo",
      "Mencionar formato desejado",
      "Incluir requisitos de manutenção"
    ],
    criteriaRules: [
      "Documentação deve estar clara e completa",
      "Formato deve ser adequado ao público",
      "Conteúdo deve estar atualizado",
      "Navegação deve ser intuitiva"
    ],
    riskRules: [
      "Documentação pode ficar desatualizada",
      "Risco de informações incorretas",
      "Possível impacto na produtividade da equipe"
    ],
    testRules: [
      "Revisar conteúdo com stakeholders",
      "Verificar links e referências",
      "Testar navegação",
      "Validar clareza"
    ],
    keywords: ["documentação", "wiki", "conteúdo", "público", "manutenção"],
    examples: [
      "Guia de onboarding para novos desenvolvedores",
      "Documentação técnica da API",
      "Manual de usuário da aplicação"
    ]
  }),

  // PERFORMANCE TEMPLATES
  addRequiredFields({
    id: "perf-optimization-1",
    name: "Performance - Otimização de Código",
    description: "Otimizar código para melhorar performance",
    type: "Performance",
    category: "Development",
    complexity: "Medium",
    contextRules: [
      "Identificar código com problemas de performance",
      "Mencionar métricas atuais",
      "Descrever melhorias esperadas",
      "Incluir requisitos de qualidade"
    ],
    criteriaRules: [
      "Performance deve ser melhorada",
      "Qualidade do código deve ser mantida",
      "Testes devem continuar passando",
      "Funcionalidade deve ser preservada"
    ],
    riskRules: [
      "Otimizações podem introduzir bugs",
      "Risco de afetar outras funcionalidades",
      "Possível impacto na legibilidade"
    ],
    testRules: [
      "Medir performance antes e depois",
      "Executar todos os testes",
      "Verificar funcionalidade",
      "Validar qualidade"
    ],
    keywords: ["performance", "otimização", "código", "velocidade", "métricas"],
    examples: [
      "Otimizar consultas de banco de dados",
      "Melhorar algoritmos de processamento",
      "Reduzir tempo de carregamento da página"
    ]
  }),

  // SECURITY TEMPLATES
  addRequiredFields({
    id: "tech-security-1",
    name: "Tech Task - Segurança",
    description: "Implementar melhorias de segurança",
    type: "Security",
    category: "Security",
    complexity: "Complex",
    contextRules: [
      "Identificar vulnerabilidades de segurança",
      "Descrever riscos atuais",
      "Mencionar padrões de segurança",
      "Incluir requisitos de compliance"
    ],
    criteriaRules: [
      "Vulnerabilidades devem ser corrigidas",
      "Padrões de segurança devem ser seguidos",
      "Compliance deve ser mantido",
      "Funcionalidade deve ser preservada"
    ],
    riskRules: [
      "Mudanças podem afetar funcionalidade",
      "Risco de introduzir novas vulnerabilidades",
      "Possível impacto na performance"
    ],
    testRules: [
      "Executar testes de segurança",
      "Verificar funcionalidade",
      "Validar compliance",
      "Testar cenários de ataque"
    ],
    keywords: ["segurança", "vulnerabilidade", "compliance", "padrões", "risco"],
    examples: [
      "Implementar autenticação de dois fatores",
      "Corrigir vulnerabilidades OWASP Top 10",
      "Implementar logging de auditoria"
    ]
  }),

  // TESTING TEMPLATES
  addRequiredFields({
    id: "test-unit-1",
    name: "Teste - Cobertura de Unit Tests",
    description: "Melhorar cobertura de unit tests",
    type: "Testing",
    category: "Quality Assurance",
    complexity: "Medium",
    contextRules: [
      "Identificar código sem cobertura",
      "Mencionar cobertura atual vs desejada",
      "Descrever cenários críticos",
      "Incluir requisitos de qualidade"
    ],
    criteriaRules: [
      "Cobertura deve estar dentro do esperado",
      "Testes devem ser de qualidade",
      "Cenários críticos devem estar cobertos",
      "Performance dos testes deve ser aceitável"
    ],
    riskRules: [
      "Testes podem ser frágeis",
      "Risco de não cobrir cenários importantes",
      "Possível impacto na performance"
    ],
    testRules: [
      "Executar testes existentes",
      "Verificar cobertura",
      "Testar cenários críticos",
      "Validar qualidade"
    ],
    keywords: ["teste", "unit", "cobertura", "qualidade", "cenários"],
    examples: [
      "Aumentar cobertura de 70% para 90%",
      "Adicionar testes para componentes críticos",
      "Melhorar qualidade dos testes existentes"
    ]
  }),

  // MONITORING TEMPLATES
  addRequiredFields({
    id: "monitoring-alerts-1",
    name: "Monitoramento - Sistema de Alertas",
    description: "Implementar sistema de alertas",
    type: "Feature",
    category: "DevOps",
    complexity: "Medium",
    contextRules: [
      "Definir métricas que gerarão alertas",
      "Descrever canais de notificação",
      "Mencionar regras de escalação",
      "Incluir requisitos de tempo"
    ],
    criteriaRules: [
      "Alertas devem ser disparados corretamente",
      "Notificações devem ser entregues",
      "Escalação deve funcionar adequadamente",
      "Falsos positivos devem ser mínimos"
    ],
    riskRules: [
      "Alertas podem gerar ruído",
      "Risco de não notificar problemas reais",
      "Possível impacto na produtividade"
    ],
    testRules: [
      "Testar disparo de alertas",
      "Verificar notificações",
      "Testar escalação",
      "Validar precisão"
    ],
    keywords: ["monitoramento", "alertas", "notificação", "escalação", "métricas"],
    examples: [
      "Alertas de CPU e memória alta",
      "Notificações de downtime",
      "Escalação automática para equipe on-call"
    ]
  })
];
