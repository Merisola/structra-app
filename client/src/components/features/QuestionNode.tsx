import { useState, useEffect } from "react";
import { type ProjectNode as NodeType } from "../../types/project";
import { HelpCircle } from "lucide-react"; // Removed Send icon

interface Props {
  node: NodeType;
  onAnswer: (nodeId: string, answer: string) => void;
}

export const QuestionNode = ({ node, onAnswer }: Props) => {
  const [answer, setAnswer] = useState("");

  

  // Every time the local answer changes, update the parent's "tempAnswers" state
  useEffect(() => {
    onAnswer(node.id, answer);
  }, [answer, node.id, onAnswer]);

  return (
    <div className="bg-slate-900/50 border border-slate-800 hover:border-blue-500/30 rounded-2xl p-6 mb-4 backdrop-blur-sm animate-in fade-in zoom-in duration-300 transition-colors">
      <div className="flex items-start gap-4">
        <div className="p-2 bg-blue-500/10 rounded-lg">
          <HelpCircle className="w-5 h-5 text-blue-400" />
        </div>
        <div className="flex-1">
          <span className="text-[10px] font-bold uppercase tracking-widest text-blue-500/60">
            Discovery Question
          </span>
          <h4 className="text-slate-100 font-medium mt-1 leading-relaxed">
            {node.title}
          </h4>

          <div className="mt-4">
            <input
              type="text"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Type your answer here..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all text-white placeholder:text-slate-600"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
