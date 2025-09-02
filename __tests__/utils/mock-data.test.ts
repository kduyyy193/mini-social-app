import { mockUsers, mockPosts, mockComments, mockAuthUser } from "./mock-data"

describe("Mock Data", () => {
  it("should have valid mock users", () => {
    expect(mockUsers).toBeDefined()
    expect(Array.isArray(mockUsers)).toBe(true)
    expect(mockUsers.length).toBeGreaterThan(0)
    expect(mockUsers[0]).toHaveProperty("id")
    expect(mockUsers[0]).toHaveProperty("name")
    expect(mockUsers[0]).toHaveProperty("email")
  })

  it("should have valid mock posts", () => {
    expect(mockPosts).toBeDefined()
    expect(Array.isArray(mockPosts)).toBe(true)
    expect(mockPosts.length).toBeGreaterThan(0)
    expect(mockPosts[0]).toHaveProperty("id")
    expect(mockPosts[0]).toHaveProperty("title")
    expect(mockPosts[0]).toHaveProperty("body")
  })

  it("should have valid mock comments", () => {
    expect(mockComments).toBeDefined()
    expect(Array.isArray(mockComments)).toBe(true)
    expect(mockComments.length).toBeGreaterThan(0)
    expect(mockComments[0]).toHaveProperty("id")
    expect(mockComments[0]).toHaveProperty("body")
  })

  it("should have valid mock auth user", () => {
    expect(mockAuthUser).toBeDefined()
    expect(mockAuthUser).toHaveProperty("id")
    expect(mockAuthUser).toHaveProperty("name")
    expect(mockAuthUser).toHaveProperty("email")
  })
})
