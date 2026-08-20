import * as React from 'react';
import { WorkspaceLayout } from '@/components/workspace/workspace-layout';
import { toast } from '@/components/ui/toast';
import { usePreview } from '@/context/preview-context';
import { useCaptionFromKeywords } from '@/hooks/use-caption';
import { CaptionInputPanel } from '@/components/caption/caption-input-panel';
import { CaptionPreviewPanel } from '@/components/caption/caption-preview-panel';
import type { CaptionFormData } from '@/components/caption/caption-input-panel';

export const CaptionPage = () => {
  const { setPreviewData } = usePreview();
  const [generatedCaption, setGeneratedCaption] = React.useState<string | null>(null);
  const [generatedHashtags, setGeneratedHashtags] = React.useState<string | null>(null);
  
  const generateMutation = useCaptionFromKeywords();


  const handleGenerate = async (formData: CaptionFormData) => {
    setPreviewData({ type: 'loading' });
    
    try {
      const result = await generateMutation.mutateAsync({
        keywords: formData.keywords,
        platform: formData.platform,
        tone: formData.tone,
        hashtag_count: formData.hashtagCount,
        caption_length: formData.captionLength,
        emoji_level: formData.emojiLevel,
        call_to_action: formData.callToAction,
        brand_voice: formData.brandVoice,
        custom_instructions: formData.customInstructions,
      });
      
      setGeneratedCaption(result.content || '');
      setGeneratedHashtags(result.hashtags || '');
      
      setPreviewData({ 
        type: 'caption',
        content: {
          caption: result.content || '',
          hashtags: result.hashtags || '',
          platform: formData.platform
        }
      });
      
      toast.success('Caption generated successfully');
    } catch (error: any) {
      setPreviewData({ type: 'error' });
      
      // Handle different error types
      if (error.code === 'ERR_NETWORK' || !error.response) {
        toast.error('Network error. Please check your connection.');
      } else if (error.code === 'ECONNABORTED') {
        toast.error('Request timed out. Please try again.');
      } else if (error.response?.status === 500) {
        toast.error('Server error. The AI service may be unavailable.');
      } else if (error.response?.status === 400) {
        toast.error('Invalid request. Please check your input.');
      } else if (error.response?.status === 429) {
        toast.error('Too many requests. Please wait and try again.');
      } else {
        toast.error('Failed to generate caption. Please try again.');
      }
    }
  };

  const handleCopy = () => {
    if (generatedCaption) {
      const content = generatedCaption + (generatedHashtags ? ' ' + generatedHashtags : '');
      navigator.clipboard.writeText(content);
      toast.success('Copied to clipboard');
    }
  };

  const handleDownload = (format: 'txt' | 'pdf') => {
    if (generatedCaption) {
      const content = generatedCaption + (generatedHashtags ? ' ' + generatedHashtags : '');
      const blob = new Blob([content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `caption.${format}`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success(`Downloaded as ${format.toUpperCase()}`);
    }
  };

  const handleRegenerate = (option: string) => {
    toast.info(`Regenerating with ${option}...`);
    // Regeneration logic will be implemented with modified parameters
  };


  return (
    <WorkspaceLayout
      headerProps={{
        title: '✨ AI Caption Generator',
        description: 'Generate engaging captions using Gemini AI',
        status: 'success',
        statusText: 'AI Ready',
      }}
      toolbarProps={{
        onCopy: handleCopy,
        onExport: () => handleDownload('txt'),
        onReset: () => {
          setGeneratedCaption(null);
          setGeneratedHashtags(null);
          setPreviewData({ type: 'empty' });
        },
      }}
    >
      <CaptionInputPanel 
        onGenerate={handleGenerate}
        isGenerating={generateMutation.isPending}
      />
      
      <CaptionPreviewPanel
        caption={generatedCaption}
        hashtags={generatedHashtags}
        onRegenerate={handleRegenerate}
        onCopy={handleCopy}
        onDownload={handleDownload}
        isLoading={generateMutation.isPending}
      />
    </WorkspaceLayout>
  );
};
