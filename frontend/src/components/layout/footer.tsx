import { Sparkles, Github, Linkedin, Mail, Twitter } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export const Footer = () => {
  const navigate = useNavigate();

  const handleNavClick = (sectionId: string) => {
    if (window.location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="about" className="border-t border-border bg-card/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-title font-semibold text-text-primary">
                AI Social Studio
              </span>
            </div>
            <p className="text-body text-text-secondary mb-6 max-w-md">
              Generate engaging captions, high-resolution social media creatives, and multi-channel marketing content powered by Google Gemini AI in seconds.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="mailto:hello@aisocial.studio"
                className="w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-title font-semibold text-text-primary mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => handleNavClick('features')}
                  className="text-body text-text-secondary hover:text-primary transition-colors"
                >
                  Features
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/studio')}
                  className="text-body text-text-secondary hover:text-primary transition-colors"
                >
                  AI Studio Workspace
                </button>
              </li>
              <li>
                <Link to="/caption" className="text-body text-text-secondary hover:text-primary transition-colors">
                  Caption Generator
                </Link>
              </li>
              <li>
                <Link to="/poster" className="text-body text-text-secondary hover:text-primary transition-colors">
                  Poster Generator
                </Link>
              </li>
              <li>
                <Link to="/library" className="text-body text-text-secondary hover:text-primary transition-colors">
                  Content Library
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal / Info */}
          <div>
            <h4 className="text-title font-semibold text-text-primary mb-4">Platform</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/brand-kit" className="text-body text-text-secondary hover:text-primary transition-colors">
                  Brand Kit
                </Link>
              </li>
              <li>
                <Link to="/settings" className="text-body text-text-secondary hover:text-primary transition-colors">
                  Settings
                </Link>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('about')}
                  className="text-body text-text-secondary hover:text-primary transition-colors"
                >
                  About Platform
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-small text-text-muted">
            © 2026 AI Social Studio. All rights reserved.
          </p>
          <p className="text-small text-text-muted">
            Powered by Google Gemini AI & React
          </p>
        </div>
      </div>
    </footer>
  );
};
