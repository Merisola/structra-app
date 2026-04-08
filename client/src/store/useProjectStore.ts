import { create } from "zustand";
import { type ProjectNode } from "../types/project";

interface ProjectState {
  tasks: Record<string, ProjectNode>;
  isProjectComplete: boolean;
  userRating: number | null;
  // Actions
  addTask: (task: Partial<ProjectNode>, parentId?: string | null) => void;
  // NEW: Flexible update action for adding subtasks or changing titles
  updateTask: (taskId: string, updates: Partial<ProjectNode>) => void;
  toggleTask: (taskId: string) => void;
  setProjectRating: (rating: number) => void;
  clearTasks: () => void;
}

export const useProjectStore = create<ProjectState>((set) => ({
  tasks: {},
  isProjectComplete: false,
  userRating: null,

  addTask: (task, parentId = null) =>
    set((state) => {
      // 0.1% Growth: Check if task already has an ID, otherwise generate one
      const newTaskId =
        task.id ||
        `node-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;

      const newTask: ProjectNode = {
        id: newTaskId,
        title: task.title || "Untitled Task",
        description: task.description || "",
        type: task.type || "Task",
        // CHANGE: Use the value from the task if it exists (0.1% more precise)
        estimated_complexity_score: task.estimated_complexity_score ?? 0,
        parentId: parentId || null,
        children: [],
        // CHANGE: Prioritize incoming subtasks from the AI payload
        subtasks: task.subtasks || [],
        isCompleted: task.isCompleted || false,
      };

      const updatedTasks = { ...state.tasks, [newTaskId]: newTask };

      if (parentId && updatedTasks[parentId]) {
        updatedTasks[parentId] = {
          ...updatedTasks[parentId],
          children: [...updatedTasks[parentId].children, newTaskId],
        };
      }

      return { tasks: updatedTasks };
    }),

  // NEW: This is what allows handleAnswerSubmit to save the subtasks!
  updateTask: (taskId, updates) =>
    set((state) => {
      const task = state.tasks[taskId];
      if (!task) return state;

      return {
        tasks: {
          ...state.tasks,
          [taskId]: { ...task, ...updates },
        },
      };
    }),

  toggleTask: (taskId) =>
    set((state) => {
      const task = state.tasks[taskId];
      if (!task) return state;

      return {
        tasks: {
          ...state.tasks,
          [taskId]: { ...task, isCompleted: !task.isCompleted },
        },
      };
    }),

  setProjectRating: (rating) =>
    set(() => ({
      userRating: rating,
      isProjectComplete: true,
    })),

  clearTasks: () =>
    set(() => ({
      tasks: {},
      isProjectComplete: false,
      userRating: null,
    })),
}));
