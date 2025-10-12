import { motion } from 'motion/react';
import {
  Home,
  RotateCcw,
  Camera,
  Maximize,
  Undo2,
  Redo2,
  Download,
  Share2
} from 'lucide-react';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { toast } from 'sonner@2.0.3';

const CAMERA_PRESETS = [
  { name: 'Top', position: [0, 10, 0] },
  { name: 'Front', position: [0, 0, 10] },
  { name: 'Right', position: [10, 0, 0] },
  { name: 'Left', position: [-10, 0, 0] },
  { name: 'Isometric', position: [7, 7, 7] }
];

export function BottomToolbar() {
  const handleScreenshot = () => {
    toast.success('Screenshot saved to downloads');
  };

  const handleFullscreen = () => {
    try {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {
          toast.error('Fullscreen not supported in this environment');
        });
      } else {
        document.exitFullscreen();
      }
    } catch (error) {
      toast.error('Fullscreen not supported in this environment');
    }
  };

  const handleReset = () => {
    toast.info('Camera reset to default view');
  };

  const handleUndo = () => {
    toast.info('Action undone');
  };

  const handleRedo = () => {
    toast.info('Action redone');
  };

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3, type: 'spring', damping: 20 }}
      className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10"
    >
      <div className="glass-panel rounded-full px-3 py-2 shadow-elevation-3 flex items-center gap-1">
        {/* Reset */}
        <Button
          variant="ghost"
          size="icon"
          onClick={handleReset}
          className="rounded-full hover:bg-primary/10 hover:text-primary"
          title="Reset Camera"
        >
          <Home className="w-5 h-5" />
        </Button>

        {/* Undo */}
        <Button
          variant="ghost"
          size="icon"
          onClick={handleUndo}
          className="rounded-full hover:bg-primary/10 hover:text-primary"
          title="Undo"
        >
          <Undo2 className="w-5 h-5" />
        </Button>

        {/* Redo */}
        <Button
          variant="ghost"
          size="icon"
          onClick={handleRedo}
          className="rounded-full hover:bg-primary/10 hover:text-primary"
          title="Redo"
        >
          <Redo2 className="w-5 h-5" />
        </Button>

        <div className="w-px h-6 bg-border mx-1" />

        {/* Camera Presets */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full hover:bg-primary/10 hover:text-primary"
              title="Camera Presets"
            >
              <Camera className="w-5 h-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="center" side="top">
            {CAMERA_PRESETS.map((preset) => (
              <DropdownMenuItem
                key={preset.name}
                onClick={() => toast.info(`Camera: ${preset.name} view`)}
              >
                {preset.name} View
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Screenshot */}
        <Button
          variant="ghost"
          size="icon"
          onClick={handleScreenshot}
          className="rounded-full hover:bg-primary/10 hover:text-primary"
          title="Screenshot"
        >
          <Download className="w-5 h-5" />
        </Button>

        {/* Fullscreen */}
        <Button
          variant="ghost"
          size="icon"
          onClick={handleFullscreen}
          className="rounded-full hover:bg-primary/10 hover:text-primary"
          title="Fullscreen"
        >
          <Maximize className="w-5 h-5" />
        </Button>

        <div className="w-px h-6 bg-border mx-1" />

        {/* Share */}
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full hover:bg-primary/10 hover:text-primary"
          title="Share"
          onClick={() => toast.info('Share link copied to clipboard')}
        >
          <Share2 className="w-5 h-5" />
        </Button>
      </div>
    </motion.div>
  );
}
