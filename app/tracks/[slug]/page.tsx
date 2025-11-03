// app/tracks/[slug]/page.tsx
import Link from 'next/link'
import { getTrack, getTrackComments } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import type { Artist } from '@/types'
import CommentList from '@/components/CommentList'

export const revalidate = 60

interface PageProps {
  params: Promise<{ slug: string }>
}

export default async function TrackPage({ params }: PageProps) {
  const { slug } = await params
  const track = await getTrack(slug)
  
  if (!track) {
    notFound()
  }

  const comments = await getTrackComments(track.id)
  const artist = track.metadata.artist as Artist
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-music-dark via-music-darker to-music-accent">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-white">
              🎵 The Assassin's Music
            </Link>
            <nav className="flex gap-6">
              <Link href="/" className="text-white hover:text-primary-300 font-medium">
                Home
              </Link>
              <Link href="/tracks" className="text-primary-300 font-medium">
                Tracks
              </Link>
              <Link href="/artists" className="text-white hover:text-primary-300 font-medium">
                Artists
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Track Detail */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <Link href="/tracks" className="text-primary-300 hover:text-primary-200 mb-6 inline-block">
            ← Back to Tracks
          </Link>
          
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 border border-white/20">
            {/* Cover Image */}
            {track.metadata.cover_image && (
              <img 
                src={`${track.metadata.cover_image.imgix_url}?w=800&h=400&fit=crop&auto=format,compress`}
                alt={track.metadata.track_title}
                className="w-full h-64 object-cover rounded-lg mb-6"
              />
            )}
            
            {/* Track Info */}
            <h1 className="text-4xl font-bold text-white mb-2">
              {track.metadata.track_title}
            </h1>
            
            {artist && (
              <Link 
                href={`/artists/${artist.slug}`}
                className="text-xl text-primary-300 hover:text-primary-200 mb-4 inline-block"
              >
                by {artist.metadata.artist_name}
              </Link>
            )}
            
            {track.metadata.description && (
              <p className="text-gray-300 mb-6 text-lg">
                {track.metadata.description}
              </p>
            )}
            
            {/* Stats */}
            <div className="flex gap-6 mb-6">
              <div className="flex items-center gap-2">
                <span className="text-2xl">👁️</span>
                <span className="text-white font-medium">
                  {track.metadata.view_count.toLocaleString()} views
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">❤️</span>
                <span className="text-white font-medium">
                  {track.metadata.like_count.toLocaleString()} likes
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">💰</span>
                <span className="text-white font-medium">
                  ${track.metadata.total_earnings.toFixed(2)} earned
                </span>
              </div>
            </div>
            
            {/* Audio Player */}
            {track.metadata.audio_file && (
              <div className="bg-white/5 p-4 rounded-lg">
                <audio controls className="w-full">
                  <source src={track.metadata.audio_file.url} type="audio/mpeg" />
                  Your browser does not support the audio element.
                </audio>
              </div>
            )}
          </div>
          
          {/* Comments Section */}
          <div className="mt-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              Comments ({comments.length})
            </h2>
            <CommentList comments={comments} />
          </div>
        </div>
      </section>
    </div>
  )
}