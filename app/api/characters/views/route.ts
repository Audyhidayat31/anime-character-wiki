import { getMostViewedCharacters } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const characters = await getMostViewedCharacters(10);
    return NextResponse.json(characters);
  } catch (error) {
    console.error('Error fetching most viewed characters:', error);
    return NextResponse.json(
      { error: 'Failed to fetch most viewed characters' },
      { status: 500 }
    );
  }
}
