'use client';

import Image from 'next/image';

interface Character {
  name: string;
  nameJapanese?: string;
  alias?: string;
  age?: number;
  gender?: string;
  height?: string;
  weight?: string;
  bloodType?: string;
  birthDate?: string;
  status?: string;
  biography?: string;
  coverImage?: string;
  popularity: number;
  viewCount: number;
}

export default function CharacterHero({ character }: { character: Character }) {
  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Image */}
          <div className="md:col-span-1">
            <div className="w-full aspect-video bg-muted rounded-lg overflow-hidden sticky top-24">
              {character.coverImage ? (
                <Image
                  src={character.coverImage}
                  alt={character.name}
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
          <div className="md:col-span-2">
            <div className="mb-8">
              <h1 className="text-4xl md:text-5xl font-bold mb-2">{character.name}</h1>
              {character.nameJapanese && (
                <p className="text-xl text-muted-foreground mb-2">{character.nameJapanese}</p>
              )}
              {character.alias && (
                <p className="text-sm text-muted-foreground">Also known as: {character.alias}</p>
              )}
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8 p-6 bg-muted/50 rounded-lg border border-border">
              {character.age && (
                <div>
                  <p className="text-sm text-muted-foreground">Age</p>
                  <p className="text-lg font-semibold">{character.age}</p>
                </div>
              )}
              {character.gender && (
                <div>
                  <p className="text-sm text-muted-foreground">Gender</p>
                  <p className="text-lg font-semibold">{character.gender}</p>
                </div>
              )}
              {character.height && (
                <div>
                  <p className="text-sm text-muted-foreground">Height</p>
                  <p className="text-lg font-semibold">{character.height}</p>
                </div>
              )}
              {character.weight && (
                <div>
                  <p className="text-sm text-muted-foreground">Weight</p>
                  <p className="text-lg font-semibold">{character.weight}</p>
                </div>
              )}
              {character.bloodType && (
                <div>
                  <p className="text-sm text-muted-foreground">Blood Type</p>
                  <p className="text-lg font-semibold">{character.bloodType}</p>
                </div>
              )}
              {character.status && (
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <p className="text-lg font-semibold">{character.status}</p>
                </div>
              )}
            </div>

            {/* Popularity Stats */}
            <div className="grid grid-cols-2 gap-4 p-6 bg-primary/10 rounded-lg border border-primary/20">
              <div>
                <p className="text-sm text-muted-foreground">Popularity Score</p>
                <p className="text-2xl font-bold text-primary">{character.popularity}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Views</p>
                <p className="text-2xl font-bold text-primary">{character.viewCount}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Biography */}
        {character.biography && (
          <div className="mt-12 pt-8 border-t border-border">
            <h2 className="text-2xl font-bold mb-4">Biography</h2>
            <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
              {character.biography}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
