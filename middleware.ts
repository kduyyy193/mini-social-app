import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production"

const protectedRoutes = ["/posts", "/api/comments"]
const authRoutes = ["/login", "/register"]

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
  return btoa(hash.toString()).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '')
}

const verifySignature = (payload: string, signature: string, secret: string): boolean => {
  const expectedSignature = createSignature(payload, secret)
  return signature === expectedSignature
}

function verifyToken(token: string) {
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

    return payload
  } catch {
    return null
  }
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  const isProtectedRoute = protectedRoutes.some((route) => pathname.startsWith(route))
  const isAuthRoute = authRoutes.some((route) => pathname.startsWith(route))

  const authHeader = request.headers.get("authorization")
  const token = authHeader?.replace("Bearer ", "") || request.cookies.get("token")?.value

  if (pathname.startsWith("/api/") && !pathname.startsWith("/api/auth/")) {
    if (!token || !verifyToken(token)) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }
  }

  if (isAuthRoute && token && verifyToken(token)) {
    return NextResponse.redirect(new URL("/", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    "/posts/:path*", 
    "/login", 
    "/register",
    "/api/:path*"
  ],
}
