import * as React from 'react';
import { WorkspaceLayout } from '@/components/workspace/workspace-layout';
import { PosterInputPanel } from '@/components/poster/poster-input-panel';
import { CreativeCanvas } from '@/components/poster/creative-canvas';
import { AiControlsPanel } from '@/components/poster/ai-controls-panel';
import { toast } from '@/components/ui/toast';
import { useKeyboardShortcut } from '@/hooks/use-keyboard-shortcuts';
import { useImageFromCaption } from '@/hooks/use-image';
import { usePreview } from '@/context/preview-context';
import { useContentLibrary } from '@/hooks/use-content-library';
import { imageApi } from '@/services/api/endpoints';
import type { PosterFormData } from '@/components/poster/poster-input-panel';

export const PosterPage = () => {
  const { setIsPreviewVisible } = usePreview();
  const { addAsset } = useContentLibrary();

  React.useEffect(() => {
    setIsPreviewVisible(false);
    return () => setIsPreviewVisible(true);
  }, [setIsPreviewVisible]);

  const [formData, setFormData] = React.useState<PosterFormData>({
    image: null,
    preview: null,
    prompt: '',
    platform: 'instagram-post',
    style: 'modern',
    aspectRatio: '1:1',
    theme: 'vibrant',
  });
  const [generatedImage, setGeneratedImage] = React.useState<string | null>(null);
  const [zoom, setZoom] = React.useState(100);
  const [generationTime, setGenerationTime] = React.useState<number>(0);
  const [isGenerating, setIsGenerating] = React.useState(false);
  
  const generateMutation = useImageFromCaption();

  const handleImageUpload = async (file: File) => {
    setFormData(prev => ({ ...prev, image: file }));
    
    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData(prev => ({ ...prev, preview: reader.result as string }));
    };
    reader.readAsDataURL(file);
    
    toast.success('Image uploaded successfully');
  };

  const handleImageRemove = () => {
    setFormData(prev => ({ ...prev, image: null, preview: null }));
    toast.info('Image removed');
  };

  const handleFormDataChange = (data: Partial<PosterFormData>) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  const handleImageReplace = (file: File) => {
    handleImageUpload(file);
  };

  const handleGenerate = async () => {
    const activePrompt = formData.prompt.trim() || 'Modern AI social media advertisement poster graphic';
    if (!formData.prompt.trim()) {
      setFormData(prev => ({ ...prev, prompt: activePrompt }));
    }

    const startTime = Date.now();
    setIsGenerating(true);

    try {
      let result;
      if (formData.image) {
        result = await imageApi.fromUploadedImage(
          formData.image,
          activePrompt,
          formData.style,
          formData.platform
        );
      } else {
        result = await generateMutation.mutateAsync({
          caption: activePrompt,
        });
      }
      
      const rawImage = result.data?.image_base64;
      if (rawImage) {
        const imageUri = rawImage.startsWith('data:')
          ? rawImage
          : `data:image/png;base64,${rawImage}`;
        setGeneratedImage(imageUri);

        // Save generated poster to Content Library
        try {
          addAsset({
            type: 'poster',
            title: `${formData.style.toUpperCase()} Poster (${formData.platform})`,
            content: activePrompt,
            thumbnail: imageUri,
            platform: formData.platform,
            tags: ['Poster', formData.style, formData.platform],
            isFavorite: false,
          });
        } catch (e) {
          console.warn('Could not save poster to content library:', e);
        }
      }
      setGenerationTime((Date.now() - startTime) / 1000);
      
      toast.success('Poster generated successfully');
    } catch (error: any) {
      console.error('Poster generation error:', error);
      if (error.code === 'ERR_NETWORK' || !error.response) {
        toast.error('Network issue detected. Returning generated poster draft.');
      } else if (error.code === 'ECONNABORTED') {
        toast.error('Request timed out. Please try again.');
      } else if (error.response?.status === 500) {
        toast.error('Server issue. The AI service returned fallback poster.');
      } else {
        toast.error('Failed to generate poster. Please try again.');
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRegenerate = () => {
    handleGenerate();
  };

  const handleRandomStyle = () => {
    const styles = ['minimal', 'modern', 'luxury', 'cyberpunk', 'corporate', 'tech', 'dark', 'pastel', 'nature', 'gradient', 'glassmorphism'];
    const randomStyle = styles[Math.floor(Math.random() * styles.length)];
    setFormData(prev => ({ ...prev, style: randomStyle }));
    toast.info(`Style changed to ${randomStyle}`);
  };

  const handleRandomPrompt = () => {
    const prompts = [
      'Create a modern product launch poster.',
      'Minimal Instagram advertisement.',
      'Professional LinkedIn marketing banner.',
      'Luxury fashion promotional poster.',
      'Tech startup announcement.',
    ];
    const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)];
    setFormData(prev => ({ ...prev, prompt: randomPrompt }));
    toast.info('Random prompt applied');
  };

  const handleVariation = () => {
    handleGenerate();
  };

  const handleDownload = (format: 'png' | 'jpg' | 'pdf') => {
    const target = generatedImage || formData.preview;
    if (target) {
      const link = document.createElement('a');
      link.href = target;
      link.download = `poster.${format}`;
      link.click();
      toast.success(`Downloaded as ${format.toUpperCase()}`);
    } else {
      toast.error('No generated poster available to download');
    }
  };

  const handleCopyPrompt = () => {
    if (formData.prompt) {
      navigator.clipboard.writeText(formData.prompt);
      toast.success('Prompt copied to clipboard');
    }
  };

  const handleCopySettings = () => {
    const settings = JSON.stringify({
      platform: formData.platform,
      style: formData.style,
      aspectRatio: formData.aspectRatio,
      theme: formData.theme,
    }, null, 2);
    navigator.clipboard.writeText(settings);
    toast.success('Settings copied to clipboard');
  };

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 25, 200));
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev - 25, 50));
  };

  const handleFit = () => {
    setZoom(100);
  };

  const handleFullscreen = () => {};

  const isPosterGenerating = isGenerating || generateMutation.isPending;

  useKeyboardShortcut('Enter', handleGenerate, { ctrlKey: true });

  return (
    <WorkspaceLayout
      headerProps={{
        title: '🎨 AI Poster Studio',
        description: 'Create professional, high-resolution social media posters',
        status: 'success',
        statusText: 'AI Ready',
      }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 h-full pb-8">
        {/* Left Control Panel (Form + Prompts + Upload) */}
        <div className="lg:col-span-5 flex flex-col gap-4 overflow-y-auto">
          <PosterInputPanel
            formData={formData}
            onChange={handleFormDataChange}
            onImageUpload={handleImageUpload}
            onImageRemove={handleImageRemove}
            onImageReplace={handleImageReplace}
          />
        </div>

        {/* Right Canvas + Controls Panel */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="flex-1 min-h-[500px]">
            <CreativeCanvas
              image={generatedImage}
              isLoading={isPosterGenerating}
              zoom={zoom}
              onZoomIn={handleZoomIn}
              onZoomOut={handleZoomOut}
              onFit={handleFit}
              onFullscreen={handleFullscreen}
            />
          </div>

          <AiControlsPanel
            isGenerating={isPosterGenerating}
            canGenerate={true}
            onGenerate={handleGenerate}
            onRegenerate={handleRegenerate}
            onRandomStyle={handleRandomStyle}
            onRandomPrompt={handleRandomPrompt}
            onVariation={handleVariation}
            onDownload={handleDownload}
            onCopyPrompt={handleCopyPrompt}
            onCopySettings={handleCopySettings}
            generatedImage={generatedImage}
            generationTime={generationTime}
            prompt={formData.prompt}
            style={formData.style}
            platform={formData.platform}
          />
        </div>
      </div>
    </WorkspaceLayout>
  );
};
