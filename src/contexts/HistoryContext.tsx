import React, {
  ReactNode,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { HistoryContextType, Specification } from "../types";

const HistoryContext = createContext<HistoryContextType | undefined>(undefined);

interface HistoryProviderProps {
  children: ReactNode;
}

const STORAGE_KEY = "specmp-history";
const MAX_HISTORY_SIZE = 50;

export const HistoryProvider: React.FC<HistoryProviderProps> = ({
  children,
}) => {
  const [specifications, setSpecifications] = useState<Specification[]>(() => {
    // Carregar histórico do localStorage
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Converter strings de data de volta para objetos Date
        return parsed.map((spec: any) => ({
          ...spec,
          createdAt: new Date(spec.createdAt),
        }));
      }
    } catch (error) {
      console.error("Erro ao carregar histórico:", error);
    }
    return [];
  });

  useEffect(() => {
    // Salvar histórico no localStorage sempre que mudar
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(specifications));
    } catch (error) {
      console.error("Erro ao salvar histórico:", error);
    }
  }, [specifications]);

  const addSpecification = (spec: Specification) => {
    setSpecifications((prev) => {
      // Adicionar nova especificação no início
      const newHistory = [spec, ...prev];

      // Manter apenas as últimas MAX_HISTORY_SIZE especificações
      if (newHistory.length > MAX_HISTORY_SIZE) {
        return newHistory.slice(0, MAX_HISTORY_SIZE);
      }

      return newHistory;
    });
  };

  const updateSpecification = (id: string, updatedSpec: Specification) => {
    setSpecifications((prev) =>
      prev.map((spec) => (spec.id === id ? updatedSpec : spec))
    );
  };

  const deleteSpecification = (id: string) => {
    setSpecifications((prev) => prev.filter((spec) => spec.id !== id));
  };

  const clearHistory = () => {
    setSpecifications([]);
  };

  const value: HistoryContextType = {
    specifications,
    addSpecification,
    updateSpecification,
    deleteSpecification,
    clearHistory,
  };

  return (
    <HistoryContext.Provider value={value}>{children}</HistoryContext.Provider>
  );
};

export const useHistory = (): HistoryContextType => {
  const context = useContext(HistoryContext);
  if (context === undefined) {
    throw new Error("useHistory must be used within a HistoryProvider");
  }
  return context;
};
