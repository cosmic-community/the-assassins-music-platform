// Base Cosmic object interface
export interface CosmicObject {
  id: string
  slug: string
  title: string
  content?: string
  metadata: Record<string, any>
  type: string
  created_at: string
  modified_at: string
  status?: string
  published_at?: string
  thumbnail?: string
}

// Track type with audio file and cover image
export interface Track extends CosmicObject {
  type: 'tracks'
  metadata: {
    track_title: string
    description?: string
    audio_file: {
      url: string
      imgix_url: string
    }
    cover_image?: {
      url: string
      imgix_url: string
    }
    artist: Artist | string
    view_count: number
    like_count: number
    total_earnings: number
  }
}

// Artist type with profile information
export interface Artist extends CosmicObject {
  type: 'artists'
  metadata: {
    artist_name: string
    bio?: string
    profile_photo?: {
      url: string
      imgix_url: string
    }
    banner_image?: {
      url: string
      imgix_url: string
    }
    instagram_handle?: string
    tiktok_handle?: string
    youtube_channel?: string
    total_earnings: number
  }
}

// Comment type
export interface Comment extends CosmicObject {
  type: 'comments'
  metadata: {
    comment_text: string
    track: Track | string
    commenter_name: string
    comment_date?: string
  }
}

// Earnings type
export interface Earning extends CosmicObject {
  type: 'earnings'
  metadata: {
    track: Track | string
    artist: Artist | string
    amount: number
    payment_type: {
      key: 'view' | 'like' | 'comment'
      value: 'View' | 'Like' | 'Comment'
    }
    date?: string
  }
}

// Type for payment types
export type PaymentType = 'View' | 'Like' | 'Comment'

// API response types
export interface CosmicResponse<T> {
  objects: T[]
  total: number
  limit?: number
  skip?: number
}

// Type guards
export function isTrack(obj: CosmicObject): obj is Track {
  return obj.type === 'tracks'
}

export function isArtist(obj: CosmicObject): obj is Artist {
  return obj.type === 'artists'
}

export function isComment(obj: CosmicObject): obj is Comment {
  return obj.type === 'comments'
}

export function isEarning(obj: CosmicObject): obj is Earning {
  return obj.type === 'earnings'
}