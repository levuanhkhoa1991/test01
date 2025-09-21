"use client"

import { render, screen, fireEvent, waitFor } from "@testing-library/react"
import { AuthProvider, useAuth } from "../contexts/auth-context"
import jest from "jest" // Import jest to fix the undeclared variable error

function TestComponent() {
  const { user, login, register, logout, loading } = useAuth()

  return (
    <div>
      <div data-testid="loading">{loading ? "Loading" : "Ready"}</div>
      <div data-testid="user">{user ? user.name : "Not logged in"}</div>
      <button data-testid="login-btn" onClick={() => login("test@example.com", "password123")}>
        Login
      </button>
      <button data-testid="register-btn" onClick={() => register("Test User", "test@example.com", "password123")}>
        Register
      </button>
      <button data-testid="logout-btn" onClick={logout}>
        Logout
      </button>
    </div>
  )
}

// Mock fetch
global.fetch = jest.fn()

describe("Authentication", () => {
  beforeEach(() => {
    fetch.mockClear()
  })

  test("should handle user login", async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        user: { id: 1, name: "Test User", email: "test@example.com" },
      }),
    })

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>,
    )

    fireEvent.click(screen.getByTestId("login-btn"))

    await waitFor(() => {
      expect(screen.getByTestId("user")).toHaveTextContent("Test User")
    })
  })

  test("should handle user registration", async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        user: { id: 2, name: "New User", email: "new@example.com" },
      }),
    })

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>,
    )

    fireEvent.click(screen.getByTestId("register-btn"))

    await waitFor(() => {
      expect(screen.getByTestId("user")).toHaveTextContent("New User")
    })
  })

  test("should handle logout", async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ message: "Logged out" }),
    })

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>,
    )

    fireEvent.click(screen.getByTestId("logout-btn"))

    await waitFor(() => {
      expect(screen.getByTestId("user")).toHaveTextContent("Not logged in")
    })
  })
})
