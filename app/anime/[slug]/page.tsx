'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface Anime {
  id: string;
  title: string;
  titleJapanese?: string;
  slug: string;
  synopsis: string;
  studio: string;
  releaseDate: string;
  endDate?: string;
  episodeCount: number;
  status: string;
  rating: number;
  coverImage?: string;
  bannerImage?: string;
}

interface Character {
  id: string;
  name: string;
  slug: string;
  coverImage?: string;
}

export default function AnimePage({ params }: { params: { slug: string } }) {
  const [anime, setAnime] = useState<Anime | null>(null);
  const [characters, setCharacters] = useState<Character[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAnime = async () => {
      try {
        const res = await fetch(`/api/anime/${params.slug}`);
        if (res.ok) {
          const data = await res.json();
          setAnime(data);
          
          // Fetch characters for this anime
          const charRes = await fetch(`/api/anime/${params.slug}/characters`);
          if (charRes.ok) {
            const charData = await charRes.json();
            setCharacters(charData);
          }
        } else {
          setError('Anime not found');
        }
      } catch (err) {
        console.error('Error fetching anime:', err);
        setError('Failed to load anime');
      } finally {
        setIsLoading(false);
      }
    };

    fetchAnime();
  }, [params.slug]);

  if (isLoading) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full border-4 border-muted border-t-primary animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading anime...</p>
        </div>
      </div>
    );
  }

  if (error || !anime) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">😞</div>
          <h1 className="text-2xl font-bold mb-2">{error || 'Anime not found'}</h1>
          <p className="text-muted-foreground">
            Try searching for another anime or go back to the home page.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative w-full h-96 bg-muted overflow-hidden">
        {anime.bannerImage ? (
          <Image
            src={anime.bannerImage}
            alt={anime.title}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-r from-primary/20 to-accent/20 flex items-center justify-center">
            <span className="text-6xl">🎌</span>
          </div>
        )}
      </section>

      {/* Content */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Cover Image */}
            <div className="md:col-span-1">
              <div className="w-full aspect-video bg-muted rounded-lg overflow-hidden sticky top-24">
                {anime.coverImage ? (
                  <Image
                    src={anime.coverImage}
                    alt={anime.title}
                    width={300}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20">
                    <span className="text-6xl">🎌</span>
                  </div>
                )}
              </div>
            </div>

            {/* Info */}
            <div className="md:col-span-3">
              <div className="mb-8">
                <h1 className="text-4xl md:text-5xl font-bold mb-2">{anime.title}</h1>
                {anime.titleJapanese && (
                  <p className="text-xl text-muted-foreground mb-4">{anime.titleJapanese}</p>
                )}
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8 p-6 bg-muted/50 rounded-lg border border-border">
                <div>
                  <p className="text-sm text-muted-foreground">Episodes</p>
                  <p className="text-lg font-semibold">{anime.episodeCount}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <p className="text-lg font-semibold">{anime.status}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Rating</p>
                  <p className="text-lg font-semibold">{anime.rating}/10</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Studio</p>
                  <p className="text-lg font-semibold">{anime.studio}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Aired</p>
                  <p className="text-lg font-semibold">
                    {new Date(anime.releaseDate).getFullYear()}
                    {anime.endDate ? ` - ${new Date(anime.endDate).getFullYear()}` : ''}
                  </p>
                </div>
              </div>

              {/* Synopsis */}
              <div>
                <h3 className="text-xl font-bold mb-3">Synopsis</h3>
                <p className="text-muted-foreground leading-relaxed">{anime.synopsis}</p>
              </div>
            </div>
          </div>

          {/* Characters Section */}
          {characters.length > 0 && (
            <div className="mt-16 pt-12 border-t border-border">
              <h2 className="text-3xl font-bold mb-8">Characters</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {characters.map((character) => (
                  <Link
                    key={character.id}
                    href={`/character/${character.slug}`}
                    className="group"
                  >
                    <div className="aspect-video bg-muted rounded-lg overflow-hidden mb-3 relative">
                      {character.coverImage ? (
                        <Image
                          src={character.coverImage}
                          alt={character.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20">
                          <span>🎌</span>
                        </div>
                      )}
                    </div>
                    <h3 className="font-semibold group-hover:text-primary transition line-clamp-2">
                      {character.name}
                    </h3>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
