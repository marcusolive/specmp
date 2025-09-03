import { templates } from "../data/templates";
import { Specification, TaskForm, Template } from "../types";

export class SpecificationGenerator {
  private static instance: SpecificationGenerator;

  private constructor() {}

  public static getInstance(): SpecificationGenerator {
    if (!SpecificationGenerator.instance) {
      SpecificationGenerator.instance = new SpecificationGenerator();
    }
    return SpecificationGenerator.instance;
  }

  public generateSpecification(form: TaskForm): Specification {
    // Selecionar template mais apropriado
    const template = this.selectBestTemplate(form);

    // Gerar contexto baseado no template e descrição
    const context = this.generateContext(form, template);

    // Gerar critérios de aceite
    const acceptanceCriteria = this.generateAcceptanceCriteria(form, template);

    // Gerar riscos e pontos de atenção
    const risks = this.generateRisks(form, template);

    // Gerar testes de validação
    const tests = this.generateTests(form, template);

    // Gerar campos expandidos
    const businessContext = this.generateBusinessContext(form, template);
    const userExperience = this.generateUserExperience(form, template);
    const technicalSpecs = this.generateTechnicalSpecs(form, template);
    const qualityAssurance = this.generateQualityAssurance(form, template);
    const complianceInfo = this.generateComplianceInfo(form, template);
    const dependencies = this.generateDependencies(form, template);
    const stakeholders = this.generateStakeholders(form, template);
    const estimatedEffort = this.generateEstimatedEffort(form, template);
    const riskAssessment = this.generateRiskAssessment(form, template);
    const testingStrategy = this.generateTestingStrategy(form, template);
    const documentationPlan = this.generateDocumentationPlan(form, template);
    const successMetrics = this.generateSuccessMetrics(form, template);
    const rolloutPlan = this.generateRolloutPlan(form, template);

    return {
      id: this.generateId(),
      createdAt: new Date(),
      form,
      context,
      acceptanceCriteria,
      risks,
      tests,
      template: template.name,
      // Novos campos expandidos
      businessContext,
      userExperience,
      technicalSpecs,
      qualityAssurance,
      complianceInfo,
      dependencies: dependencies.split('\n').filter(dep => dep.trim()),
      stakeholders: stakeholders.split('\n').filter(stakeholder => stakeholder.trim()),
      estimatedEffort,
      riskAssessment,
      testingStrategy,
      documentationPlan,
      successMetrics,
      rolloutPlan
    };
  }

  private selectBestTemplate(form: TaskForm): Template {
    // Filtrar templates por tipo
    let candidateTemplates = templates.filter((t) => t.type === form.type);

    if (candidateTemplates.length === 0) {
      // Fallback para tipo genérico
      candidateTemplates = templates.filter((t) => t.type === "Task");
    }

    // Analisar palavras-chave na descrição para encontrar o melhor template
    const description = form.description.toLowerCase();
    let bestTemplate = candidateTemplates[0];
    let bestScore = 0;

    for (const template of candidateTemplates) {
      const score = this.calculateTemplateScore(template, description, form);
      if (score > bestScore) {
        bestScore = score;
        bestTemplate = template;
      }
    }

    return bestTemplate;
  }

  private calculateTemplateScore(
    template: Template,
    description: string,
    form: TaskForm
  ): number {
    let score = 0;

    // Score base por tipo
    if (template.type === form.type) {
      score += 10;
    }

    // Score por palavras-chave na descrição
    const keywords = this.extractKeywords(description);
    const templateKeywords = this.extractTemplateKeywords(template);

    for (const keyword of keywords) {
      if (templateKeywords.includes(keyword)) {
        score += 5;
      }
    }

    // Score por plataforma
    if (template.name.toLowerCase().includes(form.platform.toLowerCase())) {
      score += 3;
    }

    // Score por área
    if (template.name.toLowerCase().includes(form.area.toLowerCase())) {
      score += 2;
    }

    return score;
  }

  private extractKeywords(text: string): string[] {
    const commonWords = [
      "bug",
      "erro",
      "problema",
      "falha",
      "quebrado",
      "lento",
      "crash",
      "feature",
      "funcionalidade",
      "nova",
      "implementar",
      "adicionar",
      "refatorar",
      "refatoração",
      "código",
      "limpar",
      "melhorar",
      "performance",
      "velocidade",
      "otimizar",
      "rápido",
      "lento",
      "segurança",
      "vulnerabilidade",
      "hack",
      "ataque",
      "proteger",
      "teste",
      "testar",
      "cobertura",
      "unitário",
      "integração",
      "api",
      "endpoint",
      "rest",
      "graphql",
      "webhook",
      "mobile",
      "ios",
      "android",
      "app",
      "aplicativo",
      "web",
      "frontend",
      "backend",
      "servidor",
      "cliente",
      "banco",
      "dados",
      "database",
      "sql",
      "nosql",
      "deploy",
      "infraestrutura",
      "servidor",
      "cloud",
      "aws",
      "azure",
    ];

    const words = text.split(/\s+/);
    return words.filter(
      (word) =>
        word.length > 3 &&
        commonWords.some(
          (keyword) => word.includes(keyword) || keyword.includes(word)
        )
    );
  }

  private extractTemplateKeywords(template: Template): string[] {
    const text = `${template.name} ${template.description}`.toLowerCase();
    return this.extractKeywords(text);
  }

  private generateContext(form: TaskForm, template: Template): string {
    let context = "";

    // Adicionar contexto base do template
    if (template.contextRules.length > 0) {
      context += `Baseado no tipo de tarefa "${form.type}", considere:\n\n`;
      template.contextRules.forEach((rule) => {
        context += `• ${rule}\n`;
      });
      context += "\n";
    }

    // Adicionar contexto específico baseado na descrição
    const description = form.description.toLowerCase();

    if (
      description.includes("bug") ||
      description.includes("erro") ||
      description.includes("problema")
    ) {
      context += `Esta tarefa envolve a correção de um problema identificado. `;
      context += `É importante entender completamente o comportamento atual vs esperado antes de implementar a correção.\n\n`;
    }

    if (
      description.includes("feature") ||
      description.includes("nova") ||
      description.includes("implementar")
    ) {
      context += `Esta tarefa envolve o desenvolvimento de uma nova funcionalidade. `;
      context += `Certifique-se de que todos os requisitos estão claros e que a implementação segue os padrões do projeto.\n\n`;
    }

    if (
      description.includes("refatorar") ||
      description.includes("refatoração")
    ) {
      context += `Esta tarefa envolve a refatoração de código existente. `;
      context += `É essencial manter a funcionalidade existente enquanto melhora a qualidade e legibilidade do código.\n\n`;
    }

    if (
      description.includes("performance") ||
      description.includes("otimizar")
    ) {
      context += `Esta tarefa foca na melhoria de performance. `;
      context += `É importante medir o estado atual e validar que as melhorias não introduzem regressões.\n\n`;
    }

    if (
      description.includes("segurança") ||
      description.includes("vulnerabilidade")
    ) {
      context += `Esta tarefa envolve melhorias de segurança. `;
      context += `É crítico seguir as melhores práticas de segurança e testar adequadamente todas as mudanças.\n\n`;
    }

    // Adicionar contexto específico da plataforma
    if (form.platform === "Web") {
      context += `Desenvolvimento para plataforma web. Considere responsividade, compatibilidade entre navegadores e acessibilidade.\n\n`;
    } else if (form.platform === "Mobile") {
      context += `Desenvolvimento para plataforma mobile. Considere diferentes tamanhos de tela, orientações e gestos nativos.\n\n`;
    } else if (form.platform === "Backend") {
      context += `Desenvolvimento para backend. Considere performance, escalabilidade, segurança e monitoramento.\n\n`;
    }

    // Adicionar contexto da área
    if (form.area) {
      context += `Esta tarefa afeta a área: ${form.area}. `;
      context += `Considere o impacto em outras funcionalidades relacionadas e coordene com a equipe responsável pela área.\n\n`;
    }

    return context.trim();
  }

  private generateAcceptanceCriteria(
    form: TaskForm,
    template: Template
  ): string[] {
    const criteria: string[] = [];

    // Adicionar critérios base do template
    if (template.criteriaRules.length > 0) {
      criteria.push(...template.criteriaRules);
    }

    // Adicionar critérios específicos baseados na descrição
    const description = form.description.toLowerCase();

    if (description.includes("bug") || description.includes("erro")) {
      criteria.push("O problema reportado deve estar completamente resolvido");
      criteria.push("A funcionalidade deve funcionar conforme especificado");
      criteria.push("Não deve haver regressões em outras funcionalidades");
    }

    if (description.includes("feature") || description.includes("nova")) {
      criteria.push(
        "A nova funcionalidade deve estar completamente implementada"
      );
      criteria.push("A interface deve seguir o design system do projeto");
      criteria.push(
        "A funcionalidade deve ser responsiva em todos os dispositivos"
      );
    }

    if (description.includes("refatorar")) {
      criteria.push("O código deve estar mais limpo e legível");
      criteria.push("A funcionalidade deve ser preservada");
      criteria.push("Os testes devem continuar passando");
    }

    if (description.includes("performance")) {
      criteria.push(
        "A performance deve ser melhorada conforme métricas definidas"
      );
      criteria.push("Não deve haver degradação em outras funcionalidades");
      criteria.push("As métricas devem estar dentro dos SLAs definidos");
    }

    if (description.includes("segurança")) {
      criteria.push("As vulnerabilidades identificadas devem estar corrigidas");
      criteria.push("O código deve seguir as melhores práticas de segurança");
      criteria.push("Os testes de segurança devem passar");
    }

    // Adicionar critérios específicos da plataforma
    if (form.platform === "Web") {
      criteria.push(
        "A funcionalidade deve funcionar em todos os navegadores suportados"
      );
      criteria.push("A interface deve ser responsiva em todos os breakpoints");
    } else if (form.platform === "Mobile") {
      criteria.push("A funcionalidade deve funcionar em iOS e Android");
      criteria.push(
        "A interface deve seguir as guidelines nativas de cada plataforma"
      );
    }

    // Adicionar critérios de qualidade padrão
    criteria.push("O código deve seguir os padrões de qualidade do projeto");
    criteria.push("A documentação deve estar atualizada");
    criteria.push("Os testes devem cobrir os cenários críticos");

    return criteria;
  }

  private generateRisks(form: TaskForm, template: Template): string[] {
    const risks: string[] = [];

    // Adicionar riscos base do template
    if (template.riskRules.length > 0) {
      risks.push(...template.riskRules);
    }

    // Adicionar riscos específicos baseados na descrição
    const description = form.description.toLowerCase();

    if (description.includes("bug") || description.includes("erro")) {
      risks.push("A correção pode introduzir novos bugs");
      risks.push("Mudanças podem afetar outras funcionalidades relacionadas");
    }

    if (description.includes("feature") || description.includes("nova")) {
      risks.push(
        "Nova funcionalidade pode conflitar com funcionalidades existentes"
      );
      risks.push(
        "Implementação pode ser mais complexa que o estimado inicialmente"
      );
    }

    if (description.includes("refatorar")) {
      risks.push(
        "Refatoração pode introduzir bugs se não for feita cuidadosamente"
      );
      risks.push("Mudanças podem afetar outras partes do sistema");
    }

    if (description.includes("performance")) {
      risks.push("Otimizações podem tornar o código menos legível");
      risks.push("Mudanças podem afetar outras funcionalidades");
    }

    if (description.includes("segurança")) {
      risks.push("Mudanças podem afetar a funcionalidade existente");
      risks.push("Novas vulnerabilidades podem ser introduzidas");
    }

    // Adicionar riscos específicos da plataforma
    if (form.platform === "Web") {
      risks.push(
        "Mudanças podem quebrar a responsividade em alguns dispositivos"
      );
      risks.push("Compatibilidade entre navegadores pode ser afetada");
    } else if (form.platform === "Mobile") {
      risks.push("Mudanças podem afetar apenas uma das plataformas");
      risks.push("Guidelines nativas podem não ser seguidas adequadamente");
    }

    // Adicionar riscos de qualidade
    risks.push("Prazo pode ser subestimado");
    risks.push("Dependências externas podem não estar disponíveis");
    risks.push("Testes podem não cobrir todos os cenários críticos");

    return risks;
  }

  private generateTests(form: TaskForm, template: Template): string[] {
    const tests: string[] = [];

    // Adicionar testes base do template
    if (template.testRules.length > 0) {
      tests.push(...template.testRules);
    }

    // Adicionar testes específicos baseados na descrição
    const description = form.description.toLowerCase();

    if (description.includes("bug") || description.includes("erro")) {
      tests.push("Verificar que o problema reportado está resolvido");
      tests.push(
        "Testar cenários relacionados para garantir que não há regressões"
      );
      tests.push("Validar que a funcionalidade funciona conforme especificado");
    }

    if (description.includes("feature") || description.includes("nova")) {
      tests.push("Testar a nova funcionalidade em diferentes cenários");
      tests.push(
        "Verificar que não há conflitos com funcionalidades existentes"
      );
      tests.push("Validar a responsividade em diferentes dispositivos");
    }

    if (description.includes("refatorar")) {
      tests.push("Executar todos os testes existentes");
      tests.push("Verificar que a funcionalidade está preservada");
      tests.push("Validar que o código está mais limpo e legível");
    }

    if (description.includes("performance")) {
      tests.push("Medir performance antes e depois das mudanças");
      tests.push("Testar com diferentes volumes de dados");
      tests.push("Validar que não há degradação em outras funcionalidades");
    }

    if (description.includes("segurança")) {
      tests.push("Executar testes de segurança automatizados");
      tests.push("Validar que as vulnerabilidades estão corrigidas");
      tests.push("Testar cenários de ataque conhecidos");
    }

    // Adicionar testes específicos da plataforma
    if (form.platform === "Web") {
      tests.push(
        "Testar em diferentes navegadores (Chrome, Firefox, Safari, Edge)"
      );
      tests.push("Verificar responsividade em diferentes tamanhos de tela");
      tests.push("Validar acessibilidade com leitores de tela");
    } else if (form.platform === "Mobile") {
      tests.push("Testar em dispositivos iOS e Android");
      tests.push("Verificar funcionamento em diferentes orientações");
      tests.push("Testar com diferentes tamanhos de tela");
    }

    // Adicionar testes de qualidade padrão
    tests.push("Executar testes unitários");
    tests.push("Executar testes de integração");
    tests.push("Validar que o código segue os padrões do projeto");

    return tests;
  }

  private generateBusinessContext(form: TaskForm, template: Template): string {
    let context = "";
    
    if (form.businessValue) {
      context += `Valor de Negócio: ${form.businessValue}\n\n`;
    }
    
    if (form.userStory) {
      context += `User Story: ${form.userStory}\n\n`;
    }
    
    context += `Esta tarefa está alinhada com os objetivos estratégicos da empresa e deve entregar valor mensurável ao negócio.`;
    
    return context;
  }

  private generateUserExperience(form: TaskForm, template: Template): string {
    return `A experiência do usuário deve ser priorizada, garantindo que a interface seja intuitiva, responsiva e acessível. A funcionalidade deve reduzir fricção e melhorar a satisfação do usuário.`;
  }

  private generateTechnicalSpecs(form: TaskForm, template: Template): string {
    let specs = `Requisitos Técnicos:\n`;
    
    if (form.technicalRequirements && form.technicalRequirements.length > 0) {
      form.technicalRequirements.forEach(req => {
        specs += `• ${req}\n`;
      });
    }
    
    specs += `\nPlataforma: ${form.platform}\n`;
    specs += `Área do Sistema: ${form.area}`;
    
    return specs;
  }

  private generateQualityAssurance(form: TaskForm, template: Template): string {
    return `A qualidade deve ser garantida através de testes abrangentes, incluindo testes unitários, de integração e E2E. A cobertura de testes deve ser superior a 80% e todos os critérios de aceite devem ser validados.`;
  }

  private generateComplianceInfo(form: TaskForm, template: Template): string {
    let compliance = `Requisitos de Compliance:\n`;
    
    if (form.compliance && form.compliance.length > 0) {
      form.compliance.forEach(req => {
        compliance += `• ${req}\n`;
      });
    } else {
      compliance += `• Seguir regulamentações aplicáveis (LGPD, GDPR)\n`;
      compliance += `• Manter rastreabilidade e auditoria\n`;
      compliance += `• Proteger dados sensíveis adequadamente`;
    }
    
    return compliance;
  }

  private generateDependencies(form: TaskForm, template: Template): string {
    let deps = `Dependências Identificadas:\n`;
    
    if (form.dependencies && form.dependencies.length > 0) {
      form.dependencies.forEach(dep => {
        deps += `• ${dep}\n`;
      });
    } else {
      deps += `• Sistema existente\n`;
      deps += `• APIs externas (se aplicável)\n`;
      deps += `• Infraestrutura de deploy`;
    }
    
    return deps;
  }

  private generateStakeholders(form: TaskForm, template: Template): string {
    let stakeholders = `Stakeholders Envolvidos:\n`;
    
    if (form.stakeholders && form.stakeholders.length > 0) {
      form.stakeholders.forEach(stakeholder => {
        stakeholders += `• ${stakeholder}\n`;
      });
    } else {
      stakeholders += `• Product Owner\n`;
      stakeholders += `• Equipe de Desenvolvimento\n`;
      stakeholders += `• QA Engineer\n`;
      stakeholders += `• Usuários finais`;
    }
    
    return stakeholders;
  }

  private generateEstimatedEffort(form: TaskForm, template: Template): string {
    if (form.estimatedEffort) {
      return form.estimatedEffort;
    }
    
    // Estimativa baseada no tipo e complexidade
    switch (form.type) {
      case "Bug":
        return "1-3 dias";
      case "Feature":
        return "1-2 semanas";
      case "Epic":
        return "3-4 semanas";
      case "Security":
        return "2-3 semanas";
      default:
        return "1-2 semanas";
    }
  }

  private generateRiskAssessment(form: TaskForm, template: Template): string {
    let assessment = `Avaliação de Riscos:\n`;
    assessment += `• Nível de Risco: ${form.riskLevel || "Médio"}\n`;
    assessment += `• Riscos identificados: Múltiplos\n`;
    assessment += `• Mitigações necessárias para cada risco\n`;
    assessment += `• Monitoramento contínuo durante implementação`;
    
    return assessment;
  }

  private generateTestingStrategy(form: TaskForm, template: Template): string {
    let strategy = `Estratégia de Testes:\n`;
    
    if (form.testingStrategy && form.testingStrategy.length > 0) {
      form.testingStrategy.forEach(strat => {
        strategy += `• ${strat}\n`;
      });
    } else {
      strategy += `• Testes unitários para componentes críticos\n`;
      strategy += `• Testes de integração para APIs\n`;
      strategy += `• Testes E2E para fluxos principais\n`;
      strategy += `• Testes de performance e segurança`;
    }
    
    return strategy;
  }

  private generateDocumentationPlan(form: TaskForm, template: Template): string {
    let plan = `Plano de Documentação:\n`;
    
    if (form.documentationNeeds && form.documentationNeeds.length > 0) {
      form.documentationNeeds.forEach(need => {
        plan += `• ${need}\n`;
      });
    } else {
      plan += `• Documentação técnica da API\n`;
      plan += `• Guia do usuário\n`;
      plan += `• Documentação de deploy\n`;
      plan += `• Runbook de operação`;
    }
    
    return plan;
  }

  private generateSuccessMetrics(form: TaskForm, template: Template): string[] {
    let metrics = [];
    
    if (form.businessValue) {
      metrics.push("Valor de negócio entregue conforme especificado");
    }
    
    metrics.push("Funcionalidade implementada sem bugs críticos");
    metrics.push("Performance dentro dos SLAs definidos");
    metrics.push("Usuários conseguem completar tarefas sem dificuldade");
    metrics.push("Cobertura de testes superior a 80%");
    
    return metrics;
  }

  private generateRolloutPlan(form: TaskForm, template: Template): string {
    return `Plano de Rollout:\n• Deploy em ambiente de staging\n• Testes de aceitação com usuários\n• Deploy gradual em produção\n• Monitoramento pós-deploy\n• Rollback plan em caso de problemas`;
  }

  private generateId(): string {
    return `spec_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}

export default SpecificationGenerator.getInstance();
