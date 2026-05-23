import { useEffect, useState } from 'react';
import { FileSystemItem } from './types';
import { Sidebar } from './components/Sidebar';
import { MainPanel } from './components/MainPanel';
import './App.css';

function App() {
  const [root, setRoot] = useState<FileSystemItem | null>(null);
  const [selectedItem, setSelectedItem] = useState<FileSystemItem | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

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

  // Check for dark mode preference
  useEffect(() => {
    const isDark = localStorage.getItem('darkMode') === 'true' ||
      window.matchMedia('(prefers-color-scheme: dark)').matches;
    setIsDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const findItemById = (itemId: string, item?: FileSystemItem): FileSystemItem | null => {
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
  };

  const createItem = (parentId: string, name: string, type: 'folder' | 'file') => {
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
  };

  const renameItem = (itemId: string, newName: string) => {
    const item = findItemById(itemId);
    if (!item) return;

    item.name = newName;
    setRoot({ ...root } as FileSystemItem);
  };

  const deleteItem = (itemId: string) => {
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
  };

  const updateFileContent = (fileId: string, content: string) => {
    const file = findItemById(fileId);
    if (!file || file.type !== 'file') return;

    file.content = content;
    setRoot({ ...root } as FileSystemItem);

    // Update selected item if it's the file being edited
    if (selectedItem?.id === fileId) {
      setSelectedItem({ ...file });
    }
  };

  const toggleDarkMode = () => {
    const newDarkMode = !isDarkMode;
    setIsDarkMode(newDarkMode);
    localStorage.setItem('darkMode', String(newDarkMode));
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <div className={`flex h-screen bg-gray-50 dark:bg-gray-900`}>
      {/* Header */}
      <header className="fixed top-0 right-0 left-0 z-50 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="text-lg font-bold text-gray-900 dark:text-white">
            Mini File Explorer
          </div>
          <button
            onClick={toggleDarkMode}
            className="p-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg shadow transition-all duration-300 transform hover:scale-110 text-gray-900 dark:text-yellow-400"
            title={isDarkMode ? 'Light Mode' : 'Dark Mode'}
          >
            {isDarkMode ? (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex w-full pt-16">
        {/* Sidebar */}
        <Sidebar
          root={root}
          selectedItem={selectedItem}
          onSelect={setSelectedItem}
          onDelete={deleteItem}
          onRename={renameItem}
        />

        {/* Main Panel */}
        <MainPanel
          selectedItem={selectedItem}
          onCreateItem={(name, type) => {
            if (selectedItem?.type === 'folder') {
              createItem(selectedItem.id, name, type);
            }
          }}
          onRename={renameItem}
          onDelete={deleteItem}
          onUpdateContent={updateFileContent}
        />
      </div>
    </div>
  );
}

export default App;
