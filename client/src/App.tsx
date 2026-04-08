import { useSettings } from "./hooks/useSettings";
import { useProjectEngine } from "./hooks/useProjectEngine";
import { Layout } from "./components/layout/Layout";
import { ControlPanel } from "./components/layout/ControlPanel";
import { ProjectWorkspace } from "./components/layout/ProjectWorkspace";
import { LevelUpModal } from "./components/features/LevelUpModal";

// src/App.tsx

// src/App.tsx

function App() {
  const { settings, setSettings } = useSettings();
  const projectEngine = useProjectEngine(settings);

  return (
    <Layout>
      {projectEngine.isProjectComplete && <LevelUpModal />}

      <ControlPanel
        settings={settings}
        setSettings={setSettings}
        onGenerate={projectEngine.handleGenerate}
      />

      <ProjectWorkspace
        tasks={projectEngine.rootTasks}
        loading={projectEngine.isInitializing}
        progress={projectEngine.progress}
        // PASS THE SETTING HERE
        milestoneCount={settings.milestoneCount} 
        onAnswer={projectEngine.handleAnswerSubmit}
        onAnswerBatch={projectEngine.handleAnswerBatch} 
      />
    </Layout>
  );
}

export default App;
