import { NextRequest, NextResponse } from "next/server"

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production"
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || "your-refresh-secret-key-change-in-production"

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

export async function POST(request: NextRequest) {
  try {
    const { refreshToken } = await request.json()

    if (!refreshToken) {
      return NextResponse.json(
        { error: "Refresh token is required" },
        { status: 400 }
      )
    }

    const parts = refreshToken.split('.')
    if (parts.length !== 3) {
      return NextResponse.json(
        { error: "Invalid token format" },
        { status: 401 }
      )
    }

    const [encodedHeader, encodedPayload, signature] = parts

    if (!verifySignature(encodedHeader + '.' + encodedPayload, signature, JWT_REFRESH_SECRET)) {
      return NextResponse.json(
        { error: "Invalid token signature" },
        { status: 401 }
      )
    }

    const payload = JSON.parse(base64UrlDecode(encodedPayload))

    if (payload.type !== 'refresh') {
      return NextResponse.json(
        { error: "Invalid token type" },
        { status: 401 }
      )
    }

    if (payload.exp && Date.now() >= payload.exp * 1000) {
      return NextResponse.json(
        { error: "Token expired" },
        { status: 401 }
      )
    }

    const newAccessTokenPayload = {
      id: payload.id,
      email: payload.email,
      name: payload.name,
      username: payload.username,
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + (15 * 60),
    }

    const header = { alg: 'HS256', typ: 'JWT' }
    const encodedHeader2 = base64UrlEncode(JSON.stringify(header))
    const encodedPayload2 = base64UrlEncode(JSON.stringify(newAccessTokenPayload))
    const signature2 = createSignature(encodedHeader2 + '.' + encodedPayload2, JWT_SECRET)

    const newAccessToken = `${encodedHeader2}.${encodedPayload2}.${signature2}`

    return NextResponse.json({
      accessToken: newAccessToken,
      expiresIn: 15 * 60
    })

  } catch (error) {
    console.error("Token refresh error:", error)
    return NextResponse.json(
      { error: "Invalid refresh token" },
      { status: 401 }
    )
  }
}
