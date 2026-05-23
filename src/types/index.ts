export type FileSystemItemType = 'folder' | 'file';

export interface FileSystemItem {
  id: string;
  name: string;
  type: FileSystemItemType;
  children?: FileSystemItem[];
  content?: string;
}

export interface FileExplorerContextType {
  root: FileSystemItem | null;
  selectedItem: FileSystemItem | null;
  setSelectedItem: (item: FileSystemItem | null) => void;
  createItem: (parentId: string, name: string, type: FileSystemItemType) => void;
  renameItem: (itemId: string, newName: string) => void;
  deleteItem: (itemId: string) => void;
  updateFileContent: (fileId: string, content: string) => void;
  findItemById: (itemId: string) => FileSystemItem | null;
}
