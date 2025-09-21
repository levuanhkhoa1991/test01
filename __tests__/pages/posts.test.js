import { render, screen, fireEvent, waitFor } from "@testing-library/react"
import PostsPage from "../../app/posts/page"
import { AuthProvider } from "../../contexts/auth-context"

const MockProviders = ({ children }) => <AuthProvider>{children}</AuthProvider>

// Mock posts data
const mockPosts = [
  {
    id: 1,
    title: "Test Post 1",
    body: "This is test post content",
    userId: 1,
    user: { id: 1, name: "Test User", username: "testuser" },
  },
  {
    id: 2,
    title: "Test Post 2",
    body: "This is another test post",
    userId: 2,
    user: { id: 2, name: "Another User", username: "anotheruser" },
  },
]

describe("Posts Page", () => {
  beforeEach(() => {
    fetch.mockClear()
    fetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        posts: mockPosts,
        pagination: {
          page: 1,
          limit: 10,
          total: 2,
          totalPages: 1,
        },
      }),
    })
  })

  test("renders posts page with search functionality", async () => {
    render(
      <MockProviders>
        <PostsPage />
      </MockProviders>,
    )

    expect(screen.getByText("Bài viết")).toBeInTheDocument()
    expect(screen.getByPlaceholderText("Tìm kiếm bài viết...")).toBeInTheDocument()
    expect(screen.getByText("Tìm kiếm")).toBeInTheDocument()

    await waitFor(() => {
      expect(screen.getByText("Test Post 1")).toBeInTheDocument()
      expect(screen.getByText("Test Post 2")).toBeInTheDocument()
    })
  })

  test("handles search functionality", async () => {
    render(
      <MockProviders>
        <PostsPage />
      </MockProviders>,
    )

    const searchInput = screen.getByPlaceholderText("Tìm kiếm bài viết...")
    const searchButton = screen.getByText("Tìm kiếm")

    fireEvent.change(searchInput, { target: { value: "test search" } })
    fireEvent.click(searchButton)

    await waitFor(() => {
      expect(fetch).toHaveBeenCalledWith(expect.stringContaining("search=test%20search"))
    })
  })

  test("shows loading state", () => {
    render(
      <MockProviders>
        <PostsPage />
      </MockProviders>,
    )

    // Should show loading skeleton initially
    expect(document.querySelector(".animate-pulse")).toBeInTheDocument()
  })
})
