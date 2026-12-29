import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import { parseCSV } from '@/lib/csvParser';
import { SpotifySongData } from '@/types/data';

// Force dynamic - this route uses request.url for query params
export const dynamic = 'force-dynamic';

// Cache the parsed songs data to avoid re-reading massive CSV on every request
let cachedSongs: SpotifySongData[] | null = null;
let cacheTimestamp: number | null = null;
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes (songs data rarely changes)

// ponytail: 8MB CSV, limit to 500 songs per response to stay under Vercel's 4MB limit
const MAX_RESPONSE_SONGS = 500;

async function loadSongs(): Promise<SpotifySongData[]> {
  // Return cached data if still valid
  if (cachedSongs && cacheTimestamp && Date.now() - cacheTimestamp < CACHE_DURATION) {
    return cachedSongs;
  }

  // Load and parse CSV
  const filePath = path.join(process.cwd(), 'public', 'data', 'spotify_songs.csv');
  const fileContent = await fs.readFile(filePath, 'utf-8');
  const allSongs = parseCSV<SpotifySongData>(fileContent);

  // Filter out invalid rows
  const songs = allSongs.filter(s =>
    s &&
    s.track_artist &&
    typeof s.track_artist === 'string' &&
    s.track_name &&
    typeof s.track_name === 'string'
  );

  // Update cache
  cachedSongs = songs;
  cacheTimestamp = Date.now();

  return songs;
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const artist = searchParams.get('artist');
    const artists = searchParams.get('artists')?.split(',');
    const genre = searchParams.get('genre');
    const search = searchParams.get('search');
    const limitParam = searchParams.get('limit');
    const limit = limitParam ? parseInt(limitParam, 10) : MAX_RESPONSE_SONGS;

    // Load from cache
    let songs = await loadSongs();

    // Filter by genre if provided
    if (genre) {
      const genreLower = genre.toLowerCase();
      songs = songs.filter(s =>
        (s.playlist_genre && s.playlist_genre.toLowerCase().includes(genreLower)) ||
        (s.playlist_subgenre && s.playlist_subgenre.toLowerCase().includes(genreLower))
      );
    }

    // Filter by artist if provided
    if (artist) {
      songs = songs.filter(s =>
        s.track_artist && s.track_artist.toLowerCase().includes(artist.toLowerCase())
      );
    }

    // Filter by multiple artists if provided
    if (artists && artists.length > 0) {
      songs = songs.filter(s =>
        s.track_artist && artists.some(a => s.track_artist.toLowerCase().includes(a.toLowerCase()))
      );
    }

    // Search by song name if provided
    if (search) {
      const searchLower = search.toLowerCase();
      songs = songs.filter(s =>
        (s.track_name && s.track_name.toLowerCase().includes(searchLower)) ||
        (s.track_artist && s.track_artist.toLowerCase().includes(searchLower))
      );
    }

    // Always enforce limit to stay under Vercel's 4MB response limit
    const cappedLimit = Math.min(limit, MAX_RESPONSE_SONGS);
    songs = songs.slice(0, cappedLimit);

    return NextResponse.json(
      { songs, count: songs.length },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
        },
      }
    );
  } catch (error) {
    console.error('Error loading songs:', error);
    return NextResponse.json(
      { error: 'Failed to load songs data' },
      { status: 500 }
    );
  }
}
