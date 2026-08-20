import * as React from "react";
import { memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/utils/cn";

import { WorkspaceCard } from "@/components/workspace/workspace-card";
import { EmptyCard } from "@/components/cards/empty-card";
import { CaptionLoadingSkeleton } from "@/components/caption/caption-loading-skeleton";

import {
  Sparkles,
  Copy,
  Download,
  RefreshCw,
  Hash,
  Clock,
  FileText,
  Heart,
  MessageCircle,
  Send,
  Bookmark,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export interface CaptionPreviewPanelProps {
  caption: string | null;
  hashtags: string |null;
  onRegenerate: (option: string) => void;
  onCopy: () => void;
  onDownload: (format: "txt" | "pdf") => void;
  isLoading?: boolean;
}

const platforms = [
  {
    id: "instagram",
    label: "Instagram",
    icon: "📸",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    icon: "💼",
  },
  {
    id: "facebook",
    label: "Facebook",
    icon: "👥",
  },
  {
    id: "twitter",
    label: "X",
    icon: "🐦",
  },
];

const regenerateOptions = [
  {
    id: "professional",
    label: "Professional",
    icon: "👔",
  },
  {
    id: "funny",
    label: "Funny",
    icon: "😄",
  },
  {
    id: "luxury",
    label: "Luxury",
    icon: "✨",
  },
  {
    id: "inspirational",
    label: "Inspirational",
    icon: "💡",
  },
  {
    id: "shorter",
    label: "Shorter",
    icon: "📏",
  },
  {
    id: "longer",
    label: "Longer",
    icon: "📝",
  },
  {
    id: "more-hashtags",
    label: "More Tags",
    icon: "#️⃣",
  },
  {
    id: "fewer-hashtags",
    label: "Less Tags",
    icon: "🏷️",
  },
];

const platformStyles: Record<string, string> = {
  instagram:
    "bg-gradient-to-br from-fuchsia-500/10 via-pink-500/10 to-orange-500/10 border-fuchsia-500/20",

  linkedin:
    "bg-gradient-to-br from-sky-500/10 to-blue-600/10 border-sky-500/20",

  facebook:
    "bg-gradient-to-br from-blue-500/10 to-indigo-600/10 border-blue-500/20",

  twitter:
    "bg-gradient-to-br from-zinc-700/20 to-zinc-900/20 border-zinc-700",
};

export const CaptionPreviewPanel = memo(
({
  caption,
  hashtags,
  onRegenerate,
  onCopy,
  onDownload,
  isLoading = false,
}: CaptionPreviewPanelProps) => {

  const [activePlatform, setActivePlatform] =
    React.useState("instagram");

  const stats = React.useMemo(() => {

    if (!caption) {
      return {
        chars: 0,
        words: 0,
        readingTime: "<1 min",
      };
    }

    const chars = caption.length;

    const words = caption
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;

    const readingTime =
      words < 180
        ? "<1 min"
        : `${Math.ceil(words / 180)} min`;

    return {
      chars,
      words,
      readingTime,
    };

  }, [caption]);

  const hashtagList = React.useMemo(() => {

    if (!hashtags) return [];

    return hashtags
      .split(/\s+/)
      .filter(Boolean);

  }, [hashtags]);

  if (isLoading) {
    return <CaptionLoadingSkeleton />;
  }

  if (!caption) {
    return (
      <WorkspaceCard padding="lg">
        <EmptyCard
          icon={
            <Sparkles className="w-12 h-12 text-text-muted" />
          }
          title="Nothing generated yet"
          description="Generate your first AI caption to preview it here."
        />
      </WorkspaceCard>
    );
  }
    return (
    <div className="space-y-6">

      {/* Preview Card */}
      <WorkspaceCard padding="lg">

        {/* Header */}
        <div className="flex items-center justify-between mb-5">

          <div>
            <h3 className="text-lg font-semibold text-text-primary">
              ✨ Generated Caption
            </h3>

            <p className="text-sm text-text-secondary mt-1">
              AI Generated • Ready to Publish
            </p>
          </div>

          <div className="flex gap-2">
            {platforms.map((platform) => (
              <button
                key={platform.id}
                onClick={() => setActivePlatform(platform.id)}
                className={cn(
                  "rounded-xl px-3 py-2 text-sm transition-all",
                  activePlatform === platform.id
                    ? "bg-primary text-white shadow-lg"
                    : "bg-card hover:bg-card/80 border border-border"
                )}
              >
                {platform.icon}
              </button>
            ))}
          </div>

        </div>

        <AnimatePresence mode="wait">

          <motion.div
            key={activePlatform}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >

            <div
              className={cn(
                "rounded-3xl border p-6",
                platformStyles[activePlatform]
              )}
            >

              {/* Fake Social Header */}

              <div className="flex items-center gap-3 mb-5">

                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-primary to-cyan-400" />

                <div>
                  <p className="font-semibold text-text-primary">
                    AI Social Studio
                  </p>

                  <p className="text-xs text-text-secondary">
                    Sponsored
                  </p>
                </div>

              </div>

              {/* Caption */}

              <div className="text-base leading-7 whitespace-pre-wrap text-text-primary break-words font-medium">
                {caption}
              </div>

              {/* Hashtags */}

              {hashtagList.length > 0 && (

                <div className="flex flex-wrap gap-2 mt-5">

                  {hashtagList.map((tag, index) => (
                    <span
                      key={index}
                      className="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary"
                    >
                      {tag}
                    </span>
                  ))}

                </div>

              )}

              {/* Fake Social Actions */}

              <div className="flex items-center justify-between mt-8 border-t border-border pt-4">

                <div className="flex items-center gap-5">

                  <div className="flex items-center gap-1">
                    <Heart className="w-5 h-5" />
                    <span className="text-sm">241</span>
                  </div>

                  <div className="flex items-center gap-1">
                    <MessageCircle className="w-5 h-5" />
                    <span className="text-sm">32</span>
                  </div>

                  <Send className="w-5 h-5" />

                </div>

                <Bookmark className="w-5 h-5" />

              </div>

            </div>

          </motion.div>

        </AnimatePresence>

        {/* Stats */}

        <div className="flex flex-wrap items-center gap-5 mt-6 text-sm text-text-secondary">

          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4" />
            {stats.words} words
          </div>

          <div className="flex items-center gap-2">
            <Hash className="w-4 h-4" />
            {stats.chars} characters
          </div>

          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            {stats.readingTime}
          </div>

        </div>

      </WorkspaceCard>

      {/* Actions */}

      <WorkspaceCard padding="md">

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">

          <Button onClick={onCopy}>
            <Copy className="mr-2 h-4 w-4" />
            Copy
          </Button>

          <Button
            variant="secondary"
            onClick={() => onDownload("txt")}
          >
            <Download className="mr-2 h-4 w-4" />
            TXT
          </Button>

          <Button
            variant="secondary"
            onClick={() => onDownload("pdf")}
          >
            <Download className="mr-2 h-4 w-4" />
            PDF
          </Button>

          <Button
            variant="secondary"
            onClick={onCopy}
          >
            <Hash className="mr-2 h-4 w-4" />
            Hashtags
          </Button>

          <Button
            variant="secondary"
            onClick={() => onRegenerate("default")}
          >
            <RefreshCw className="mr-2 h-4 w-4" />
            Again
          </Button>

        </div>

      </WorkspaceCard>

      {/* Regenerate */}

      <WorkspaceCard padding="md">

        <h4 className="font-semibold mb-4 text-text-primary">
          Regenerate Style
        </h4>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">

          {regenerateOptions.map((option) => (

            <motion.button
              key={option.id}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onRegenerate(option.id)}
              className="rounded-2xl border border-border bg-card p-4 text-left hover:border-primary hover:bg-primary/5 transition-all"
            >

              <div className="text-2xl mb-2">
                {option.icon}
              </div>

              <div className="font-medium text-sm">
                {option.label}
              </div>

            </motion.button>

          ))}

        </div>

      </WorkspaceCard>

    </div>
  );
});

CaptionPreviewPanel.displayName = "CaptionPreviewPanel";

export default CaptionPreviewPanel;