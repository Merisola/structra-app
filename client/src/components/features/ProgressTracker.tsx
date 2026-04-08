interface ProgressTrackerProps {
  progress: number;
}

export const ProgressTracker = ({ progress }: ProgressTrackerProps) => (
  <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-3xl backdrop-blur-md mb-6">
    <div className="flex justify-between items-center mb-4">
      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
        Project Velocity
      </span>
      <span className="text-blue-400 font-mono text-xs font-bold ring-1 ring-blue-400/20 px-2 py-0.5 rounded">
        {progress}%
      </span>
    </div>
    <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
      <div
        className="h-full bg-gradient-to-r from-blue-600 via-indigo-500 to-emerald-500 transition-all duration-1000"
        style={{ width: `${progress}%` }}
      />
    </div>
  </div>
);
