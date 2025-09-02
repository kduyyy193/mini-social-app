"use client"

import { useInfiniteQuery, useQuery } from "@tanstack/react-query"
import { useState, useMemo } from "react"
import { PostCard } from "./post-card"
import { SearchFilterBar, type SortOption } from "./search-filter-bar"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useDebounce } from "@/hooks/use-debounce"
import { useInfiniteScroll } from "@/hooks/use-infinite-scroll"
import { fetchAllPosts, fetchUsers } from "@/lib/api"
import type { Post, User, Comment } from "@/types"

const POSTS_PER_PAGE = 12

export const PostsList = () => {
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState<SortOption>("newest")
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null)

  const debouncedSearchQuery = useDebounce(searchQuery, 300)

  const {
    data: allPosts,
    isLoading: postsLoading,
    error: postsError,
  } = useQuery({
    queryKey: ["posts", "all"],
    queryFn: fetchAllPosts,
  })

  const { data: users } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  })

  const { data: allComments } = useQuery({
    queryKey: ["comments"],
    queryFn: async () => {
      const response = await fetch("https://jsonplaceholder.typicode.com/comments")
      return response.json() as unknown as Comment[]
    },
  })

  const filteredAndSortedPosts = useMemo(() => {
    if (!allPosts) return []

    let filtered = [...allPosts]

    if (debouncedSearchQuery) {
      const query = debouncedSearchQuery.toLowerCase()
      filtered = filtered.filter(
        (post) => post.title.toLowerCase().includes(query) || post.body.toLowerCase().includes(query),
      )
    }

    if (selectedUserId) {
      filtered = filtered.filter((post) => post.userId === selectedUserId)
    }

    filtered.sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return b.id - a.id
        case "oldest":
          return a.id - b.id
        case "most-comments": {
          const aComments = allComments?.filter((c) => c.postId === a.id).length || 0
          const bComments = allComments?.filter((c) => c.postId === b.id).length || 0
          return bComments - aComments
        }
        case "least-comments": {
          const aComments = allComments?.filter((c) => c.postId === a.id).length || 0
          const bComments = allComments?.filter((c) => c.postId === b.id).length || 0
          return aComments - bComments
        }
        case "user-id":
          return a.userId - b.userId
        default:
          return b.id - a.id
      }
    })

    return filtered
  }, [allPosts, debouncedSearchQuery, selectedUserId, sortBy, allComments])

  const {
    data: infiniteData,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading: isInfiniteLoading,
  } = useInfiniteQuery({
    queryKey: ["posts", "infinite", debouncedSearchQuery, sortBy, selectedUserId],
    initialPageParam: 0,
    queryFn: ({ pageParam = 0 }) => {
      const startIndex = pageParam * POSTS_PER_PAGE
      const endIndex = startIndex + POSTS_PER_PAGE
      return Promise.resolve({
        posts: filteredAndSortedPosts.slice(startIndex, endIndex),
        nextCursor: endIndex < filteredAndSortedPosts.length ? pageParam + 1 : undefined,
      })
    },
    getNextPageParam: (lastPage) => lastPage.nextCursor,
    enabled: !!filteredAndSortedPosts.length,
  })

  const { loadMoreRef } = useInfiniteScroll({
    hasNextPage: !!hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  })

  const displayedPosts = useMemo(() => {
    return infiniteData?.pages.flatMap((page) => page.posts) || []
  }, [infiniteData])

  const getUserById = (userId: number): User | undefined => {
    return users?.find((user) => user.id === userId)
  }

  const getCommentsCount = (postId: number): number => {
    return allComments?.filter((comment) => comment.postId === postId).length || 0
  }

  if (postsError) {
    return (
      <Alert variant="destructive">
        <AlertDescription>Failed to load posts. Please try again later.</AlertDescription>
      </Alert>
    )
  }

  const isLoading = postsLoading || isInfiniteLoading

  return (
    <div className="space-y-6">
      <SearchFilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        sortBy={sortBy}
        onSortChange={setSortBy}
        selectedUserId={selectedUserId}
        onUserIdChange={setSelectedUserId}
        userOptions={users?.map((user) => ({ id: user.id, name: user.name })) || []}
      />
      {!isLoading && (
        <div className="text-sm text-muted-foreground">
          {filteredAndSortedPosts.length === 0 ? (
            <span>No posts found matching your criteria.</span>
          ) : (
            <span>
              Showing {displayedPosts.length} of {filteredAndSortedPosts.length} posts
            </span>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading && displayedPosts.length === 0
          ?
            Array.from({ length: POSTS_PER_PAGE }).map((_, index) => (
              <div key={index} className="space-y-3">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-20 w-full" />
              </div>
            ))
          : displayedPosts.length > 0
            ? displayedPosts.map((post: Post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  author={getUserById(post.userId)}
                  commentsCount={getCommentsCount(post.id)}
                />
              ))
            : !isLoading && (
                <div className="col-span-full text-center py-12">
                  <p className="text-muted-foreground">No posts found matching your search criteria.</p>
                  <Button
                    variant="outline"
                    className="mt-4 bg-transparent"
                    onClick={() => {
                      setSearchQuery("")
                      setSortBy("newest")
                      setSelectedUserId(null)
                    }}
                  >
                    Clear All Filters
                  </Button>
                </div>
              )}
      </div>

      {hasNextPage && (
        <div ref={loadMoreRef} className="flex justify-center py-8">
          {isFetchingNextPage && (
            <div className="flex items-center space-x-2">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
              <span className="text-sm text-muted-foreground">Loading more posts...</span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
