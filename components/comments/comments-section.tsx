"use client"

import { useQuery } from "@tanstack/react-query"
import { CommentCard } from "./comment-card"
import { AddCommentForm } from "./add-comment-form"
import { Skeleton } from "@/components/ui/skeleton"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { fetchComments } from "@/lib/api"

interface CommentsSectionProps {
  postId: number
}

export const CommentsSection = ({ postId }: CommentsSectionProps) => {
  const {
    data: comments,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["comments", postId],
    queryFn: () => fetchComments(postId),
  })

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-4">Comments {comments && `(${comments.length})`}</h2>

        {error && (
          <Alert variant="destructive" className="mb-4">
            <AlertDescription>Failed to load comments. Please try again later.</AlertDescription>
          </Alert>
        )}

        {isLoading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="space-y-3 p-4 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <Skeleton className="h-8 w-8 rounded-full" />
                  <div className="space-y-1">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-3 w-32" />
                  </div>
                </div>
                <Skeleton className="h-16 w-full" />
              </div>
            ))}
          </div>
        ) : comments && comments.length > 0 ? (
          <div className="space-y-4">
            {comments.map((comment) => (
              <CommentCard key={comment.id} comment={comment} />
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <p>No comments yet. Be the first to comment!</p>
          </div>
        )}
      </div>

      <AddCommentForm postId={postId} />
    </div>
  )
}
