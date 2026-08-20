import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WorkspaceLayout } from '@/components/workspace/workspace-layout';
import { toast } from '@/components/ui/toast';
import { useKeyboardShortcut } from '@/hooks/use-keyboard-shortcuts';
import { useCaptionFromKeywords } from '@/hooks/use-caption';
import { useImageFromCaption } from '@/hooks/use-image';
import { usePromptLibrary } from '@/hooks/prompt/use-prompt-library';
import { useBrandKit } from '@/hooks/use-brand-kit';
import { StudioStepper } from '@/components/studio/studio-stepper';
import { StudioIdeaInput } from '@/components/studio/studio-idea-input';
import { StudioPlatformSelector } from '@/components/studio/studio-platform-selector';
import { StudioContentTypeSelector } from '@/components/studio/studio-content-type-selector';
import { StudioAdvancedOptions } from '@/components/studio/studio-advanced-options';
import { StudioGenerationTimeline } from '@/components/studio/studio-generation-timeline';
import { StudioResults } from '@/components/studio/studio-results';
import { StudioQuickActions } from '@/components/studio/studio-quick-actions';
import { PromptScore } from '@/components/prompt/prompt-score';
import { CharacterCounter } from '@/components/prompt/character-counter';
import { PromptLibrary } from '@/components/prompt/prompt-library';
import { PromptTemplates } from '@/components/prompt/prompt-templates';

type ContentType = 'caption' | 'poster' | 'both';
type GenerationStep = 'idea' | 'platform' | 'content' | 'generation' | 'results';

interface StudioFormData {
  idea: string;
  platform: string;
  contentType: ContentType;
  tone: string;
  language: string;
  audience: string;
  captionLength: string;
  emojiLevel: string;
  hashtagCount: string;
  callToAction: string;
  brandVoice?: string;
  customInstructions?: string;
  posterStyle: string;
  aspectRatio: string;
  theme: string;
}

const generationStages = [
  { id: 'analyzing', label: 'Analyzing Prompt', icon: '🔍' },
  { id: 'caption', label: 'Creating Caption', icon: '✍️' },
  { id: 'hashtags', label: 'Generating Hashtags', icon: '#️⃣' },
  { id: 'poster', label: 'Designing Poster', icon: '🎨' },
  { id: 'optimizing', label: 'Optimizing Content', icon: '⚡' },
  { id: 'finalizing', label: 'Finalizing', icon: '✨' },
];

export const StudioPage = () => {
  const [currentStep, setCurrentStep] = React.useState<GenerationStep>('idea');
  const [showPromptLibrary, setShowPromptLibrary] = React.useState(false);
  const [showTemplates, setShowTemplates] = React.useState(false);
  const [selectedBrandKitId, setSelectedBrandKitId] = React.useState<string | null>(null);
  
  const initialFormData: StudioFormData = {
    idea: '',
    platform: 'instagram',
    contentType: 'both',
    tone: 'professional',
    language: 'english',
    audience: 'general',
    captionLength: 'medium',
    emojiLevel: 'medium',
    hashtagCount: '5',
    callToAction: '',
    brandVoice: '',
    customInstructions: '',
    posterStyle: 'modern',
    aspectRatio: '1:1',
    theme: 'vibrant',
  };

  const [formData, setFormData] = React.useState<StudioFormData>(initialFormData);

  const [currentStage, setCurrentStage] = React.useState(0);
  const [generatedCaption, setGeneratedCaption] = React.useState<string | null>(null);
  const [generatedHashtags, setGeneratedHashtags] = React.useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = React.useState<string | null>(null);

  const captionMutation = useCaptionFromKeywords();
  const imageMutation = useImageFromCaption();
  const { addPrompt: savePrompt } = usePromptLibrary();
  const { brandKits, getBrandKit } = useBrandKit();

  const isGenerating = captionMutation.isPending || imageMutation.isPending;

  // Update form data
  const handleFormDataChange = (data: Partial<StudioFormData>) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  React.useEffect(() => {
    let interval: number;
    if (isGenerating && currentStage < generationStages.length - 1) {
      interval = setInterval(() => {
        setCurrentStage(prev => Math.min(prev + 1, generationStages.length - 1));
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [isGenerating, currentStage]);

  const handleGenerate = async () => {
    if (!formData.idea.trim()) {
      toast.error('Please enter your idea');
      return;
    }

    setCurrentStep('generation');
    setCurrentStage(0);
    try {
      // Generate caption if needed
      if (formData.contentType === 'caption' || formData.contentType === 'both') {
        setCurrentStage(1);
        const captionResult = await captionMutation.mutateAsync({
          keywords: formData.idea,
          platform: formData.platform,
          tone: formData.tone,
          hashtag_count: formData.hashtagCount,
          caption_length: formData.captionLength,
          emoji_level: formData.emojiLevel,
          call_to_action: formData.callToAction,
          brand_voice: formData.brandVoice,
          custom_instructions: formData.customInstructions,
        });
        
        const captionText = captionResult.content || captionResult.data?.caption || '';
        const hashtagsText = captionResult.hashtags || (captionResult.data as any)?.hashtags || '';
        setGeneratedCaption(captionText);
        setGeneratedHashtags(hashtagsText);
      }

      // Generate image if needed
      if (formData.contentType === 'poster' || formData.contentType === 'both') {
        setCurrentStage(3);
        const imageResult = await imageMutation.mutateAsync({
          caption: formData.idea,
        });
        
        const rawImg = imageResult.data?.image_base64;
        if (rawImg) {
          const formattedImg = rawImg.startsWith('data:')
            ? rawImg
            : `data:image/png;base64,${rawImg}`;
          setGeneratedImage(formattedImg);
        }
      }

      setCurrentStage(generationStages.length - 1);
      
      setTimeout(() => {
        setCurrentStep('results');
        toast.success('Campaign generated successfully');
      }, 500);
    } catch (error: any) {
      setCurrentStep('idea');
      if (error.code === 'ERR_NETWORK' || !error.response) {
        toast.error('Network error. Please check your connection.');
      } else if (error.response?.status === 500) {
        toast.error('Server error. The AI service may be unavailable.');
      } else {
        toast.error('Failed to generate campaign. Please try again.');
      }
    }
  };

  const handleStepChange = (step: GenerationStep) => {
    if (step === 'results' && !generatedCaption && !generatedImage) {
      return;
    }
    setCurrentStep(step);
  };


  const handleCopyCaption = () => {
    if (generatedCaption) {
      const content = generatedCaption + (generatedHashtags ? ' ' + generatedHashtags : '');
      navigator.clipboard.writeText(content);
      toast.success('Caption copied to clipboard');
    }
  };

  const handleCopyHashtags = () => {
    if (generatedHashtags) {
      navigator.clipboard.writeText(generatedHashtags);
      toast.success('Hashtags copied to clipboard');
    }
  };

  const handleDownloadPoster = (format: 'png' | 'jpg') => {
    if (generatedImage) {
      const link = document.createElement('a');
      link.href = generatedImage;
      link.download = `poster.${format}`;
      link.click();
      toast.success(`Downloaded as ${format.toUpperCase()}`);
    }
  };

  const handleDownloadCampaign = () => {
    toast.info('Campaign package download coming soon');
  };

  const handleGenerateAgain = () => {
    setGeneratedCaption(null);
    setGeneratedHashtags(null);
    setGeneratedImage(null);
    setCurrentStep('idea');
  };

  const handleSelectBrandKit = (brandKitId: string) => {
    setSelectedBrandKitId(brandKitId);
    const brandKit = getBrandKit(brandKitId);
    if (brandKit) {
      handleFormDataChange({
        tone: brandKit.brandVoice.toLowerCase(),
        audience: brandKit.targetAudience,
        callToAction: brandKit.defaultCTA,
        emojiLevel: brandKit.defaultEmojiLevel,
        hashtagCount: brandKit.defaultHashtagCount,
        captionLength: brandKit.preferredCaptionLength,
        posterStyle: brandKit.defaultPosterStyle,
        theme: brandKit.defaultPosterStyle,
      });
      toast.success(`Brand kit "${brandKit.name}" applied`);
    }
  };

  const handleClearBrandKit = () => {
    setSelectedBrandKitId(null);
    handleFormDataChange({
      tone: 'professional',
      audience: 'general',
      callToAction: '',
      emojiLevel: 'medium',
      hashtagCount: '5',
      captionLength: 'medium',
      posterStyle: 'modern',
      theme: 'vibrant',
    });
  };

  const handleSavePrompt = () => {
    if (formData.idea.trim()) {
      savePrompt(
        formData.idea.slice(0, 50) + (formData.idea.length > 50 ? '...' : ''),
        formData.idea,
        formData.platform,
        [formData.contentType, formData.tone]
      );
      toast.success('Prompt saved to library');
    }
  };

  // Keyboard shortcuts
  useKeyboardShortcut('Enter', handleGenerate, { ctrlKey: true });
  useKeyboardShortcut('s', handleSavePrompt, { ctrlKey: true });
  useKeyboardShortcut('k', () => setShowPromptLibrary(prev => !prev), { ctrlKey: true });
  useKeyboardShortcut('t', () => setShowTemplates(prev => !prev), { ctrlKey: true });

  return (
    <WorkspaceLayout
      headerProps={{
        title: "✨ AI Social Studio",
        description: "Create complete social media campaigns using AI",
        status: "success",
        statusText: "Gemini Connected • HuggingFace Connected • Backend Online",
        actions: (
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowPromptLibrary(true)}
              className="px-3 py-1.5 bg-card hover:bg-card/80 border border-border rounded-lg text-small text-text-primary transition-colors flex items-center gap-1.5"
              title="Prompt Library (Ctrl+K)"
            >
              <span>📚</span> Prompt Library
            </button>
            <button
              onClick={() => setShowTemplates(true)}
              className="px-3 py-1.5 bg-card hover:bg-card/80 border border-border rounded-lg text-small text-text-primary transition-colors flex items-center gap-1.5"
              title="Templates (Ctrl+T)"
            >
              <span>📋</span> Templates
            </button>
            {brandKits.length > 0 && (
              <button
                onClick={() => setShowPromptLibrary(true)}
                className="p-2 hover:bg-card rounded-lg transition-colors"
                title="Brand Kits"
              >
                🎨
              </button>
            )}
          </div>
        )
      }}
    >

        {/* Stepper */}
        <div className="px-4 py-3 mb-4 border-b border-border bg-card/50">
          <StudioStepper currentStep={currentStep} onStepChange={handleStepChange} />
        </div>

        <AnimatePresence mode="wait">
            {currentStep === 'idea' && (
              <motion.div
                key="idea"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="max-w-4xl mx-auto space-y-6"
              >
                <StudioIdeaInput
                  idea={formData.idea}
                  onChange={(idea) => handleFormDataChange({ idea })}
                  onNext={() => setCurrentStep('platform')}
                />
                
                {/* Prompt Intelligence */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <PromptScore prompt={formData.idea} showDetails={false} />
                  <CharacterCounter text={formData.idea} platform={formData.platform} />
                </div>

                {/* Brand Kit Selection */}
                {brandKits.length > 0 && (
                  <div className="p-4 rounded-xl bg-card border-2 border-border">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-small font-medium text-text-primary">Brand Kit</h4>
                      {selectedBrandKitId && (
                        <button
                          onClick={handleClearBrandKit}
                          className="text-caption text-text-muted hover:text-danger transition-colors"
                        >
                          Clear
                        </button>
                      )}
                    </div>
                    {selectedBrandKitId ? (
                      <div className="flex items-center gap-3">
                        {getBrandKit(selectedBrandKitId)?.logo && (
                          <img
                            src={getBrandKit(selectedBrandKitId)?.logo}
                            alt="Brand Logo"
                            className="w-8 h-8 rounded-lg object-cover"
                          />
                        )}
                        <span className="text-small text-text-primary">
                          {getBrandKit(selectedBrandKitId)?.name}
                        </span>
                        <span className="px-2 py-1 bg-primary/10 text-primary text-caption rounded-full">
                          Applied
                        </span>
                      </div>
                    ) : (
                      <select
                        value=""
                        onChange={(e) => e.target.value && handleSelectBrandKit(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg bg-card border-2 border-border text-body text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      >
                        <option value="">Select a brand kit...</option>
                        {brandKits.map(kit => (
                          <option key={kit.id} value={kit.id}>{kit.name}</option>
                        ))}
                      </select>
                    )}
                  </div>
                )}

                <div className="text-caption text-text-muted text-center pt-2">
                  Draft active • Ready to generate
                </div>
              </motion.div>
            )}

            {currentStep === 'platform' && (
              <motion.div
                key="platform"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="max-w-4xl mx-auto space-y-6"
              >
                <StudioPlatformSelector
                  platform={formData.platform}
                  onChange={(platform) => handleFormDataChange({ platform })}
                  onNext={() => setCurrentStep('content')}
                  onBack={() => setCurrentStep('idea')}
                />
              </motion.div>
            )}

            {currentStep === 'content' && (
              <motion.div
                key="content"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="max-w-4xl mx-auto space-y-6"
              >
                <StudioContentTypeSelector
                  contentType={formData.contentType}
                  onChange={(contentType) => handleFormDataChange({ contentType })}
                  onNext={() => setCurrentStep('generation')}
                  onBack={() => setCurrentStep('platform')}
                />

                <StudioAdvancedOptions
                  formData={formData}
                  onChange={handleFormDataChange}
                />
              </motion.div>
            )}

            {currentStep === 'generation' && (
              <motion.div
                key="generation"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="max-w-2xl mx-auto"
              >
                <StudioGenerationTimeline
                  stages={generationStages}
                  currentStage={currentStage}
                  isComplete={currentStage === generationStages.length - 1}
                />
              </motion.div>
            )}

            {currentStep === 'results' && (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="max-w-6xl mx-auto space-y-6"
              >
                <StudioResults
                  caption={generatedCaption}
                  hashtags={generatedHashtags}
                  image={generatedImage}
                  platform={formData.platform}
                  contentType={formData.contentType}
                />

                <StudioQuickActions
                  onCopyCaption={handleCopyCaption}
                  onCopyHashtags={handleCopyHashtags}
                  onDownloadPoster={handleDownloadPoster}
                  onDownloadCampaign={handleDownloadCampaign}
                  onGenerateAgain={handleGenerateAgain}
                  hasCaption={!!generatedCaption}
                  hasImage={!!generatedImage}
                />
              </motion.div>
            )}
          </AnimatePresence>

        {/* Generate Button (Fixed at bottom for idea/platform/content steps) */}
        {['idea', 'platform', 'content'].includes(currentStep) && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent"
          >
            <div className="max-w-4xl mx-auto">
              <button
                onClick={handleGenerate}
                disabled={!formData.idea.trim() || isGenerating}
                className="w-full py-4 px-6 bg-gradient-to-r from-primary to-secondary rounded-xl text-white font-semibold text-lg shadow-glow hover:shadow-glow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isGenerating ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Generating Campaign...
                  </>
                ) : (
                  <>
                    <span className="text-xl">✨</span>
                    Generate AI Campaign
                  </>
                )}
              </button>
            </div>
          </motion.div>
        )}

      {/* Prompt Library Modal */}
      <AnimatePresence>
        {showPromptLibrary && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowPromptLibrary(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-2xl w-full max-h-[80vh] overflow-hidden"
            >
              <PromptLibrary
                onSelectPrompt={(prompt) => {
                  handleFormDataChange({ idea: prompt.content });
                  setShowPromptLibrary(false);
                  toast.success('Prompt loaded from library');
                }}
                onClose={() => setShowPromptLibrary(false)}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Templates Modal */}
      <AnimatePresence>
        {showTemplates && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowTemplates(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full max-h-[80vh] overflow-y-auto"
            >
              <PromptTemplates
                onSelectTemplate={(template) => {
                  handleFormDataChange({ idea: template.prompt });
                  setShowTemplates(false);
                  toast.success('Template loaded');
                }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </WorkspaceLayout>
  );
};
