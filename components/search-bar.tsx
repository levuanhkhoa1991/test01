"use client"

import { useState, useEffect } from "react"
import { Search, Filter, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface SearchBarProps {
  onSearch: (query: string, filters: SearchFilters) => void
  className?: string
}

interface SearchFilters {
  sortBy: "date" | "title" | "comments" | "relevance"
  category?: string
  dateRange?: "today" | "week" | "month" | "year" | "all"
}

export function SearchBar({ onSearch, className }: SearchBarProps) {
  const [query, setQuery] = useState("")
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState<SearchFilters>({
    sortBy: "relevance",
    category: undefined,
    dateRange: "all",
  })

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      if (query.trim() || Object.values(filters).some((v) => v && v !== "relevance" && v !== "all")) {
        onSearch(query, filters)
      }
    }, 300)

    return () => clearTimeout(debounceTimer)
  }, [query, filters, onSearch])

  const clearFilters = () => {
    setFilters({
      sortBy: "relevance",
      category: undefined,
      dateRange: "all",
    })
    setQuery("")
  }

  const activeFiltersCount = Object.values(filters).filter((v) => v && v !== "relevance" && v !== "all").length

  return (
    <div className={cn("w-full max-w-2xl mx-auto", className)}>
      {/* Main Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          type="text"
          placeholder="Tìm kiếm bài viết theo tiêu đề hoặc nội dung..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-10 pr-20 h-12 text-base"
        />
        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            className={cn("relative", showFilters && "bg-accent", activeFiltersCount > 0 && "text-primary")}
          >
            <Filter className="w-4 h-4" />
            {activeFiltersCount > 0 && (
              <Badge variant="destructive" className="absolute -top-2 -right-2 w-5 h-5 p-0 text-xs">
                {activeFiltersCount}
              </Badge>
            )}
          </Button>
        </div>
      </div>

      {/* Advanced Filters */}
      {showFilters && (
        <div className="mt-4 p-4 bg-muted/50 rounded-lg border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Sort By */}
            <div>
              <label className="text-sm font-medium mb-2 block">Sắp xếp theo</label>
              <Select
                value={filters.sortBy}
                onValueChange={(value: any) => setFilters((prev) => ({ ...prev, sortBy: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevance">Độ liên quan</SelectItem>
                  <SelectItem value="date">Ngày đăng</SelectItem>
                  <SelectItem value="title">Tiêu đề A-Z</SelectItem>
                  <SelectItem value="comments">Số bình luận</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Category */}
            <div>
              <label className="text-sm font-medium mb-2 block">Danh mục</label>
              <Select
                value={filters.category || "all"}
                onValueChange={(value) => setFilters((prev) => ({ ...prev, category: value || undefined }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Tất cả danh mục" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả danh mục</SelectItem>
                  <SelectItem value="technology">Công nghệ</SelectItem>
                  <SelectItem value="lifestyle">Lối sống</SelectItem>
                  <SelectItem value="business">Kinh doanh</SelectItem>
                  <SelectItem value="entertainment">Giải trí</SelectItem>
                  <SelectItem value="sports">Thể thao</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Date Range */}
            <div>
              <label className="text-sm font-medium mb-2 block">Thời gian</label>
              <Select
                value={filters.dateRange}
                onValueChange={(value: any) => setFilters((prev) => ({ ...prev, dateRange: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả</SelectItem>
                  <SelectItem value="today">Hôm nay</SelectItem>
                  <SelectItem value="week">Tuần này</SelectItem>
                  <SelectItem value="month">Tháng này</SelectItem>
                  <SelectItem value="year">Năm này</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Filter Actions */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t">
            <div className="text-sm text-muted-foreground">
              {activeFiltersCount > 0 && `${activeFiltersCount} bộ lọc đang áp dụng`}
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" onClick={clearFilters}>
                <X className="w-4 h-4 mr-1" />
                Xóa bộ lọc
              </Button>
              <Button size="sm" onClick={() => setShowFilters(false)}>
                Áp dụng
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
