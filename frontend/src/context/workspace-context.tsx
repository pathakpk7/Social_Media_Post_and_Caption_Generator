import * as React from 'react';

export type WorkspaceTool = 'caption' | 'poster' | 'studio';

interface WorkspaceContextType {
  currentTool: WorkspaceTool;
  setCurrentTool: (tool: WorkspaceTool) => void;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (open: boolean) => void;
  isPreviewOpen: boolean;
  setIsPreviewOpen: (open: boolean) => void;
}

const WorkspaceContext = React.createContext<WorkspaceContextType | undefined>(undefined);

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [currentTool, setCurrentTool] = React.useState<WorkspaceTool>('caption');
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);
  const [isPreviewOpen, setIsPreviewOpen] = React.useState(true);

  return (
    <WorkspaceContext.Provider
      value={{
        currentTool,
        setCurrentTool,
        isSidebarOpen,
        setIsSidebarOpen,
        isPreviewOpen,
        setIsPreviewOpen,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const context = React.useContext(WorkspaceContext);
  if (context === undefined) {
    throw new Error('useWorkspace must be used within a WorkspaceProvider');
  }
  return context;
}
