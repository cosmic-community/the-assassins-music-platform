import type { Earning, Track } from '@/types'

interface EarningsListProps {
  earnings: Earning[]
}

export default function EarningsList({ earnings }: EarningsListProps) {
  if (earnings.length === 0) {
    return (
      <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 border border-white/20 text-center">
        <p className="text-gray-400">No earnings recorded yet.</p>
      </div>
    )
  }
  
  // Group earnings by payment type
  const groupedEarnings = earnings.reduce((acc, earning) => {
    const type = earning.metadata.payment_type.value
    if (!acc[type]) {
      acc[type] = []
    }
    acc[type].push(earning)
    return acc
  }, {} as Record<string, Earning[]>)
  
  return (
    <div className="space-y-6">
      {Object.entries(groupedEarnings).map(([type, typeEarnings]) => {
        const total = typeEarnings.reduce((sum, e) => sum + e.metadata.amount, 0)
        
        return (
          <div key={type} className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">
                {type === 'View' && '👁️'} 
                {type === 'Like' && '❤️'}
                {type === 'Comment' && '💬'}
                {' '}{type}s
              </h3>
              <span className="text-primary-300 font-bold text-lg">
                ${total.toFixed(2)}
              </span>
            </div>
            
            <div className="space-y-2">
              {typeEarnings.map((earning) => {
                const track = earning.metadata.track as Track
                
                return (
                  <div 
                    key={earning.id}
                    className="flex items-center justify-between py-2 border-b border-white/10 last:border-0"
                  >
                    <div className="flex-1">
                      <p className="text-white font-medium">
                        {track?.metadata?.track_title || 'Unknown Track'}
                      </p>
                      {earning.metadata.date && (
                        <p className="text-sm text-gray-400">
                          {new Date(earning.metadata.date).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                    <span className="text-primary-300 font-semibold">
                      ${earning.metadata.amount.toFixed(2)}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}