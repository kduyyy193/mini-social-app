"use client"

import { PostsList } from "@/components/posts/posts-list"

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Mini Social</h1>
          <p className="text-muted-foreground">Discover and engage with the latest posts from our community.</p>
        </div>
        
        <PostsList />
      </div>
    </div>
  )
}
