import { useState } from 'react';
import { ThemeProvider } from './components/ThemeProvider';
import { AppProvider, useApp } from './components/AppContext';
import { LandingPage } from './components/LandingPage';
import { CreateProjectModal } from './components/CreateProjectModal';
import { ProcessingPage } from './components/ProcessingPage';
import { Dashboard } from './components/Dashboard';
import { ProjectListModal } from './components/ProjectListModal';
import { Toaster } from './components/ui/sonner';

function AppContent() {
  const { currentView, setCurrentView } = useApp();
  const [showProjectList, setShowProjectList] = useState(false);

  return (
    <>
      {currentView === 'landing' && <LandingPage />}
      {currentView === 'dashboard' && <Dashboard />}
      {currentView === 'processing' && <ProcessingPage />}
      
      <CreateProjectModal
        open={currentView === 'create-project'}
        onClose={() => setCurrentView('landing')}
      />
      
      <ProjectListModal
        open={showProjectList}
        onClose={() => setShowProjectList(false)}
      />
      
      <Toaster position="top-right" richColors />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </ThemeProvider>
  );
}
