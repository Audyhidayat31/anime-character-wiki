import { getAnimes, getCharacters } from '@/lib/db';
import { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://anime-wiki.vercel.app';

  // Static routes
  const staticRoutes = [
    '',
    '/search',
    '/rankings',
  ].map(route => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  try {
    // Fetch characters
    const characters = await getCharacters(1000);
    const characterRoutes = characters.map(char => ({
      url: `${baseUrl}/character/${char.slug}`,
      lastModified: new Date(char.updatedAt),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }));

    // Fetch animes
    const animes = await getAnimes();
    const animeRoutes = animes.map(anime => ({
      url: `${baseUrl}/anime/${anime.slug}`,
      lastModified: new Date(anime.updatedAt),
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    }));

    return [...staticRoutes, ...characterRoutes, ...animeRoutes];
  } catch (error) {
    console.error('Error generating sitemap:', error);
    return staticRoutes;
  }
}
