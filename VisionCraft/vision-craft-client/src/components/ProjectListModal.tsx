import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, FolderOpen, Trash2, Copy, ExternalLink, MoreVertical } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';
import { useApp, Project } from './AppContext';
import { formatDistanceToNow } from 'date-fns';
import { toast } from 'sonner@2.0.3';

interface ProjectListModalProps {
  open: boolean;
  onClose: () => void;
}

export function ProjectListModal({ open, onClose }: ProjectListModalProps) {
  const { projects, deleteProject, setCurrentProject, setCurrentView } = useApp();
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState<Project | null>(null);

  const handleDeleteClick = (project: Project) => {
    setProjectToDelete(project);
    setDeleteConfirmOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (projectToDelete) {
      deleteProject(projectToDelete.id);
      toast.success(`${projectToDelete.name} deleted`);
      setProjectToDelete(null);
    }
    setDeleteConfirmOpen(false);
  };

  const handleDuplicate = (project: Project) => {
    toast.success(`${project.name} duplicated`);
  };

  const handleOpenProject = (project: Project) => {
    setCurrentProject(project);
    if (project.status === 'ready') {
      setCurrentView('dashboard');
      onClose();
    } else if (project.status === 'processing') {
      setCurrentView('processing');
      onClose();
    }
  };

  if (!open) return null;

  return (
    <>
      <AnimatePresence>
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative bg-card border border-border rounded-2xl shadow-elevation-3 w-full max-w-6xl max-h-[90vh] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <div>
                <h2>All Projects</h2>
                <p className="text-sm text-muted-foreground mt-1">
                  {projects.length} {projects.length === 1 ? 'project' : 'projects'}
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="rounded-full"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Content */}
            <ScrollArea className="h-[calc(90vh-140px)]">
              <div className="p-6">
                {projects.length === 0 ? (
                  <div className="text-center py-20">
                    <FolderOpen className="w-20 h-20 mx-auto mb-4 text-muted-foreground opacity-20" />
                    <h3 className="mb-2">No Projects Yet</h3>
                    <p className="text-muted-foreground mb-6">
                      Create your first project to get started
                    </p>
                    <Button onClick={() => {
                      onClose();
                      setCurrentView('create-project');
                    }}>
                      Create New Project
                    </Button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, index) => (
                      <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-elevation-2 transition-all duration-200 hover:border-primary/20"
                      >
                        {/* Thumbnail */}
                        <div className="relative h-48 bg-muted overflow-hidden">
                          {project.thumbnail ? (
                            <img
                              src={project.thumbnail}
                              alt={project.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10">
                              <FolderOpen className="w-16 h-16 text-primary/30" />
                            </div>
                          )}
                          
                          {/* Status Badge */}
                          <div className="absolute top-3 right-3">
                            <Badge
                              variant="secondary"
                              className={`
                                ${project.status === 'ready' ? 'bg-accent/90 text-white border-accent' : ''}
                                ${project.status === 'processing' ? 'bg-primary/90 text-white border-primary' : ''}
                                ${project.status === 'error' ? 'bg-destructive/90 text-white border-destructive' : ''}
                              `}
                            >
                              {project.status}
                            </Badge>
                          </div>

                          {/* Actions Menu */}
                          <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  variant="secondary"
                                  size="icon"
                                  className="rounded-full bg-background/90 backdrop-blur-sm"
                                >
                                  <MoreVertical className="w-4 h-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="start">
                                <DropdownMenuItem onClick={() => handleOpenProject(project)}>
                                  <ExternalLink className="w-4 h-4 mr-2" />
                                  Open Viewer
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleDuplicate(project)}>
                                  <Copy className="w-4 h-4 mr-2" />
                                  Duplicate
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  onClick={() => handleDeleteClick(project)}
                                  className="text-destructive focus:text-destructive"
                                >
                                  <Trash2 className="w-4 h-4 mr-2" />
                                  Delete
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </div>

                        {/* Info */}
                        <div className="p-4">
                          <h3 className="mb-1 truncate">{project.name}</h3>
                          {project.description && (
                            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                              {project.description}
                            </p>
                          )}
                          
                          <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                            <span>{project.fileCount || 0} files</span>
                            <span>{formatDistanceToNow(new Date(project.updatedAt), { addSuffix: true })}</span>
                          </div>

                          <Button
                            className="w-full"
                            onClick={() => handleOpenProject(project)}
                            disabled={project.status === 'error'}
                          >
                            {project.status === 'ready' ? 'Open Viewer' : project.status === 'processing' ? 'View Progress' : 'Cannot Open'}
                          </Button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </ScrollArea>
          </motion.div>
        </div>
      </AnimatePresence>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteConfirmOpen} onOpenChange={setDeleteConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Project</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{projectToDelete?.name}"? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteConfirm}
              className="bg-destructive hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
