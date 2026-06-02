'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { debounce } from '@/lib/utils';

interface Character {
  id: string;
  name: string;
  slug: string;
  gender?: string;
  age?: number;
  coverImage?: string;
}

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Character[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const performSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      setHasSearched(false);
      return;
    }

    setIsLoading(true);
    setHasSearched(true);
    try {
      const res = await fetch(`/api/characters/search?q=${encodeURIComponent(searchQuery)}`);
      if (res.ok) {
        const data = await res.json();
        setResults(data);
      }
    } catch (error) {
      console.error('Error searching:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const debouncedSearch = debounce(performSearch, 300);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    debouncedSearch(value);
  };

  return (
    <div className="w-full min-h-screen">
      {/* Header */}
      <section className="py-12 md:py-16 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Search Characters</h1>
          <p className="text-muted-foreground">
            Find your favorite anime characters by name, anime, or attributes.
          </p>
        </div>
      </section>

      {/* Search Bar */}
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="relative">
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search by character name..."
              value={query}
              onChange={handleInputChange}
              className="w-full pl-12 pr-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              autoFocus
            />
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          {isLoading ? (
            <div className="max-w-2xl mx-auto">
              <div className="space-y-4">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="h-24 bg-muted rounded-lg animate-pulse" />
                ))}
              </div>
            </div>
          ) : hasSearched && results.length === 0 ? (
            <div className="max-w-2xl mx-auto text-center">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold mb-2">No results found</h3>
              <p className="text-muted-foreground">
                Try searching with a different name or keyword.
              </p>
            </div>
          ) : hasSearched ? (
            <div className="max-w-2xl mx-auto">
              <p className="text-sm text-muted-foreground mb-6">
                Found {results.length} character{results.length !== 1 ? 's' : ''}
              </p>
              <div className="space-y-4">
                {results.map((character) => (
                  <Link
                    key={character.id}
                    href={`/character/${character.slug}`}
                    className="flex gap-4 p-4 rounded-lg border border-border hover:border-primary hover:bg-muted/50 transition group"
                  >
                    <div className="w-16 h-24 bg-muted rounded overflow-hidden flex-shrink-0">
                      {character.coverImage ? (
                        <Image
                          src={character.coverImage}
                          alt={character.name}
                          width={64}
                          height={96}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span>🎌</span>
                        </div>
                      )}
                    </div>
                    <div className="flex-1 py-2">
                      <h3 className="font-semibold text-lg group-hover:text-primary transition">
                        {character.name}
                      </h3>
                      {character.gender && (
                        <p className="text-sm text-muted-foreground">
                          Gender: {character.gender}
                        </p>
                      )}
                      {character.age && (
                        <p className="text-sm text-muted-foreground">
                          Age: {character.age}
                        </p>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <div className="max-w-2xl mx-auto text-center">
              <div className="text-4xl mb-4">💡</div>
              <h3 className="text-xl font-semibold mb-2">Start searching</h3>
              <p className="text-muted-foreground">
                Enter a character name to find detailed information and statistics.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
