export enum MessageRole {
  USER = 'user',
  MODEL = 'model',
  SYSTEM = 'system'
}

export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
}

export interface Message {
  id: string;
  role: MessageRole;
  text: string;
  timestamp: Date;
  image?: string; // Base64 string for multimodal inputs
  groundingChunks?: GroundingChunk[]; // Source links from search
}

export interface FileItem {
  name: string;
  type: 'file' | 'folder';
  content?: string; // For files
  children?: FileItem[]; // For folders
  path: string;
}

export interface SystemState {
  volume: number; // 0-100
  brightness: number; // 0-100
  wifi: boolean;
  bluetooth: boolean;
  holographicMode: boolean; // New visual mode
  isPlayingMusic: boolean;
  currentSong: string | null;
  isAuthenticated: boolean;
  userName: string;
  networkLatency: number; // ms
  isOnline: boolean;
}

export interface MemoryBank {
  [key: string]: string;
}

export interface ToolCallResult {
  toolName: string;
  args: any;
  result: string;
}