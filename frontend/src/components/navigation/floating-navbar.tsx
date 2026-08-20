import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { cn } from '@/utils/cn';
import { Logo } from '@/components/navigation/logo';
import { Button } from '@/components/ui/button';
import { Moon, Sun, Github, Sparkles } from 'lucide-react';
import { useTheme } from '@/context/theme-context';

export const FloatingNavbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();
  const { scrollY } = useScroll();

  const scale = useTransform(scrollY, [0, 100], [1, 0.95]);
  const opacity = useTransform(scrollY, [0, 100], [1, 0.95]);

  const handleNavClick = (e: React.MouseEvent, sectionId: string) => {
    e.preventDefault();
    if (sectionId === 'home') {
      if (location.pathname === '/') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        navigate('/');
      }
    } else if (sectionId === 'workspace') {
      navigate('/studio');
    } else {
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <motion.nav
      style={{ scale, opacity }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-6xl"
    >
      <div className="relative rounded-2xl border border-border/60 bg-background/85 backdrop-blur-md shadow-lg">
        <div className="flex items-center justify-between px-6 py-3">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <Logo size="md" />
          </Link>

          {/* Navigation Items */}
          <div className="hidden md:flex items-center gap-1">
            <button
              onClick={(e) => handleNavClick(e, 'home')}
              className={cn(
                'px-4 py-2 rounded-lg text-small font-medium transition-all duration-200',
                location.pathname === '/'
                  ? 'bg-primary/10 text-primary font-bold'
                  : 'text-text-secondary hover:text-text-primary hover:bg-card/50'
              )}
            >
              Home
            </button>
            
            <button
              onClick={(e) => handleNavClick(e, 'features')}
              className="px-4 py-2 rounded-lg text-small font-medium text-text-secondary hover:text-text-primary hover:bg-card/50 transition-all duration-200"
            >
              Features
            </button>

            <button
              onClick={(e) => handleNavClick(e, 'workspace')}
              className="px-4 py-2 rounded-lg text-small font-medium text-text-secondary hover:text-text-primary hover:bg-card/50 transition-all duration-200"
            >
              Workspace
            </button>

            <button
              onClick={(e) => handleNavClick(e, 'about')}
              className="px-4 py-2 rounded-lg text-small font-medium text-text-secondary hover:text-text-primary hover:bg-card/50 transition-all duration-200"
            >
              About
            </button>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </Button>
            
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-text-secondary hover:text-primary hover:bg-card/50 transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            
            <Button
              variant="primary"
              size="sm"
              onClick={() => navigate('/studio')}
              className="font-semibold shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 mr-1.5" />
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};
