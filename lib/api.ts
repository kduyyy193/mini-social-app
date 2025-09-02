import type { Post, User, Comment } from "@/types"

const API_BASE = "https://jsonplaceholder.typicode.com"

export const fetchPosts = async (page = 1, limit = 10): Promise<Post[]> => {
  const response = await fetch(`${API_BASE}/posts?_page=${page}&_limit=${limit}`)
  if (!response.ok) {
    throw new Error("Failed to fetch posts")
  }
  return response.json()
}

export const fetchAllPosts = async (): Promise<Post[]> => {
  const response = await fetch(`${API_BASE}/posts`)
  if (!response.ok) {
    throw new Error("Failed to fetch posts")
  }
  return response.json()
}

export const fetchPost = async (id: number): Promise<Post> => {
  const response = await fetch(`${API_BASE}/posts/${id}`)
  if (!response.ok) {
    throw new Error("Failed to fetch post")
  }
  return response.json()
}

export const fetchUsers = async (): Promise<User[]> => {
  const response = await fetch(`${API_BASE}/users`)
  if (!response.ok) {
    throw new Error("Failed to fetch users")
  }
  return response.json()
}

export const fetchUser = async (id: number): Promise<User> => {
  const response = await fetch(`${API_BASE}/users/${id}`)
  if (!response.ok) {
    throw new Error("Failed to fetch user")
  }
  return response.json()
}

export const fetchComments = async (postId: number): Promise<Comment[]> => {
  const response = await fetch(`${API_BASE}/comments?postId=${postId}`)
  if (!response.ok) {
    throw new Error("Failed to fetch comments")
  }
  return response.json()
}

export const createComment = async (comment: Omit<Comment, "id">): Promise<Comment> => {
  const response = await fetch(`${API_BASE}/comments`, {
    method: "POST",
    body: JSON.stringify(comment),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  })

  if (!response.ok) {
    throw new Error("Failed to create comment")
  }

  return response.json()
}
