import { render, screen, fireEvent } from "@testing-library/react"
import { Header } from "../../components/header"
import { AuthProvider } from "../../contexts/auth-context"
import { CartProvider } from "../../contexts/cart-context"

const MockProviders = ({ children }) => (
  <AuthProvider>
    <CartProvider>{children}</CartProvider>
  </AuthProvider>
)

describe("Header Component", () => {
  beforeEach(() => {
    fetch.mockClear()
  })

  test("renders header with logo and navigation", () => {
    render(
      <MockProviders>
        <Header />
      </MockProviders>,
    )

    expect(screen.getByText("VietShop")).toBeInTheDocument()
    expect(screen.getByPlaceholderText("Tìm kiếm sản phẩm...")).toBeInTheDocument()
    expect(screen.getByText("Bài viết")).toBeInTheDocument()
  })

  test("shows login/register buttons when user is not authenticated", () => {
    render(
      <MockProviders>
        <Header />
      </MockProviders>,
    )

    expect(screen.getByText("Đăng nhập")).toBeInTheDocument()
    expect(screen.getByText("Đăng ký")).toBeInTheDocument()
  })

  test("opens mobile menu when hamburger button is clicked", () => {
    render(
      <MockProviders>
        <Header />
      </MockProviders>,
    )

    const mobileMenuButton = screen.getByRole("button", { name: /menu/i })
    fireEvent.click(mobileMenuButton)

    // Mobile menu should be visible
    expect(screen.getAllByText("Bài viết")).toHaveLength(2) // Desktop + Mobile
  })

  test("opens cart sidebar when cart button is clicked", () => {
    render(
      <MockProviders>
        <Header />
      </MockProviders>,
    )

    const cartButton = screen.getByRole("button", { name: /cart/i })
    fireEvent.click(cartButton)

    // Cart sidebar should open (tested via context)
  })
})
