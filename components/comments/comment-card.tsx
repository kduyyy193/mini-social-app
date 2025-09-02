"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import type { Comment } from "@/types"

interface CommentCardProps {
  comment: Comment
}

export const CommentCard = ({ comment }: CommentCardProps) => {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center space-x-3">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="text-xs">{getInitials(comment.name)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h4 className="text-sm font-medium">{comment.name}</h4>
            <p className="text-xs text-muted-foreground">{comment.email}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-sm leading-relaxed text-pretty">{comment.body}</p>
      </CardContent>
    </Card>
  )
}
