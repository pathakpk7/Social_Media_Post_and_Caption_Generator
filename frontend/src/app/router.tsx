import { createBrowserRouter } from 'react-router-dom';
import { FloatingNavbar } from '@/components/navigation/floating-navbar';
import { HeroSection } from '@/components/hero/hero-section';
import { QuickActions } from '@/components/hero/quick-actions';
import { FeatureShowcase } from '@/components/showcase/feature-showcase';
import { WorkspacePreview } from '@/components/showcase/workspace-preview';
import { FeatureGrid } from '@/components/showcase/feature-grid';
import { Footer } from '@/components/layout/footer';
import { CaptionPage } from '@/pages/caption/caption-page';
import { PosterPage } from '@/pages/poster/poster-page';
import { StudioPage } from '@/pages/studio/studio-page';
import { BrandKitPage } from '@/pages/brand-kit/brand-kit-page';
import { LibraryPage } from '@/pages/library/library-page';
import { SettingsPage } from '@/pages/settings/settings-page';

const HomePage = () => (
  <>
    <FloatingNavbar />
    <HeroSection />
    <QuickActions />
    <FeatureShowcase />
    <WorkspacePreview />
    <FeatureGrid />
    <Footer />
  </>
);

export const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/caption',
    element: <CaptionPage />,
  },
  {
    path: '/poster',
    element: <PosterPage />,
  },
  {
    path: '/studio',
    element: <StudioPage />,
  },
  {
    path: '/brand-kit',
    element: <BrandKitPage />,
  },
  {
    path: '/library',
    element: <LibraryPage />,
  },
  {
    path: '/settings',
    element: <SettingsPage />,
  },
]);
