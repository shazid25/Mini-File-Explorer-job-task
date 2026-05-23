import { FileSystemItem } from '../types';
import { TreeNode } from './TreeNode';

interface SidebarProps {
  root: FileSystemItem | null;
  selectedItem: FileSystemItem | null;
  onSelect: (item: FileSystemItem) => void;
  onDelete: (id: string) => void;
  onRename: (id: string, newName: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  root,
  selectedItem,
  onSelect,
  onDelete,
  onRename,
}) => {
  return (
    <div className="w-80 bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 border-r border-gray-300 dark:border-gray-700 overflow-y-auto shadow-lg">
      <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-300 dark:border-gray-700 p-4 z-10">
        <div className="flex items-center gap-2">
          <svg className="w-6 h-6 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
            <path d="M3 3h8l2 2h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
          </svg>
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">File Explorer</h2>
        </div>
      </div>

      <div className="p-4 space-y-1">
        {root && (
          <TreeNode
            item={root}
            isSelected={selectedItem?.id === root.id}
            onSelect={onSelect}
            onDelete={onDelete}
            onRename={onRename}
          />
        )}
      </div>
    </div>
  );
};
