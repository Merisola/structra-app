import { useState } from "react";
import { type ProjectSettings } from "../types/project";

export const useSettings = () => {
  const [settings, setSettings] = useState<ProjectSettings>({
    idea: "",
    level: 1,
    questionCount: 0, // Triggers immediate roadmap by default
    milestoneCount: 2, // Defaulting to 2 milestones for a standard breakdown
  });

  return { settings, setSettings };
};
