import Link from 'next/link'
import { getTracks } from '@/lib/cosmic'
import TrackCard from '@/components/TrackCard'

export const revalidate = 60

export default async function TracksPage() {
  const tracks = await getTracks()
  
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

      {/* Tracks Grid */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-8">All Tracks</h2>
          
          {tracks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tracks.map((track) => (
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
    </div>
  )
}