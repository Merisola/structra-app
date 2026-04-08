// src/constants.ts

export interface OutputStructure {
  milestones: number;
  tasks_per_milestone: number;
  subtasks: boolean | "optional";
}

export interface KnowledgeLevel {
  name: string;
  description: string;
  tone: string;
  explanation_style: string;
  assumptions: string;
  output_structure: OutputStructure;
  constraints: string[];
}

export const KNOWLEDGE_LEVELS: Record<string, KnowledgeLevel> = {
  "1": {
    name: "Beginner",
    description: "No prior knowledge. Needs simple, step-by-step guidance.",
    tone: "clear, simple, direct",
    explanation_style:
      "break down concepts into basic steps using plain language",
    assumptions: "assume zero familiarity with terms or tools",
    output_structure: {
      milestones: 3,
      tasks_per_milestone: 3,
      subtasks: true,
    },
    constraints: [
      "avoid jargon",
      "define any technical term briefly",
      "keep sentences short and clear",
    ],
  },
  // ... levels 2, 3, 4
  "5": {
    name: "Expert",
    description: "Deep expertise, needs architectural or strategic breakdown.",
    tone: "precise, technical",
    explanation_style: "high-level, minimal explanation",
    assumptions:
      "user understands systems, trade-offs, and implementation details",
    output_structure: {
      milestones: 4,
      tasks_per_milestone: 3,
      subtasks: false,
    },
    constraints: [
      "avoid basic explanations",
      "focus on architecture and decisions",
      "include trade-offs and risks",
    ],
  },
};

export const DEFAULT_USER_OVERRIDE = {
  milestone_count: null,
  task_depth: null,
  verbosity: null,
};
