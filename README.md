# Anime Character Wiki

A comprehensive anime character database and wiki application built with Next.js 16, TypeScript, Supabase, and Tailwind CSS.

## Features

- **Advanced Character Search**: Real-time search with filtering by name, anime, gender, age, and more
- **Character Profiles**: Detailed character information including stats, biography, personality, abilities, and appearance
- **Anime Pages**: Comprehensive anime information with episode counts, ratings, and character listings
- **Rankings**: View trending and most-viewed characters
- **Community Comments**: Guest-based commenting system for character discussions
- **Responsive Design**: Mobile-first, fully responsive layout
- **Dark/Light Theme**: User preference-based theme switching
- **SEO Optimized**: Dynamic metadata, sitemap, robots.txt, and structured data
- **Performance Optimized**: Image optimization, pagination, and efficient queries

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS v4
- **Database**: Supabase PostgreSQL
- **ORM**: Prisma
- **UI Components**: Custom components + shadcn/ui
- **Animations**: Framer Motion
- **Date Handling**: date-fns
- **Package Manager**: pnpm

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm 10+
- Supabase account

### Environment Variables

Create a `.env.local` file with:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
POSTGRES_PRISMA_URL=your_database_url
```

### Installation

```bash
# Install dependencies
pnpm install

# Set up database
pnpm prisma db push

# Seed with sample data (optional)
pnpm ts-node scripts/seed.ts

# Run development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## Project Structure

```
app/
├── layout.tsx              # Root layout with navbar and footer
├── page.tsx               # Homepage
├── globals.css            # Global styles and theme tokens
├── search/                # Search page
├── rankings/              # Rankings page
├── character/[slug]/      # Character detail page
├── anime/[slug]/          # Anime detail page
└── api/                   # API routes

components/
├── layout/
│   ├── navbar.tsx
│   ├── footer.tsx
│   └── theme-toggle.tsx
├── character/
│   ├── character-hero.tsx
│   └── comments-section.tsx
└── ...

lib/
├── supabase.ts           # Supabase client and types
├── db.ts                 # Database helper functions
├── utils.ts              # Utility functions
└── metadata.ts           # SEO metadata helpers

prisma/
├── schema.prisma         # Database schema

scripts/
└── seed.ts              # Database seeding script

public/
├── robots.txt           # SEO robots file
└── [other assets]
```

## Database Schema

### Tables

- **Anime**: Anime information
- **Genre**: Anime genres
- **Character**: Character profiles
- **CharacterImage**: Character image galleries
- **Comment**: Guest comments and discussions
- **Notification**: System notifications

## API Endpoints

### Characters
- `GET /api/characters/trending` - Get trending characters
- `GET /api/characters/views` - Get most viewed characters
- `GET /api/characters/search?q=name` - Search characters
- `GET /api/character/[slug]` - Get character details

### Comments
- `GET /api/comments?characterId=id` - Get comments for a character
- `POST /api/comments` - Add new comment

### Anime
- `GET /api/anime/[slug]` - Get anime details
- `GET /api/anime/[slug]/characters` - Get anime's characters

## Features Implementation

### Search & Filtering
- Real-time search with 300ms debounce
- Filter by multiple criteria
- Pagination support

### Comments System
- Guest-based commenting (no authentication required)
- Comment validation and rate limiting
- Character count limit (1000 characters max)

### Rankings
- Sortable by popularity and view count
- Real-time ranking updates
- Paginated results

### SEO
- Dynamic metadata for all pages
- Open Graph and Twitter card support
- XML sitemap generation
- Robots.txt for crawler control
- Image optimization via Next.js

## Performance Considerations

- Client-side search debouncing to reduce API calls
- Pagination for large result sets
- Image lazy loading with Next.js Image component
- CSS-in-JS for critical styles
- Responsive images with srcset

## Deployment

### Deploy to Vercel

```bash
# Push to GitHub
git push origin main

# Vercel will automatically detect Next.js and deploy
```

### Environment Variables

Set these in Vercel project settings:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `POSTGRES_PRISMA_URL`

## Development

### Adding New Features

1. Update Prisma schema if needed
2. Run `pnpm prisma db push`
3. Create API routes in `app/api/`
4. Build UI components in `components/`
5. Create pages in `app/`

### Database Migrations

```bash
# Create a new migration
pnpm prisma migrate dev --name description

# Reset database (development only)
pnpm prisma migrate reset
```

### Testing

```bash
# Build for production
pnpm build

# Run production build
pnpm start
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## License

MIT

## Support

For issues and questions, please open an issue on GitHub.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
