import { type ProjectSettings } from "../types/project";

const API_BASE = "http://localhost:5000/api";

// 1. Define the shape of the expansion request for better type safety
interface ExpandParams {
  nodeId: string;
  title: string;
  idea: string;
}

export const projectService = {
  async initialize(settings: ProjectSettings) {
    const response = await fetch(`${API_BASE}/interview`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });

    if (!response.ok) throw new Error("Failed to reach the Architect");
    return response.json();
  },

  async refine(
    idea: string,
    answers: Record<string, string>,
    milestoneCount: number,
  ) {
    const response = await fetch(`${API_BASE}/refine`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idea, answers, milestoneCount }),
    });

    if (!response.ok) throw new Error("Refinement failed");
    return response.json();
  },

  /**
   * UPDATED: Accepts an object (params) instead of a single string.
   * This matches the call in useProjectEngine.ts.
   */
  async expandNode(params: ExpandParams) {
    const response = await fetch(`${API_BASE}/expand`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // Pass the entire object (nodeId, title, idea) to the backend
      body: JSON.stringify(params),
    });

    if (!response.ok) throw new Error("Expansion failed");
    return response.json();
  },
};
