import { getCharacterBySlug, incrementCharacterViews } from '@/lib/db';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const character = await getCharacterBySlug(params.slug);
    
    // Increment view count
    await incrementCharacterViews(character.id);

    return NextResponse.json(character);
  } catch (error) {
    console.error('Error fetching character:', error);
    return NextResponse.json(
      { error: 'Character not found' },
      { status: 404 }
    );
  }
}
