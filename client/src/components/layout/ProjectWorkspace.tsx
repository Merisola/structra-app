import React, { useState, useCallback } from "react";
import { ProgressTracker } from "../features/ProgressTracker";
import { QuestionNode } from "../features/QuestionNode";
import { ProjectNode } from "./ProjectNode";

interface Task {
  id: string;
  type: "Question" | "Milestone";
  title: string;
  isCompleted: boolean;
  subtasks?: string[];
  complexity?: number;
}

interface WorkspaceProps {
  tasks: Task[];
  loading: boolean;
  progress: number;
  milestoneCount: number;
  onAnswer: (id: string, text: string) => void;
  onAnswerBatch: (answers: Record<string, string>, count: number) => void;
}

export const ProjectWorkspace = ({
  tasks,
  loading,
  progress,
  milestoneCount,
  onAnswer, // FIXED: Destructured to resolve ReferenceError
  onAnswerBatch,
}: WorkspaceProps) => {
  const [tempAnswers, setTempAnswers] = useState<Record<string, string>>({});

  const updateTempAnswers = useCallback((id: string, text: string) => {
    setTempAnswers((prev) => ({
      ...prev,
      [id]: text,
    }));
  }, []);

  const questions = tasks.filter((t) => t.type === "Question");
  const milestones = tasks.filter((t) => t.type === "Milestone");

  const handleBatchSubmit = () => {
    if (Object.keys(tempAnswers).length === 0) {
      alert(
        "Please provide at least one answer to help the Architect refine your plan.",
      );
      return;
    }

    if (onAnswerBatch) {
      onAnswerBatch(tempAnswers, milestoneCount);
    }
  };

  return (
    <main className="flex-1 overflow-auto p-10 relative bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-slate-900/20 via-slate-950 to-slate-950">
      <header className="max-w-3xl mb-12">
        <h1 className="text-4xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
          Project Workspace
        </h1>
        <p className="text-slate-500 mt-2 text-lg font-medium">
          Transforming vision into engineering reality.
        </p>
      </header>

      <section className="max-w-4xl">
        {loading ? (
          <LoadingState />
        ) : tasks.length > 0 ? (
          <div className="space-y-6">
            <ProgressTracker progress={progress} />

            {questions.length > 0 ? (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="grid gap-4">
                  {questions.map((q) => (
                    <QuestionNode
                      key={q.id}
                      node={q}
                      onAnswer={updateTempAnswers}
                    />
                  ))}
                </div>

                <button
                  onClick={handleBatchSubmit}
                  className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold tracking-wide shadow-lg shadow-blue-500/20 transition-all active:scale-95 flex items-center gap-2"
                >
                  Generate Final Roadmap
                  <span className="text-blue-200">→</span>
                </button>
              </div>
            ) : (
              <div className="grid gap-4 animate-in fade-in duration-700">
                {milestones.length > 0 ? (
                  milestones.map((task) => (
                    <ProjectNode
                      key={task.id}
                      node={task}
                      onExpand={onAnswer} // Successfully mapped to destructured prop
                    />
                  ))
                ) : (
                  <p className="text-slate-500 text-center py-10">
                    No milestones generated yet.
                  </p>
                )}
              </div>
            )}
          </div>
        ) : (
          <EmptyStateCard />
        )}
      </section>
    </main>
  );
};

const LoadingState = () => (
  <div className="flex flex-col items-center justify-center py-24 border border-slate-800 rounded-3xl bg-slate-900/20 backdrop-blur-md">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mb-6" />
    <p className="animate-pulse text-blue-400 font-bold tracking-widest text-xs uppercase text-center">
      Architecting Structure...
    </p>
  </div>
);

const EmptyStateCard = () => (
  <div className="mt-12 text-slate-500 border-2 border-dashed border-slate-900 rounded-[3rem] p-24 text-center group hover:border-slate-800 transition-all duration-700">
    <div className="text-6xl mb-8 grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all">
      🚀
    </div>
    <h3 className="text-slate-200 font-bold text-2xl">Ready to build?</h3>
    <p className="mt-3 max-w-sm mx-auto text-lg leading-relaxed">
      Define your project vision in the control panel to generate your strategic
      roadmap.
    </p>
  </div>
);
