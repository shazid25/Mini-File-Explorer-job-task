import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { FileSystemItem, FileExplorerContextType } from '../types';

const FileExplorerContext = createContext<FileExplorerContextType | undefined>(undefined);

export const FileExplorerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [root, setRoot] = useState<FileSystemItem | null>(null);
  const [selectedItem, setSelectedItem] = useState<FileSystemItem | null>(null);

  // Load data from JSON file
  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await fetch('/data.json');
        const data = await response.json();
        setRoot(data);
        setSelectedItem(data);
      } catch (error) {
        console.error('Error loading data:', error);
      }
    };

    loadData();
  }, []);

  const findItemById = useCallback((itemId: string, item?: FileSystemItem): FileSystemItem | null => {
    const searchItem = item || root;
    if (!searchItem) return null;

    if (searchItem.id === itemId) return searchItem;

    if (searchItem.children) {
      for (const child of searchItem.children) {
        const found = findItemById(itemId, child);
        if (found) return found;
      }
    }

    return null;
  }, [root]);

  const createItem = useCallback((parentId: string, name: string, type: 'folder' | 'file') => {
    if (!root) return;

    const parent = findItemById(parentId);
    if (!parent || parent.type !== 'folder') return;

    const newId = `${parentId}-${name.replace(/\s+/g, '-')}-${Date.now()}`;
    const newItem: FileSystemItem = {
      id: newId,
      name,
      type,
      ...(type === 'folder' && { children: [] }),
      ...(type === 'file' && { content: '' }),
    };

    if (!parent.children) {
      parent.children = [];
    }

    parent.children.push(newItem);
    setRoot({ ...root } as FileSystemItem);
  }, [root, findItemById]);

  const renameItem = useCallback((itemId: string, newName: string) => {
    const item = findItemById(itemId);
    if (!item) return;

    item.name = newName;
    setRoot({ ...root } as FileSystemItem);
  }, [root, findItemById]);

  const deleteItem = useCallback((itemId: string) => {
    if (!root) return;

    const deleteRecursive = (item: FileSystemItem): boolean => {
      if (item.children) {
        const index = item.children.findIndex(child => child.id === itemId);
        if (index > -1) {
          item.children.splice(index, 1);
          return true;
        }

        for (const child of item.children) {
          if (deleteRecursive(child)) {
            return true;
          }
        }
      }
      return false;
    };

    deleteRecursive(root);
    setRoot({ ...root } as FileSystemItem);

    // Clear selection if deleted item was selected
    if (selectedItem?.id === itemId) {
      setSelectedItem(null);
    }
  }, [root, selectedItem, findItemById]);

  const updateFileContent = useCallback((fileId: string, content: string) => {
    const file = findItemById(fileId);
    if (!file || file.type !== 'file') return;

    file.content = content;
    setRoot({ ...root } as FileSystemItem);
  }, [root, findItemById]);

  const value: FileExplorerContextType = {
    root,
    selectedItem,
    setSelectedItem,
    createItem,
    renameItem,
    deleteItem,
    updateFileContent,
    findItemById,
  };

  return (
    <FileExplorerContext.Provider value={value}>
      {children}
    </FileExplorerContext.Provider>
  );
};

export const useFileExplorer = (): FileExplorerContextType => {
  const context = useContext(FileExplorerContext);
  if (!context) {
    throw new Error('useFileExplorer must be used within FileExplorerProvider');
  }
  return context;
};
