import { AnimatePresence, motion } from "framer-motion";
import React, { useState } from "react";
import { useHistory } from "../contexts/HistoryContext";
import { Specification, TaskForm as TaskFormType } from "../types";
import specificationGenerator from "../utils/specificationGenerator";
import { Header } from "./Header";
import { History } from "./History";
import { SpecificationView } from "./SpecificationView";
import { TaskForm } from "./TaskForm";

type ViewType = "form" | "specification" | "history";

export const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>("form");
  const [currentSpecification, setCurrentSpecification] =
    useState<Specification | null>(null);

  const { addSpecification } = useHistory();

  const handleFormSubmit = async (form: TaskFormType) => {
    try {
      // Simular delay para melhor UX
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Gerar especificação
      const specification = specificationGenerator.generateSpecification(form);
      setCurrentSpecification(specification);
      setCurrentView("specification");
    } catch (error) {
      console.error("Erro ao gerar especificação:", error);
      // Aqui você poderia mostrar uma notificação de erro
    }
  };

  const handleShowForm = () => {
    setCurrentView("form");
    setCurrentSpecification(null);
  };

  const handleShowHistory = () => {
    setCurrentView("history");
  };

  const handleBackToForm = () => {
    setCurrentView("form");
    setCurrentSpecification(null);
  };

  const handleViewSpecification = (specification: Specification) => {
    setCurrentSpecification(specification);
    setCurrentView("specification");
  };



  const renderCurrentView = () => {
    switch (currentView) {
      case "form":
        return (
          <motion.div
            key="form"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ duration: 0.3 }}
          >
            <TaskForm onSubmit={handleFormSubmit} />
          </motion.div>
        );

      case "specification":
        if (!currentSpecification) return null;
        return (
          <motion.div
            key="specification"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
          >
            <SpecificationView
              specification={currentSpecification}
              onBack={handleBackToForm}

            />
          </motion.div>
        );

      case "history":
        return (
          <motion.div
            key="history"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ duration: 0.3 }}
          >
            <History
              onViewSpecification={handleViewSpecification}
              onClose={handleShowForm}
            />
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header
        currentView={currentView}
        onShowForm={handleShowForm}
        onShowHistory={handleShowHistory}
      />

      <main className="container mx-auto px-4 py-8">
        <AnimatePresence mode="wait">{renderCurrentView()}</AnimatePresence>
      </main>
    </div>
  );
};
