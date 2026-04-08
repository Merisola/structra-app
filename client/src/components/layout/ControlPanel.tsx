import { type ProjectSettings } from "../../types/project";

interface Props {
  settings: ProjectSettings;
  setSettings: React.Dispatch<React.SetStateAction<ProjectSettings>>;
  onGenerate: () => void;
}

export const ControlPanel: React.FC<Props> = ({
  settings,
  setSettings,
  onGenerate,
}) => {
  return (
    <aside className="p-6 bg-slate-900 border-r border-slate-800 h-screen w-80 shadow-2xl flex flex-col">
      <h2 className="text-2xl font-black italic text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 mb-8">
        STRUCTRA
      </h2>

      <div className="space-y-6 flex-1">
        {/* Project Vision */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
            Project Vision
          </label>
          <input
            type="text"
            placeholder="e.g., Integrate payment, Learn Business..."
            className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-sm focus:border-blue-500 outline-none transition-all text-white"
            value={settings.idea}
            onChange={(e) => setSettings({ ...settings, idea: e.target.value })}
          />
        </div>

        {/* Discovery Questions */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
            Discovery Questions
          </label>
          <input
            type="number"
            min="0"
            max="10"
            className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-sm focus:border-blue-500 outline-none transition-all text-white"
            value={settings.questionCount}
            onChange={(e) =>
              setSettings({
                ...settings,
                questionCount: Math.max(0, Number(e.target.value)),
              })
            }
          />
          <p className="text-[10px] text-slate-600 mt-1 italic">
            Set to 0 to skip the interview.
          </p>
        </div>

        {/* Knowledge Level Slider */}
        <div>
          <div className="flex justify-between mb-2 items-center">
            <label className="text-xs font-semibold uppercase text-slate-500">
              Knowledge Level
            </label>
            <span className="text-blue-400 text-xs font-bold">
              Lvl {settings.level}
            </span>
          </div>
          <input
            type="range"
            min="1"
            max="5"
            className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
            value={settings.level}
            onChange={(e) =>
              setSettings({
                ...settings,
                level: Number(e.target.value) as ProjectSettings["level"],
              })
            }
          />
        </div>

        {/* Breakdown Granularity */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-semibold uppercase text-slate-500 mb-1">
              Milestones
            </label>
            <input
              type="number"
              placeholder="3"
              className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-sm text-white"
              // Ensure 'milestoneCount' exists in your ProjectSettings type
              value={settings.milestoneCount || ""}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  milestoneCount: Number(e.target.value),
                })
              }
            />
          </div>
          <div>
            <label className="block text-[10px] font-semibold uppercase text-slate-500 mb-1">
              Sub-Tasks
            </label>
            <input
              type="number"
              placeholder="Auto"
              className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-sm text-white"
              // Ensure 'manualCount' or 'subTaskCount' exists in your ProjectSettings type
              value={settings.manualCount || ""}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  manualCount: Number(e.target.value),
                })
              }
            />
          </div>
        </div>
      </div>

      <button
        onClick={onGenerate}
        className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white transition-all rounded-lg font-bold shadow-lg shadow-blue-900/20 active:scale-95"
      >
        Initialize Structure
      </button>
    </aside>
  );
};
