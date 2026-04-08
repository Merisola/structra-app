// types/project.ts

export type NodeType = "Milestone" | "Task" | "Sub-task";

export interface ProjectSettings {
  idea: string;
  level: 1 | 2 | 3 | 4 | 5;
  questionCount: number;
  manualCount?: number;
}

export interface ProjectNode {
  id: string;
  title: string;
  description: string;
  type: "Milestone" | "Task";
  estimated_complexity_score: number;
  parentId: string | null;
  children: string[];
  isCompleted: boolean;
  subtasks: string[]; // <--- ADD THIS LINE
}

// src/types/project.ts

export interface ProjectSettings {
  idea: string;
  level: 1 | 2 | 3 | 4 | 5;
  questionCount: number;
  milestoneCount?: number; // Added for the granularity control
  manualCount?: number;    // Added for the sub-task control
}
