import { supabase } from '@/lib/supabase';

const genres = [
  { name: 'Action', slug: 'action', color: '#ff6b6b' },
  { name: 'Adventure', slug: 'adventure', color: '#4ecdc4' },
  { name: 'Comedy', slug: 'comedy', color: '#ffe66d' },
  { name: 'Drama', slug: 'drama', color: '#a8e6cf' },
  { name: 'Fantasy', slug: 'fantasy', color: '#dda0dd' },
  { name: 'Horror', slug: 'horror', color: '#8b0000' },
  { name: 'Mystery', slug: 'mystery', color: '#708090' },
  { name: 'Romance', slug: 'romance', color: '#ffb6c1' },
  { name: 'Sci-Fi', slug: 'sci-fi', color: '#00ced1' },
  { name: 'Slice of Life', slug: 'slice-of-life', color: '#f0e68c' },
];

const animes = [
  {
    title: 'Attack on Titan',
    titleJapanese: '進撃の巨人',
    slug: 'attack-on-titan',
    synopsis: 'In a world where humanity is confined to cities surrounded by enormous walls due to the sudden appearance of the Colossal Titan.',
    studio: 'WIT Studio',
    releaseDate: '2013-04-07',
    endDate: '2023-11-04',
    episodeCount: 139,
    status: 'Completed',
    rating: 8.5,
    coverImage: 'https://via.placeholder.com/300x400?text=Attack+on+Titan',
    bannerImage: 'https://via.placeholder.com/1920x400?text=Attack+on+Titan',
    malId: '16498',
  },
  {
    title: 'Demon Slayer',
    titleJapanese: '鬼滅の刃',
    slug: 'demon-slayer',
    synopsis: 'A young boy pursues his dream to become a Demon Slayer after his family is brutally attacked by demons.',
    studio: 'ufotable',
    releaseDate: '2019-04-06',
    endDate: '2024-06-08',
    episodeCount: 55,
    status: 'Completed',
    rating: 8.7,
    coverImage: 'https://via.placeholder.com/300x400?text=Demon+Slayer',
    bannerImage: 'https://via.placeholder.com/1920x400?text=Demon+Slayer',
    malId: '38000',
  },
  {
    title: 'My Hero Academia',
    titleJapanese: '僕のヒーローアカデミア',
    slug: 'my-hero-academia',
    synopsis: 'In a world where almost everyone has developed some form of superpower, the powerless Izuku dreams of becoming a superhero.',
    studio: 'Bones',
    releaseDate: '2016-04-03',
    endDate: null,
    episodeCount: 113,
    status: 'Ongoing',
    rating: 8.2,
    coverImage: 'https://via.placeholder.com/300x400?text=My+Hero+Academia',
    bannerImage: 'https://via.placeholder.com/1920x400?text=My+Hero+Academia',
    malId: '31964',
  },
];

const characters = [
  {
    name: 'Eren Yeager',
    nameJapanese: 'エレン・イェーガー',
    slug: 'eren-yeager',
    alias: 'The Attack Titan',
    age: 19,
    gender: 'Male',
    height: '183 cm',
    weight: '63 kg',
    bloodType: 'A',
    status: 'Alive',
    birthDate: '835',
    biography: 'The main protagonist of Attack on Titan. Eren is a determined and stubborn young man who dreams of freedom.',
    personality: 'Passionate, determined, aggressive, and driven by his desire for freedom.',
    appearance: 'Tall, muscular build, dark brown hair, and piercing gray-green eyes.',
    abilities: 'Attack Titan, Founding Titan, Colossal Titan transformation, Hardening ability',
    animeId: 'attack-on-titan',
    popularity: 95,
    viewCount: 15230,
  },
  {
    name: 'Tanjiro Kamado',
    nameJapanese: '竈門炭治郎',
    slug: 'tanjiro-kamado',
    alias: 'The Water Breathing Swordsman',
    age: 15,
    gender: 'Male',
    height: '165 cm',
    weight: '55 kg',
    bloodType: 'Unknown',
    status: 'Alive',
    birthDate: 'July 14, 2001',
    biography: 'The protagonist of Demon Slayer. Tanjiro becomes a Demon Slayer to save his sister from being a demon.',
    personality: 'Kind-hearted, compassionate, determined, and respectful of all life.',
    appearance: 'Dark reddish-maroon hair with tips, square face, and burgundy eyes.',
    abilities: 'Water Breathing Techniques, Demon Slayer Breathing, Hinokami Kagura',
    animeId: 'demon-slayer',
    popularity: 92,
    viewCount: 18450,
  },
  {
    name: 'Izuku Midoriya',
    nameJapanese: '緑谷出久',
    slug: 'izuku-midoriya',
    alias: 'Deku',
    age: 16,
    gender: 'Male',
    height: '166 cm',
    weight: '53 kg',
    bloodType: 'O',
    status: 'Alive',
    birthDate: 'July 15',
    biography: 'The main protagonist of My Hero Academia. Born without a quirk, Izuku receives One For All from All Might.',
    personality: 'Brave, passionate, analytical, and determined despite his initial powerlessness.',
    appearance: 'Green hair, green eyes, freckles, and a lean build.',
    abilities: 'One For All (Superhuman Strength), Various quirks, Combat Techniques',
    animeId: 'my-hero-academia',
    popularity: 88,
    viewCount: 12890,
  },
];

export async function seedDatabase() {
  try {
    console.log('Starting database seeding...');

    // Seed genres
    console.log('Seeding genres...');
    for (const genre of genres) {
      await supabase.from('Genre').insert(genre);
    }

    // Seed animes
    console.log('Seeding animes...');
    for (const anime of animes) {
      await supabase.from('Anime').insert(anime);
    }

    // Seed characters
    console.log('Seeding characters...');
    for (const character of characters) {
      await supabase.from('Character').insert(character);
    }

    console.log('Database seeding completed successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
    throw error;
  }
}

// Run the seeding function
seedDatabase();
