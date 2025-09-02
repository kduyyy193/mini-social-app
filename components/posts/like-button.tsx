"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Heart } from "lucide-react"
import { cn } from "@/lib/utils"

interface LikeButtonProps {
  postId: number
  initialLikes?: number
  className?: string
}

export const LikeButton = ({ postId, initialLikes = 0, className }: LikeButtonProps) => {
  const [likes, setLikes] = useState(initialLikes)
  const [isLiked, setIsLiked] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)

  const handleLike = () => {
    setIsAnimating(true)

    if (isLiked) {
      setLikes((prev) => prev - 1)
      setIsLiked(false)
    } else {
      setLikes((prev) => prev + 1)
      setIsLiked(true)
    }

    setTimeout(() => setIsAnimating(false), 200)
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleLike}
      className={cn(
        "group transition-all duration-200 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/20",
        isLiked && "text-red-600 bg-red-50 dark:bg-red-950/20",
        className,
      )}
    >
      <Heart
        className={cn(
          "h-4 w-4 mr-1 transition-all duration-200",
          isLiked && "fill-current",
          isAnimating && "scale-125",
        )}
      />
      <span className="text-sm font-medium">{likes}</span>
    </Button>
  )
}
