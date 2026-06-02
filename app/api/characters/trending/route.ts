import { getTrendingCharacters } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const characters = await getTrendingCharacters(10);
    return NextResponse.json(characters);
  } catch (error) {
    console.error('Error fetching trending characters:', error);
    return NextResponse.json(
      { error: 'Failed to fetch trending characters' },
      { status: 500 }
    );
  }
}
