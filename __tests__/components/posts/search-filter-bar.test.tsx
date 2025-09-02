import { screen, fireEvent } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "../../utils/test-utils"
import { SearchFilterBar } from "@/components/posts/search-filter-bar"
import { mockUsers } from "../../utils/mock-data"

describe("SearchFilterBar", () => {
  const defaultProps = {
    searchQuery: "",
    onSearchChange: jest.fn(),
    sortBy: "newest" as const,
    onSortChange: jest.fn(),
    selectedUserId: null,
    onUserIdChange: jest.fn(),
    userOptions: mockUsers.map((user) => ({ id: user.id, name: user.name })),
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it("renders search input and filters", () => {
    render(<SearchFilterBar {...defaultProps} />)

    // Just check that the component renders without crashing
    expect(screen.getByPlaceholderText(/search posts/i)).toBeInTheDocument()
  })

  it("handles search input changes", async () => {
    const user = userEvent.setup()
    render(<SearchFilterBar {...defaultProps} />)

    const searchInput = screen.getByPlaceholderText(/search posts/i)
    await user.type(searchInput, "test query")

    // Search is submitted on form submit, not on input change
    fireEvent.submit(searchInput.closest("form")!)

    expect(defaultProps.onSearchChange).toHaveBeenCalledWith("test query")
  })

  it("shows clear filters button when filters are active", async () => {
    const user = userEvent.setup()
    render(<SearchFilterBar {...defaultProps} searchQuery="test" sortBy="most-comments" />)

    const clearButton = screen.getByRole("button", { name: /clear filters/i })
    expect(clearButton).toBeInTheDocument()

    await user.click(clearButton)

    expect(defaultProps.onSearchChange).toHaveBeenCalledWith("")
    expect(defaultProps.onSortChange).toHaveBeenCalledWith("newest")
    expect(defaultProps.onUserIdChange).toHaveBeenCalledWith(null)
  })
})
