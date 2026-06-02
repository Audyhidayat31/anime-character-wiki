import { Metadata } from 'next';

export function generateCharacterMetadata(character: any): Metadata {
  const title = `${character.name} - Anime Character Wiki`;
  const description = character.biography 
    ? character.biography.substring(0, 160) 
    : `Learn about ${character.name}, a character from anime. View stats, abilities, and more.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'article',
      images: character.coverImage ? [{ url: character.coverImage }] : [],
      url: `/character/${character.slug}`,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: character.coverImage ? [character.coverImage] : [],
    },
  };
}

export function generateAnimeMetadata(anime: any): Metadata {
  const title = `${anime.title} - Anime Character Wiki`;
  const description = anime.synopsis.substring(0, 160);

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'article',
      images: anime.coverImage ? [{ url: anime.coverImage }] : [],
      url: `/anime/${anime.slug}`,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: anime.coverImage ? [anime.coverImage] : [],
    },
  };
}
