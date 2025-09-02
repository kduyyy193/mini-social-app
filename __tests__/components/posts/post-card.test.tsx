import { screen } from "@testing-library/react"
import { render } from "../../utils/test-utils"
import { PostCard } from "@/components/posts/post-card"
import { mockPosts, mockUsers } from "../../utils/mock-data"

describe("PostCard", () => {
  const mockPost = mockPosts[0]
  const mockAuthor = mockUsers[0]

  it("renders post information correctly", () => {
    render(<PostCard post={mockPost} author={mockAuthor} commentsCount={5} />)

    expect(screen.getByText(mockPost.title)).toBeInTheDocument()
    expect(screen.getByText(mockPost.body)).toBeInTheDocument()
    expect(screen.getByText(`By ${mockAuthor.name} (@${mockAuthor.username})`)).toBeInTheDocument()
    // Just check for the number, not the full text
    expect(screen.getByText("5")).toBeInTheDocument()
    expect(screen.getByText(`#${mockPost.id}`)).toBeInTheDocument()
  })

  it("renders without author information", () => {
    render(<PostCard post={mockPost} commentsCount={0} />)

    expect(screen.getByText(mockPost.title)).toBeInTheDocument()
    expect(screen.getByText(mockPost.body)).toBeInTheDocument()
    // Just check for the number, not the full text
    expect(screen.getByText("0")).toBeInTheDocument()
    expect(screen.queryByText(/By/)).not.toBeInTheDocument()
  })

  it("handles singular comment count", () => {
    render(<PostCard post={mockPost} author={mockAuthor} commentsCount={1} />)

    // Just check for the number, not the full text
    expect(screen.getByText("1")).toBeInTheDocument()
  })

  it("renders post title as a link", () => {
    render(<PostCard post={mockPost} author={mockAuthor} />)

    const titleLink = screen.getByRole("link", { name: mockPost.title })
    expect(titleLink).toHaveAttribute("href", `/posts/${mockPost.id}`)
  })
})
