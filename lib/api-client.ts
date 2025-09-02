import { getStoredToken, getStoredRefreshToken, saveTokens, removeTokens } from "./auth"

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "https://jsonplaceholder.typicode.com"

interface ApiResponse<T> {
  data?: T
  error?: string
  status: number
}

class ApiClient {
  private async refreshTokenIfNeeded(): Promise<boolean> {
    const refreshToken = getStoredRefreshToken()
    if (!refreshToken) return false

    try {
      const response = await fetch("/api/auth/refresh", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ refreshToken }),
      })

      if (response.ok) {
        const { accessToken } = await response.json()
        const currentRefreshToken = getStoredRefreshToken()
        if (currentRefreshToken) {
          saveTokens(accessToken, currentRefreshToken)
          return true
        }
      }
    } catch (error) {
      console.error("Token refresh failed:", error)
    }

    return false
  }

  private async getAuthHeaders(): Promise<HeadersInit> {
    const token = getStoredToken()
    const headers: HeadersInit = {
      "Content-Type": "application/json",
    }

    if (token) {
      headers.Authorization = `Bearer ${token}`
    }

    return headers
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      let headers = await this.getAuthHeaders()
      
      const response = await fetch(`${API_BASE}${endpoint}`, {
        ...options,
        headers: {
          ...headers,
          ...options.headers,
        },
      })

      // Handle 401 Unauthorized
      if (response.status === 401) {
        const refreshed = await this.refreshTokenIfNeeded()
        if (refreshed) {
          // Retry the request with new token
          headers = await this.getAuthHeaders()
          const retryResponse = await fetch(`${API_BASE}${endpoint}`, {
            ...options,
            headers: {
              ...headers,
              ...options.headers,
            },
          })

          if (retryResponse.ok) {
            const data = await retryResponse.json()
            return { data, status: retryResponse.status }
          }
        } else {
          // Refresh failed, clear tokens
          removeTokens()
          return { error: "Authentication failed", status: 401 }
        }
      }

      if (response.ok) {
        const data = await response.json()
        return { data, status: response.status }
      } else {
        const errorText = await response.text()
        return { error: errorText, status: response.status }
      }
    } catch (error) {
      console.error("API request failed:", error)
      return { error: "Network error", status: 500 }
    }
  }

  // GET request
  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: "GET" })
  }

  // POST request
  async post<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: "POST",
      body: data ? JSON.stringify(data) : undefined,
    })
  }

  // PUT request
  async put<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: "PUT",
      body: data ? JSON.stringify(data) : undefined,
    })
  }

  // DELETE request
  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: "DELETE" })
  }
}

export const apiClient = new ApiClient()
