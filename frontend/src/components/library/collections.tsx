import { motion } from 'framer-motion';
import { WorkspaceCard } from '@/components/workspace/workspace-card';
import { WorkspaceSection } from '@/components/workspace/workspace-section';
import { Button } from '@/components/ui/button';
import { cn } from '@/utils/cn';
import { FolderPlus, Folder, Trash2, Edit } from 'lucide-react';
import type { Collection } from '@/hooks/use-content-library';

interface CollectionsProps {
  collections: Collection[];
  selectedCollectionId: string | 'all';
  onSelect: (id: string | 'all') => void;
  onCreate: () => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

const collectionColors = [
  { bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-300' },
  { bg: 'bg-purple-100', text: 'text-purple-700', border: 'border-purple-300' },
  { bg: 'bg-pink-100', text: 'text-pink-700', border: 'border-pink-300' },
  { bg: 'bg-green-100', text: 'text-green-700', border: 'border-green-300' },
  { bg: 'bg-yellow-100', text: 'text-yellow-700', border: 'border-yellow-300' },
  { bg: 'bg-red-100', text: 'text-red-700', border: 'border-red-300' },
];

const getColorClass = (color: string) => {
  return collectionColors.find(c => c.bg === color) || collectionColors[0];
};

export const Collections = ({
  collections,
  selectedCollectionId,
  onSelect,
  onCreate,
  onEdit,
  onDelete,
}: CollectionsProps) => {
  const handleDelete = (id: string, name: string) => {
    if (confirm(`Delete collection "${name}"? Assets will be moved to root.`)) {
      onDelete(id);
    }
  };

  return (
    <WorkspaceCard padding="lg">
      <WorkspaceSection
        title="Collections"
        description="Organize your assets"
        icon={<Folder className="w-4 h-4" />}
        actions={
          <Button size="sm" onClick={onCreate}>
            <FolderPlus className="w-4 h-4 mr-2" />
            New
          </Button>
        }
      >
        <div className="space-y-2">
          {/* All Assets */}
          <motion.button
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => onSelect('all')}
            className={cn(
              'w-full flex items-center gap-3 p-3 rounded-lg border-2 transition-all group',
              selectedCollectionId === 'all'
                ? 'border-primary bg-primary/5'
                : 'border-border hover:border-primary bg-card'
            )}
          >
            <Folder className="w-5 h-5 text-text-muted" />
            <div className="flex-1 text-left">
              <h4 className="text-small font-medium text-text-primary">All Assets</h4>
              <p className="text-caption text-text-muted">View all your content</p>
            </div>
          </motion.button>

          {/* Collections */}
          {collections.length === 0 ? (
            <div className="text-center py-8 text-text-muted">
              <Folder className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p className="text-small">No collections yet</p>
              <Button variant="outline" size="sm" className="mt-3" onClick={onCreate}>
                Create one
              </Button>
            </div>
          ) : (
            collections.map((collection, index) => {
              const colorClass = getColorClass(collection.color);
              return (
                <motion.div
                  key={collection.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <button
                    onClick={() => onSelect(collection.id)}
                    className={cn(
                      'w-full flex items-center gap-3 p-3 rounded-lg border-2 transition-all group',
                      selectedCollectionId === collection.id
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary bg-card'
                    )}
                  >
                    <div
                      className={cn(
                        'w-10 h-10 rounded-lg flex items-center justify-center text-xl',
                        colorClass.bg
                      )}
                    >
                      {collection.icon}
                    </div>
                    <div className="flex-1 text-left">
                      <h4 className="text-small font-medium text-text-primary">{collection.name}</h4>
                      <p className="text-caption text-text-muted">{collection.assetCount} assets</p>
                    </div>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onEdit(collection.id);
                        }}
                        className="p-1.5 hover:bg-card rounded-lg"
                      >
                        <Edit className="w-4 h-4 text-text-muted" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(collection.id, collection.name);
                        }}
                        className="p-1.5 hover:bg-card rounded-lg"
                      >
                        <Trash2 className="w-4 h-4 text-text-muted hover:text-danger" />
                      </button>
                    </div>
                  </button>
                </motion.div>
              );
            })
          )}
        </div>
      </WorkspaceSection>
    </WorkspaceCard>
  );
};
