import { getCharactersByAnime } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  try {
    // For now, return empty array - in a full implementation,
    // we'd join anime slug with characters
    const characters = await getCharactersByAnime(params.slug);
    return NextResponse.json(characters);
  } catch (error) {
    console.error('Error fetching anime characters:', error);
    return NextResponse.json(
      { error: 'Failed to fetch characters' },
      { status: 500 }
    );
  }
}
