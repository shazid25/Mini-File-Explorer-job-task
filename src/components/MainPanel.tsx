import { useState } from 'react';
import { FileSystemItem } from '../types';

interface MainPanelProps {
  selectedItem: FileSystemItem | null;
  onCreateItem: (name: string, type: 'folder' | 'file') => void;
  onRename: (id: string, newName: string) => void;
  onDelete: (id: string) => void;
  onUpdateContent: (id: string, content: string) => void;
}

export const MainPanel: React.FC<MainPanelProps> = ({
  selectedItem,
  onCreateItem,
  onRename,
  onDelete,
  onUpdateContent,
}) => {
  const [showNewItemForm, setShowNewItemForm] = useState(false);
  const [newItemName, setNewItemName] = useState('');
  const [newItemType, setNewItemType] = useState<'folder' | 'file'>('file');
  const [isEditingFile, setIsEditingFile] = useState(false);
  const [fileContent, setFileContent] = useState(selectedItem?.content || '');

  const handleCreateItem = () => {
    if (newItemName.trim()) {
      onCreateItem(newItemName, newItemType);
      setNewItemName('');
      setShowNewItemForm(false);
    }
  };

  const handleSaveFile = () => {
    if (selectedItem?.type === 'file') {
      onUpdateContent(selectedItem.id, fileContent);
      setIsEditingFile(false);
    }
  };

  if (!selectedItem) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
        <div className="text-center animate-fadeIn">
          <svg
            className="w-24 h-24 mx-auto text-gray-400 dark:text-gray-600 mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V7M3 7V5a2 2 0 012-2h4l2-2h2a2 2 0 012 2v2h4a2 2 0 012 2v2"
            />
          </svg>
          <h2 className="text-2xl font-bold text-gray-600 dark:text-gray-400 mb-2">
            Select a folder to start
          </h2>
          <p className="text-gray-500 dark:text-gray-500">
            Choose a folder from the sidebar to view its contents
          </p>
        </div>
      </div>
    );
  }

  // File editing view
  if (selectedItem.type === 'file') {
    return (
      <div className="flex-1 flex flex-col bg-white dark:bg-gray-800 animate-fadeIn">
        <div className="border-b border-gray-300 dark:border-gray-700 p-6 sticky top-0 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
                <polyline points="13 2 13 9 20 9" />
              </svg>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {selectedItem.name}
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">Text File</p>
              </div>
            </div>
            <div className="flex gap-2">
              {isEditingFile && (
                <button
                  onClick={handleSaveFile}
                  className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition-all duration-200 hover:shadow-lg transform hover:scale-105"
                >
                  Save
                </button>
              )}
              <button
                onClick={() => {
                  if (isEditingFile) {
                    setFileContent(selectedItem.content || '');
                  }
                  setIsEditingFile(!isEditingFile);
                }}
                className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-all duration-200 hover:shadow-lg transform hover:scale-105"
              >
                {isEditingFile ? 'Cancel' : 'Edit'}
              </button>
            </div>
          </div>
        </div>

        {isEditingFile ? (
          <textarea
            value={fileContent}
            onChange={(e) => setFileContent(e.target.value)}
            className="flex-1 p-6 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-mono text-sm border-none focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            placeholder="Enter file content here..."
          />
        ) : (
          <div className="flex-1 p-6 overflow-y-auto">
            <pre className="text-gray-700 dark:text-gray-300 font-mono text-sm whitespace-pre-wrap break-words bg-gray-50 dark:bg-gray-900 p-4 rounded-lg">
              {selectedItem.content || '(Empty file)'}
            </pre>
          </div>
        )}
      </div>
    );
  }

  // Folder view
  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-gray-800 animate-fadeIn">
      <div className="border-b border-gray-300 dark:border-gray-700 p-6 sticky top-0 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 shadow-sm z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <svg className="w-8 h-8 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M3 3h8l2 2h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
            </svg>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {selectedItem.name}
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {selectedItem.children?.length || 0} items
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowNewItemForm(!showNewItemForm)}
            className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-lg font-medium transition-all duration-200 hover:shadow-lg transform hover:scale-105 flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            New Item
          </button>
        </div>

        {showNewItemForm && (
          <div className="mt-4 p-4 bg-blue-50 dark:bg-gray-700 rounded-lg animate-slideDown space-y-3">
            <input
              type="text"
              value={newItemName}
              onChange={(e) => setNewItemName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleCreateItem();
                if (e.key === 'Escape') {
                  setShowNewItemForm(false);
                  setNewItemName('');
                }
              }}
              placeholder="Item name..."
              className="w-full px-3 py-2 rounded border border-blue-300 bg-white dark:bg-gray-600 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
            />
            <div className="flex gap-2">
              <select
                value={newItemType}
                onChange={(e) => setNewItemType(e.target.value as 'folder' | 'file')}
                className="flex-1 px-3 py-2 rounded border border-blue-300 bg-white dark:bg-gray-600 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="folder">📁 Folder</option>
                <option value="file">📄 Text File</option>
              </select>
              <button
                onClick={handleCreateItem}
                className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded font-medium transition-all duration-200"
              >
                Create
              </button>
              <button
                onClick={() => {
                  setShowNewItemForm(false);
                  setNewItemName('');
                }}
                className="px-4 py-2 bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500 text-gray-900 dark:text-white rounded font-medium transition-all duration-200"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        {selectedItem.children && selectedItem.children.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {selectedItem.children.map((item) => (
              <ItemCard
                key={item.id}
                item={item}
                onDelete={onDelete}
                onRename={onRename}
              />
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="text-center animate-fadeIn">
              <svg
                className="w-20 h-20 mx-auto text-gray-300 dark:text-gray-600 mb-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V7"
                />
              </svg>
              <h3 className="text-lg font-medium text-gray-500 dark:text-gray-400">
                This folder is empty
              </h3>
              <p className="text-gray-400 dark:text-gray-500">
                Click "New Item" to create a file or folder
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

interface ItemCardProps {
  item: FileSystemItem;
  onDelete: (id: string) => void;
  onRename: (id: string, newName: string) => void;
}

const ItemCard: React.FC<ItemCardProps> = ({ item, onDelete, onRename }) => {
  const [isRenaming, setIsRenaming] = useState(false);
  const [newName, setNewName] = useState(item.name);

  const handleRename = () => {
    if (newName.trim() && newName !== item.name) {
      onRename(item.id, newName);
    } else {
      setNewName(item.name);
    }
    setIsRenaming(false);
  };

  return (
    <div className="group relative animate-scaleIn">
      <div className="h-32 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 rounded-lg p-4 shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-gray-300 dark:border-gray-600 flex flex-col justify-between">
        <div className="flex-1 flex items-center justify-center">
          {item.type === 'folder' ? (
            <svg className="w-12 h-12 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M3 3h8l2 2h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
            </svg>
          ) : (
            <svg className="w-12 h-12 text-green-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
              <polyline points="13 2 13 9 20 9" />
            </svg>
          )}
        </div>

        {isRenaming ? (
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onBlur={handleRename}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleRename();
              if (e.key === 'Escape') {
                setNewName(item.name);
                setIsRenaming(false);
              }
            }}
            autoFocus
            className="w-full px-2 py-1 rounded bg-white dark:bg-gray-600 text-gray-900 dark:text-white text-xs text-center border border-blue-400 focus:outline-none"
          />
        ) : (
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white text-center truncate w-full">
            {item.name}
          </h3>
        )}
      </div>

      <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
        <button
          onClick={() => setIsRenaming(true)}
          className="p-2 bg-blue-500 hover:bg-blue-600 text-white rounded-full shadow-lg transform hover:scale-110 transition-all"
          title="Rename"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
            />
          </svg>
        </button>
        <button
          onClick={() => onDelete(item.id)}
          className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-full shadow-lg transform hover:scale-110 transition-all"
          title="Delete"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};
