"use client"

import { useQuery } from "@tanstack/react-query"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { fetchPost, fetchUser } from "@/lib/api"

interface PostDetailProps {
  postId: number
}

export const PostDetail = ({ postId }: PostDetailProps) => {
  const {
    data: post,
    isLoading: postLoading,
    error: postError,
  } = useQuery({
    queryKey: ["post", postId],
    queryFn: () => fetchPost(postId),
  })

  const { data: author, isLoading: authorLoading } = useQuery({
    queryKey: ["user", post?.userId],
    queryFn: () => fetchUser(post!.userId),
    enabled: !!post?.userId,
  })

  if (postError) {
    return (
      <Alert variant="destructive">
        <AlertDescription>Failed to load post. Please try again later.</AlertDescription>
      </Alert>
    )
  }

  if (postLoading) {
    return (
      <Card>
        <CardHeader>
          <div className="space-y-3">
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!post) {
    return (
      <Alert>
        <AlertDescription>Post not found.</AlertDescription>
      </Alert>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-2xl text-balance mb-3">{post.title}</CardTitle>
            {authorLoading ? (
              <Skeleton className="h-4 w-32" />
            ) : author ? (
              <div className="text-sm text-muted-foreground">
                <span>By </span>
                <span className="font-medium">{author.name}</span>
                <span> (@{author.username})</span>
                {author.email && (
                  <>
                    <span> • </span>
                    <span>{author.email}</span>
                  </>
                )}
              </div>
            ) : null}
          </div>
          <Badge variant="secondary">#{post.id}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="prose prose-sm max-w-none">
          <p className="text-foreground leading-relaxed text-pretty">{post.body}</p>
        </div>

        {author && (
          <div className="mt-6 pt-6 border-t">
            <h4 className="font-medium mb-2">About the Author</h4>
            <div className="text-sm text-muted-foreground space-y-1">
              {author.company && <p>Works at {author.company.name}</p>}
              {author.website && (
                <p>
                  Website:{" "}
                  <a
                    href={`https://${author.website}`}
                    className="text-primary hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {author.website}
                  </a>
                </p>
              )}
              {author.phone && <p>Phone: {author.phone}</p>}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
