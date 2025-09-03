import { ExportFormat, PlatformExport } from "../types";

export const exportFormats: ExportFormat[] = [
  {
    id: "markdown",
    name: "Markdown",
    extension: ".md",
    format: "markdown",
    description: "Formato padrão para documentação e wikis",
  },
  {
    id: "pdf",
    name: "PDF",
    extension: ".pdf",
    format: "pdf",
    description: "Documento portável para impressão e compartilhamento",
  },
  {
    id: "txt",
    name: "Texto Simples",
    extension: ".txt",
    format: "text",
    description: "Formato simples para qualquer editor de texto",
  },
  {
    id: "html",
    name: "HTML",
    extension: ".html",
    format: "html",
    description: "Formato web para navegadores",
  },
];

export const platformExports: PlatformExport[] = [
  {
    id: "azure-devops",
    name: "Azure DevOps",
    icon: "🔵",
    format: "azure",
    description: "Formato otimizado para work items do Azure DevOps",
  },
  {
    id: "clickup",
    name: "ClickUp",
    icon: "🟣",
    format: "clickup",
    description: "Formato otimizado para tasks do ClickUp",
  },
  {
    id: "jira",
    name: "Jira",
    icon: "🔵",
    format: "jira",
    description: "Formato otimizado para stories e bugs do Jira",
  },
  {
    id: "notion",
    name: "Notion",
    icon: "⚫",
    format: "notion",
    description: "Formato otimizado para páginas do Notion",
  },
  {
    id: "trello",
    name: "Trello",
    icon: "🔵",
    format: "trello",
    description: "Formato otimizado para cards do Trello",
  },
  {
    id: "github",
    name: "GitHub Issues",
    icon: "⚫",
    format: "github",
    description: "Formato otimizado para issues do GitHub",
  },
  {
    id: "gitlab",
    name: "GitLab Issues",
    icon: "🟠",
    format: "gitlab",
    description: "Formato otimizado para issues do GitLab",
  },
  {
    id: "linear",
    name: "Linear",
    icon: "🟣",
    format: "linear",
    description: "Formato otimizado para issues do Linear",
  },
  {
    id: "asana",
    name: "Asana",
    icon: "🟠",
    format: "asana",
    description: "Formato otimizado para tasks do Asana",
  },
  {
    id: "monday",
    name: "Monday.com",
    icon: "🔴",
    format: "monday",
    description: "Formato otimizado para items do Monday.com",
  },
];

export const formatSpecification = (
  specification: any,
  format: string,
  platform?: string
): string => {
  const { context, acceptanceCriteria, risks, tests, form } = specification;

  switch (format) {
    case "markdown":
      return formatMarkdown(specification);
    case "azure":
      return formatAzure(specification);
    case "clickup":
      return formatClickUp(specification);
    case "jira":
      return formatJira(specification);
    case "notion":
      return formatNotion(specification);
    case "trello":
      return formatTrello(specification);
    case "github":
      return formatGitHub(specification);
    case "gitlab":
      return formatGitLab(specification);
    case "linear":
      return formatLinear(specification);
    case "asana":
      return formatAsana(specification);
    case "monday":
      return formatMonday(specification);
    case "text":
      return formatText(specification);
    case "html":
      return formatHTML(specification);
    default:
      return formatMarkdown(specification);
  }
};

const formatMarkdown = (spec: any): string => {
  const { context, acceptanceCriteria, risks, tests, form } = spec;

  return `# ${form.title}

## 📋 Informações Gerais
- **Tipo**: ${form.type}
- **Prioridade**: ${form.priority}
- **Plataforma**: ${form.platform}
- **Área**: ${form.area}

## 📌 Contexto
${context}

## ✅ Critérios de Aceite
${acceptanceCriteria.map((criteria: string) => `- ${criteria}`).join("\n")}

## ⚠️ Riscos / Pontos de Atenção
${risks.map((risk: string) => `- ${risk}`).join("\n")}

## 🧪 Testes de Validação
${tests.map((test: string) => `- ${test}`).join("\n")}

---
*Gerado automaticamente pelo SPECMP*
`;
};

const formatAzure = (spec: any): string => {
  const { context, acceptanceCriteria, risks, tests, form } = spec;

  return `## 📋 Informações Gerais
- **Tipo**: ${form.type}
- **Prioridade**: ${form.priority}
- **Plataforma**: ${form.platform}
- **Área**: ${form.area}

## 📌 Contexto
${context}

## ✅ Critérios de Aceite
${acceptanceCriteria.map((criteria: string) => `- ${criteria}`).join("\n")}

## ⚠️ Riscos / Pontos de Atenção
${risks.map((risk: string) => `- ${risk}`).join("\n")}

## 🧪 Testes de Validação
${tests.map((test: string) => `- ${test}`).join("\n")}

---
*Gerado automaticamente pelo SPECMP para Azure DevOps*
`;
};

const formatClickUp = (spec: any): string => {
  const { context, acceptanceCriteria, risks, tests, form } = spec;

  return `**📋 Informações Gerais**
• Tipo: ${form.type}
• Prioridade: ${form.priority}
• Plataforma: ${form.platform}
• Área: ${form.area}

**📌 Contexto**
${context}

**✅ Critérios de Aceite**
${acceptanceCriteria.map((criteria: string) => `• ${criteria}`).join("\n")}

**⚠️ Riscos / Pontos de Atenção**
${risks.map((risk: string) => `• ${risk}`).join("\n")}

**🧪 Testes de Validação**
${tests.map((test: string) => `• ${test}`).join("\n")}

---
*Gerado automaticamente pelo SPECMP para ClickUp*
`;
};

const formatJira = (spec: any): string => {
  const { context, acceptanceCriteria, risks, tests, form } = spec;

  return `h2. 📋 Informações Gerais
* Tipo: ${form.type}
* Prioridade: ${form.priority}
* Plataforma: ${form.platform}
* Área: ${form.area}

h2. 📌 Contexto
${context}

h2. ✅ Critérios de Aceite
${acceptanceCriteria.map((criteria: string) => `* ${criteria}`).join("\n")}

h2. ⚠️ Riscos / Pontos de Atenção
${risks.map((risk: string) => `* ${risk}`).join("\n")}

h2. 🧪 Testes de Validação
${tests.map((test: string) => `* ${test}`).join("\n")}

---
*Gerado automaticamente pelo SPECMP para Jira*
`;
};

const formatNotion = (spec: any): string => {
  const { context, acceptanceCriteria, risks, tests, form } = spec;

  return `## 📋 Informações Gerais
- **Tipo**: ${form.type}
- **Prioridade**: ${form.priority}
- **Plataforma**: ${form.platform}
- **Área**: ${form.area}

## 📌 Contexto
${context}

## ✅ Critérios de Aceite
${acceptanceCriteria.map((criteria: string) => `- ${criteria}`).join("\n")}

## ⚠️ Riscos / Pontos de Atenção
${risks.map((risk: string) => `- ${risk}`).join("\n")}

## 🧪 Testes de Validação
${tests.map((test: string) => `- ${test}`).join("\n")}

---
*Gerado automaticamente pelo SPECMP para Notion*
`;
};

const formatTrello = (spec: any): string => {
  const { context, acceptanceCriteria, risks, tests, form } = spec;

  return `📋 **${form.type}** | ${form.priority} | ${form.platform}

📌 **Contexto**
${context}

✅ **Critérios de Aceite**
${acceptanceCriteria.map((criteria: string) => `• ${criteria}`).join("\n")}

⚠️ **Riscos**
${risks.map((risk: string) => `• ${risk}`).join("\n")}

🧪 **Testes**
${tests.map((test: string) => `• ${test}`).join("\n")}

---
*Gerado pelo SPECMP*
`;
};

const formatGitHub = (spec: any): string => {
  const { context, acceptanceCriteria, risks, tests, form } = spec;

  return `## 📋 Informações Gerais
- **Tipo**: ${form.type}
- **Prioridade**: ${form.priority}
- **Plataforma**: ${form.platform}
- **Área**: ${form.area}

## 📌 Contexto
${context}

## ✅ Critérios de Aceite
${acceptanceCriteria.map((criteria: string) => `- [ ] ${criteria}`).join("\n")}

## ⚠️ Riscos / Pontos de Atenção
${risks.map((risk: string) => `- ${risk}`).join("\n")}

## 🧪 Testes de Validação
${tests.map((test: string) => `- [ ] ${test}`).join("\n")}

---
*Gerado automaticamente pelo SPECMP para GitHub Issues*
`;
};

const formatGitLab = (spec: any): string => {
  const { context, acceptanceCriteria, risks, tests, form } = spec;

  return `## 📋 Informações Gerais
- **Tipo**: ${form.type}
- **Prioridade**: ${form.priority}
- **Plataforma**: ${form.platform}
- **Área**: ${form.area}

## 📌 Contexto
${context}

## ✅ Critérios de Aceite
${acceptanceCriteria.map((criteria: string) => `- [ ] ${criteria}`).join("\n")}

## ⚠️ Riscos / Pontos de Atenção
${risks.map((risk: string) => `- ${risk}`).join("\n")}

## 🧪 Testes de Validação
${tests.map((test: string) => `- [ ] ${test}`).join("\n")}

---
*Gerado automaticamente pelo SPECMP para GitLab Issues*
`;
};

const formatLinear = (spec: any): string => {
  const { context, acceptanceCriteria, risks, tests, form } = spec;

  return `## 📋 Informações Gerais
- **Tipo**: ${form.type}
- **Prioridade**: ${form.priority}
- **Plataforma**: ${form.platform}
- **Área**: ${form.area}

## 📌 Contexto
${context}

## ✅ Critérios de Aceite
${acceptanceCriteria.map((criteria: string) => `- ${criteria}`).join("\n")}

## ⚠️ Riscos / Pontos de Atenção
${risks.map((risk: string) => `- ${risk}`).join("\n")}

## 🧪 Testes de Validação
${tests.map((test: string) => `- ${test}`).join("\n")}

---
*Gerado automaticamente pelo SPECMP para Linear*
`;
};

const formatAsana = (spec: any): string => {
  const { context, acceptanceCriteria, risks, tests, form } = spec;

  return `📋 **${form.type}** | ${form.priority} | ${form.platform}

📌 **Contexto**
${context}

✅ **Critérios de Aceite**
${acceptanceCriteria.map((criteria: string) => `• ${criteria}`).join("\n")}

⚠️ **Riscos**
${risks.map((risk: string) => `• ${risk}`).join("\n")}

🧪 **Testes**
${tests.map((test: string) => `• ${test}`).join("\n")}

---
*Gerado pelo SPECMP*
`;
};

const formatMonday = (spec: any): string => {
  const { context, acceptanceCriteria, risks, tests, form } = spec;

  return `📋 **${form.type}** | ${form.priority} | ${form.platform}

📌 **Contexto**
${context}

✅ **Critérios de Aceite**
${acceptanceCriteria.map((criteria: string) => `• ${criteria}`).join("\n")}

⚠️ **Riscos**
${risks.map((risk: string) => `• ${risk}`).join("\n")}

🧪 **Testes**
${tests.map((test: string) => `• ${test}`).join("\n")}

---
*Gerado pelo SPECMP*
`;
};

const formatText = (spec: any): string => {
  const { context, acceptanceCriteria, risks, tests, form } = spec;

  return `${form.title}

INFORMACOES GERAIS
Tipo: ${form.type}
Prioridade: ${form.priority}
Plataforma: ${form.platform}
Area: ${form.area}

CONTEXTO
${context}

CRITERIOS DE ACEITE
${acceptanceCriteria.map((criteria: string) => `- ${criteria}`).join("\n")}

RISCOS / PONTOS DE ATENCAO
${risks.map((risk: string) => `- ${risk}`).join("\n")}

TESTES DE VALIDACAO
${tests.map((test: string) => `- ${test}`).join("\n")}

---
Gerado automaticamente pelo SPECMP
`;
};

const formatHTML = (spec: any): string => {
  const { context, acceptanceCriteria, risks, tests, form } = spec;

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${form.title}</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 40px; line-height: 1.6; }
        .header { background: #f5f5f5; padding: 20px; border-radius: 8px; margin-bottom: 20px; }
        .section { margin-bottom: 30px; }
        .section h2 { color: #333; border-bottom: 2px solid #007acc; padding-bottom: 5px; }
        .info-item { margin: 5px 0; }
        .list { margin: 10px 0; }
        .list li { margin: 5px 0; }
        .footer { margin-top: 40px; padding: 20px; background: #f5f5f5; border-radius: 8px; text-align: center; color: #666; }
    </style>
</head>
<body>
    <div class="header">
        <h1>${form.title}</h1>
        <div class="info-item"><strong>Tipo:</strong> ${form.type}</div>
        <div class="info-item"><strong>Prioridade:</strong> ${
          form.priority
        }</div>
        <div class="info-item"><strong>Plataforma:</strong> ${
          form.platform
        }</div>
        <div class="info-item"><strong>Área:</strong> ${form.area}</div>
    </div>

    <div class="section">
        <h2>📌 Contexto</h2>
        <p>${context}</p>
    </div>

    <div class="section">
        <h2>✅ Critérios de Aceite</h2>
        <ul class="list">
            ${acceptanceCriteria
              .map((criteria: string) => `<li>${criteria}</li>`)
              .join("")}
        </ul>
    </div>

    <div class="section">
        <h2>⚠️ Riscos / Pontos de Atenção</h2>
        <ul class="list">
            ${risks.map((risk: string) => `<li>${risk}</li>`).join("")}
        </ul>
    </div>

    <div class="section">
        <h2>🧪 Testes de Validação</h2>
        <ul class="list">
            ${tests.map((test: string) => `<li>${test}</li>`).join("")}
        </ul>
    </div>

    <div class="footer">
        Gerado automaticamente pelo SPECMP
    </div>
</body>
</html>`;
};
