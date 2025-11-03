import { createBucketClient } from '@cosmicjs/sdk'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

// Simple error helper for Cosmic SDK
function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

// Import types
import type { Track, Artist, Comment, Earning } from '@/types'

// Fetch all tracks with artist information
export async function getTracks(): Promise<Track[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'tracks' })
      .props(['id', 'title', 'slug', 'metadata', 'thumbnail'])
      .depth(1)
    
    // Manual sorting by view count (descending)
    return (response.objects as Track[]).sort((a, b) => {
      return (b.metadata?.view_count || 0) - (a.metadata?.view_count || 0)
    })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch tracks')
  }
}

// Fetch single track by slug
export async function getTrack(slug: string): Promise<Track | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'tracks', slug })
      .props(['id', 'title', 'slug', 'metadata', 'thumbnail'])
      .depth(1)
    
    return response.object as Track
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error('Failed to fetch track')
  }
}

// Fetch all artists
export async function getArtists(): Promise<Artist[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'artists' })
      .props(['id', 'title', 'slug', 'metadata', 'thumbnail'])
      .depth(1)
    
    // Manual sorting by total earnings (descending)
    return (response.objects as Artist[]).sort((a, b) => {
      return (b.metadata?.total_earnings || 0) - (a.metadata?.total_earnings || 0)
    })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch artists')
  }
}

// Fetch single artist by slug
export async function getArtist(slug: string): Promise<Artist | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'artists', slug })
      .props(['id', 'title', 'slug', 'metadata', 'thumbnail'])
      .depth(1)
    
    return response.object as Artist
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error('Failed to fetch artist')
  }
}

// Fetch comments for a specific track
export async function getTrackComments(trackId: string): Promise<Comment[]> {
  try {
    const response = await cosmic.objects
      .find({ 
        type: 'comments',
        'metadata.track': trackId
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return response.objects as Comment[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch comments')
  }
}

// Fetch earnings for a specific artist
export async function getArtistEarnings(artistId: string): Promise<Earning[]> {
  try {
    const response = await cosmic.objects
      .find({ 
        type: 'earnings',
        'metadata.artist': artistId
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return response.objects as Earning[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch earnings')
  }
}

// Fetch all earnings
export async function getAllEarnings(): Promise<Earning[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'earnings' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return response.objects as Earning[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch earnings')
  }
}