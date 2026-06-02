import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Warning: Missing Supabase environment variables. Database operations will fail at runtime unless configured.');
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder-project.supabase.co',
  supabaseAnonKey || 'placeholder-anon-key'
);

// Type definitions for our tables
export interface Anime {
  id: string;
  title: string;
  titleJapanese: string;
  slug: string;
  synopsis: string;
  studio: string;
  releaseDate: string;
  endDate: string;
  episodeCount: number;
  status: string;
  rating: number;
  coverImage: string;
  bannerImage: string;
  malId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Genre {
  id: string;
  name: string;
  slug: string;
  description: string;
  color: string;
}

export interface Character {
  id: string;
  name: string;
  nameJapanese: string;
  alias: string;
  slug: string;
  age: number;
  gender: string;
  height: string;
  weight: string;
  bloodType: string;
  status: string;
  birthDate: string;
  biography: string;
  personality: string;
  appearance: string;
  abilities: string;
  animeId: string;
  popularity: number;
  viewCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface CharacterImage {
  id: string;
  characterId: string;
  imageUrl: string;
  type: 'OFFICIAL' | 'FANART' | 'SCREENSHOT';
  createdAt: string;
}

export interface Comment {
  id: string;
  content: string;
  characterId: string;
  guestName: string;
  guestEmail: string;
  likes: number;
  createdAt: string;
  updatedAt: string;
}

export interface Notification {
  id: string;
  type: string;
  relatedId: string;
  isRead: boolean;
  createdAt: string;
}
