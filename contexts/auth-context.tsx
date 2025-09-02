"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState, useCallback } from "react"
import type { AuthContextType, AuthUser, LoginCredentials, RegisterCredentials } from "@/types"
import { 
  loginUser, 
  registerUser, 
  generateToken, 
  generateRefreshToken,
  saveTokens, 
  removeTokens, 
  getCurrentUser,
  refreshAccessToken,
  isTokenExpired
} from "@/lib/auth"

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const checkAndRefreshToken = useCallback(() => {
    const currentUser = getCurrentUser()
    if (currentUser) {
      setUser(currentUser)
      return true
    }

    const newAccessToken = refreshAccessToken()
    if (newAccessToken) {
      const refreshedUser = getCurrentUser()
      if (refreshedUser) {
        setUser(refreshedUser)
        return true
      }
    }

    removeTokens()
    setUser(null)
    return false
  }, [])

  useEffect(() => {
    checkAndRefreshToken()
    setIsLoading(false)
  }, [checkAndRefreshToken])

  useEffect(() => {
    if (!user) return

    const interval = setInterval(() => {
      const currentUser = getCurrentUser()
      if (!currentUser) {
        const newAccessToken = refreshAccessToken()
        if (!newAccessToken) {
          removeTokens()
          setUser(null)
        } else {
          const refreshedUser = getCurrentUser()
          if (refreshedUser) {
            setUser(refreshedUser)
          }
        }
      }
    }, 60000)

    return () => clearInterval(interval)
  }, [user])

  const login = async (credentials: LoginCredentials): Promise<boolean> => {
    setIsLoading(true)
    try {
      const authUser = await loginUser(credentials)
      if (authUser) {
        const accessToken = generateToken(authUser)
        const refreshToken = generateRefreshToken(authUser)
        saveTokens(accessToken, refreshToken)
        setUser(authUser)
        setIsLoading(false)
        return true
      }
      setIsLoading(false)
      return false
    } catch (error) {
      console.error("Login error:", error)
      setIsLoading(false)
      return false
    }
  }

  const register = async (credentials: RegisterCredentials): Promise<boolean> => {
    setIsLoading(true)
    try {
      const authUser = await registerUser(credentials)
      if (authUser) {
        const accessToken = generateToken(authUser)
        const refreshToken = generateRefreshToken(authUser)
        saveTokens(accessToken, refreshToken)
        setUser(authUser)
        setIsLoading(false)
        return true
      }
      setIsLoading(false)
      return false
    } catch (error) {
      console.error("Registration error:", error)
      setIsLoading(false)
      return false
    }
  }

  const logout = () => {
    removeTokens()
    setUser(null)
  }

  const value: AuthContextType = {
    user,
    login,
    register,
    logout,
    isLoading,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
