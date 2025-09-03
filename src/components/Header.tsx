import {
  ClockIcon,
  DocumentTextIcon,
  MoonIcon,
  SunIcon,
} from "@heroicons/react/24/outline";
import { motion } from "framer-motion";
import React from "react";
import { useTheme } from "../contexts/ThemeContext";

interface HeaderProps {
  onShowHistory: () => void;
  onShowForm: () => void;
  currentView: "form" | "specification" | "history";
}

export const Header: React.FC<HeaderProps> = ({
  onShowHistory,
  onShowForm,
  currentView,
}) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo e Navegação */}
          <div className="flex items-center space-x-8">
            <motion.div
              className="flex items-center space-x-3 cursor-pointer"
              onClick={onShowForm}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
                <DocumentTextIcon className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900 dark:text-white">
                SPECMP
              </span>
            </motion.div>

            <nav className="hidden md:flex items-center space-x-1">
              <motion.button
                onClick={onShowForm}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  currentView === "form"
                    ? "bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Gerar Especificação
              </motion.button>

              <motion.button
                onClick={onShowHistory}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  currentView === "history"
                    ? "bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ClockIcon className="w-4 h-4 inline mr-2" />
                Histórico
              </motion.button>
            </nav>
          </div>

          {/* Ações do Cabeçalho */}
          <div className="flex items-center space-x-4">
            {/* Toggle de Tema */}
            <motion.button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
              whileHover={{ scale: 1.1, rotate: 180 }}
              whileTap={{ scale: 0.9 }}
              title={
                isDark ? "Mudar para modo claro" : "Mudar para modo escuro"
              }
            >
              {isDark ? (
                <SunIcon className="w-5 h-5" />
              ) : (
                <MoonIcon className="w-5 h-5" />
              )}
            </motion.button>

            {/* Indicador de View Atual (Mobile) */}
            <div className="md:hidden">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {currentView === "form" && "Formulário"}
                {currentView === "specification" && "Especificação"}
                {currentView === "history" && "Histórico"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  );
};
