import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Loader2, CheckCircle2, Image, Grid3x3, Box, Sparkles, FileCode, Zap, ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { useApp } from './AppContext';
import { toast } from 'sonner@2.0.3';

const PROCESSING_STAGES = [
  { id: 1, name: 'Extracting Images', icon: Image, duration: 15 },
  { id: 2, name: 'Feature Matching', icon: Grid3x3, duration: 20 },
  { id: 3, name: 'Dense Point Cloud', icon: Sparkles, duration: 25 },
  { id: 4, name: 'Generating Mesh', icon: Box, duration: 20 },
  { id: 5, name: 'Texturing', icon: FileCode, duration: 15 },
  { id: 6, name: 'Optimizing', icon: Zap, duration: 5 }
];

export function ProcessingPage() {
  const { currentProject, setCurrentView, updateProject, addNotification } = useApp();
  const [currentStage, setCurrentStage] = useState(0);
  const [stageProgress, setStageProgress] = useState(0);
  const [overallProgress, setOverallProgress] = useState(0);

  useEffect(() => {
    if (!currentProject) return;

    let stageIndex = 0;
    let progress = 0;

    const interval = setInterval(() => {
      progress += 1;
      
      // Calculate stage progress
      const currentStageDuration = PROCESSING_STAGES[stageIndex].duration;
      const stagePercent = Math.min((progress / currentStageDuration) * 100, 100);
      setStageProgress(stagePercent);

      // Calculate overall progress
      const completedDuration = PROCESSING_STAGES.slice(0, stageIndex).reduce((acc, stage) => acc + stage.duration, 0);
      const totalDuration = PROCESSING_STAGES.reduce((acc, stage) => acc + stage.duration, 0);
      const overall = Math.min(((completedDuration + progress) / totalDuration) * 100, 100);
      setOverallProgress(overall);

      // Move to next stage
      if (progress >= currentStageDuration) {
        progress = 0;
        stageIndex += 1;
        setCurrentStage(stageIndex);

        if (stageIndex < PROCESSING_STAGES.length) {
          toast.info(`Started: ${PROCESSING_STAGES[stageIndex].name}`);
        }
      }

      // Complete processing
      if (stageIndex >= PROCESSING_STAGES.length) {
        clearInterval(interval);
        
        // Update project status
        updateProject(currentProject.id, { status: 'ready' });
        
        // Add notification
        addNotification({
          title: 'Processing Complete',
          message: `${currentProject.name} is ready to view`,
          type: 'success',
          projectId: currentProject.id
        });
        
        toast.success('3D model generated successfully!');
        
        // Navigate to dashboard after a short delay
        setTimeout(() => {
          setCurrentView('dashboard');
        }, 2000);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [currentProject]);

  if (!currentProject) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">No project selected</p>
      </div>
    );
  }

  const currentStageData = PROCESSING_STAGES[currentStage];
  const isComplete = currentStage >= PROCESSING_STAGES.length;

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 gradient-mesh opacity-40" />
      
      {/* Back Button */}
      <div className="absolute top-6 left-6 z-10">
        <Button
          variant="ghost"
          onClick={() => setCurrentView('dashboard')}
          className="gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Button>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-2xl"
        >
          {/* Project Info */}
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">
              {currentProject.type || 'photogrammetry'}
            </Badge>
            <h1 className="mb-2">{currentProject.name}</h1>
            <p className="text-muted-foreground">
              {currentProject.fileCount || 0} files • Processing in progress
            </p>
          </div>

          {/* Main Progress Circle */}
          <div className="mb-12 flex justify-center">
            <div className="relative">
              {/* Outer Ring */}
              <svg className="w-48 h-48 transform -rotate-90">
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  className="text-muted/20"
                />
                <motion.circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="url(#gradient)"
                  strokeWidth="8"
                  fill="none"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: overallProgress / 100 }}
                  transition={{ duration: 0.5, ease: 'easeInOut' }}
                  style={{ strokeDasharray: '100 100' }}
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="var(--electric-blue)" />
                    <stop offset="50%" stopColor="var(--violet)" />
                    <stop offset="100%" stopColor="var(--teal)" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Center Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                {!isComplete ? (
                  <>
                    {currentStageData && (
                      <motion.div
                        key={currentStageData.id}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="mb-2"
                      >
                        <currentStageData.icon className="w-12 h-12 text-primary" />
                      </motion.div>
                    )}
                    <span className="text-3xl font-bold">{Math.round(overallProgress)}%</span>
                  </>
                ) : (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', damping: 15 }}
                  >
                    <CheckCircle2 className="w-16 h-16 text-accent" />
                  </motion.div>
                )}
              </div>
            </div>
          </div>

          {/* Current Stage */}
          {!isComplete && currentStageData && (
            <motion.div
              key={currentStageData.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-panel rounded-xl p-6 mb-8 shadow-elevation-2"
            >
              <div className="flex items-center gap-3 mb-3">
                <currentStageData.icon className="w-5 h-5 text-primary" />
                <h3>{currentStageData.name}</h3>
                <Loader2 className="w-4 h-4 ml-auto animate-spin text-primary" />
              </div>
              <Progress value={stageProgress} className="h-1.5" />
            </motion.div>
          )}

          {/* Stage List */}
          <div className="space-y-3">
            {PROCESSING_STAGES.map((stage, index) => {
              const isActive = index === currentStage;
              const isCompleted = index < currentStage;
              const isPending = index > currentStage;

              return (
                <motion.div
                  key={stage.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`
                    flex items-center gap-4 p-4 rounded-lg transition-all duration-200
                    ${isActive ? 'bg-primary/10 border border-primary/20' : ''}
                    ${isCompleted ? 'bg-accent/5' : ''}
                    ${isPending ? 'opacity-50' : ''}
                  `}
                >
                  <div className={`
                    w-8 h-8 rounded-full flex items-center justify-center shrink-0
                    ${isCompleted ? 'bg-accent text-white' : ''}
                    ${isActive ? 'bg-primary text-white' : ''}
                    ${isPending ? 'bg-muted text-muted-foreground' : ''}
                  `}>
                    {isCompleted ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : (
                      <stage.icon className="w-4 h-4" />
                    )}
                  </div>
                  <span className={isActive ? 'font-medium' : ''}>
                    {stage.name}
                  </span>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="ml-auto"
                    >
                      <Loader2 className="w-4 h-4 animate-spin text-primary" />
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Completion Message */}
          {isComplete && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 text-center"
            >
              <h2 className="mb-2">Processing Complete!</h2>
              <p className="text-muted-foreground mb-6">
                Redirecting to viewer...
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
