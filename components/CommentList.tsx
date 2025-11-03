import type { Comment } from '@/types'

interface CommentListProps {
  comments: Comment[]
}

export default function CommentList({ comments }: CommentListProps) {
  if (comments.length === 0) {
    return (
      <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 border border-white/20 text-center">
        <p className="text-gray-400">No comments yet. Be the first to share your thoughts!</p>
      </div>
    )
  }
  
  return (
    <div className="space-y-4">
      {comments.map((comment) => (
        <div 
          key={comment.id} 
          className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20"
        >
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold">
                {comment.metadata.commenter_name.charAt(0).toUpperCase()}
              </span>
            </div>
            
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-semibold text-white">
                  {comment.metadata.commenter_name}
                </span>
                {comment.metadata.comment_date && (
                  <span className="text-sm text-gray-400">
                    • {new Date(comment.metadata.comment_date).toLocaleDateString()}
                  </span>
                )}
              </div>
              
              <p className="text-gray-300">
                {comment.metadata.comment_text}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}