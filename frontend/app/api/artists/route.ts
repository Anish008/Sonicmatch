import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import { parseCSV } from '@/lib/csvParser';
import { SpotifySongData } from '@/types/data';

// Cache artists list
let cachedArtists: string[] | null = null;
let cacheTimestamp: number | null = null;
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

export async function GET() {
  try {
    // Return cached if valid
    if (cachedArtists && cacheTimestamp && Date.now() - cacheTimestamp < CACHE_DURATION) {
      return NextResponse.json(
        { artists: cachedArtists, count: cachedArtists.length },
        {
          headers: {
            'Cache-Control': 'public, s-maxage=600, stale-while-revalidate=1200',
          },
        }
      );
    }

    const filePath = path.join(process.cwd(), 'public', 'data', 'spotify_songs.csv');
    const fileContent = await fs.readFile(filePath, 'utf-8');
    const songs = parseCSV<SpotifySongData>(fileContent);

    // Extract unique artists
    const artistsSet = new Set<string>();
    songs.forEach(song => {
      if (song && song.track_artist && typeof song.track_artist === 'string' && song.track_artist.trim()) {
        artistsSet.add(song.track_artist.trim());
      }
    });

    const artists = Array.from(artistsSet).sort();

    // Update cache
    cachedArtists = artists;
    cacheTimestamp = Date.now();

    return NextResponse.json(
      { artists, count: artists.length },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=600, stale-while-revalidate=1200',
        },
      }
    );
  } catch (error) {
    console.error('Error loading artists:', error);
    return NextResponse.json(
      { error: 'Failed to load artists data' },
      { status: 500 }
    );
  }
}
