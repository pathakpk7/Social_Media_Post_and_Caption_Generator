import * as React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { Check, AlertCircle, Info, TrendingUp } from 'lucide-react';

interface PromptAnalysis {
  score: number;
  completeness: number;
  clarity: number;
  specificity: number;
  platform: string | null;
  audience: string | null;
  suggestions: string[];
}

const analyzePrompt = (prompt: string): PromptAnalysis => {
  const text = prompt.trim();
  const wordCount = text.split(/\s+/).length;
  
  // Base score calculation
  let score = 0;
  let completeness = 0;
  let clarity = 0;
  let specificity = 0;
  const suggestions: string[] = [];

  // Length analysis
  if (wordCount >= 10) score += 20;
  if (wordCount >= 20) score += 10;
  if (wordCount >= 30) score += 10;
  if (wordCount < 10) {
    suggestions.push('Add more detail to your prompt for better results');
  }

  // Completeness checks
  if (text.length > 50) completeness += 30;
  if (text.includes('for') || text.includes('about') || text.includes('create')) completeness += 20;
  if (text.includes('with') || text.includes('including')) completeness += 20;
  if (completeness < 50) {
    suggestions.push('Include what you want to create (e.g., "create a post about...")');
  }

  // Clarity checks
  if (!text.includes('etc') && !text.includes('stuff') && !text.includes('things')) clarity += 30;
  if (text.split(/[.!?]/).length >= 2) clarity += 20;
  if (clarity < 50) {
    suggestions.push('Be more specific - avoid vague terms like "stuff" or "things"');
  }

  // Specificity checks
  const specificKeywords = ['instagram', 'linkedin', 'facebook', 'twitter', 'reel', 'carousel', 'post', 'story', 'professional', 'casual', 'funny', 'inspiring'];
  const hasSpecificKeyword = specificKeywords.some(keyword => text.toLowerCase().includes(keyword));
  if (hasSpecificKeyword) specificity += 40;
  if (text.includes('target') || text.includes('audience') || text.includes('for')) specificity += 30;
  if (specificity < 50) {
    suggestions.push('Specify the platform or target audience');
  }

  // Platform detection
  const platformMatch = text.match(/instagram|linkedin|facebook|twitter|x|pinterest|youtube|threads/i);
  const platform = platformMatch ? platformMatch[0].toLowerCase() : null;

  // Audience detection
  const audienceMatch = text.match(/for (?:\w+\s+)*\w+|target|audience|professionals|students|teens|parents/i);
  const audience = audienceMatch ? audienceMatch[0].toLowerCase() : null;

  // Calculate final score
  score = Math.min(100, score + completeness + clarity + specificity);
  completeness = Math.min(100, completeness);
  clarity = Math.min(100, clarity);
  specificity = Math.min(100, specificity);

  // Add more suggestions based on analysis
  if (!platform) {
    suggestions.push('Specify the platform (Instagram, LinkedIn, etc.)');
  }
  if (!audience && specificity < 70) {
    suggestions.push('Define your target audience');
  }
  if (!text.includes('tone') && !text.includes('style') && !text.includes('voice')) {
    suggestions.push('Consider specifying the tone or style');
  }

  return {
    score,
    completeness,
    clarity,
    specificity,
    platform,
    audience,
    suggestions,
  };
};

interface PromptScoreProps {
  prompt: string;
  showDetails?: boolean;
}

export const PromptScore = ({ prompt, showDetails = false }: PromptScoreProps) => {
  const analysis = React.useMemo(() => analyzePrompt(prompt), [prompt]);

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-danger';
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'bg-success';
    if (score >= 60) return 'bg-warning';
    return 'bg-danger';
  };

  if (!prompt.trim()) {
    return (
      <div className="p-4 rounded-xl bg-card border-2 border-border">
        <div className="flex items-center gap-2 text-text-muted">
          <Info className="w-4 h-4" />
          <span className="text-small">Start typing to analyze your prompt</span>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 rounded-xl bg-card border-2 border-border space-y-4">
      {/* Overall Score */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TrendingUp className={cn('w-5 h-5', getScoreColor(analysis.score))} />
          <span className="text-small font-medium text-text-primary">Prompt Score</span>
        </div>
        <div className={cn('text-title font-bold', getScoreColor(analysis.score))}>
          {analysis.score}%
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-2 bg-border rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${analysis.score}%` }}
          transition={{ duration: 0.5 }}
          className={cn('h-full rounded-full', getScoreBg(analysis.score))}
        />
      </div>

      {/* Detected Info */}
      {(analysis.platform || analysis.audience) && (
        <div className="flex flex-wrap gap-2">
          {analysis.platform && (
            <span className="px-3 py-1 bg-primary/10 text-primary text-caption rounded-full capitalize">
              Platform: {analysis.platform}
            </span>
          )}
          {analysis.audience && (
            <span className="px-3 py-1 bg-primary/10 text-primary text-caption rounded-full">
              Audience detected
            </span>
          )}
        </div>
      )}

      {/* Detailed Metrics */}
      {showDetails && (
        <div className="space-y-3 pt-3 border-t border-border">
          <div>
            <div className="flex justify-between text-small mb-1">
              <span className="text-text-muted">Completeness</span>
              <span className={cn('font-medium', getScoreColor(analysis.completeness))}>
                {analysis.completeness}%
              </span>
            </div>
            <div className="h-1.5 bg-border rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${analysis.completeness}%` }}
                className={cn('h-full', getScoreBg(analysis.completeness))}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-small mb-1">
              <span className="text-text-muted">Clarity</span>
              <span className={cn('font-medium', getScoreColor(analysis.clarity))}>
                {analysis.clarity}%
              </span>
            </div>
            <div className="h-1.5 bg-border rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${analysis.clarity}%` }}
                className={cn('h-full', getScoreBg(analysis.clarity))}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-small mb-1">
              <span className="text-text-muted">Specificity</span>
              <span className={cn('font-medium', getScoreColor(analysis.specificity))}>
                {analysis.specificity}%
              </span>
            </div>
            <div className="h-1.5 bg-border rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${analysis.specificity}%` }}
                className={cn('h-full', getScoreBg(analysis.specificity))}
              />
            </div>
          </div>
        </div>
      )}

      {/* Suggestions */}
      {analysis.suggestions.length > 0 && (
        <div className="pt-3 border-t border-border">
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle className="w-4 h-4 text-warning" />
            <span className="text-small font-medium text-text-primary">Suggestions</span>
          </div>
          <ul className="space-y-1">
            {analysis.suggestions.map((suggestion, index) => (
              <li key={index} className="text-caption text-text-secondary flex items-start gap-2">
                <span className="text-primary">•</span>
                {suggestion}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Success Message */}
      {analysis.score >= 80 && analysis.suggestions.length === 0 && (
        <div className="flex items-center gap-2 text-success">
          <Check className="w-4 h-4" />
          <span className="text-small">Great prompt! Ready to generate.</span>
        </div>
      )}
    </div>
  );
};
