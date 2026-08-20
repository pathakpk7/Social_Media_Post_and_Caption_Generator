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
    useBrandKit: false,
    customInstructions: '',
  });
  const [generatedImage, setGeneratedImage] = React.useState<string | null>(null);
  const [zoom, setZoom] = React.useState(100);
  const [generationTime, setGenerationTime] = React.useState<number>(0);
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [errorState, setErrorState] = React.useState<string | null>(null);

  const generateMutation = useImageFromCaption();

  const handleImageUpload = async (file: File) => {
    setFormData((prev) => ({ ...prev, image: file }));

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData((prev) => ({ ...prev, preview: reader.result as string }));
    };
    reader.readAsDataURL(file);

    toast.success('Reference image uploaded successfully');
  };

  const handleImageRemove = () => {
    setFormData((prev) => ({ ...prev, image: null, preview: null }));
    toast.info('Reference image removed');
  };

  const handleFormDataChange = (data: Partial<PosterFormData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const handleImageReplace = (file: File) => {
    handleImageUpload(file);
  };

  const handleGenerate = async (refinementStyle?: string) => {
    setErrorState(null);
    const activeStyle = refinementStyle || formData.style;
    if (refinementStyle) {
      setFormData((prev) => ({ ...prev, style: refinementStyle }));
    }

    const activePrompt = formData.prompt.trim() || 'Modern AI social media advertisement poster graphic';
    if (!formData.prompt.trim()) {
      setFormData((prev) => ({ ...prev, prompt: activePrompt }));
    }

    const startTime = Date.now();
    setIsGenerating(true);

    try {
      let result;
      if (formData.image) {
        result = await imageApi.fromUploadedImage(
          formData.image,
          activePrompt,
          activeStyle,
          formData.platform
        );
      } else {
        result = await generateMutation.mutateAsync({
          caption: activePrompt,
          platform: formData.platform,
          style: activeStyle,
        });
      }

      const rawImage = result.data?.image_base64;
      if (rawImage) {
        const imageUri = rawImage.startsWith('data:')
          ? rawImage
          : `data:image/png;base64,${rawImage}`;
        setGeneratedImage(imageUri);

        // Auto-save to Content Library
        try {
          addAsset({
            type: 'poster',
            title: `${activeStyle.toUpperCase()} Poster (${formData.platform})`,
            content: activePrompt,
            thumbnail: imageUri,
            platform: formData.platform,
            tags: ['Poster', activeStyle, formData.platform],
            isFavorite: false,
          });
        } catch (e) {
          console.warn('Could not save poster to content library:', e);
        }
        toast.success('Poster generated successfully');
      } else {
        setErrorState('Server returned empty image payload.');
      }
      setGenerationTime((Date.now() - startTime) / 1000);
    } catch (error: any) {
      console.error('Poster generation error:', error);
      const errMsg = error.response?.data?.detail || error.message || 'Failed to generate poster.';
      setErrorState(errMsg);
      toast.error('Failed to generate poster. Please retry.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRegenerate = (refinementStyle?: string) => {
    handleGenerate(refinementStyle);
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
    const settings = JSON.stringify(
      {
        platform: formData.platform,
        style: formData.style,
        aspectRatio: formData.aspectRatio,
        theme: formData.theme,
        useBrandKit: formData.useBrandKit,
      },
      null,
      2
    );
    navigator.clipboard.writeText(settings);
    toast.success('Settings copied to clipboard');
  };

  const handleUseAgain = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    toast.info('Configuration restored. You can now edit and generate again.');
  };

  const handlePromptSelect = (promptText: string) => {
    setFormData((prev) => ({ ...prev, prompt: promptText }));
    toast.info('Sample prompt selected');
  };

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev + 25, 200));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev - 25, 50));
  };

  const handleFit = () => {
    setZoom(100);
  };

  const isPosterGenerating = isGenerating || generateMutation.isPending;

  useKeyboardShortcut('Enter', () => handleGenerate(), { ctrlKey: true });

  return (
    <WorkspaceLayout
      headerProps={{
        title: '🎨 AI Poster Studio',
        description: 'Turn ideas into scroll-stopping social media poster graphics',
        status: 'success',
        statusText: 'AI Ready',
      }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 h-full pb-12">
        {/* Left Creation Controls (Desktop 5 Cols / Mobile Stacked) */}
        <div className="lg:col-span-5 flex flex-col gap-6 overflow-y-auto pr-1">
          <PosterInputPanel
            formData={formData}
            onChange={handleFormDataChange}
            onImageUpload={handleImageUpload}
            onImageRemove={handleImageRemove}
            onImageReplace={handleImageReplace}
            onGenerate={() => handleGenerate()}
            isGenerating={isPosterGenerating}
          />
        </div>

        {/* Right Creative Canvas Hero + Result Actions (Desktop 7 Cols) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex-1 min-h-[500px]">
            <CreativeCanvas
              image={generatedImage}
              isLoading={isPosterGenerating}
              error={errorState}
              onRetry={() => handleGenerate()}
              zoom={zoom}
              onZoomIn={handleZoomIn}
              onZoomOut={handleZoomOut}
              onFit={handleFit}
              onPromptSelect={handlePromptSelect}
            />
          </div>

          <AiControlsPanel
            isGenerating={isPosterGenerating}
            generatedImage={generatedImage}
            generationTime={generationTime}
            prompt={formData.prompt}
            style={formData.style}
            platform={formData.platform}
            onRegenerate={handleRegenerate}
            onDownload={handleDownload}
            onCopyPrompt={handleCopyPrompt}
            onCopySettings={handleCopySettings}
            onUseAgain={handleUseAgain}
          />
        </div>
      </div>
    </WorkspaceLayout>
  );
};
