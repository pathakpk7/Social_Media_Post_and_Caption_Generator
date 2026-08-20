import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WorkspaceLayout } from '@/components/workspace/workspace-layout';
import { toast } from '@/components/ui/toast';
import { useBrandKit } from '@/hooks/use-brand-kit';
import { BrandKitForm } from '@/components/brand-kit/brand-kit-form';
import { BrandKitList } from '@/components/brand-kit/brand-kit-list';
import { BrandKitPreview } from '@/components/brand-kit/brand-kit-preview';
import type { BrandKit } from '@/hooks/use-brand-kit';

type ViewMode = 'list' | 'create' | 'edit';

export const BrandKitPage = () => {
  const { addBrandKit, updateBrandKit, getBrandKit } = useBrandKit();
  const [viewMode, setViewMode] = React.useState<ViewMode>('list');
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [selectedId, setSelectedId] = React.useState<string | null>(null);

  const editingBrandKit = editingId ? getBrandKit(editingId) : null;
  const selectedBrandKit = selectedId ? getBrandKit(selectedId) : null;

  const handleCreate = (data: BrandKit) => {
    addBrandKit(data);
    toast.success('Brand kit created successfully');
    setViewMode('list');
  };

  const handleUpdate = (data: BrandKit) => {
    updateBrandKit(data.id, data);
    toast.success('Brand kit updated successfully');
    setViewMode('list');
    setEditingId(null);
  };

  const handleEdit = (id: string) => {
    if (id === 'new') {
      setEditingId(null);
      setViewMode('create');
    } else {
      setEditingId(id);
      setViewMode('edit');
    }
  };

  const handleSelect = (id: string) => {
    setSelectedId(id);
  };

  const handleBack = () => {
    setViewMode('list');
    setEditingId(null);
    setSelectedId(null);
  };

  return (
    <WorkspaceLayout
      headerProps={{
        title: 'Brand Kits',
        description: 'Manage your brand identities and assets',
        onBack: viewMode !== 'list' ? handleBack : undefined,
      }}
    >
      <AnimatePresence mode="wait">
        {viewMode === 'list' && (
          <motion.div
            key="list"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="max-w-6xl mx-auto"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <BrandKitList onEdit={handleEdit} onSelect={handleSelect} />
              {selectedBrandKit && (
                <BrandKitPreview brandKit={selectedBrandKit} />
              )}
            </div>
          </motion.div>
        )}

        {(viewMode === 'create' || viewMode === 'edit') && (
          <motion.div
            key="form"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="max-w-4xl mx-auto"
          >
            <BrandKitForm
              data={editingBrandKit || undefined}
              onSubmit={viewMode === 'create' ? handleCreate : handleUpdate}
              submitLabel={viewMode === 'create' ? 'Create Brand Kit' : 'Update Brand Kit'}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </WorkspaceLayout>
  );
};
