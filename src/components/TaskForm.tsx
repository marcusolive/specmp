import React, { useState, useEffect } from "react";
import { TaskForm as TaskFormType, TaskType, Priority, Platform } from "../types";
import { selectQuestionsByContext, generateFollowUpQuestions } from "../data/intelligentQuestions";
import { IntelligentQuestion } from "../data/intelligentQuestions";

interface TaskFormProps {
  onSubmit: (form: TaskFormType) => void;
}

export const TaskForm: React.FC<TaskFormProps> = ({ onSubmit }) => {
  const [form, setForm] = useState<TaskFormType>({
    title: "",
    description: "",
    type: "Task",
    priority: "Medium",
    platform: "Web",
    area: "",
    businessValue: "",
    userStory: "",
    acceptanceCriteria: [],
    definitionOfDone: [],
    technicalRequirements: [],
    dependencies: [],
    stakeholders: [],
    estimatedEffort: "",
    riskLevel: "Medium",
    compliance: [],
    testingStrategy: [],
    documentationNeeds: []
  });

  const [intelligentQuestions, setIntelligentQuestions] = useState<IntelligentQuestion[]>([]);
  const [followUpQuestions, setFollowUpQuestions] = useState<IntelligentQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, any>>({});

  // Gerar perguntas inteligentes baseadas no contexto
  useEffect(() => {
    if (form.description && form.type && form.platform && form.area) {
      const questions = selectQuestionsByContext(
        form.description,
        form.type,
        form.platform,
        form.area
      );
      setIntelligentQuestions(questions);
    }
  }, [form.description, form.type, form.platform, form.area]);

  // Gerar perguntas de follow-up baseadas nas respostas
  useEffect(() => {
    if (Object.keys(answers).length > 0) {
      const followUps = generateFollowUpQuestions(answers, intelligentQuestions);
      setFollowUpQuestions(followUps);
    }
  }, [answers, intelligentQuestions]);

  const handleInputChange = (field: keyof TaskFormType, value: any) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleQuestionAnswer = (questionId: string, value: any) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
    
    // Atualizar o formulário com a resposta
    if (questionId === "business-value") {
      handleInputChange("businessValue", value);
    } else if (questionId === "target-users") {
      handleInputChange("stakeholders", value.split('\n').filter((s: string) => s.trim()));
    } else if (questionId === "success-metrics") {
      handleInputChange("acceptanceCriteria", value);
    } else if (questionId === "technical-requirements") {
      handleInputChange("technicalRequirements", value.split('\n').filter((s: string) => s.trim()));
    } else if (questionId === "dependencies") {
      handleInputChange("dependencies", value.split('\n').filter((s: string) => s.trim()));
    } else if (questionId === "quality-standards") {
      handleInputChange("testingStrategy", value);
    } else if (questionId === "compliance-requirements") {
      handleInputChange("compliance", value);
    } else if (questionId === "data-privacy") {
      if (value === "Sim" || value === "Parcialmente") {
        handleInputChange("compliance", ["LGPD", "GDPR"]);
      }
    } else if (questionId === "estimated-effort") {
      handleInputChange("estimatedEffort", value);
    } else if (questionId === "team-requirements") {
      handleInputChange("stakeholders", value);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  const renderQuestion = (question: IntelligentQuestion) => {
    const value = answers[question.id] || "";

    switch (question.type) {
      case "text":
        return (
          <input
            type="text"
            value={value}
            onChange={(e) => handleQuestionAnswer(question.id, e.target.value)}
            placeholder={question.placeholder}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        );
      
      case "textarea":
        return (
          <textarea
            value={value}
            onChange={(e) => handleQuestionAnswer(question.id, e.target.value)}
            placeholder={question.placeholder}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        );
      
      case "select":
        return (
          <select
            value={value}
            onChange={(e) => handleQuestionAnswer(question.id, e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Selecione uma opção</option>
            {question.options?.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        );
      
      case "multiselect":
        return (
          <div className="space-y-2">
            {question.options?.map((option) => (
              <label key={option} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={Array.isArray(value) && value.includes(option)}
                  onChange={(e) => {
                    const currentValues = Array.isArray(value) ? value : [];
                    if (e.target.checked) {
                      handleQuestionAnswer(question.id, [...currentValues, option]);
                    } else {
                      handleQuestionAnswer(question.id, currentValues.filter(v => v !== option));
                    }
                  }}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">{option}</span>
              </label>
            ))}
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Gerador de Especificações Inteligente
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          Sistema avançado para PO e QA criarem especificações completas e profissionais
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* CAMPOS BÁSICOS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Título da Tarefa *
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => handleInputChange("title", e.target.value)}
              placeholder="Ex: Implementar sistema de autenticação 2FA"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Área do Sistema
            </label>
            <input
              type="text"
              value={form.area}
              onChange={(e) => handleInputChange("area", e.target.value)}
              placeholder="Ex: Autenticação, Dashboard, API"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Descrição da Tarefa *
          </label>
          <textarea
            value={form.description}
            onChange={(e) => handleInputChange("description", e.target.value)}
            placeholder="Descreva detalhadamente o que precisa ser feito, incluindo contexto, requisitos e qualquer informação relevante..."
            required
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* SELEÇÃO DE TIPO E PRIORIDADE */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              Tipo de Tarefa
            </label>
            <div className="grid grid-cols-2 gap-3">
              {(["Bug", "Feature", "Task", "Tech Debt", "Documentation", "Security"] as TaskType[]).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => handleInputChange("type", type)}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    form.type === type
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="text-sm font-medium">{type}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              Prioridade
            </label>
            <div className="grid grid-cols-2 gap-3">
              {(["Low", "Medium", "High", "Critical"] as Priority[]).map((priority) => (
                <button
                  key={priority}
                  type="button"
                  onClick={() => handleInputChange("priority", priority)}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    form.priority === priority
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="text-sm font-medium">{priority}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* PLATAFORMA */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            Plataforma
          </label>
          <div className="grid grid-cols-3 lg:grid-cols-6 gap-3">
            {(["Web", "iOS", "Android", "Backend", "Mobile", "Desktop"] as Platform[]).map((platform) => (
              <button
                key={platform}
                type="button"
                onClick={() => handleInputChange("platform", platform)}
                className={`p-3 rounded-lg border-2 transition-all ${
                  form.platform === platform
                    ? "border-blue-500 bg-blue-50 text-blue-700"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="text-sm font-medium">{platform}</div>
              </button>
            ))}
          </div>
        </div>

        {/* PERGUNTAS INTELIGENTES */}
        {intelligentQuestions.length > 0 && (
          <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
            <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-4">
              🤖 Perguntas Inteligentes para Especificação Completa
            </h3>
            <div className="space-y-6">
              {intelligentQuestions.map((question) => (
                <div key={question.id} className="bg-white dark:bg-gray-700 p-4 rounded-lg">
                  <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                    {question.question}
                    {question.required && <span className="text-red-500 ml-1">*</span>}
                  </label>
                  {renderQuestion(question)}
                  {question.help && (
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                      💡 {question.help}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PERGUNTAS DE FOLLOW-UP */}
        {followUpQuestions.length > 0 && (
          <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-lg border border-green-200 dark:border-green-800">
            <h3 className="text-lg font-semibold text-green-900 dark:text-green-100 mb-4">
              🔍 Perguntas Adicionais Baseadas nas Suas Respostas
            </h3>
            <div className="space-y-6">
              {followUpQuestions.map((question) => (
                <div key={question.id} className="bg-white dark:bg-gray-700 p-4 rounded-lg">
                  <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                    {question.question}
                    {question.required && <span className="text-red-500 ml-1">*</span>}
                  </label>
                  {renderQuestion(question)}
                  {question.help && (
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                      💡 {question.help}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* BOTÃO DE SUBMISSÃO */}
        <div className="flex justify-center">
          <button
            type="submit"
            className="px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
          >
            🚀 Gerar Especificação Inteligente
          </button>
        </div>
      </form>
    </div>
  );
};
