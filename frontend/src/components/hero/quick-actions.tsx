import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FileText, Image, Sparkles, ArrowRight } from 'lucide-react';
import { cn } from '@/utils/cn';
import { Container } from '@/components/layout/container';
import { GlassCard } from '@/components/cards/glass-card';

const quickActions = [
  {
    icon: FileText,
    title: 'Caption Generator',
    description: 'Generate engaging captions for social media with AI',
    href: '/caption',
    color: 'from-primary to-primary-600',
  },
  {
    icon: Image,
    title: 'Poster Generator',
    description: 'Create stunning visual content for your posts',
    href: '/poster',
    color: 'from-secondary to-secondary-600',
  },
  {
    icon: Sparkles,
    title: 'AI Studio',
    description: 'Advanced AI tools for content creation',
    href: '/studio',
    color: 'from-success to-success-600',
  },
];

export const QuickActions = () => {
  return (
    <section className="py-24 relative">
      <Container size="lg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-heading font-bold text-text-primary mb-4">
            Quick Actions
          </h2>
          <p className="text-body text-text-secondary max-w-2xl mx-auto">
            Start creating content with our powerful AI tools
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            
            return (
              <motion.div
                key={action.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link to={action.href}>
                  <GlassCard
                    variant="gradient"
                    glow
                    className="group relative p-8 h-full transition-all duration-300 hover:scale-[1.02]"
                  >
                    <div className="relative z-10">
                      <div className={cn(
                        'w-14 h-14 rounded-xl bg-gradient-to-br flex items-center justify-center mb-6',
                        action.color
                      )}>
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      
                      <h3 className="text-title font-semibold text-text-primary mb-3 group-hover:text-primary transition-colors">
                        {action.title}
                      </h3>
                      
                      <p className="text-body text-text-secondary mb-6">
                        {action.description}
                      </p>
                      
                      <div className="flex items-center gap-2 text-primary font-medium">
                        <span>Get Started</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                    
                    {/* Hover Glow */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />
                  </GlassCard>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
