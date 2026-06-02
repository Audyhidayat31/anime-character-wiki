import { getAnimeBySlug } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const anime = await getAnimeBySlug(params.slug);
    return NextResponse.json(anime);
  } catch (error) {
    console.error('Error fetching anime:', error);
    return NextResponse.json(
      { error: 'Anime not found' },
      { status: 404 }
    );
  }
}
