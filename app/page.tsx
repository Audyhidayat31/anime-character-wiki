'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface TrendingCharacter {
  id: string;
  name: string;
  slug: string;
  popularity: number;
  coverImage?: string;
}

export default function Home() {
  const [trendingCharacters, setTrendingCharacters] = useState<TrendingCharacter[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const res = await fetch('/api/characters/trending');
        if (res.ok) {
          const data = await res.json();
          setTrendingCharacters(data);
        }
      } catch (error) {
        console.error('Error fetching trending characters:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTrending();
  }, []);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative w-full py-20 md:py-32 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-foreground">
            Anime Character Wiki
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Explore detailed information about your favorite anime characters, their stats, relationships, and abilities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/search"
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-semibold"
            >
              Start Searching
            </Link>
            <Link
              href="/rankings"
              className="px-8 py-3 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/90 transition font-semibold"
            >
              View Rankings
            </Link>
          </div>
        </div>
      </section>

      {/* Trending Characters Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Trending Now</h2>
          <p className="text-muted-foreground mb-12">Explore the most popular characters this week</p>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="aspect-video bg-muted rounded-lg animate-pulse"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {trendingCharacters.map((character) => (
                <Link
                  key={character.id}
                  href={`/character/${character.slug}`}
                  className="group cursor-pointer"
                >
                  <div className="aspect-video bg-muted rounded-lg overflow-hidden relative">
                    {character.coverImage ? (
                      <Image
                        src={character.coverImage}
                        alt={character.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20">
                        <span className="text-2xl">🎌</span>
                      </div>
                    )}
                  </div>
                  <h3 className="mt-3 font-semibold text-foreground group-hover:text-primary transition line-clamp-2">
                    {character.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Popularity: {character.popularity}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '🔍',
                title: 'Advanced Search',
                description: 'Search characters by name, anime, gender, age, and more.',
              },
              {
                icon: '📊',
                title: 'Detailed Stats',
                description: 'View comprehensive character information and abilities.',
              },
              {
                icon: '⭐',
                title: 'Rankings',
                description: 'Check trending characters and popular rankings.',
              },
            ].map((feature, i) => (
              <div key={i} className="p-6 bg-card rounded-lg border border-border">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
