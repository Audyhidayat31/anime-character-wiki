import { searchCharacters } from '@/lib/db';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get('q') || '';
    const gender = searchParams.get('gender');
    const animeId = searchParams.get('animeId');

    const filters: Record<string, any> = {};
    if (gender) filters.gender = gender;
    if (animeId) filters.animeId = animeId;

    const results = await searchCharacters(query, filters);
    return NextResponse.json(results);
  } catch (error) {
    console.error('Error searching characters:', error);
    return NextResponse.json(
      { error: 'Failed to search characters' },
      { status: 500 }
    );
  }
}
