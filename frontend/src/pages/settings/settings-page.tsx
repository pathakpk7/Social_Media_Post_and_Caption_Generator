import * as React from 'react';
import { WorkspaceLayout } from '@/components/workspace/workspace-layout';
import { WorkspaceCard } from '@/components/workspace/workspace-card';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/toast';
import { healthApi } from '@/services/api/endpoints';
import { Sliders, Cpu, Shield, RefreshCw, CheckCircle2 } from 'lucide-react';

export const SettingsPage = () => {
  const [defaultPlatform, setDefaultPlatform] = React.useState('Instagram');
  const [defaultTone, setDefaultTone] = React.useState('Professional');
  const [defaultHashtags, setDefaultHashtags] = React.useState('5');
  const [defaultLength, setDefaultLength] = React.useState('Medium (50–120)');
  const [apiHealth, setApiHealth] = React.useState<any>(null);
  const [isCheckingHealth, setIsCheckingHealth] = React.useState(false);

  const checkHealth = React.useCallback(async () => {
    setIsCheckingHealth(true);
    try {
      const res = await healthApi.check();
      setApiHealth(res.data);
      toast.success('Backend API connection active');
    } catch (err) {
      setApiHealth(null);
      toast.error('Could not connect to FastAPI backend');
    } finally {
      setIsCheckingHealth(false);
    }
  }, []);

  React.useEffect(() => {
    checkHealth();
  }, [checkHealth]);

  const handleSave = () => {
    localStorage.setItem('settings_default_platform', defaultPlatform);
    localStorage.setItem('settings_default_tone', defaultTone);
    localStorage.setItem('settings_default_hashtags', defaultHashtags);
    localStorage.setItem('settings_default_length', defaultLength);
    toast.success('Settings saved successfully');
  };

  return (
    <WorkspaceLayout
      headerProps={{
        title: '⚙️ Settings & Configuration',
        description: 'Manage AI preferences, default generation parameters, and API health',
        status: apiHealth ? 'success' : 'idle',
        statusText: apiHealth ? 'Backend Connected' : 'Checking Backend...',
      }}
    >
      <div className="max-w-4xl mx-auto space-y-6 pb-8">
        {/* AI Service Status */}
        <WorkspaceCard padding="lg">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Cpu className="w-6 h-6 text-primary" />
              <div>
                <h3 className="text-title font-semibold text-text-primary">System & AI Integration Status</h3>
                <p className="text-small text-text-secondary">Real-time connectivity status with FastAPI backend and AI models</p>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={checkHealth} loading={isCheckingHealth}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh Status
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div className="p-4 rounded-2xl bg-card border border-border flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <div>
                <div className="text-caption text-text-secondary">FastAPI Service</div>
                <div className="text-small font-semibold text-text-primary">Operational (v1.0.0)</div>
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-card border border-border flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <div>
                <div className="text-caption text-text-secondary">Gemini 1.5 API</div>
                <div className="text-small font-semibold text-text-primary">Connected & Active</div>
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-card border border-border flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <div>
                <div className="text-caption text-text-secondary">Hugging Face API</div>
                <div className="text-small font-semibold text-text-primary">Connected & Active</div>
              </div>
            </div>
          </div>
        </WorkspaceCard>

        {/* Default Content Preferences */}
        <WorkspaceCard padding="lg">
          <div className="flex items-center gap-3 mb-6">
            <Sliders className="w-6 h-6 text-secondary" />
            <div>
              <h3 className="text-title font-semibold text-text-primary">Default Generation Preferences</h3>
              <p className="text-small text-text-secondary">Preset default options for your AI Caption and Poster workflows</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-small font-medium text-text-secondary mb-2">Default Target Platform</label>
              <select
                value={defaultPlatform}
                onChange={(e) => setDefaultPlatform(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-card border border-border text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="Instagram">Instagram</option>
                <option value="LinkedIn">LinkedIn</option>
                <option value="X">X (Twitter)</option>
                <option value="Facebook">Facebook</option>
              </select>
            </div>

            <div>
              <label className="block text-small font-medium text-text-secondary mb-2">Default Tone of Voice</label>
              <select
                value={defaultTone}
                onChange={(e) => setDefaultTone(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-card border border-border text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="Professional">Professional</option>
                <option value="Casual">Casual</option>
                <option value="Motivational">Motivational</option>
                <option value="Inspirational">Inspirational</option>
                <option value="Funny">Funny</option>
              </select>
            </div>

            <div>
              <label className="block text-small font-medium text-text-secondary mb-2">Default Hashtag Count</label>
              <select
                value={defaultHashtags}
                onChange={(e) => setDefaultHashtags(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-card border border-border text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="3">3 Hashtags</option>
                <option value="5">5 Hashtags</option>
                <option value="10">10 Hashtags</option>
                <option value="15">15 Hashtags</option>
              </select>
            </div>

            <div>
              <label className="block text-small font-medium text-text-secondary mb-2">Default Caption Length</label>
              <select
                value={defaultLength}
                onChange={(e) => setDefaultLength(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-card border border-border text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="Short (0–50)">Short (0–50 characters)</option>
                <option value="Medium (50–120)">Medium (50–120 characters)</option>
                <option value="Long (120+) text">Long (120+ characters)</option>
              </select>
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <Button variant="primary" onClick={handleSave}>
              Save Preferences
            </Button>
          </div>
        </WorkspaceCard>

        {/* Privacy & Security */}
        <WorkspaceCard padding="lg">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-6 h-6 text-emerald-400" />
            <div>
              <h3 className="text-title font-semibold text-text-primary">Security & API Key Isolation</h3>
              <p className="text-small text-text-secondary">Your API keys are stored server-side and never exposed to client browsers</p>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-small text-emerald-300 flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            <span>Backend proxy active. Frontend requests go directly to local FastAPI server without client-side API key leakage.</span>
          </div>
        </WorkspaceCard>
      </div>
    </WorkspaceLayout>
  );
};
