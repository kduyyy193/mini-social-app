"use client"

import "@testing-library/jest-dom"

// Make jest globals available
global.jest = {
  mock: jest.fn(),
  fn: jest.fn(),
  clearAllMocks: jest.fn(),
  useFakeTimers: jest.fn(),
  advanceTimersByTime: jest.fn(),
}

jest.mock("next/navigation", () => ({
  useRouter() {
    return {
      push: jest.fn(),
      back: jest.fn(),
      forward: jest.fn(),
      refresh: jest.fn(),
      replace: jest.fn(),
      prefetch: jest.fn(),
    }
  },
  useParams() {
    return {
      id: "1",
    }
  },
  usePathname() {
    return "/posts"
  },
  useSearchParams() {
    return {
      get: jest.fn((key) => {
        if (key === "redirect") return null
        return null
      }),
    }
  },
}))

const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
}
global.localStorage = localStorageMock

global.fetch = jest.fn()

// Don't mock React Query completely, just provide basic mocks
jest.mock("@tanstack/react-query", () => ({
  ...jest.requireActual("@tanstack/react-query"),
  useQuery: jest.fn(),
  useMutation: jest.fn(),
  useQueryClient: jest.fn(),
}))

beforeEach(() => {
  jest.clearAllMocks()
  localStorageMock.getItem.mockClear()
  localStorageMock.setItem.mockClear()
  localStorageMock.removeItem.mockClear()
  localStorageMock.clear.mockClear()
})
