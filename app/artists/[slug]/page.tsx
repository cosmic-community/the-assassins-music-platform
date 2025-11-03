// app/artists/[slug]/page.tsx
import Link from 'next/link'
import { getArtist, getTracks, getArtistEarnings } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import type { Track } from '@/types'
import TrackCard from '@/components/TrackCard'
import EarningsList from '@/components/EarningsList'

export const revalidate = 60

interface PageProps {
  params: Promise<{ slug: string }>
}

export default async function ArtistPage({ params }: PageProps) {
  const { slug } = await params
  const artist = await getArtist(slug)
  
  if (!artist) {
    notFound()
  }

  const [allTracks, earnings] = await Promise.all([
    getTracks(),
    getArtistEarnings(artist.id)
  ])
  
  // Filter tracks by this artist
  const artistTracks = allTracks.filter((track) => {
    const trackArtist = track.metadata.artist
    if (typeof trackArtist === 'string') {
      return trackArtist === artist.id
    }
    return trackArtist?.id === artist.id
  })
  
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
              <Link href="/tracks" className="text-white hover:text-primary-300 font-medium">
                Tracks
              </Link>
              <Link href="/artists" className="text-primary-300 font-medium">
                Artists
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Artist Profile */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <Link href="/artists" className="text-primary-300 hover:text-primary-200 mb-6 inline-block">
            ← Back to Artists
          </Link>
          
          {/* Banner */}
          {artist.metadata.banner_image && (
            <div className="w-full h-64 mb-8 rounded-xl overflow-hidden">
              <img 
                src={`${artist.metadata.banner_image.imgix_url}?w=1200&h=400&fit=crop&auto=format,compress`}
                alt={artist.metadata.artist_name}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          
          {/* Artist Info */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 border border-white/20 mb-8">
            <div className="flex items-start gap-6">
              {artist.metadata.profile_photo && (
                <img 
                  src={`${artist.metadata.profile_photo.imgix_url}?w=200&h=200&fit=crop&auto=format,compress`}
                  alt={artist.metadata.artist_name}
                  className="w-32 h-32 rounded-full object-cover"
                />
              )}
              
              <div className="flex-1">
                <h1 className="text-4xl font-bold text-white mb-2">
                  {artist.metadata.artist_name}
                </h1>
                
                {artist.metadata.bio && (
                  <p className="text-gray-300 mb-4 text-lg">
                    {artist.metadata.bio}
                  </p>
                )}
                
                {/* Social Links */}
                <div className="flex gap-4 mb-4">
                  {artist.metadata.instagram_handle && (
                    <a 
                      href={`https://instagram.com/${artist.metadata.instagram_handle.replace('@', '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-300 hover:text-primary-200"
                    >
                      📸 Instagram
                    </a>
                  )}
                  {artist.metadata.tiktok_handle && (
                    <a 
                      href={`https://tiktok.com/${artist.metadata.tiktok_handle.replace('@', '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-300 hover:text-primary-200"
                    >
                      🎵 TikTok
                    </a>
                  )}
                  {artist.metadata.youtube_channel && (
                    <a 
                      href={`https://youtube.com/${artist.metadata.youtube_channel}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-300 hover:text-primary-200"
                    >
                      ▶️ YouTube
                    </a>
                  )}
                </div>
                
                {/* Total Earnings */}
                <div className="bg-white/5 px-4 py-2 rounded-lg inline-block">
                  <span className="text-2xl mr-2">💰</span>
                  <span className="text-white font-bold text-xl">
                    ${artist.metadata.total_earnings.toFixed(2)} Total Earnings
                  </span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Artist Tracks */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-6">
              Tracks ({artistTracks.length})
            </h2>
            {artistTracks.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {artistTracks.map((track) => (
                  <TrackCard key={track.id} track={track} />
                ))}
              </div>
            ) : (
              <p className="text-gray-400">No tracks yet</p>
            )}
          </div>
          
          {/* Earnings Breakdown */}
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">
              Earnings Breakdown
            </h2>
            <EarningsList earnings={earnings} />
          </div>
        </div>
      </section>
    </div>
  )
}