"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { LikeButton } from "./like-button"
import { LoginRequiredDialog } from "@/components/auth/login-required-dialog"
import { MessageCircle, User } from "lucide-react"
import type { Post, User as UserType } from "@/types"

interface PostCardProps {
  post: Post
  author?: UserType
  commentsCount?: number
}

export const PostCard = ({ post, author, commentsCount }: PostCardProps) => {
  const { user } = useAuth()
  const router = useRouter()
  const [showLoginDialog, setShowLoginDialog] = useState(false)

  const handleCommentClick = (e: React.MouseEvent) => {
    e.preventDefault()
    if (!user) {
      setShowLoginDialog(true)
    } else {
      router.push(`/posts/${post.id}`)
    }
  }

  return (
    <>
      <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              <CardTitle className="text-lg line-clamp-2 text-balance group-hover:text-primary transition-colors">
                <Link href={`/posts/${post.id}`} className="hover:underline">
                  {post.title}
                </Link>
              </CardTitle>
              {author && (
                <CardDescription className="mt-2 flex items-center gap-1">
                  <User className="h-3 w-3" />
                  <span>
                    By {author.name} (@{author.username})
                  </span>
                </CardDescription>
              )}
            </div>
            <Badge variant="secondary" className="ml-2 shrink-0">
              #{post.id}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground line-clamp-3 text-pretty leading-relaxed">{post.body}</p>
          <div className="flex items-center justify-between pt-2 border-t">
            <div className="flex items-center gap-3">
              <LikeButton postId={post.id} initialLikes={Math.floor(Math.random() * 50)} />

              {commentsCount !== undefined && (
                <button
                  onClick={handleCommentClick}
                  className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{commentsCount}</span>
                </button>
              )}
            </div>

            <Link href={`/posts/${post.id}`} className="text-xs text-primary hover:underline font-medium">
              Read more
            </Link>
          </div>
        </CardContent>
      </Card>

      <LoginRequiredDialog open={showLoginDialog} onOpenChange={setShowLoginDialog} action="view and add comments" />
    </>
  )
}
