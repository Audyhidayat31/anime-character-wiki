'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface Character {
  id: string;
  name: string;
  slug: string;
  popularity: number;
  viewCount: number;
  coverImage?: string;
}

type RankingType = 'popularity' | 'views';

export default function RankingsPage() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [rankingType, setRankingType] = useState<RankingType>('popularity');

  useEffect(() => {
    const fetchRankings = async () => {
      try {
        setIsLoading(true);
        const endpoint =
          rankingType === 'popularity'
            ? '/api/characters/trending'
            : '/api/characters/views';
        const res = await fetch(endpoint);
        if (res.ok) {
          const data = await res.json();
          setCharacters(data);
        }
      } catch (error) {
        console.error('Error fetching rankings:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRankings();
  }, [rankingType]);

  return (
    <div className="w-full min-h-screen">
      {/* Header */}
      <section className="py-12 md:py-16 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Character Rankings</h1>
          <p className="text-muted-foreground max-w-2xl">
            Discover the most popular and viewed characters across all anime.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => setRankingType('popularity')}
              className={`px-4 py-2 rounded-lg transition font-medium ${
                rankingType === 'popularity'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted hover:bg-muted/80'
              }`}
            >
              Most Popular
            </button>
            <button
              onClick={() => setRankingType('views')}
              className={`px-4 py-2 rounded-lg transition font-medium ${
                rankingType === 'views'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted hover:bg-muted/80'
              }`}
            >
              Most Viewed
            </button>
          </div>
        </div>
      </section>

      {/* Rankings Table */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          {isLoading ? (
            <div className="space-y-4">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="h-20 bg-muted rounded-lg animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-4 px-4 font-semibold">#</th>
                    <th className="text-left py-4 px-4 font-semibold">Character</th>
                    <th className="text-left py-4 px-4 font-semibold">
                      {rankingType === 'popularity' ? 'Popularity Score' : 'Views'}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {characters.map((character, index) => (
                    <tr
                      key={character.id}
                      className="border-b border-border hover:bg-muted/50 transition"
                    >
                      <td className="py-4 px-4">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold text-sm">
                          {index + 1}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <Link
                          href={`/character/${character.slug}`}
                          className="flex items-center gap-4 group"
                        >
                          <div className="w-12 h-16 bg-muted rounded overflow-hidden flex-shrink-0">
                            {character.coverImage ? (
                              <Image
                                src={character.coverImage}
                                alt={character.name}
                                width={48}
                                height={64}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <span>🎌</span>
                              </div>
                            )}
                          </div>
                          <span className="font-medium group-hover:text-primary transition">
                            {character.name}
                          </span>
                        </Link>
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-semibold text-primary">
                          {rankingType === 'popularity'
                            ? character.popularity
                            : character.viewCount}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
