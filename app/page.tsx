import Link from 'next/link'
import { getTracks, getArtists } from '@/lib/cosmic'
import TrackCard from '@/components/TrackCard'
import ArtistCard from '@/components/ArtistCard'

export const revalidate = 60 // Revalidate every 60 seconds

export default async function HomePage() {
  const [tracks, artists] = await Promise.all([
    getTracks(),
    getArtists()
  ])
  
  // Get top 3 tracks and artists for home page
  const featuredTracks = tracks.slice(0, 3)
  const featuredArtists = artists.slice(0, 3)
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-music-dark via-music-darker to-music-accent">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">🎵 The Assassin's Music</h1>
              <p className="text-gray-300 mt-1">Share your sound with the world</p>
            </div>
            <nav className="flex gap-6">
              <Link href="/" className="text-white hover:text-primary-300 font-medium">
                Home
              </Link>
              <Link href="/tracks" className="text-white hover:text-primary-300 font-medium">
                Tracks
              </Link>
              <Link href="/artists" className="text-white hover:text-primary-300 font-medium">
                Artists
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-white mb-6">
            Listen, Share & Support Your Favorite Artists
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            The Assassin's Music is a collective of talented artists sharing their passion. 
            Discover amazing tracks, engage with artists, and support them through views, likes, and comments.
          </p>
          <div className="flex gap-4 justify-center">
            <Link 
              href="/tracks"
              className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg font-semibold text-lg"
            >
              Explore Tracks
            </Link>
            <Link 
              href="/artists"
              className="bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-lg font-semibold text-lg backdrop-blur-sm border border-white/20"
            >
              Meet Artists
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Tracks */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-white">Featured Tracks</h2>
            <Link href="/tracks" className="text-primary-300 hover:text-primary-200 font-medium">
              View All →
            </Link>
          </div>
          
          {featuredTracks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredTracks.map((track) => (
                <TrackCard key={track.id} track={track} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">No tracks available yet. Check back soon!</p>
            </div>
          )}
        </div>
      </section>

      {/* Featured Artists */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-white">Featured Artists</h2>
            <Link href="/artists" className="text-primary-300 hover:text-primary-200 font-medium">
              View All →
            </Link>
          </div>
          
          {featuredArtists.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredArtists.map((artist) => (
                <ArtistCard key={artist.id} artist={artist} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">No artists available yet. Check back soon!</p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white/5 backdrop-blur-md border-t border-white/10 py-8 mt-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2025 The Assassin's Music. All rights reserved.
          </p>
          <p className="text-gray-500 mt-2 text-sm">
            Supporting artists through music sharing and engagement
          </p>
        </div>
      </footer>
    </div>
  )
}