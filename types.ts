
export enum RoomType {
  LIVING_ROOM = '客廳',
  KITCHEN = '廚房',
  BEDROOM = '臥室',
  BATHROOM = '浴室',
  OFFICE = '書房/辦公室',
  OTHER = '其他空間'
}

export interface Suggestion {
  title: string;
  description: string;
  category: 'declutter' | 'organize' | 'aesthetic';
}

export interface RoomAnalysis {
  roomType: string;
  clutterScore: number; // 1-10 (10 being most cluttered)
  summary: string;
  suggestions: Suggestion[];
  donations: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface UploadedImage {
  id: string;
  url: string;
  analysis?: RoomAnalysis;
  isLoading: boolean;
}
