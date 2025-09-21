"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { MegaMenu } from "@/components/mega-menu"
import { CartSidebar } from "@/components/cart-sidebar"
import { AuthModal } from "@/components/auth-modal"
import { useAuth } from "@/contexts/auth-context"
import { useCart } from "@/contexts/cart-context"
import { Search, ShoppingCart, Menu, X } from "lucide-react"

export function Header() {
  const { user, logout } = useAuth()
  const { totalItems, setIsOpen } = useCart()
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [authMode, setAuthMode] = useState<"login" | "register">("login")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleAuthClick = (mode: "login" | "register") => {
    setAuthMode(mode)
    setShowAuthModal(true)
  }

  return (
    <>
      <header className="sticky top-0 z-50 bg-background border-b border-border">
        <div className="container mx-auto px-4">
          {/* Top bar */}
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">V</span>
              </div>
              <span className="font-bold text-xl">VietShop</span>
            </Link>

            {/* Search bar - Desktop */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input placeholder="Tìm kiếm sản phẩm..." className="pl-10 pr-4" />
              </div>
            </div>

            {/* Right section */}
            <div className="flex items-center space-x-4">
              <Link href="/posts" className="hidden md:block">
                <Button variant="ghost" size="sm">
                  Bài viết
                </Button>
              </Link>

              {/* Cart */}
              <Button variant="ghost" size="sm" className="relative" onClick={() => setIsOpen(true)}>
                <ShoppingCart className="w-5 h-5" />
                {totalItems > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                    {totalItems}
                  </Badge>
                )}
              </Button>

              {/* User menu */}
              {user ? (
                <div className="flex items-center space-x-2">
                  <span className="hidden md:inline text-sm">Xin chào, {user.name}</span>
                  <Button variant="ghost" size="sm" onClick={logout}>
                    Đăng xuất
                  </Button>
                </div>
              ) : (
                <div className="hidden md:flex items-center space-x-2">
                  <Button variant="ghost" size="sm" onClick={() => handleAuthClick("login")}>
                    Đăng nhập
                  </Button>
                  <Button size="sm" onClick={() => handleAuthClick("register")}>
                    Đăng ký
                  </Button>
                </div>
              )}

              {/* Mobile menu toggle */}
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>

          {/* Navigation - Desktop */}
          <div className="hidden md:block">
            <MegaMenu />
          </div>

          {/* Mobile menu */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-border py-4">
              {/* Mobile search */}
              <div className="mb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input placeholder="Tìm kiếm sản phẩm..." className="pl-10 pr-4" />
                </div>
              </div>

              <div className="mb-4">
                <Link href="/posts" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="ghost" size="sm" className="w-full justify-start">
                    Bài viết
                  </Button>
                </Link>
              </div>

              {/* Mobile auth buttons */}
              {!user && (
                <div className="flex space-x-2 mb-4">
                  <Button variant="ghost" size="sm" onClick={() => handleAuthClick("login")} className="flex-1">
                    Đăng nhập
                  </Button>
                  <Button size="sm" onClick={() => handleAuthClick("register")} className="flex-1">
                    Đăng ký
                  </Button>
                </div>
              )}

              {/* Mobile navigation */}
              <MegaMenu mobile />
            </div>
          )}
        </div>
      </header>

      <CartSidebar />
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        mode={authMode}
        onModeChange={setAuthMode}
      />
    </>
  )
}
