import { motion } from 'framer-motion';
import { WorkspaceCard } from '@/components/workspace/workspace-card';
import { WorkspaceSection } from '@/components/workspace/workspace-section';
import { Button } from '@/components/ui/button';
import { Copy, Download, RefreshCw, FileText, Image, Package } from 'lucide-react';

interface StudioQuickActionsProps {
  onCopyCaption: () => void;
  onCopyHashtags: () => void;
  onDownloadPoster: (format: 'png' | 'jpg') => void;
  onDownloadCampaign: () => void;
  onGenerateAgain: () => void;
  hasCaption: boolean;
  hasImage: boolean;
}

export const StudioQuickActions = ({
  onCopyCaption,
  onCopyHashtags,
  onDownloadPoster,
  onDownloadCampaign,
  onGenerateAgain,
  hasCaption,
  hasImage,
}: StudioQuickActionsProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <WorkspaceCard padding="lg">
        <WorkspaceSection title="Quick Actions" description="Export and manage your generated content">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Copy Actions */}
            {hasCaption && (
              <>
                <Button
                  onClick={onCopyCaption}
                  variant="outline"
                  size="lg"
                  className="gap-2"
                >
                  <Copy className="w-5 h-5" />
                  Copy Caption
                </Button>
                <Button
                  onClick={onCopyHashtags}
                  variant="outline"
                  size="lg"
                  className="gap-2"
                >
                  <Copy className="w-5 h-5" />
                  Copy Hashtags
                </Button>
              </>
            )}

            {/* Download Actions */}
            {hasImage && (
              <>
                <Button
                  onClick={() => onDownloadPoster('png')}
                  variant="outline"
                  size="lg"
                  className="gap-2"
                >
                  <Download className="w-5 h-5" />
                  Download PNG
                </Button>
                <Button
                  onClick={() => onDownloadPoster('jpg')}
                  variant="outline"
                  size="lg"
                  className="gap-2"
                >
                  <Download className="w-5 h-5" />
                  Download JPG
                </Button>
              </>
            )}

            {/* Campaign Package */}
            <Button
              onClick={onDownloadCampaign}
              variant="outline"
              size="lg"
              className="gap-2"
            >
              <Package className="w-5 h-5" />
              Download Campaign
            </Button>

            {/* Generate Again */}
            <Button
              onClick={onGenerateAgain}
              variant="primary"
              size="lg"
              className="gap-2"
            >
              <RefreshCw className="w-5 h-5" />
              Generate Again
            </Button>
          </div>

          {/* Export Menu */}
          <div className="mt-6 pt-6 border-t border-border">
            <h4 className="text-small font-medium text-text-muted mb-3">Export As</h4>
            <div className="flex flex-wrap gap-2">
              {hasCaption && (
                <Button
                  onClick={onCopyCaption}
                  variant="ghost"
                  size="sm"
                  className="gap-2"
                >
                  <FileText className="w-4 h-4" />
                  TXT
                </Button>
              )}
              {hasImage && (
                <>
                  <Button
                    onClick={() => onDownloadPoster('png')}
                    variant="ghost"
                    size="sm"
                    className="gap-2"
                  >
                    <Image className="w-4 h-4" />
                    PNG
                  </Button>
                  <Button
                    onClick={() => onDownloadPoster('jpg')}
                    variant="ghost"
                    size="sm"
                    className="gap-2"
                  >
                    <Image className="w-4 h-4" />
                    JPG
                  </Button>
                </>
              )}
              <Button
                onClick={onDownloadCampaign}
                variant="ghost"
                size="sm"
                className="gap-2"
              >
                <Package className="w-4 h-4" />
                Campaign Package (ZIP)
              </Button>
            </div>
          </div>
        </WorkspaceSection>
      </WorkspaceCard>
    </motion.div>
  );
};
