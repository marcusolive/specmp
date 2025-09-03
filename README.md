# SPECMP - Gerador de Especificações Técnicas

## 🎯 Sobre o Projeto

O **SPECMP** é um sistema inteligente que transforma descrições vagas de tarefas, bugs ou features em **especificações técnicas claras e padronizadas**, com geração automática de templates para diferentes plataformas de gestão de projetos.

## ✨ Funcionalidades Principais

### 🚀 Geração Inteligente de Especificações

- **Sistema de Templates Dinâmicos**: Mais de 30 modelos diferentes adaptados a diferentes cenários
- **Análise Inteligente**: Detecta automaticamente o tipo de tarefa e aplica as regras apropriadas
- **Estrutura Padronizada**: Gera especificações com 4 blocos essenciais:
  - 📌 **Contexto**: Informações de fundo e requisitos
  - ✅ **Critérios de Aceite**: Lista clara do que deve ser entregue
  - ⚠️ **Riscos**: Pontos de atenção e possíveis problemas
  - 🧪 **Testes**: Cenários de validação e verificação

### 📤 Exportação Multiplataforma

- **Formatos de Arquivo**: Markdown, PDF, TXT, HTML
- **Plataformas de Gestão**:
  - Azure DevOps, ClickUp, Jira, Notion, Trello
  - GitHub Issues, GitLab Issues, Linear, Asana, Monday.com
- **Copiar para Área de Transferência**: Formato otimizado para cada plataforma

### 💾 Histórico e Gerenciamento

- **Armazenamento Local**: Salva especificações no localStorage
- **Edição e Reutilização**: Visualiza e edita especificações anteriores
- **Busca e Filtros**: Encontra rapidamente especificações salvas

### 🎨 Interface Moderna e Responsiva

- **Design System**: Interface limpa e intuitiva
- **Dark/Light Mode**: Tema adaptável às preferências do usuário
- **Animações**: Transições suaves e interativas
- **Responsivo**: Funciona perfeitamente em todos os dispositivos

## 🛠️ Tecnologias Utilizadas

- **Frontend**: React 18 + TypeScript
- **Styling**: TailwindCSS + Framer Motion
- **Icons**: Heroicons + Lucide React
- **Exportação**: jsPDF, file-saver, react-markdown
- **Estado**: React Context + Hooks
- **Build**: Create React App

## 🚀 Como Usar

### 1. Preencher o Formulário

- **Título**: Nome claro e descritivo da tarefa
- **Descrição**: Detalhes sobre o que precisa ser feito
- **Tipo**: Bug, Feature, Task, Tech Debt, etc.
- **Prioridade**: Baixa, Média, Alta, Crítica
- **Plataforma**: Web, Mobile, Backend, etc.
- **Área**: Seção do sistema afetada

### 2. Gerar Especificação

- Clique em "Gerar Especificação"
- O sistema analisa automaticamente o conteúdo
- Seleciona o template mais apropriado
- Gera uma especificação completa e estruturada

### 3. Exportar ou Salvar

- **Visualizar**: Veja a especificação formatada ou em texto bruto
- **Exportar**: Baixe em diferentes formatos
- **Copiar**: Formato otimizado para sua plataforma
- **Salvar**: Mantenha no histórico para referência futura

## 📋 Tipos de Templates Disponíveis

### 🐛 **Bug Templates**

- UI - Elementos Visuais
- UI - Interações
- API - Endpoints
- API - Autenticação
- Performance - Carregamento
- Performance - Memória

### ✨ **Feature Templates**

- Autenticação - Login Social
- Autenticação - 2FA
- Relatórios - Dashboard
- Exportação - Dados
- Integração - Webhooks

### 🔧 **Tech Task Templates**

- Refatoração de Código
- Atualização de Dependências
- Segurança
- Infraestrutura

### 📚 **Documentation Templates**

- Wiki
- Onboarding
- Release Notes

### 📱 **Mobile Templates**

- iOS Features
- Android Features

### 🔌 **API Templates**

- Novos Endpoints
- Versionamento

### 🧪 **Testing Templates**

- Cobertura de Unit Tests
- Testes de Integração

### 📊 **Monitoring Templates**

- Sistema de Alertas
- Métricas de Negócio

## 🎨 Personalização

### Temas

- **Light Mode**: Interface clara e limpa
- **Dark Mode**: Modo escuro para ambientes com pouca luz
- **Auto**: Detecta automaticamente a preferência do sistema

### Templates Favoritos

- Salve templates que você usa frequentemente
- Personalize critérios, riscos e testes
- Reutilize configurações anteriores

## 📱 Responsividade

O SPECMP é totalmente responsivo e funciona perfeitamente em:

- **Desktop**: Interface completa com todas as funcionalidades
- **Tablet**: Layout adaptado para telas médias
- **Mobile**: Interface otimizada para dispositivos móveis

## 🔒 Privacidade e Segurança

- **100% Offline**: Tudo funciona localmente no seu navegador
- **Sem Backend**: Nenhum dado é enviado para servidores externos
- **LocalStorage**: Dados salvos apenas no seu dispositivo
- **Sem Tracking**: Não coletamos informações de uso

## 🚀 Instalação e Execução

### Pré-requisitos

- Node.js 16+
- npm ou yarn

### Passos

```bash
# Clonar o repositório
git clone [url-do-repositorio]
cd specmp

# Instalar dependências
npm install

# Executar em modo desenvolvimento
npm start

# Build para produção
npm run build
```

### Scripts Disponíveis

- `npm start`: Executa em modo desenvolvimento
- `npm run build`: Gera build de produção
- `npm test`: Executa testes
- `npm run eject`: Ejecta configurações do CRA (irreversível)

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes React
│   ├── App.tsx         # Componente principal
│   ├── Header.tsx      # Cabeçalho com navegação
│   ├── TaskForm.tsx    # Formulário de entrada
│   ├── SpecificationView.tsx  # Visualização da especificação
│   └── History.tsx     # Gerenciamento do histórico
├── contexts/           # Contextos React
│   ├── ThemeContext.tsx    # Gerenciamento de tema
│   └── HistoryContext.tsx  # Gerenciamento de histórico
├── data/              # Dados estáticos
│   ├── templates.ts   # Biblioteca de templates
│   └── exportFormats.ts # Formatos de exportação
├── types/             # Definições TypeScript
│   └── index.ts       # Interfaces e tipos
├── utils/             # Utilitários
│   ├── specificationGenerator.ts  # Motor de geração
│   └── fileExporter.ts           # Sistema de exportação
└── App.tsx            # Ponto de entrada da aplicação
```

## 🤝 Contribuição

### Como Contribuir

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

### Áreas para Contribuição

- **Novos Templates**: Adicione templates para cenários específicos
- **Formatos de Exportação**: Suporte para novas plataformas
- **Melhorias de UI/UX**: Sugestões de interface
- **Testes**: Cobertura de testes e qualidade
- **Documentação**: Melhorias na documentação

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 🙏 Agradecimentos

- **React Team**: Pela incrível biblioteca
- **TailwindCSS**: Pelo sistema de design
- **Framer Motion**: Pelas animações suaves
- **Heroicons**: Pelos ícones bonitos
- **Comunidade Open Source**: Por todas as bibliotecas utilizadas

## 📞 Suporte

- **Issues**: Reporte bugs e sugestões no GitHub
- **Discussions**: Participe das discussões da comunidade
- **Wiki**: Documentação detalhada e tutoriais

---

**SPECMP** - Transformando ideias vagas em especificações claras e profissionais! 🚀
