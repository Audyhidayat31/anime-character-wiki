'use client';

import { useState, useEffect } from 'react';
import CharacterHero from '@/components/character/character-hero';
import CommentsSection from '@/components/character/comments-section';

interface Character {
  id: string;
  name: string;
  nameJapanese?: string;
  slug: string;
  alias?: string;
  age?: number;
  gender?: string;
  height?: string;
  weight?: string;
  bloodType?: string;
  birthDate?: string;
  status?: string;
  biography?: string;
  abilities?: string;
  personality?: string;
  appearance?: string;
  coverImage?: string;
  popularity: number;
  viewCount: number;
  Anime?: {
    id: string;
    title: string;
    slug: string;
  };
}

export default function CharacterPage({ params }: { params: { slug: string } }) {
  const [character, setCharacter] = useState<Character | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCharacter = async () => {
      try {
        const res = await fetch(`/api/character/${params.slug}`);
        if (res.ok) {
          const data = await res.json();
          setCharacter(data);
        } else {
          setError('Character not found');
        }
      } catch (err) {
        console.error('Error fetching character:', err);
        setError('Failed to load character');
      } finally {
        setIsLoading(false);
      }
    };

    fetchCharacter();
  }, [params.slug]);

  if (isLoading) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full border-4 border-muted border-t-primary animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading character...</p>
        </div>
      </div>
    );
  }

  if (error || !character) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">😞</div>
          <h1 className="text-2xl font-bold mb-2">{error || 'Character not found'}</h1>
          <p className="text-muted-foreground">
            Try searching for another character or go back to the home page.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <CharacterHero character={character} />
      
      {/* Additional Info */}
      {(character.personality || character.appearance || character.abilities) && (
        <section className="py-12 md:py-16 border-t border-border bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {character.personality && (
                <div>
                  <h3 className="text-xl font-bold mb-4">Personality</h3>
                  <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                    {character.personality}
                  </p>
                </div>
              )}
              {character.appearance && (
                <div>
                  <h3 className="text-xl font-bold mb-4">Appearance</h3>
                  <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                    {character.appearance}
                  </p>
                </div>
              )}
              {character.abilities && (
                <div>
                  <h3 className="text-xl font-bold mb-4">Abilities</h3>
                  <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                    {character.abilities}
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Related Anime */}
      {character.Anime && (
        <section className="py-12 md:py-16 border-t border-border">
          <div className="container mx-auto px-4">
            <h3 className="text-2xl font-bold mb-4">Appears in</h3>
            <a
              href={`/anime/${character.Anime.slug}`}
              className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-medium"
            >
              {character.Anime.title}
            </a>
          </div>
        </section>
      )}

      {/* Comments */}
      <CommentsSection characterId={character.id} />
    </div>
  );
}
