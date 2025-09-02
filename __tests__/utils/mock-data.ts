import type { Post, User, Comment, AuthUser } from "@/types"

export const mockUsers: User[] = [
  {
    id: 1,
    name: "John Doe",
    username: "johndoe",
    email: "john@example.com",
    phone: "123-456-7890",
    website: "johndoe.com",
    company: {
      name: "Acme Corp",
      catchPhrase: "Multi-layered client-server neural-net",
      bs: "harness real-time e-markets",
    },
  },
  {
    id: 2,
    name: "Jane Smith",
    username: "janesmith",
    email: "jane@example.com",
  },
]

export const mockPosts: Post[] = [
  {
    id: 1,
    userId: 1,
    title: "Test Post 1",
    body: "This is the body of test post 1",
  },
  {
    id: 2,
    userId: 2,
    title: "Test Post 2",
    body: "This is the body of test post 2",
  },
  {
    id: 3,
    userId: 1,
    title: "Another Test Post",
    body: "This is another test post body",
  },
]

export const mockComments: Comment[] = [
  {
    id: 1,
    postId: 1,
    name: "John Commenter",
    email: "john.commenter@example.com",
    body: "This is a test comment",
  },
  {
    id: 2,
    postId: 1,
    name: "Jane Commenter",
    email: "jane.commenter@example.com",
    body: "This is another test comment",
  },
]

export const mockAuthUser: AuthUser = {
  id: 1,
  name: "John Doe",
  username: "johndoe",
  email: "john@example.com",
}

export const mockLoginCredentials = {
  email: "john@example.com",
  password: "password123",
}

export const mockRegisterCredentials = {
  name: "John Doe",
  username: "johndoe",
  email: "john@example.com",
  password: "password123",
}
