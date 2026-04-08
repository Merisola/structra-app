import { useState, useMemo, useCallback } from "react";
import { useProjectStore } from "../store/useProjectStore";
import { projectService } from "../services/api";
import { validateProjectLogic } from "../utils/validation";
import { type ProjectSettings } from "../types/project";

export const useProjectEngine = (settings: ProjectSettings) => {
  const {
    tasks,
    isProjectComplete,
    addTask,
    toggleTask,
    updateTask,
    clearTasks,
  } = useProjectStore();

  const [isInitializing, setIsInitializing] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const rootTasks = useMemo(
    () => Object.values(tasks).filter((t) => !t.parentId),
    [tasks],
  );

  const progress = useMemo(() => {
    const all = Object.values(tasks);
    if (all.length === 0) return 0;
    return Math.round(
      (all.filter((t) => t.isCompleted).length / all.length) * 100,
    );
  }, [tasks]);
  

  const mapMilestonesToTasks = useCallback(
    (data: any, prefix: string) => {
      // 0.1% Growth: Defensive array check
      const milestones = Array.isArray(data) ? data : data.milestones || [];
      milestones.forEach((m: any, index: number) => {
        addTask({
          ...m,
          id: m.id || `${prefix}-${index}-${Date.now()}`,
          type: "Milestone",
          estimated_complexity_score: m.estimated_complexity_score || 5,
          isCompleted: false,
          subtasks: m.subtasks || [], // Hydrate subtasks if they exist in initial gen
        });
      });
    },
    [addTask],
  );

  const handleGenerate = async () => {
    if (!settings.idea) return alert("Enter a vision first!");

    const validation = validateProjectLogic(
      settings.idea,
      settings.level,
      settings.questionCount,
      settings.milestoneCount ?? 1,
    );

    if (
      !validation.valid &&
      !window.confirm(`${validation.message}\n\nProceed?`)
    )
      return;

    setIsInitializing(true);
    try {
      // Hit the initialize endpoint (which uses your generateDiscoveryPrompt)
      const data = await projectService.initialize(settings);
      clearTasks();
      setAnswers({});

      // 0.1% Growth: Immediate Branching Logic
      // If questions exist, we enter Discovery Mode.
      // If no questions (questionCount was 0), we enter Execution Mode immediately.
      if (data.questions && data.questions.length > 0) {
        data.questions.forEach((q: string, index: number) =>
          addTask({
            id: `q-${index}-${Date.now()}`,
            title: q,
            type: "Question",
            estimated_complexity_score: 5,
          }),
        );
      } else if (data.milestones) {
        // This triggers when questionCount is 0
        mapMilestonesToTasks(data, "m");
      }
    } catch (error) {
      console.error("Initialization failed:", error);
    } finally {
      setIsInitializing(false);
    }
  };

  const handleAnswerBatch = async (batchAnswers: Record<string, string>) => {
    setIsInitializing(true);
    try {
      const finalRoadmap = await projectService.refine(
        settings.idea,
        batchAnswers,
        settings.milestoneCount,
      );
      clearTasks();
      mapMilestonesToTasks(finalRoadmap, "refine");
    } catch (error) {
      console.error("Batch refinement failed:", error);
    } finally {
      setIsInitializing(false);
    }
  };

  const handleAnswerSubmit = async (nodeId: string, _answerText: string) => {
    const task = tasks[nodeId];

    if (task?.type === "Milestone") {
      setIsInitializing(true);
      try {
        const expandedData = await projectService.expandNode({
          nodeId: nodeId,
          title: task.title,
          idea: settings.idea,
        });

        const rawSubtasks = expandedData.subtasks || [];
        const formattedSubtasks = rawSubtasks.map((s: any) =>
          typeof s === "string" ? s : s.name || s.title || "New Task",
        );

        updateTask(nodeId, {
          subtasks: formattedSubtasks,
          isCompleted: false,
        });
      } catch (error) {
        console.error("Expansion failed:", error);
      } finally {
        setIsInitializing(false);
      }
    } else {
      toggleTask(nodeId);
    }
  };

  return {
    rootTasks,
    progress,
    isInitializing,
    isProjectComplete,
    handleGenerate,
    handleAnswerSubmit,
    handleAnswerBatch,
  };
};
