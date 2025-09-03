import React, { useState } from "react";
import { Specification } from "../types";
import { exportFormats, platformExports } from "../data/exportFormats";
import { FileExporter } from "../utils/fileExporter";
import { motion } from "framer-motion";

interface SpecificationViewProps {
  specification: Specification;
  onBack: () => void;
}

export const SpecificationView: React.FC<SpecificationViewProps> = ({
  specification,
  onBack,
}) => {
  const [activeTab, setActiveTab] = useState("overview");
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async (format: string, extension: string) => {
    setIsExporting(true);
    try {
      const content = await FileExporter.getInstance().exportSpecification(
        specification,
        format,
        extension
      );
      // Download do arquivo
      const blob = new Blob([content], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `specification-${specification.id}.${extension}`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Erro ao exportar:", error);
    } finally {
      setIsExporting(false);
    }
  };

  const handlePlatformExport = async (platform: string) => {
    setIsExporting(true);
    try {
      const content = await FileExporter.getInstance().exportToPlatform(
        specification,
        platform
      );
      // Copiar para clipboard
      await navigator.clipboard.writeText(content);
      alert("Especificação copiada para clipboard no formato " + platform);
    } catch (error) {
      console.error("Erro ao exportar para plataforma:", error);
    } finally {
      setIsExporting(false);
    }
  };

  const tabs = [
    { id: "overview", label: "Visão Geral", icon: "📋" },
    { id: "business", label: "Negócio", icon: "💼" },
    { id: "technical", label: "Técnico", icon: "⚙️" },
    { id: "quality", label: "Qualidade", icon: "✅" },
    { id: "compliance", label: "Compliance", icon: "🔒" },
    { id: "implementation", label: "Implementação", icon: "🚀" }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case "overview":
        return (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-900 dark:text-blue-100 mb-4">
                📋 Resumo da Especificação
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-blue-700 dark:text-blue-300">Tipo</p>
                  <p className="font-medium text-blue-900 dark:text-blue-100">{specification.form.type}</p>
                </div>
                <div>
                  <p className="text-sm text-blue-700 dark:text-blue-300">Prioridade</p>
                  <p className="font-medium text-blue-900 dark:text-blue-100">{specification.form.priority}</p>
                </div>
                <div>
                  <p className="text-sm text-blue-700 dark:text-blue-300">Plataforma</p>
                  <p className="font-medium text-blue-900 dark:text-blue-100">{specification.form.platform}</p>
                </div>
                <div>
                  <p className="text-sm text-blue-700 dark:text-blue-300">Área</p>
                  <p className="font-medium text-blue-900 dark:text-blue-100">{specification.form.area}</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Contexto
              </h4>
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line">
                  {specification.context}
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Critérios de Aceite
              </h4>
              <ul className="space-y-2">
                {specification.acceptanceCriteria.map((criterion, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span className="text-gray-700 dark:text-gray-300">{criterion}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );

      case "business":
        return (
          <div className="space-y-6">
            {specification.businessContext && (
              <div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  💼 Contexto de Negócio
                </h4>
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-800">
                  <p className="text-green-800 dark:text-green-200 whitespace-pre-line">
                    {specification.businessContext}
                  </p>
                </div>
              </div>
            )}

            {specification.userExperience && (
              <div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  👥 Experiência do Usuário
                </h4>
                <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg border border-purple-200 dark:border-purple-800">
                  <p className="text-purple-800 dark:text-purple-200">
                    {specification.userExperience}
                  </p>
                </div>
              </div>
            )}

            {specification.successMetrics && specification.successMetrics.length > 0 && (
              <div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  📊 Métricas de Sucesso
                </h4>
                <ul className="space-y-2">
                  {specification.successMetrics.map((metric, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <span className="text-blue-500 mt-1">📈</span>
                      <span className="text-gray-700 dark:text-gray-300">{metric}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {specification.stakeholders && specification.stakeholders.length > 0 && (
              <div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  👥 Stakeholders Envolvidos
                </h4>
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                  <ul className="space-y-1">
                    {specification.stakeholders.map((stakeholder, index) => (
                      <li key={index} className="text-blue-800 dark:text-blue-200">
                        • {stakeholder}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        );

      case "technical":
        return (
          <div className="space-y-6">
            {specification.technicalSpecs && (
              <div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  ⚙️ Especificações Técnicas
                </h4>
                <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                  <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line">
                    {specification.technicalSpecs}
                  </p>
                </div>
              </div>
            )}

            {specification.dependencies && specification.dependencies.length > 0 && (
              <div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  🔗 Dependências
                </h4>
                <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg border border-orange-200 dark:border-orange-800">
                  <ul className="space-y-1">
                    {specification.dependencies.map((dependency, index) => (
                      <li key={index} className="text-orange-800 dark:text-orange-200">
                        • {dependency}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            <div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                🚨 Riscos e Pontos de Atenção
              </h4>
              <ul className="space-y-2">
                {specification.risks.map((risk, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="text-red-500 mt-1">⚠️</span>
                    <span className="text-gray-700 dark:text-gray-300">{risk}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );

      case "quality":
        return (
          <div className="space-y-6">
            {specification.qualityAssurance && (
              <div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  ✅ Garantia de Qualidade
                </h4>
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-800">
                  <p className="text-green-800 dark:text-green-200">
                    {specification.qualityAssurance}
                  </p>
                </div>
              </div>
            )}

            {specification.testingStrategy && (
              <div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  🧪 Estratégia de Testes
                </h4>
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                  <p className="text-blue-800 dark:text-blue-200 whitespace-pre-line">
                    {specification.testingStrategy}
                  </p>
                </div>
              </div>
            )}

            <div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                🧪 Testes de Validação
              </h4>
              <ul className="space-y-2">
                {specification.tests.map((test, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="text-blue-500 mt-1">🧪</span>
                    <span className="text-gray-700 dark:text-gray-300">{test}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );

      case "compliance":
        return (
          <div className="space-y-6">
            {specification.complianceInfo && (
              <div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  🔒 Informações de Compliance
                </h4>
                <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border border-red-200 dark:border-red-800">
                  <p className="text-red-800 dark:text-red-200 whitespace-pre-line">
                    {specification.complianceInfo}
                  </p>
                </div>
              </div>
            )}

            {specification.riskAssessment && (
              <div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  ⚠️ Avaliação de Riscos
                </h4>
                <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg border border-yellow-200 dark:border-yellow-800">
                  <p className="text-yellow-800 dark:text-yellow-200 whitespace-pre-line">
                    {specification.riskAssessment}
                  </p>
                </div>
              </div>
            )}
          </div>
        );

      case "implementation":
        return (
          <div className="space-y-6">
            {specification.estimatedEffort && (
              <div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  ⏱️ Esforço Estimado
                </h4>
                <div className="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-lg border border-indigo-200 dark:border-indigo-800">
                  <p className="text-indigo-800 dark:text-indigo-200 font-medium">
                    {specification.estimatedEffort}
                  </p>
                </div>
              </div>
            )}

            {specification.documentationPlan && (
              <div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  📚 Plano de Documentação
                </h4>
                <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg border border-purple-200 dark:border-purple-800">
                  <p className="text-purple-800 dark:text-purple-200 whitespace-pre-line">
                    {specification.documentationPlan}
                  </p>
                </div>
              </div>
            )}

            {specification.rolloutPlan && (
              <div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  🚀 Plano de Rollout
                </h4>
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-800">
                  <p className="text-green-800 dark:text-green-200 whitespace-pre-line">
                    {specification.rolloutPlan}
                  </p>
                </div>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-6xl mx-auto p-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
        >
          <span>←</span>
          <span>Voltar</span>
        </button>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Especificação Gerada
        </h1>
        <div className="text-sm text-gray-500 dark:text-gray-400">
          ID: {specification.id}
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg mb-6">
        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="flex space-x-8 px-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? "border-blue-500 text-blue-600 dark:text-blue-400"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300"
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {renderTabContent()}
        </div>
      </div>

      {/* Export Options */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          📤 Exportar Especificação
        </h3>

        {/* Formatos de Arquivo */}
        <div className="mb-6">
          <h4 className="text-md font-medium text-gray-700 dark:text-gray-300 mb-3">
            Formatos de Arquivo
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {exportFormats.map((format) => (
              <button
                key={format.id}
                onClick={() => handleExport(format.format, format.extension)}
                disabled={isExporting}
                className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors disabled:opacity-50"
              >
                <div className="text-sm font-medium">{format.name}</div>
                <div className="text-xs text-gray-500">.{format.extension}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Plataformas */}
        <div>
          <h4 className="text-md font-medium text-gray-700 dark:text-gray-300 mb-3">
            Plataformas de Gerenciamento
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {platformExports.map((platform) => (
              <button
                key={platform.id}
                onClick={() => handlePlatformExport(platform.id)}
                disabled={isExporting}
                className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors disabled:opacity-50"
              >
                <div className="text-sm font-medium">{platform.name}</div>
                <div className="text-xs text-gray-500">{platform.description}</div>
              </button>
            ))}
          </div>
        </div>

        {isExporting && (
          <div className="mt-4 text-center text-gray-500 dark:text-gray-400">
            Exportando...
          </div>
        )}
      </div>
    </motion.div>
  );
};
