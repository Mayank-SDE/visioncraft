import React, { createContext, useContext, useState } from 'react';

export interface Project {
  id: string;
  name: string;
  description?: string;
  thumbnail?: string;
  status: 'draft' | 'processing' | 'ready' | 'error';
  createdAt: string;
  updatedAt: string;
  fileCount?: number;
  type?: 'photogrammetry' | 'lidar' | 'mixed';
  outputs?: { modelUrl?: string; key?: string };  // <-- add this
}


export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  timestamp: string;
  projectId?: string;
  read: boolean;
}

interface AppContextType {
  currentView: string;
  setCurrentView: (view: string) => void;
  projects: Project[];
  addProject: (project: Project) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  currentProject: Project | null;
 setCurrentProject: React.Dispatch<React.SetStateAction<Project | null>>; 
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  markNotificationRead: (id: string) => void;
  clearNotifications: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currentView, setCurrentView] = useState('landing');
  const [projects, setProjects] = useState<Project[]>([
    {
      id: '1',
      name: 'Industrial Facility Scan',
      description: 'Full 3D scan of manufacturing plant',
      thumbnail: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400',
      status: 'ready',
      createdAt: '2025-10-08T10:00:00Z',
      updatedAt: '2025-10-09T14:30:00Z',
      fileCount: 145,
      type: 'photogrammetry'
    },
    {
      id: '2',
      name: 'Building Exterior',
      description: 'Office building facade reconstruction',
      thumbnail: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400',
      status: 'ready',
      createdAt: '2025-10-05T09:00:00Z',
      updatedAt: '2025-10-06T16:45:00Z',
      fileCount: 89,
      type: 'photogrammetry'
    },
    {
      id: '3',
      name: 'Construction Site',
      description: 'Weekly progress scan',
      thumbnail: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400',
      status: 'processing',
      createdAt: '2025-10-11T08:00:00Z',
      updatedAt: '2025-10-11T08:15:00Z',
      fileCount: 234,
      type: 'mixed'
    }
  ]);
  const [currentProject, _setCurrentProject] = useState<Project | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      title: 'Processing Complete',
      message: 'Industrial Facility Scan is ready to view',
      type: 'success',
      timestamp: '2025-10-09T14:30:00Z',
      projectId: '1',
      read: false
    },
    {
      id: '2',
      title: 'Upload Started',
      message: 'Construction Site files uploaded successfully',
      type: 'info',
      timestamp: '2025-10-11T08:00:00Z',
      projectId: '3',
      read: false
    }
  ]);

  const addProject = (project: Project) => {
    setProjects((prev) => [project, ...prev]);
  };

  const updateProject = (id: string, updates: Partial<Project>) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
  };

  const deleteProject = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  const addNotification = (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      read: false
    };
    setNotifications((prev) => [newNotification, ...prev]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };
const setCurrentProject: AppContextType['setCurrentProject'] = (next) => {
  _setCurrentProject((prev) =>
    typeof next === 'function' ? (next as (p: Project | null) => Project | null)(prev) : next
  );
};
  const clearNotifications = () => {
    setNotifications([]);
  };

  return (
    <AppContext.Provider
      value={{
        currentView,
        setCurrentView,
        projects,
        addProject,
        updateProject,
        deleteProject,
        currentProject,
        setCurrentProject,
        notifications,
        addNotification,
        markNotificationRead,
        clearNotifications
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
