// src/components/features/NodeSkeleton.tsx
export const NodeSkeleton = () => (
  <div className="ml-4 relative animate-pulse">
    <div className="absolute left-[-15px] top-0 bottom-0 w-[2px] bg-slate-800" />
    <div className="flex items-center gap-3 p-3 my-1 bg-slate-900/20 border border-slate-800/50 rounded-xl">
      <div className="w-8 h-8 bg-slate-800 rounded-lg" />
      <div className="flex-1 space-y-2">
        <div className="h-2 w-12 bg-slate-800 rounded" />
        <div className="h-4 w-3/4 bg-slate-800 rounded" />
      </div>
    </div>
  </div>
);
