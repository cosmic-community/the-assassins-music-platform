import Link from 'next/link'
import type { Track, Artist } from '@/types'

interface TrackCardProps {
  track: Track
}

export default function TrackCard({ track }: TrackCardProps) {
  const artist = track.metadata.artist as Artist
  
  return (
    <Link href={`/tracks/${track.slug}`}>
      <div className="bg-white/10 backdrop-blur-md rounded-xl overflow-hidden border border-white/20 hover:border-primary-400 transition-all hover:transform hover:scale-105 cursor-pointer">
        {track.metadata.cover_image && (
          <img 
            src={`${track.metadata.cover_image.imgix_url}?w=600&h=300&fit=crop&auto=format,compress`}
            alt={track.metadata.track_title}
            className="w-full h-48 object-cover"
          />
        )}
        
        <div className="p-6">
          <h3 className="text-xl font-bold text-white mb-2">
            {track.metadata.track_title}
          </h3>
          
          {artist && (
            <p className="text-primary-300 mb-3">
              by {artist.metadata.artist_name}
            </p>
          )}
          
          {track.metadata.description && (
            <p className="text-gray-400 text-sm mb-4 line-clamp-2">
              {track.metadata.description}
            </p>
          )}
          
          {/* Stats */}
          <div className="flex gap-4 text-sm text-gray-300">
            <span>👁️ {track.metadata.view_count.toLocaleString()}</span>
            <span>❤️ {track.metadata.like_count.toLocaleString()}</span>
            <span>💰 ${track.metadata.total_earnings.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}