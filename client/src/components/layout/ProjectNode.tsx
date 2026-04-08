import React, { useState, useEffect } from "react";
import { type ProjectNode as NodeType } from "../../types/project";
import {
  ChevronRight,
  ChevronDown,
  Plus,
  Target,
  Circle,
  ListTodo,
} from "lucide-react";
import { NodeSkeleton } from "../features/NodeSkeleton";

interface Props {
  node: NodeType;
  allNodes: Record<string, NodeType>;
  onExpand: (nodeId: string) => void;
  isLoading?: boolean;
}

export const ProjectNode: React.FC<Props> = ({
  node,
  allNodes,
  onExpand,
  isLoading,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const hasChildren = node.children && node.children.length > 0;
  const hasSubtasks = node.subtasks && node.subtasks.length > 0;
  const canExpand = hasChildren || hasSubtasks;

  // 0.1% Growth: Auto-reveal logic
  // If subtasks arrive while we are looking at this node, force expand it.
  useEffect(() => {
    if (hasSubtasks) {
      setIsCollapsed(false);
    }
  }, [hasSubtasks]);

  return (
    <div className="relative ml-4 group">
      {/* 1. Hierarchical Guide Rail */}
      <div className="absolute left-[-15px] top-0 bottom-0 w-[2px] bg-slate-800 group-hover:bg-blue-500 transition-colors" />

      <div className="flex items-center gap-3 p-3 my-1 bg-slate-900/40 hover:bg-slate-800/60 border border-transparent hover:border-slate-700 rounded-xl transition-all shadow-sm">
        {/* Toggle Collapse */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="text-slate-500 hover:text-white transition-colors p-1"
          aria-label={isCollapsed ? "Expand" : "Collapse"}
        >
          {canExpand || isLoading ? (
            isCollapsed ? (
              <ChevronRight size={18} />
            ) : (
              <ChevronDown size={18} />
            )
          ) : (
            <Circle size={8} className="ml-1 text-slate-700" />
          )}
        </button>

        {/* Dynamic Icon */}
        <div
          className={`p-2 rounded-lg ${
            node.type === "Milestone"
              ? "bg-blue-500/10 text-blue-400"
              : "bg-emerald-500/10 text-emerald-400"
          }`}
        >
          {node.type === "Milestone" ? (
            <Target size={16} />
          ) : (
            <Plus size={16} />
          )}
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-[10px] font-bold uppercase tracking-widest opacity-50">
              {node.type}
            </span>
            {node.estimated_complexity_score > 0 && (
              <span className="text-[10px] text-blue-300 bg-blue-500/10 px-1.5 py-0.5 rounded border border-blue-500/20">
                Complexity: {node.estimated_complexity_score}%
              </span>
            )}
          </div>
          <h4 className="text-slate-200 font-medium text-sm leading-tight">
            {node.title}
          </h4>
        </div>

        {/* Deconstruct Action */}
        {!hasSubtasks && !hasChildren && (
          <button
            onClick={() => {
              setIsCollapsed(false); // Ensure it's open for the skeleton
              onExpand(node.id);
            }}
            disabled={isLoading}
            className={`opacity-0 group-hover:opacity-100 flex items-center gap-1 px-3 py-1 bg-blue-600 hover:bg-blue-500 text-xs font-bold rounded-lg text-white transition-all active:scale-95 disabled:opacity-50`}
          >
            {isLoading ? "Thinking..." : "Deconstruct"}
          </button>
        )}
      </div>

      {/* 2. Rendering Sub-layers */}
      {!isCollapsed && (
        <div className="mt-1 overflow-hidden transition-all">
          {/* Recursive Child Nodes */}
          {hasChildren &&
            node.children.map((childId) => (
              <ProjectNode
                key={childId}
                node={allNodes[childId]}
                allNodes={allNodes}
                onExpand={onExpand}
              />
            ))}

          {/* Flat Subtasks (Leaves) */}
          {hasSubtasks && (
            <div className="space-y-1 ml-9 border-l border-slate-800/50 pl-2">
              {node.subtasks?.map((sub, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800/30 rounded-lg transition-colors group/task"
                >
                  <ListTodo
                    size={14}
                    className="text-blue-500/40 group-hover/task:text-blue-400"
                  />
                  <span className="text-xs sm:text-sm">{sub}</span>
                </div>
              ))}
            </div>
          )}

          {/* Placeholders */}
          {isLoading && (
            <div className="ml-9 space-y-2 py-2">
              <NodeSkeleton />
              <NodeSkeleton />
            </div>
          )}
        </div>
      )}
    </div>
  );
};
