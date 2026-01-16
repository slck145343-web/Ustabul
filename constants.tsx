
import React from 'react';
import { 
  Paintbrush, 
  Wrench, 
  Zap, 
  Hammer, 
  Sparkles, 
  Construction, 
  Leaf, 
  Truck, 
  AirVent, 
  Key, 
  LayoutGrid 
} from 'lucide-react';
import { Ad, Handyman } from './types';

export const THEME_YELLOW = '#FFD100';

export const CATEGORIES = [
  { id: 'all', name: 'Tümü', icon: <LayoutGrid size={20} /> },
  { id: 'paint', name: 'Boya & Badana', icon: <Paintbrush size={20} /> },
  { id: 'plumbing', name: 'Tesisat', icon: <Wrench size={20} /> },
  { id: 'electric', name: 'Elektrik', icon: <Zap size={20} /> },
  { id: 'furniture', name: 'Mobilya Montaj', icon: <Hammer size={20} /> },
  { id: 'cleaning', name: 'Temizlik', icon: <Sparkles size={20} /> },
  { id: 'renovation', name: 'Tadilat', icon: <Construction size={20} /> },
  { id: 'garden', name: 'Bahçe İşleri', icon: <Leaf size={20} /> },
  { id: 'shipping', name: 'Nakliye', icon: <Truck size={20} /> },
  { id: 'ac', name: 'Klima Tamiri', icon: <AirVent size={20} /> },
  { id: 'key', name: 'Anahtarcı', icon: <Key size={20} /> },
];

export const CITIES = [
  "İstanbul", "Ankara", "İzmir", "Bursa", "Antalya", "Adana", "Konya", "Gaziantep", "Şanlıurfa", "Kocaeli"
];

export const MOCK_ADS: Ad[] = [
  {
    id: 'ad1',
    title: '3+1 Daire Komple Boya İşleri',
    description: 'Evimizin tüm odalarının açık gri rengine boyanmasını istiyoruz. Tavanlar dahil.',
    category: 'Boya & Badana',
    budget: '4500',
    location: 'İstanbul / Beşiktaş',
    imageUrl: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=400&auto=format&fit=crop',
    authorName: 'Mehmet Ali',
    createdAt: new Date()
  },
  {
    id: 'ad2',
    title: 'Mutfak Musluk Bataryası Değişimi',
    description: 'Sızdıran bataryanın yenisi ile değiştirilmesi gerekiyor. Malzeme hazır.',
    category: 'Tesisat',
    budget: '400',
    location: 'Ankara / Çankaya',
    imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=400&auto=format&fit=crop',
    authorName: 'Selin Y.',
    createdAt: new Date()
  },
  {
    id: 'ad3',
    title: 'Bahçe Peyzaj ve Çim Biçme',
    description: 'Yazlık evin bahçesinin düzenlenmesi ve çimlerin kısaltılması lazım.',
    category: 'Bahçe İşleri',
    budget: '1200',
    location: 'İzmir / Çeşme',
    imageUrl: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=400&auto=format&fit=crop',
    authorName: 'Burak T.',
    createdAt: new Date()
  }
];

export const MOCK_CHATS = [
  {
    id: '1',
    name: 'Usta Ahmet',
    category: 'Boya & Badana',
    rating: 4.8,
    avatar: 'https://i.pravatar.cc/150?u=ahmet',
    status: 'online',
    lastMessage: 'Teklifim hala geçerli, yarın gelebilirim.'
  },
  {
    id: '2',
    name: 'Tesisatçı Murat',
    category: 'Tesisat',
    rating: 4.5,
    avatar: 'https://i.pravatar.cc/150?u=murat',
    status: 'offline',
    lastMessage: 'Konumu gönderirseniz hemen geçerim.'
  }
];
