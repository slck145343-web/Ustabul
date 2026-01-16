
export enum AppTab {
  HOME = 'home',
  CREATE_AD = 'create_ad',
  MESSAGES = 'messages',
  PROFILE = 'profile'
}

export interface Handyman {
  id: string;
  name: string;
  category: string;
  rating: number;
  avatar: string;
  status: 'online' | 'offline';
  location: string;
  bio: string;
}

export interface Ad {
  id: string;
  title: string;
  description: string;
  category: string;
  budget: string;
  location: string; // "Şehir / İlçe" format
  imageUrl?: string;
  authorName: string;
  createdAt: Date;
}
