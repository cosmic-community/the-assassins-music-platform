import Link from 'next/link'
import type { Artist } from '@/types'

interface ArtistCardProps {
  artist: Artist
}

export default function ArtistCard({ artist }: ArtistCardProps) {
  return (
    <Link href={`/artists/${artist.slug}`}>
      <div className="bg-white/10 backdrop-blur-md rounded-xl overflow-hidden border border-white/20 hover:border-primary-400 transition-all hover:transform hover:scale-105 cursor-pointer">
        {artist.metadata.profile_photo && (
          <div className="relative h-48 bg-gradient-to-br from-primary-600 to-primary-800">
            <img 
              src={`${artist.metadata.profile_photo.imgix_url}?w=600&h=300&fit=crop&auto=format,compress`}
              alt={artist.metadata.artist_name}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        
        <div className="p-6">
          <h3 className="text-xl font-bold text-white mb-2">
            {artist.metadata.artist_name}
          </h3>
          
          {artist.metadata.bio && (
            <p className="text-gray-400 text-sm mb-4 line-clamp-3">
              {artist.metadata.bio}
            </p>
          )}
          
          {/* Social Links */}
          <div className="flex gap-3 mb-4 text-xs">
            {artist.metadata.instagram_handle && (
              <span className="text-primary-300">📸 IG</span>
            )}
            {artist.metadata.tiktok_handle && (
              <span className="text-primary-300">🎵 TT</span>
            )}
            {artist.metadata.youtube_channel && (
              <span className="text-primary-300">▶️ YT</span>
            )}
          </div>
          
          {/* Earnings */}
          <div className="bg-white/5 px-3 py-2 rounded-lg">
            <span className="text-sm text-gray-300">
              💰 ${artist.metadata.total_earnings.toFixed(2)} earned
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}