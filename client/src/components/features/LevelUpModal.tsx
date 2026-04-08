// src/components/features/LevelUpModal.tsx
import React, { useState } from "react";
import { useProjectStore } from "../../store/useProjectStore";
import { Star, TrendingUp } from "lucide-react";

export const LevelUpModal: React.FC = () => {
  const [rating, setRating] = useState(0);
  const setProjectRating = useProjectStore((state) => state.setProjectRating);

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-900 border border-slate-700 p-8 rounded-2xl max-w-md w-full shadow-2xl text-center">
        <div className="bg-blue-500/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-400">
          <TrendingUp size={32} />
        </div>

        <h2 className="text-2xl font-bold text-white mb-2">
          Project Deconstructed!
        </h2>
        <p className="text-slate-400 mb-6 text-sm">
          How comfortable did you feel with this breakdown? Your feedback
          recalibrates the Architect.
        </p>

        <div className="flex justify-center gap-2 mb-8">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => setRating(star)}
              className={`transition-all ${rating >= star ? "text-yellow-400 scale-110" : "text-slate-600"}`}
            >
              <Star size={32} fill={rating >= star ? "currentColor" : "none"} />
            </button>
          ))}
        </div>

        <button
          onClick={() => setProjectRating(rating)}
          disabled={rating === 0}
          className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 disabled:text-slate-500 text-white font-bold rounded-xl transition-all"
        >
          {rating >= 4 ? "Suggest Level Up" : "Save Reflection"}
        </button>
      </div>
    </div>
  );
};
