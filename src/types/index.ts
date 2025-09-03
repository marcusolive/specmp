export interface TaskForm {
  title: string;
  description: string;
  type: TaskType;
  priority: Priority;
  platform: Platform;
  area: string;
  // Novos campos para PO e QA
  businessValue?: string;
  userStory?: string;
  acceptanceCriteria?: string[];
  definitionOfDone?: string[];
  technicalRequirements?: string[];
  dependencies?: string[];
  stakeholders?: string[];
  estimatedEffort?: string;
  riskLevel?: RiskLevel;
  compliance?: string[];
  testingStrategy?: string[];
  documentationNeeds?: string[];
}

export interface Specification {
  id: string;
  form: TaskForm;
  context: string;
  acceptanceCriteria: string[];
  risks: string[];
  tests: string[];
  template: string;
  createdAt: Date;
  // Novos campos expandidos
  businessContext: string;
  userExperience: string;
  technicalSpecs: string;
  qualityAssurance: string;
  complianceInfo: string;
  dependencies: string[];
  stakeholders: string[];
  estimatedEffort: string;
  riskAssessment: string;
  testingStrategy: string;
  documentationPlan: string;
  successMetrics: string[];
  rolloutPlan: string;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  type: TaskType;
  category: TemplateCategory;
  complexity: "Simple" | "Medium" | "Complex";
  contextRules: string[];
  criteriaRules: string[];
  riskRules: string[];
  testRules: string[];
  // Novos campos para templates inteligentes
  businessRules: string[];
  userExperienceRules: string[];
  technicalRules: string[];
  qualityRules: string[];
  complianceRules: string[];
  keywords: string[];
  questions: TemplateQuestion[];
  examples: string[];
}

export type TemplateCategory = 
  | "Product Management"
  | "Development"
  | "Quality Assurance"
  | "DevOps"
  | "Security"
  | "Data & Analytics"
  | "User Experience"
  | "Compliance"
  | "Business Process"
  | "Integration"
  | "Migration"
  | "Research";

export interface TemplateQuestion {
  id: string;
  question: string;
  type: "text" | "textarea" | "select" | "multiselect" | "number" | "date";
  required: boolean;
  options?: string[];
  placeholder?: string;
  help?: string;
  category: "business" | "technical" | "quality" | "compliance";
}

export interface ExportFormat {
  id: string;
  name: string;
  extension: string;
  format: string;
  description: string;
}

export interface PlatformExport {
  id: string;
  name: string;
  icon: string;
  format: string;
  description: string;
}

export type TaskType =
  | "Bug"
  | "Feature"
  | "Task"
  | "Tech Debt"
  | "Documentation"
  | "Security"
  | "Performance"
  | "Refactoring"
  | "User Story"
  | "Epic"
  | "Spike"
  | "Research"
  | "Testing"
  | "Deployment"
  | "Monitoring"
  | "Analytics"
  | "Integration"
  | "Migration"
  | "Compliance"
  | "Training";

export type Priority = "Low" | "Medium" | "High" | "Critical";

export type RiskLevel = "Low" | "Medium" | "High" | "Critical";

export type Platform =
  | "Web"
  | "iOS"
  | "Android"
  | "Backend"
  | "Mobile"
  | "Desktop"
  | "API"
  | "Infrastructure"
  | "Cloud"
  | "DevOps"
  | "Data"
  | "AI/ML"
  | "IoT"
  | "Blockchain";

export interface ThemeContextType {
  isDark: boolean;
  toggleTheme: () => void;
}

export interface HistoryContextType {
  specifications: Specification[];
  addSpecification: (spec: Specification) => void;
  updateSpecification: (id: string, spec: Specification) => void;
  deleteSpecification: (id: string) => void;
  clearHistory: () => void;
}
