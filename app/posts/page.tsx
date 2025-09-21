"use client"
import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BackToTop } from "@/components/back-to-top"
import { SearchBar } from "@/components/search-bar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { User, Calendar, MessageCircle } from "lucide-react"
import Link from "next/link"

interface Post {
  id: number
  title: string
  body: string
  userId: number
  author?: {
    id: number
    name: string
    username: string
    email: string
  }
  commentCount: number
  createdAt: string
  category: string
}

interface SearchFilters {
  sortBy: "date" | "title" | "comments" | "relevance"
  category?: string
  dateRange?: "today" | "week" | "month" | "year" | "all"
}

interface PostsResponse {
  posts: Post[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
  filters: {
    query: string
    sortBy: string
    category?: string
    dateRange?: string
  }
}

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
    hasNext: false,
    hasPrev: false,
  })
  const [currentFilters, setCurrentFilters] = useState<{ query: string; filters: SearchFilters }>({
    query: "",
    filters: {
      sortBy: "relevance",
      category: undefined,
      dateRange: "all",
    },
  })

  const fetchPosts = async (page: number, query: string, filters: SearchFilters) => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: "12",
        q: query,
        sortBy: filters.sortBy,
        dateRange: filters.dateRange || "all",
      })

      if (filters.category) {
        params.append("category", filters.category)
      }

      const response = await fetch(`/api/search?${params}`)
      const data: PostsResponse = await response.json()

      setPosts(data.posts)
      setPagination(data.pagination)
    } catch (error) {
      console.error("Failed to fetch posts:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPosts(currentPage, currentFilters.query, currentFilters.filters)
  }, [currentPage])

  const handleSearch = (query: string, filters: SearchFilters) => {
    setCurrentFilters({ query, filters })
    setCurrentPage(1)
    fetchPosts(1, query, filters)
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("vi-VN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const getCategoryDisplayName = (category: string) => {
    const categoryMap: Record<string, string> = {
      technology: "Công nghệ",
      lifestyle: "Lối sống",
      business: "Kinh doanh",
      entertainment: "Giải trí",
      sports: "Thể thao",
    }
    return categoryMap[category] || category
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-6 text-center">Khám phá bài viết</h1>
          <p className="text-muted-foreground text-center mb-8 max-w-2xl mx-auto">
            Tìm kiếm và khám phá những bài viết thú vị với công cụ tìm kiếm thông minh của chúng tôi
          </p>

          <SearchBar onSearch={handleSearch} className="mb-8" />

          {!loading && (
            <div className="flex items-center justify-between mb-6 text-sm text-muted-foreground">
              <div>
                {currentFilters.query ? (
                  <span>
                    Tìm thấy <strong>{pagination.total}</strong> kết quả cho "{currentFilters.query}"
                  </span>
                ) : (
                  <span>
                    Hiển thị <strong>{pagination.total}</strong> bài viết
                  </span>
                )}
              </div>
              <div>
                Trang {pagination.page} / {pagination.totalPages}
              </div>
            </div>
          )}
        </div>

        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader>
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="h-3 bg-gray-200 rounded"></div>
                    <div className="h-3 bg-gray-200 rounded"></div>
                    <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <Card key={post.id} className="hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <Badge variant="secondary" className="text-xs">
                        {getCategoryDisplayName(post.category)}
                      </Badge>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3 mr-1" />
                        {formatDate(post.createdAt)}
                      </div>
                    </div>
                    <CardTitle className="line-clamp-2 text-lg">
                      <Link href={`/posts/${post.id}`} className="hover:text-primary transition-colors">
                        {post.title}
                      </Link>
                    </CardTitle>
                    {post.author && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <User className="w-4 h-4" />
                        <span>{post.author.name}</span>
                        <Badge variant="outline" className="text-xs">
                          @{post.author.username}
                        </Badge>
                      </div>
                    )}
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground line-clamp-3 mb-4 text-sm leading-relaxed">{post.body}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-xs text-muted-foreground">
                        <MessageCircle className="w-3 h-3 mr-1" />
                        {post.commentCount} bình luận
                      </div>
                      <Link href={`/posts/${post.id}`}>
                        <Button variant="outline" size="sm" className="text-xs bg-transparent">
                          Đọc thêm
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {pagination.totalPages > 1 && (
              <div className="mt-12 flex justify-center">
                <Pagination>
                  <PaginationContent>
                    {pagination.hasPrev && (
                      <PaginationItem>
                        <PaginationPrevious
                          onClick={() => handlePageChange(currentPage - 1)}
                          className="cursor-pointer"
                        />
                      </PaginationItem>
                    )}

                    {[...Array(Math.min(5, pagination.totalPages))].map((_, i) => {
                      const pageNum = Math.max(1, currentPage - 2) + i
                      if (pageNum > pagination.totalPages) return null

                      return (
                        <PaginationItem key={pageNum}>
                          <PaginationLink
                            onClick={() => handlePageChange(pageNum)}
                            isActive={pageNum === currentPage}
                            className="cursor-pointer"
                          >
                            {pageNum}
                          </PaginationLink>
                        </PaginationItem>
                      )
                    })}

                    {pagination.hasNext && (
                      <PaginationItem>
                        <PaginationNext onClick={() => handlePageChange(currentPage + 1)} className="cursor-pointer" />
                      </PaginationItem>
                    )}
                  </PaginationContent>
                </Pagination>
              </div>
            )}
          </>
        )}

        {posts.length === 0 && !loading && (
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <h3 className="text-lg font-semibold mb-2">Không tìm thấy bài viết nào</h3>
              <p className="text-muted-foreground mb-4">
                Thử thay đổi từ khóa tìm kiếm hoặc bộ lọc để tìm thấy kết quả phù hợp hơn.
              </p>
              <Button variant="outline" onClick={() => handleSearch("", { sortBy: "relevance", dateRange: "all" })}>
                Xóa bộ lọc
              </Button>
            </div>
          </div>
        )}
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
