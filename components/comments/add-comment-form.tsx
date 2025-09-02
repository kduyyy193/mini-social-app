"use client"

import type React from "react"

import { useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "@/contexts/auth-context"
import { useToast } from "@/hooks/use-toast"
import { createComment } from "@/lib/api"
import type { Comment } from "@/types"

interface AddCommentFormProps {
  postId: number
}

export const AddCommentForm = ({ postId }: AddCommentFormProps) => {
  const [body, setBody] = useState("")
  const { user } = useAuth()
  const { toast } = useToast()
  const queryClient = useQueryClient()

  const addCommentMutation = useMutation({
    mutationFn: (newComment: Omit<Comment, "id">) => createComment(newComment),
    onSuccess: (newComment) => {
      queryClient.setQueryData(["comments", postId], (oldComments: Comment[] = []) => [
        newComment,
        ...oldComments,
      ])

      setBody("")
      toast({
        title: "Success",
        description: "Comment added successfully!",
      })
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to add comment. Please try again.",
        variant: "destructive",
      })
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!body.trim()) {
      toast({
        title: "Error",
        description: "Please enter a comment.",
        variant: "destructive",
      })
      return
    }

    if (!user) {
      toast({
        title: "Error",
        description: "You must be logged in to comment.",
        variant: "destructive",
      })
      return
    }

    addCommentMutation.mutate({
      postId,
      name: user.name,
      email: user.email,
      body: body.trim(),
    })
  }

  if (!user) {
    return (
      <Card>
        <CardContent className="pt-6">
          <p className="text-center text-muted-foreground">Please log in to add a comment.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Add a Comment</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="comment">Your Comment</Label>
            <Textarea
              id="comment"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Share your thoughts..."
              rows={4}
              className="resize-none"
            />
          </div>
          <Button type="submit" disabled={addCommentMutation.isPending || !body.trim()} className="w-full sm:w-auto">
            {addCommentMutation.isPending ? "Adding Comment..." : "Add Comment"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
