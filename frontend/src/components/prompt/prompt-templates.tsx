import * as React from 'react';
import { motion } from 'framer-motion';
import { WorkspaceCard } from '@/components/workspace/workspace-card';
import { WorkspaceSection } from '@/components/workspace/workspace-section';
import { cn } from '@/utils/cn';

export interface PromptTemplate {
  id: string;
  title: string;
  description: string;
  prompt: string;
  platform: string;
  category: string;
  icon: string;
}

const templates: PromptTemplate[] = [
  {
    id: 'instagram-reel',
    title: 'Instagram Reel',
    description: 'Engaging short-form video content',
    prompt: 'Create an engaging Instagram Reel about [TOPIC] with trending audio, quick cuts, and text overlays. Include a hook in the first 3 seconds, main content with transitions, and a strong call-to-action.',
    platform: 'instagram',
    category: 'video',
    icon: '🎬',
  },
  {
    id: 'instagram-carousel',
    title: 'Instagram Carousel',
    description: 'Multi-slide educational content',
    prompt: 'Create a 5-slide Instagram carousel about [TOPIC]. Slide 1: Hook/title. Slides 2-4: Educational content with key points. Slide 5: Summary and call-to-action. Use consistent branding and visuals.',
    platform: 'instagram',
    category: 'education',
    icon: '📱',
  },
  {
    id: 'linkedin',
    title: 'LinkedIn Post',
    description: 'Professional business content',
    prompt: 'Write a professional LinkedIn post about [TOPIC]. Start with a compelling hook, share valuable insights or personal experience, include relevant statistics or data, and end with a question to encourage engagement. Use proper formatting with line breaks.',
    platform: 'linkedin',
    category: 'business',
    icon: '💼',
  },
  {
    id: 'startup-launch',
    title: 'Startup Launch',
    description: 'Product announcement for startups',
    prompt: 'Create an exciting launch announcement for [PRODUCT/SERVICE]. Highlight the problem it solves, unique value proposition, key features, and early bird offer. Include testimonials or social proof if available. Build anticipation and urgency.',
    platform: 'instagram',
    category: 'marketing',
    icon: '🚀',
  },
  {
    id: 'portfolio',
    title: 'Portfolio Showcase',
    description: 'Creative work presentation',
    prompt: 'Showcase [PROJECT/WORK] with a compelling narrative. Describe the challenge, your approach, the solution, and results. Include behind-the-scenes insights, process highlights, and client feedback. Make it personal and authentic.',
    platform: 'instagram',
    category: 'creative',
    icon: '🎨',
  },
  {
    id: 'travel',
    title: 'Travel Content',
    description: 'Destination or travel experience',
    prompt: 'Share an engaging travel story about [DESTINATION]. Include vivid sensory details, practical tips, hidden gems, and personal experiences. Mix inspiration with useful information. Encourage interaction with questions.',
    platform: 'instagram',
    category: 'lifestyle',
    icon: '✈️',
  },
  {
    id: 'marketing',
    title: 'Marketing Campaign',
    description: 'Product or service promotion',
    prompt: 'Create a marketing campaign for [PRODUCT/SERVICE]. Define target audience, key benefits, unique selling points, and call-to-action. Include emotional appeal, social proof, and urgency elements. Optimize for the chosen platform.',
    platform: 'facebook',
    category: 'marketing',
    icon: '📢',
  },
  {
    id: 'education',
    title: 'Educational Post',
    description: 'Knowledge-sharing content',
    prompt: 'Create an educational post about [TOPIC]. Break down complex concepts into digestible points. Use examples, analogies, and visual descriptions. Include a "did you know" fact and encourage sharing. Make it actionable.',
    platform: 'linkedin',
    category: 'education',
    icon: '📚',
  },
  {
    id: 'photography',
    title: 'Photography Showcase',
    description: 'Visual art presentation',
    prompt: 'Present a photography series about [THEME]. Describe the technical approach, creative vision, and story behind each image. Include camera settings, lighting techniques, and post-processing insights. Engage with photography community.',
    platform: 'instagram',
    category: 'creative',
    icon: '📸',
  },
  {
    id: 'coffee',
    title: 'Coffee Shop',
    description: 'Cafe or coffee content',
    prompt: 'Create content for [COFFEE SHOP/PRODUCT]. Highlight the origin story, brewing methods, flavor notes, and atmosphere. Include customer experiences, behind-the-scenes, and coffee education. Build community around coffee culture.',
    platform: 'instagram',
    category: 'lifestyle',
    icon: '☕',
  },
  {
    id: 'fitness',
    title: 'Fitness Content',
    description: 'Health and wellness posts',
    prompt: 'Create fitness content about [TOPIC]. Include workout tips, motivation, proper form guidance, and nutrition advice. Share personal journey or client transformations. Encourage consistency and healthy habits. Make it inspiring and achievable.',
    platform: 'instagram',
    category: 'lifestyle',
    icon: '💪',
  },
  {
    id: 'coding',
    title: 'Tech/Coding',
    description: 'Programming and development',
    prompt: 'Share technical content about [TECH TOPIC]. Explain concepts clearly with code examples. Include best practices, common pitfalls, and learning resources. Engage developer community with questions and discussions. Make it practical and valuable.',
    platform: 'linkedin',
    category: 'technology',
    icon: '💻',
  },
  {
    id: 'technology',
    title: 'Tech News',
    description: 'Latest tech trends and updates',
    prompt: 'Cover [TECH TOPIC] with analysis and insights. Explain why it matters, potential impact, and future implications. Include expert opinions and data. Make complex tech accessible to broader audience. Encourage discussion.',
    platform: 'twitter',
    category: 'technology',
    icon: '🔧',
  },
  {
    id: 'business',
    title: 'Business Tips',
    description: 'Entrepreneurship and growth',
    prompt: 'Share business insights about [TOPIC]. Include actionable advice, real-world examples, and lessons learned. Address pain points and offer solutions. Build authority and trust. Encourage networking and collaboration.',
    platform: 'linkedin',
    category: 'business',
    icon: '📈',
  },
  {
    id: 'product-launch',
    title: 'Product Launch',
    description: 'New product announcement',
    prompt: 'Announce [NEW PRODUCT] with excitement. Highlight key features, benefits, and what makes it unique. Include launch offer, availability details, and call-to-action. Use scarcity and urgency tactics appropriately.',
    platform: 'instagram',
    category: 'marketing',
    icon: '🎁',
  },
];

const categories = ['all', 'marketing', 'education', 'business', 'creative', 'lifestyle', 'technology', 'video'];

interface PromptTemplatesProps {
  onSelectTemplate?: (template: PromptTemplate) => void;
}

export const PromptTemplates = ({ onSelectTemplate }: PromptTemplatesProps) => {
  const [selectedCategory, setSelectedCategory] = React.useState('all');
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredTemplates = React.useMemo(() => {
    return templates.filter(template => {
      const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;
      const matchesSearch = template.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           template.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleSelect = (template: PromptTemplate) => {
    onSelectTemplate?.(template);
  };

  return (
    <WorkspaceCard padding="lg">
      <WorkspaceSection 
        title="Prompt Templates" 
        description="Pre-built templates for quick starts"
      >
        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-4">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                'px-4 py-2 rounded-lg text-small font-medium transition-all capitalize',
                selectedCategory === category
                  ? 'bg-primary text-white'
                  : 'bg-card border border-border hover:border-primary'
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Search */}
        <input
          type="text"
          placeholder="Search templates..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-2 rounded-lg bg-card border border-border text-body text-text-primary placeholder:text-text-muted mb-4 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
        />

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredTemplates.map((template) => (
            <motion.button
              key={template.id}
              type="button"
              onClick={() => handleSelect(template)}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="p-4 rounded-xl bg-card border-2 border-border hover:border-primary text-left transition-all"
            >
              <div className="text-2xl mb-2">{template.icon}</div>
              <div className="text-small font-medium text-text-primary mb-1">
                {template.title}
              </div>
              <div className="text-caption text-text-secondary mb-2">
                {template.description}
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-primary/10 text-primary text-caption rounded-full capitalize">
                  {template.platform}
                </span>
                <span className="text-caption text-text-muted capitalize">
                  {template.category}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </WorkspaceSection>
    </WorkspaceCard>
  );
};
