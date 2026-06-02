import { supabase, Anime, Character, Genre, Comment, CharacterImage } from './supabase';

// Anime functions
export async function getAnimes() {
  const { data, error } = await supabase.from('Anime').select('*');
  if (error) throw error;
  return data as Anime[];
}

export async function getAnimeBySlug(slug: string) {
  const { data, error } = await supabase
    .from('Anime')
    .select('*')
    .eq('slug', slug)
    .single();
  if (error) throw error;
  return data as Anime;
}

export async function getAnimeById(id: string) {
  const { data, error } = await supabase
    .from('Anime')
    .select('*')
    .eq('id', id)
    .single();
  if (error) throw error;
  return data as Anime;
}

// Genre functions
export async function getGenres() {
  const { data, error } = await supabase.from('Genre').select('*');
  if (error) throw error;
  return data as Genre[];
}

export async function getGenreBySlug(slug: string) {
  const { data, error } = await supabase
    .from('Genre')
    .select('*')
    .eq('slug', slug)
    .single();
  if (error) throw error;
  return data as Genre;
}

// Character functions
export async function getCharacters(limit?: number, offset?: number) {
  let query = supabase.from('Character').select('*, Anime(*)');
  if (limit) query = query.limit(limit);
  if (offset) query = query.range(offset, offset + (limit || 10) - 1);
  const { data, error } = await query;
  if (error) throw error;
  return data as (Character & { Anime: Anime })[];
}

export async function getCharacterBySlug(slug: string) {
  const { data, error } = await supabase
    .from('Character')
    .select('*, Anime(*), CharacterImage(*)')
    .eq('slug', slug)
    .single();
  if (error) throw error;
  return data as Character & { Anime: Anime; CharacterImage: CharacterImage[] };
}

export async function getCharacterById(id: string) {
  const { data, error } = await supabase
    .from('Character')
    .select('*, Anime(*), CharacterImage(*)')
    .eq('id', id)
    .single();
  if (error) throw error;
  return data as Character & { Anime: Anime; CharacterImage: CharacterImage[] };
}

export async function searchCharacters(query: string, filters?: Record<string, any>) {
  let qb = supabase.from('Character').select('*, Anime(*)');
  
  // Search by name or Japanese name
  if (query) {
    qb = qb.or(`name.ilike.%${query}%,nameJapanese.ilike.%${query}%`);
  }
  
  // Apply filters
  if (filters) {
    if (filters.gender) qb = qb.eq('gender', filters.gender);
    if (filters.animeId) qb = qb.eq('animeId', filters.animeId);
    if (filters.genreId) {
      // Join through anime to filter by genre
      qb = qb.filter('Anime.genres', 'cs', `{"${filters.genreId}"}`);
    }
  }

  const { data, error } = await qb.limit(20);
  if (error) throw error;
  return data as (Character & { Anime: Anime })[];
}

export async function getCharactersByAnime(animeId: string) {
  const { data, error } = await supabase
    .from('Character')
    .select('*')
    .eq('animeId', animeId);
  if (error) throw error;
  return data as Character[];
}

// Comment functions
export async function getCommentsByCharacter(characterId: string, limit: number = 20, offset: number = 0) {
  const { data, error } = await supabase
    .from('Comment')
    .select('*')
    .eq('characterId', characterId)
    .order('createdAt', { ascending: false })
    .range(offset, offset + limit - 1);
  if (error) throw error;
  return data as Comment[];
}

export async function addComment(characterId: string, guestName: string, guestEmail: string, content: string) {
  const { data, error } = await supabase.from('Comment').insert({
    characterId,
    guestName,
    guestEmail,
    content,
    likes: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });
  if (error) throw error;
  return data as Comment[];
}

// Trending and ranking functions
export async function getTrendingCharacters(limit: number = 10) {
  const { data, error } = await supabase
    .from('Character')
    .select('*')
    .order('popularity', { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data as Character[];
}

export async function getMostViewedCharacters(limit: number = 10) {
  const { data, error } = await supabase
    .from('Character')
    .select('*')
    .order('viewCount', { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data as Character[];
}

export async function incrementCharacterViews(characterId: string) {
  const character = await getCharacterById(characterId);
  const { error } = await supabase
    .from('Character')
    .update({ viewCount: (character.viewCount || 0) + 1 })
    .eq('id', characterId);
  if (error) throw error;
}
