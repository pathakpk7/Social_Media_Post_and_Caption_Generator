import { motion } from 'framer-motion';
import { MessageSquare, Image as ImageIcon, Layers, Layout, Clock, Download } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/utils/cn';
import { Container } from '@/components/layout/container';
import { GlassCard } from '@/components/cards/glass-card';

const features = [
  {
    icon: MessageSquare,
    title: 'AI Captions',
    description: 'Generate engaging captions tailored to your brand voice and target audience',
    path: '/caption',
  },
  {
    icon: ImageIcon,
    title: 'Poster Generation',
    description: 'Create stunning visual content with AI-powered design suggestions',
    path: '/poster',
  },
  {
    icon: Layers,
    title: 'Multiple Platforms',
    description: 'Optimize content for Instagram, LinkedIn, Twitter, and more',
    path: '/studio',
  },
  {
    icon: Layout,
    title: 'Templates',
    description: 'Choose from professionally designed templates for quick results',
    path: '/studio',
  },
  {
    icon: Clock,
    title: 'Content Library',
    description: 'Access all your generated content in one organized place',
    path: '/library',
  },
  {
    icon: Download,
    title: 'Export Ready',
    description: 'Download in multiple formats and sizes for any platform',
    path: '/poster',
  },
];

export const FeatureShowcase = () => {
  const navigate = useNavigate();

  return (
    <section id="features" className="py-24 bg-background-surface/50 border-y border-border/40">
      <Container size="lg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-heading font-bold text-text-primary mb-4">
            Powerful Features
          </h2>
          <p className="text-body text-text-secondary max-w-2xl mx-auto">
            Everything you need to create professional social media content with AI
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isEven = index % 2 === 0;
            
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={cn(
                  isEven ? 'md:translate-y-0' : 'md:translate-y-6'
                )}
              >
                <div onClick={() => navigate(feature.path)} className="cursor-pointer h-full">
                  <GlassCard className="p-6 h-full hover:shadow-card-hover hover:border-primary/40 transition-all duration-300 group">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                    </div>
                    
                    <h3 className="text-title font-semibold text-text-primary mb-2 flex items-center justify-between">
                      {feature.title}
                      <span className="text-caption text-primary opacity-0 group-hover:opacity-100 transition-opacity">Launch →</span>
                    </h3>
                    
                    <p className="text-body text-text-secondary">
                      {feature.description}
                    </p>
                  </GlassCard>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
