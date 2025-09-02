import type { AuthUser, LoginCredentials, RegisterCredentials } from "@/types"
import bcrypt from "bcryptjs"

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production"
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || "your-refresh-secret-key-change-in-production"
const USERS_STORAGE_KEY = "mini-social-users"
const TOKEN_STORAGE_KEY = "mini-social-token"
const REFRESH_TOKEN_STORAGE_KEY = "mini-social-refresh-token"

export interface StoredUser {
  id: number
  name: string
  username: string
  email: string
  password: string
  createdAt: number
  lastLogin?: number
}

export interface TokenPayload {
  id: number
  email: string
  name: string
  username: string
  iat: number
  exp: number
}

const base64UrlEncode = (str: string): string => {
  return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '')
}

const base64UrlDecode = (str: string): string => {
  str = str.replace(/-/g, '+').replace(/_/g, '/')
  while (str.length % 4) str += '='
  return atob(str)
}

const createSignature = (payload: string, secret: string): string => {
  let hash = 0
  const data = payload + secret
  for (let i = 0; i < data.length; i++) {
    const char = data.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash
  }
  return base64UrlEncode(hash.toString())
}

const verifySignature = (payload: string, signature: string, secret: string): boolean => {
  const expectedSignature = createSignature(payload, secret)
  return signature === expectedSignature
}

export const getStoredUsers = (): StoredUser[] => {
  if (typeof window === "undefined") return []
  const users = localStorage.getItem(USERS_STORAGE_KEY)
  return users ? JSON.parse(users) : []
}

export const saveStoredUsers = (users: StoredUser[]): void => {
  if (typeof window === "undefined") return
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users))
}

export const hashPassword = async (password: string): Promise<string> => {
  const saltRounds = 12
  return bcrypt.hash(password, saltRounds)
}

export const verifyPassword = async (password: string, hashedPassword: string): Promise<boolean> => {
  return bcrypt.compare(password, hashedPassword)
}

export const generateToken = (user: AuthUser): string => {
  const payload = {
    id: user.id,
    email: user.email,
    name: user.name,
    username: user.username,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + (15 * 60),
  }

  const header = { alg: 'HS256', typ: 'JWT' }
  const encodedHeader = base64UrlEncode(JSON.stringify(header))
  const encodedPayload = base64UrlEncode(JSON.stringify(payload))
  const signature = createSignature(encodedHeader + '.' + encodedPayload, JWT_SECRET)

  return `${encodedHeader}.${encodedPayload}.${signature}`
}

export const generateRefreshToken = (user: AuthUser): string => {
  const payload = {
    id: user.id,
    email: user.email,
    type: 'refresh',
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + (7 * 24 * 60 * 60),
  }

  const header = { alg: 'HS256', typ: 'JWT' }
  const encodedHeader = base64UrlEncode(JSON.stringify(header))
  const encodedPayload = base64UrlEncode(JSON.stringify(payload))
  const signature = createSignature(encodedHeader + '.' + encodedPayload, JWT_REFRESH_SECRET)

  return `${encodedHeader}.${encodedPayload}.${signature}`
}

export const verifyToken = (token: string): AuthUser | null => {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null

    const [encodedHeader, encodedPayload, signature] = parts

    if (!verifySignature(encodedHeader + '.' + encodedPayload, signature, JWT_SECRET)) {
      return null
    }

    const payload = JSON.parse(base64UrlDecode(encodedPayload))

    if (payload.exp && Date.now() >= payload.exp * 1000) {
      return null
    }

    return {
      id: payload.id,
      name: payload.name,
      username: payload.username,
      email: payload.email,
    }
  } catch (error) {
    console.error("Token verification failed:", error)
    return null
  }
}

export const verifyRefreshToken = (token: string): { id: number; email: string } | null => {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null

    const [encodedHeader, encodedPayload, signature] = parts

    if (!verifySignature(encodedHeader + '.' + encodedPayload, signature, JWT_REFRESH_SECRET)) {
      return null
    }

    const payload = JSON.parse(base64UrlDecode(encodedPayload))

    if (payload.type !== 'refresh') {
      return null
    }

    if (payload.exp && Date.now() >= payload.exp * 1000) {
      return null
    }

    return {
      id: payload.id,
      email: payload.email,
    }
  } catch (error) {
    console.error("Refresh token verification failed:", error)
    return null
  }
}

export const getStoredToken = (): string | null => {
  if (typeof window === "undefined") return null
  return localStorage.getItem(TOKEN_STORAGE_KEY)
}

export const getStoredRefreshToken = (): string | null => {
  if (typeof window === "undefined") return null
  return localStorage.getItem(REFRESH_TOKEN_STORAGE_KEY)
}

export const saveTokens = (accessToken: string, refreshToken: string): void => {
  if (typeof window === "undefined") return
  localStorage.setItem(TOKEN_STORAGE_KEY, accessToken)
  localStorage.setItem(REFRESH_TOKEN_STORAGE_KEY, refreshToken)
}

export const removeTokens = (): void => {
  if (typeof window === "undefined") return
  localStorage.removeItem(TOKEN_STORAGE_KEY)
  localStorage.removeItem(REFRESH_TOKEN_STORAGE_KEY)
}

export const registerUser = async (credentials: RegisterCredentials): Promise<AuthUser | null> => {
  const users = getStoredUsers()

  if (users.find((u) => u.email === credentials.email || u.username === credentials.username)) {
    return null
  }

  if (!credentials.email || !credentials.password || !credentials.name || !credentials.username) {
    return null
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(credentials.email)) {
    return null
  }

  if (credentials.password.length < 8) {
    return null
  }

  const hashedPassword = await hashPassword(credentials.password)
  const newUser: StoredUser = {
    id: Date.now(),
    name: credentials.name.trim(),
    username: credentials.username.trim().toLowerCase(),
    email: credentials.email.trim().toLowerCase(),
    password: hashedPassword,
    createdAt: Date.now(),
  }

  users.push(newUser)
  saveStoredUsers(users)

  return {
    id: newUser.id,
    name: newUser.name,
    username: newUser.username,
    email: newUser.email,
  }
}

export const loginUser = async (credentials: LoginCredentials): Promise<AuthUser | null> => {
  const users = getStoredUsers()
  const user = users.find((u) => u.email.toLowerCase() === credentials.email.toLowerCase())

  if (!user) return null

  const isValidPassword = await verifyPassword(credentials.password, user.password)
  if (!isValidPassword) return null

  user.lastLogin = Date.now()
  saveStoredUsers(users)

  return {
    id: user.id,
    name: user.name,
    username: user.username,
    email: user.email,
  }
}

export const getCurrentUser = (): AuthUser | null => {
  const token = getStoredToken()
  if (!token) return null
  return verifyToken(token)
}

export const refreshAccessToken = (): string | null => {
  const refreshToken = getStoredRefreshToken()
  if (!refreshToken) return null

  const refreshPayload = verifyRefreshToken(refreshToken)
  if (!refreshPayload) return null

  const users = getStoredUsers()
  const user = users.find((u) => u.id === refreshPayload.id)
  if (!user) return null

  return generateToken({
    id: user.id,
    name: user.name,
    username: user.username,
    email: user.email,
  })
}

export const isTokenExpired = (token: string): boolean => {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return true

    const payload = JSON.parse(base64UrlDecode(parts[1]))
    if (!payload || !payload.exp) return true
    return Date.now() >= payload.exp * 1000
  } catch {
    return true
  }
}
