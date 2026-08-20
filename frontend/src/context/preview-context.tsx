import * as React from 'react';

export type PreviewData = {
  type: 'caption' | 'poster' | 'empty' | 'loading' | 'error';
  content?: any;
};

interface PreviewContextType {
  previewData: PreviewData;
  setPreviewData: (data: PreviewData) => void;
  isPreviewVisible: boolean;
  setIsPreviewVisible: (visible: boolean) => void;
}

const PreviewContext = React.createContext<PreviewContextType | undefined>(undefined);

export function PreviewProvider({ children }: { children: React.ReactNode }) {
  const [previewData, setPreviewData] = React.useState<PreviewData>({ type: 'empty' });
  const [isPreviewVisible, setIsPreviewVisible] = React.useState(true);

  return (
    <PreviewContext.Provider
      value={{
        previewData,
        setPreviewData,
        isPreviewVisible,
        setIsPreviewVisible,
      }}
    >
      {children}
    </PreviewContext.Provider>
  );
}

export function usePreview() {
  const context = React.useContext(PreviewContext);
  if (context === undefined) {
    throw new Error('usePreview must be used within a PreviewProvider');
  }
  return context;
}
