
export interface GalleryItem {
  id: string;
  title: string;
  category: 'Beach' | 'Aquatic' | 'Abstract';
  imageUrl: string;
  description: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}
