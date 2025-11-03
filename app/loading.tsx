export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-music-dark via-music-darker to-music-accent flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary-500 mx-auto mb-4"></div>
        <p className="text-white text-xl">Loading...</p>
      </div>
    </div>
  )
}