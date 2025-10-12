import { motion } from 'motion/react';
import { TopBar } from './TopBar';
import { ProjectsSidebar } from './ProjectsSidebar';
import { ThreeViewer } from './ThreeViewer';
import { ToolsPanel } from './ToolsPanel';
import { BottomToolbar } from './BottomToolbar';

export function Dashboard() {
  return (
    <div className="h-screen w-full flex flex-col bg-background overflow-hidden">
      {/* Top Bar */}
      <TopBar />

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Projects */}
        <ProjectsSidebar />

        {/* Main Viewer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex-1 relative"
        >
          <ThreeViewer />
          <BottomToolbar />
        </motion.div>

        {/* Right Panel - Tools */}
        <ToolsPanel />
      </div>
    </div>
  );
}
