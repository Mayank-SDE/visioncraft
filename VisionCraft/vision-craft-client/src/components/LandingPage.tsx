import { motion } from 'motion/react';
import { Sparkles, Layers, Zap, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { useApp } from './AppContext';

export function LandingPage() {
  const { setCurrentView } = useApp();

  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-background">
      {/* Animated Background */}
      <div className="absolute inset-0 gradient-mesh opacity-60" />
      
      {/* Floating Gradient Blobs */}
      <motion.div
        className="absolute top-20 left-10 w-96 h-96 rounded-full opacity-30 blur-3xl"
        style={{ background: 'radial-gradient(circle, var(--electric-blue) 0%, transparent 70%)' }}
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-96 h-96 rounded-full opacity-30 blur-3xl"
        style={{ background: 'radial-gradient(circle, var(--violet) 0%, transparent 70%)' }}
        animate={{
          x: [0, -50, 0],
          y: [0, -30, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl"
        >
          {/* Logo */}
          <motion.div
            className="flex items-center justify-center gap-3 mb-8"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <div className="relative">
              <div className="absolute inset-0 gradient-blue-purple rounded-2xl blur-xl opacity-60" />
              <div className="relative bg-card p-4 rounded-2xl shadow-elevation-2">
                <Layers className="w-10 h-10 text-primary" />
              </div>
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              VisionCraft
            </h1>
          </motion.div>

          {/* Tagline */}
          <motion.h2
            className="text-4xl md:text-6xl mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            From Photos to 3D Reality
          </motion.h2>

          <motion.p
            className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Transform your images into industry-grade 3D models with AI-powered photogrammetry.
            Upload, process, and visualize in minutes.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <Button
              size="lg"
              className="relative overflow-hidden group px-8 py-6 bg-primary hover:bg-primary/90"
              onClick={() => setCurrentView('create-project')}
            >
              <span className="relative z-10 flex items-center gap-2">
                Create New Project
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100"
                transition={{ duration: 0.3 }}
              />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="px-8 py-6 border-2"
              onClick={() => setCurrentView('dashboard')}
            >
              <span className="flex items-center gap-2">
                Explore Demo
                <Sparkles className="w-5 h-5" />
              </span>
            </Button>
          </motion.div>

          {/* Features */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            <FeatureCard
              icon={<Zap className="w-6 h-6" />}
              title="AI-Powered Processing"
              description="Advanced algorithms generate high-quality 3D meshes from your photos"
            />
            <FeatureCard
              icon={<Layers className="w-6 h-6" />}
              title="Multi-Format Support"
              description="Export to GLB, GLTF, OBJ, PLY, FBX, STL and more"
            />
            <FeatureCard
              icon={<Sparkles className="w-6 h-6" />}
              title="Real-Time Viewer"
              description="Interactive 3D visualization with measurements and annotations"
            />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <motion.div
      className="glass-panel rounded-xl p-6 shadow-elevation-1 hover:shadow-elevation-2 transition-all duration-300"
      whileHover={{ y: -4 }}
    >
      <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-primary">
        {icon}
      </div>
      <h3 className="mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </motion.div>
  );
}
