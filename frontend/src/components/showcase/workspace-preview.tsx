import { motion } from 'framer-motion';
import { Image as ImageIcon, Layout, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Container } from '@/components/layout/container';
import { GlassCard } from '@/components/cards/glass-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/forms/input';

export const WorkspacePreview = () => {
  const navigate = useNavigate();

  return (
    <section id="workspace" className="py-24">
      <Container size="lg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-heading font-bold text-text-primary mb-4">
            AI Workspace Preview
          </h2>
          <p className="text-body text-text-secondary max-w-2xl mx-auto">
            A powerful, all-in-one studio for generating captions, hashtags, and social media posters
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <GlassCard className="p-8 border-2 border-border/50 shadow-xl">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Left Panel - Input */}
              <div className="space-y-6">
                <div className="flex items-center gap-2 mb-4">
                  <Zap className="w-5 h-5 text-primary" />
                  <h3 className="text-title font-semibold text-text-primary">
                    AI Content Studio
                  </h3>
                </div>
                
                <Input
                  placeholder="Enter your keywords or topic..."
                  label="Topic / Creative Brief"
                  readOnly
                  value="Opening an artisan coffee shop downtown"
                />
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-small font-medium text-text-primary mb-2">
                      Tone
                    </label>
                    <select disabled className="w-full h-11 rounded-lg border border-border bg-card px-4 text-body text-text-primary">
                      <option>Professional & Friendly</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-small font-medium text-text-primary mb-2">
                      Platform
                    </label>
                    <select disabled className="w-full h-11 rounded-lg border border-border bg-card px-4 text-body text-text-primary">
                      <option>Instagram (1:1)</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4">
                  <Button
                    variant="primary"
                    className="w-full font-bold shadow-md"
                    size="lg"
                    onClick={() => navigate('/studio')}
                  >
                    <Zap className="w-4 h-4 mr-2" />
                    Open Live AI Studio
                  </Button>
                </div>

                <div className="pt-4 border-t border-border">
                  <p className="text-small text-text-muted mb-3">Quick Studio Shortcuts</p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { name: 'Caption Generator', path: '/caption' },
                      { name: 'Poster Generator', path: '/poster' },
                      { name: 'Content Library', path: '/library' },
                      { name: 'Brand Kit', path: '/brand-kit' }
                    ].map((tool) => (
                      <button
                        key={tool.name}
                        onClick={() => navigate(tool.path)}
                        className="px-3 py-1.5 rounded-lg bg-card border border-border text-small text-text-secondary hover:border-primary hover:text-primary transition-colors cursor-pointer"
                      >
                        {tool.name} →
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Panel - Previews */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <Layout className="w-5 h-5 text-primary" />
                  <h3 className="text-title font-semibold text-text-primary">
                    Live Output Preview
                  </h3>
                </div>

                {/* Instagram Preview */}
                <div className="bg-card rounded-xl p-4 border border-border hover:border-primary/40 transition-colors">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold">
                      ☕
                    </div>
                    <div>
                      <div className="text-small font-medium text-text-primary">Downtown Artisan Coffee</div>
                      <div className="text-caption text-text-muted">@artisan_coffee</div>
                    </div>
                  </div>
                  <div className="aspect-square bg-background-surface rounded-lg mb-3 flex items-center justify-center border border-border">
                    <ImageIcon className="w-12 h-12 text-primary/60" />
                  </div>
                  <p className="text-body text-text-secondary text-small">
                    ☕ Something special is brewing downtown! Discover our hand-roasted specialty coffee and cozy vibes. #Coffee #DowntownCoffee #SpecialtyRoast
                  </p>
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </Container>
    </section>
  );
};
