import { render } from "./test-utils"
import { screen } from "@testing-library/react"

const TestComponent = () => <div>Test Component</div>

describe("Test Utils", () => {
  it("should render component with providers", () => {
    render(<TestComponent />)
    expect(screen.getByText("Test Component")).toBeInTheDocument()
  })
})
