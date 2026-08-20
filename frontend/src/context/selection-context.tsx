import * as React from 'react';

interface SelectionContextType {
  selectedItems: string[];
  setSelectedItems: (items: string[]) => void;
  toggleSelection: (id: string) => void;
  clearSelection: () => void;
  isItemSelected: (id: string) => boolean;
}

const SelectionContext = React.createContext<SelectionContextType | undefined>(undefined);

export function SelectionProvider({ children }: { children: React.ReactNode }) {
  const [selectedItems, setSelectedItems] = React.useState<string[]>([]);

  const toggleSelection = (id: string) => {
    setSelectedItems(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const clearSelection = () => {
    setSelectedItems([]);
  };

  const isItemSelected = (id: string) => {
    return selectedItems.includes(id);
  };

  return (
    <SelectionContext.Provider
      value={{
        selectedItems,
        setSelectedItems,
        toggleSelection,
        clearSelection,
        isItemSelected,
      }}
    >
      {children}
    </SelectionContext.Provider>
  );
}

export function useSelection() {
  const context = React.useContext(SelectionContext);
  if (context === undefined) {
    throw new Error('useSelection must be used within a SelectionProvider');
  }
  return context;
}
