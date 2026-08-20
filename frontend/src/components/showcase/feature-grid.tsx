import { motion } from 'framer-motion';
import { Cpu, Zap, Award, FileText, History, Smartphone, Moon, Layers } from 'lucide-react';
import { Container } from '@/components/layout/container';
import { GlassCard } from '@/components/cards/glass-card';

const gridFeatures = [
  {
    icon: Cpu,
    title: 'AI Powered',
    description: 'Advanced AI models for intelligent content generation',
  },
  {
    icon: Zap,
    title: 'Fast Generation',
    description: 'Create content in seconds, not hours',
  },
  {
    icon: Award,
    title: 'Professional Quality',
    description: 'Premium output that matches professional standards',
  },
  {
    icon: FileText,
    title: 'Export Ready',
    description: 'Download in multiple formats for any platform',
  },
  {
    icon: History,
    title: 'Prompt Templates',
    description: 'Pre-built templates for quick content creation',
  },
  {
    icon: Layers,
    title: 'History',
    description: 'Access all your generated content in one place',
  },
  {
    icon: Smartphone,
    title: 'Responsive',
    description: 'Works seamlessly on any device',
  },
  {
    icon: Moon,
    title: 'Dark Mode',
    description: 'Beautiful dark theme for comfortable viewing',
  },
];

export const FeatureGrid = () => {
  return (
    <section id="about" className="py-24 bg-background-surface/50 scroll-mt-20">
      <Container size="lg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-heading font-bold text-text-primary mb-4">
            Everything You Need
          </h2>
          <p className="text-body text-text-secondary max-w-2xl mx-auto">
            Built with modern technology and designed for excellence
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {gridFeatures.map((feature, index) => {
            const Icon = feature.icon;
            
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                whileHover={{ y: -4 }}
              >
                <GlassCard className="p-6 h-full group hover:shadow-glow transition-all duration-300">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  
                  <h3 className="text-title font-semibold text-text-primary mb-2">
                    {feature.title}
                  </h3>
                  
                  <p className="text-body text-text-secondary text-small">
                    {feature.description}
                  </p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
