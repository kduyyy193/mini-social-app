import { renderHook } from "@testing-library/react"
import { useDebounce } from "@/hooks/use-debounce"

describe("useDebounce", () => {
  it("returns initial value immediately", () => {
    const { result } = renderHook(() => useDebounce("initial", 500))

    expect(result.current).toBe("initial")
  })

  it("returns updated value after delay", () => {
    const { result, rerender } = renderHook(({ value, delay }) => useDebounce(value, delay), {
      initialProps: { value: "initial", delay: 100 },
    })

    expect(result.current).toBe("initial")

    rerender({ value: "updated", delay: 100 })

    // Wait for the delay
    return new Promise((resolve) => {
      setTimeout(() => {
        expect(result.current).toBe("updated")
        resolve(undefined)
      }, 150)
    })
  })

  it("handles different delay values", () => {
    const { result } = renderHook(() => useDebounce("test", 1000))

    expect(result.current).toBe("test")
  })
})
