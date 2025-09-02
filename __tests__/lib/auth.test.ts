import {
  hashPassword,
  verifyPassword,
  generateToken,
  verifyToken,
  registerUser,
  loginUser,
  getStoredUsers,
} from "@/lib/auth"
import { mockRegisterCredentials, mockLoginCredentials } from "../utils/mock-data"

describe("Auth utilities", () => {
  beforeEach(() => {
    localStorage.clear()
  })

  describe("password hashing", () => {
    it("hashes password correctly", async () => {
      const password = "testpassword"
      const hashedPassword = await hashPassword(password)

      expect(hashedPassword).toBeDefined()
      expect(typeof hashedPassword).toBe("string")
      expect(hashedPassword.length).toBeGreaterThan(0)
    })

    it("verifies password correctly", async () => {
      const password = "testpassword"
      const hashedPassword = await hashPassword(password)

      const isValid = await verifyPassword(password, hashedPassword)
      expect(isValid).toBe(true)
    })

    it("rejects wrong password", async () => {
      const password = "testpassword"
      const hashedPassword = await hashPassword(password)

      const isValid = await verifyPassword("wrongpassword", hashedPassword)
      expect(isValid).toBe(false)
    })
  })

  describe("JWT token handling", () => {
    const mockUser = {
      id: 1,
      name: "John Doe",
      username: "johndoe",
      email: "john@example.com",
    }

    it("generates token correctly", () => {
      const token = generateToken(mockUser)

      expect(token).toBeDefined()
      expect(typeof token).toBe("string")
      expect(token.split(".")).toHaveLength(3)
    })

    it("verifies valid token correctly", () => {
      const token = generateToken(mockUser)
      const user = verifyToken(token)

      expect(user).toEqual(mockUser)
    })

    it("handles invalid token", () => {
      const user = verifyToken("invalid.token.here")
      expect(user).toBeNull()
    })

    it("handles expired token", () => {
      const expiredToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwibmFtZSI6IkpvaG4gRG9lIiwidXNlcm5hbWUiOiJqb2huZG9lIiwiZW1haWwiOiJqb2huQGV4YW1wbGUuY29tIiwiaWF0IjoxNTE2MjM5MDIyLCJleHAiOjE1MTYyMzkwMjJ9.signature"
      const user = verifyToken(expiredToken)
      expect(user).toBeNull()
    })
  })

  describe("user registration", () => {
    it("registers new user successfully", async () => {
      const user = await registerUser(mockRegisterCredentials)

      expect(user).toEqual({
        id: expect.any(Number),
        name: mockRegisterCredentials.name,
        username: mockRegisterCredentials.username,
        email: mockRegisterCredentials.email,
      })

      const storedUsers = getStoredUsers()
      expect(storedUsers).toHaveLength(1)
      expect(storedUsers[0].email).toBe(mockRegisterCredentials.email)
    })

    it("prevents duplicate email registration", async () => {
      await registerUser(mockRegisterCredentials)

      const duplicateUser = await registerUser(mockRegisterCredentials)

      expect(duplicateUser).toBeNull()
    })

    it("prevents duplicate username registration", async () => {
      await registerUser(mockRegisterCredentials)

      const duplicateUser = await registerUser({
        ...mockRegisterCredentials,
        email: "different@example.com",
      })

      expect(duplicateUser).toBeNull()
    })
  })

  describe("user login", () => {
    beforeEach(async () => {
      await registerUser(mockRegisterCredentials)
    })

    it("logs in user with correct credentials", async () => {
      const user = await loginUser(mockLoginCredentials)

      expect(user).toEqual({
        id: expect.any(Number),
        name: mockRegisterCredentials.name,
        username: mockRegisterCredentials.username,
        email: mockRegisterCredentials.email,
      })
    })

    it("rejects login with wrong password", async () => {
      const user = await loginUser({
        email: mockLoginCredentials.email,
        password: "wrongpassword",
      })

      expect(user).toBeNull()
    })

    it("rejects login with non-existent email", async () => {
      const user = await loginUser({
        email: "nonexistent@example.com",
        password: "password123",
      })

      expect(user).toBeNull()
    })
  })
})
