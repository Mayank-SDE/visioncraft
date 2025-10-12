import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Upload, FileImage, FolderArchive, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { useApp } from './AppContext';
import type { Project } from './AppContext';
import { toast } from 'sonner'; // adjust path
import { createProject, uploadFiles, startJob, streamProgress, getProject } from '../lib/api'


interface CreateProjectModalProps {
  open: boolean;
  onClose: () => void;
}

export function CreateProjectModal({ open, onClose }: CreateProjectModalProps) {
  const { addProject, setCurrentView, setCurrentProject } = useApp();
  const [step, setStep] = useState<'form' | 'upload' | 'uploading'>('form');
  const [projectName, setProjectName] = useState('');
  const [description, setDescription] = useState('');
  const [projectType, setProjectType] = useState<'photogrammetry' | 'lidar' | 'mixed'>('photogrammetry');
  const [files, setFiles] = useState<File[]>([]);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
// inside CreateProjectModal.tsx

const handleCreateProject = async () => {
  if (files.length === 0) return toast.error('Please upload at least one file')

  try {
    setStep('uploading')
    setUploadProgress(5)

    // 1) Create project
    const proj = await createProject({ name: projectName, description })
    setUploadProgress(10)

    // 2) Upload files (raw assets to MinIO via server)
    await uploadFiles(proj.id, files, (p) => setUploadProgress(Math.max(10, Math.min(90, p))))
    setUploadProgress(90)

    // 3) Start background job
  // 3) Start background job
const { jobId } = await startJob(proj.id, projectType)


    // 4) Update app state
    const newProject = await getProject(proj.id)
    addProject({ ...newProject, fileCount: files.length, type: projectType } as Project)
    setCurrentProject({ ...newProject, fileCount: files.length, type: projectType } as Project)

    toast.success('Project created! Processing started.')
    onClose()
    resetModal()
    setCurrentView('processing')

    // 5) Stream progress (SSE) – you can surface in the Processing page
   const stop = streamProgress(jobId, async (evt) => {
  if (evt.overall >= 100) {
    stop()
    const ready = await getProject(proj.id)
    // merge into current project (keeps your fileCount/type, etc.)
    setCurrentProject((p) => ({ ...(p ?? {} as any), ...ready }))
    // optionally switch to dashboard/processing view if not already
  }
})

  } catch (e: any) {
    console.error(e)
    toast.error(e.message ?? 'Failed to create project')
    setStep('upload') // let user try again
  }
}

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    setFiles((prev) => [...prev, ...droppedFiles]);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      setFiles((prev) => [...prev, ...selectedFiles]);
    }
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleNext = () => {
    if (!projectName.trim()) {
      toast.error('Please enter a project name');
      return;
    }
    setStep('upload');
  };



  const resetModal = () => {
    setStep('form');
    setProjectName('');
    setDescription('');
    setFiles([]);
    setUploadProgress(0);
    setProjectType('photogrammetry');
  };

  const handleClose = () => {
    resetModal();
    onClose();
  };

  if (!open) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={handleClose}
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative bg-card border border-border rounded-2xl shadow-elevation-3 w-full max-w-2xl max-h-[90vh] overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <h2>Create New Project</h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleClose}
              className="rounded-full"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
            {step === 'form' && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <Label htmlFor="name">Project Name *</Label>
                  <Input
                    id="name"
                    placeholder="e.g., Industrial Facility Scan"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Optional project description..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Project Type</Label>
                  <div className="flex gap-3">
                    {(['photogrammetry', 'lidar', 'mixed'] as const).map((type) => (
                      <Button
                        key={type}
                        variant={projectType === type ? 'default' : 'outline'}
                        onClick={() => setProjectType(type)}
                        className="flex-1"
                      >
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </Button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 'upload' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                {/* Upload Zone */}
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`
                    border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200
                    ${isDragging ? 'border-primary bg-primary/5 scale-[1.02]' : 'border-border hover:border-primary/50'}
                  `}
                >
                  <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="mb-2">Drag & Drop Files</h3>
                  <p className="text-muted-foreground mb-4">
                    or click to browse
                  </p>
                  <input
                    type="file"
                    multiple
                    accept="image/*,.zip"
                    onChange={handleFileSelect}
                    className="hidden"
                    id="file-upload"
                  />
                  <Button 
                    variant="outline"
                    onClick={() => document.getElementById('file-upload')?.click()}
                  >
                    Select from Device
                  </Button>
                  <p className="text-sm text-muted-foreground mt-3">
                    Supports: Images (JPG, PNG), ZIP files, folders
                  </p>
                </div>

                {/* File List */}
                {files.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>Uploaded Files ({files.length})</Label>
                      <Badge variant="secondary">{(files.reduce((acc, f) => acc + f.size, 0) / 1024 / 1024).toFixed(2)} MB</Badge>
                    </div>
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {files.map((file, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                        >
                          <div className="flex items-center gap-3">
                            <FileImage className="w-4 h-4 text-primary" />
                            <span className="text-sm truncate max-w-md">{file.name}</span>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeFile(index)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {step === 'uploading' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6 py-8 text-center"
              >
                <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                  <FolderArchive className="w-8 h-8 text-primary animate-pulse" />
                </div>
                <div>
                  <h3 className="mb-2">Uploading Files...</h3>
                  <p className="text-muted-foreground">Please wait while we upload your files</p>
                </div>
                <div className="space-y-2">
                  <Progress value={uploadProgress} className="h-2" />
                  <p className="text-sm text-muted-foreground">{uploadProgress}%</p>
                </div>
              </motion.div>
            )}
          </div>

          {/* Footer */}
          {step !== 'uploading' && (
            <div className="flex items-center justify-between p-6 border-t border-border">
              <Button variant="ghost" onClick={handleClose}>
                Cancel
              </Button>
              <div className="flex gap-3">
                {step === 'upload' && (
                  <Button variant="outline" onClick={() => setStep('form')}>
                    Back
                  </Button>
                )}
                <Button
                  onClick={step === 'form' ? handleNext : handleCreateProject}
                  className="min-w-32"
                >
                  {step === 'form' ? 'Next' : 'Create & Upload'}
                </Button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
