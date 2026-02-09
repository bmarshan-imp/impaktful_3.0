/**
 * Form Definition Types
 */

export interface FormOption {
  id: string;
  label: string;
  icon?: string;
}

export interface FormQuestion {
  id: string;
  type: "text" | "email" | "radio" | "checkbox" | "number" | "select";
  label: string;
  required: boolean;
  placeholder?: string;
  options?: FormOption[];
  maxSelections?: number;
  has_other_text?: boolean;
  metadata?: Record<string, unknown>;
}

export interface FormScreen {
  id: string;
  title: string;
  subtitle?: string;
  questions: FormQuestion[];
}

export interface FormDefinition {
  slug: string;
  title: string;
  description: string;
  version: number;
  screens: FormScreen[];
  metadata?: {
    estimatedTimeMinutes?: number;
    category?: string;
    supportsInAppResults?: boolean;
    supportsWeeklyEmails?: boolean;
  };
}

export interface FormSubmission {
  id: string;
  formSlug: string;
  answers: Record<string, unknown>;
  createdAt: Date;
  userId?: string;
  email?: string;
}
