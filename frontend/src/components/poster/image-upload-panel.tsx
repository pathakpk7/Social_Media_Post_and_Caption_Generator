import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/utils/cn';
import { WorkspaceCard } from "@/components/workspace/workspace-card";
import { Upload, ZoomIn, Maximize2, RotateCw, Replace, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/toast';

const ACCEPTED_TYPES = ['image/png', 'image/jpeg', 'image/webp'];
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export interface ImageUploadPanelProps {
  image: File | null;
  preview: string | null;
  onUpload: (file: File) => void;
  onRemove: () => void;
  onReplace: (file: File) => void;
}

export const ImageUploadPanel = ({
  image,
  preview,
  onUpload,
  onRemove,
  onReplace,
}: ImageUploadPanelProps) => {
  const [isDragging, setIsDragging] = React.useState(false);
  const [isUploading, setIsUploading] = React.useState(false);
  const [uploadProgress, setUploadProgress] = React.useState(0);
  const [imageMetadata, setImageMetadata] = React.useState<{
    width: number;
    height: number;
    aspectRatio: string;
    size: string;
    resolution: string;
  } | null>(null);
  const [isZoomed, setIsZoomed] = React.useState(false);
  const [isFullscreen, setIsFullscreen] = React.useState(false);
  const [rotation, setRotation] = React.useState(0);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const dropZoneRef = React.useRef<HTMLDivElement>(null);

  const validateFile = (file: File): { valid: boolean; error?: string } => {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      return { valid: false, error: 'Unsupported file type. Please upload PNG, JPEG, or WEBP.' };
    }
    if (file.size > MAX_FILE_SIZE) {
      return { valid: false, error: 'File too large. Maximum size is 10MB.' };
    }
    return { valid: true };
  };

  const getImageMetadata = async (file: File): Promise<{
    width: number;
    height: number;
    aspectRatio: string;
    size: string;
    resolution: string;
  }> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      
      img.onload = () => {
        const width = img.width;
        const height = img.height;
        const aspectRatio = (width / height).toFixed(2);
        const size = (file.size / (1024 * 1024)).toFixed(2) + ' MB';
        const resolution = `${width}x${height}`;
        
        URL.revokeObjectURL(url);
        resolve({ width, height, aspectRatio, size, resolution });
      };
      
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('Failed to load image'));
      };
      
      img.src = url;
    });
  };

  const handleFile = async (file: File) => {
    const validation = validateFile(file);
    if (!validation.valid) {
      toast.error(validation.error || 'Invalid file');
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    const progressInterval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + 10;
      });
    }, 100);

    try {
      const metadata = await getImageMetadata(file);
      setImageMetadata(metadata);
      
      if (image) {
        onReplace(file);
      } else {
        onUpload(file);
      }
      
      setUploadProgress(100);
      toast.success('Image uploaded successfully');
    } catch (error) {
      toast.error('Failed to process image. The file may be corrupted.');
    } finally {
      clearInterval(progressInterval);
      setTimeout(() => {
        setIsUploading(false);
        setUploadProgress(0);
      }, 500);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleBrowse = () => {
    fileInputRef.current?.click();
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handlePaste = (e: ClipboardEvent) => {
    e.preventDefault();
    const items = e.clipboardData?.items;
    if (!items) return;

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (item.type.indexOf('image') !== -1) {
        const imageItem = item.getAsFile();
        if (imageItem) {
          handleFile(imageItem);
        }
      }
    }
  };

  React.useEffect(() => {
    const dropZone = dropZoneRef.current;
    if (dropZone) {
      dropZone.addEventListener('paste', handlePaste);
      return () => dropZone.removeEventListener('paste', handlePaste);
    }
  }, []);

  const handleRotate = () => {
    setRotation(prev => (prev + 90) % 360);
  };

  const handleZoomToggle = () => {
    setIsZoomed(!isZoomed);
  };

  const handleFullscreenToggle = () => {
    setIsFullscreen(!isFullscreen);
  };

  if (isUploading) {
    return (
      <WorkspaceCard padding="lg">
        <div className="space-y-4">
          <div className="flex items-center justify-center">
            <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
          </div>
          
          <div className="text-center">
            <p className="text-small font-medium text-text-primary mb-2">
              Uploading image...
            </p>
            <div className="w-full h-2 bg-card rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${uploadProgress}%` }}
                transition={{ duration: 0.3 }}
                className="h-full bg-primary rounded-full"
              />
            </div>
            <p className="text-caption text-text-muted mt-2">
              {uploadProgress}%
            </p>
          </div>
        </div>
      </WorkspaceCard>
    );
  }

  if (!image || !preview) {
    return (
      <WorkspaceCard padding="lg">
        <div
          ref={dropZoneRef}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={cn(
            'border-2 border-dashed rounded-xl p-12 text-center transition-all duration-300 cursor-pointer',
            isDragging
              ? 'border-primary bg-primary/5 scale-[1.02]'
              : 'border-border hover:border-primary hover:bg-card/50'
          )}
          onClick={handleBrowse}
          role="button"
          tabIndex={0}
          aria-label="Upload image"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleBrowse();
            }
          }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex justify-center mb-4">
              <div className={cn(
                'w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300',
                isDragging ? 'bg-primary/20 scale-110' : 'bg-primary/10'
              )}>
                <Upload className={cn(
                  'w-10 h-10 text-primary transition-all duration-300',
                  isDragging && 'scale-110'
                )} />
              </div>
            </div>
            
            <h3 className="text-title font-semibold text-text-primary mb-2">
              Drop an image to begin
            </h3>
            <p className="text-body text-text-secondary mb-4">
              or click to browse files
            </p>
            
            <div className="flex items-center justify-center gap-4 text-caption text-text-muted">
              <span>PNG</span>
              <span>•</span>
              <span>JPEG</span>
              <span>•</span>
              <span>WEBP</span>
            </div>
            
            <p className="text-caption text-text-muted mt-4">
              Max file size: 10MB
            </p>
          </motion.div>
        </div>
        
        <input
          ref={fileInputRef}
          type="file"
          accept={ACCEPTED_TYPES.join(',')}
          onChange={handleFileInputChange}
          className="hidden"
          aria-label="File input"
        />
      </WorkspaceCard>
    );
  }

  return (
    <div className="space-y-4">
      {/* Image Preview */}
      <WorkspaceCard padding="lg">
        <div className="space-y-4">
          {/* Preview Container */}
          <div
            className={cn(
              'relative rounded-xl overflow-hidden bg-card border border-border',
              isFullscreen && 'fixed inset-4 z-50 rounded-2xl'
            )}
          >
            <AnimatePresence>
              {isFullscreen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-background/90 backdrop-blur-sm z-50"
                  onClick={handleFullscreenToggle}
                />
              )}
            </AnimatePresence>
            
            <div
              className={cn(
                'relative overflow-hidden',
                isZoomed ? 'scale-150' : 'scale-100',
                'transition-transform duration-300'
              )}
              style={{
                transform: `rotate(${rotation}deg) ${isZoomed ? 'scale(1.5)' : 'scale(1)'}`,
              }}
            >
              <img
                src={preview}
                alt="Uploaded preview"
                className="w-full h-auto object-contain max-h-[500px]"
              />
            </div>
            
            {/* Image Actions Overlay */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-slate-900/90 backdrop-blur-md border border-slate-700/80 px-2 py-1 rounded-full shadow-lg z-10">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleZoomToggle}
                className="h-7 w-7 text-white hover:bg-white/20"
                aria-label="Toggle zoom"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleFullscreenToggle}
                className="h-7 w-7 text-white hover:bg-white/20"
                aria-label="Toggle fullscreen"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleRotate}
                className="h-7 w-7 text-white hover:bg-white/20"
                aria-label="Rotate image"
              >
                <RotateCw className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
          
          {/* Metadata */}
          {imageMetadata && (
            <div className="grid grid-cols-2 gap-2.5 p-3 rounded-xl bg-card border border-border">
              <div className="flex flex-col min-w-0">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">Resolution</span>
                <span className="text-xs font-bold text-text-primary mt-0.5 truncate">
                  {imageMetadata.resolution}
                </span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">Aspect Ratio</span>
                <span className="text-xs font-bold text-text-primary mt-0.5 truncate">
                  {imageMetadata.aspectRatio}
                </span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">File Size</span>
                <span className="text-xs font-bold text-text-primary mt-0.5 truncate">
                  {imageMetadata.size}
                </span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">Dimensions</span>
                <span className="text-xs font-bold text-text-primary mt-0.5 truncate">
                  {imageMetadata.width} × {imageMetadata.height}
                </span>
              </div>
            </div>
          )}
          
          {/* Action Buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            <Button
              variant="outline"
              size="sm"
              onClick={handleBrowse}
              className="flex-1"
            >
              <Replace className="w-4 h-4 mr-2" />
              Replace
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleRotate}
              className="flex-1"
            >
              <RotateCw className="w-4 h-4 mr-2" />
              Rotate
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleZoomToggle}
              className="flex-1"
            >
              <ZoomIn className="w-4 h-4 mr-2" />
              Zoom
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={onRemove}
              className="flex-1"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Remove
            </Button>
          </div>
        </div>
      </WorkspaceCard>
      
      <input
        ref={fileInputRef}
        type="file"
        accept={ACCEPTED_TYPES.join(',')}
        onChange={handleFileInputChange}
        className="hidden"
        aria-label="File input"
      />
    </div>
  );
};
