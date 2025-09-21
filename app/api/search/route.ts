import { type NextRequest, NextResponse } from "next/server"

interface SearchFilters {
  sortBy: "date" | "title" | "comments" | "relevance"
  category?: string
  dateRange?: "today" | "week" | "month" | "year" | "all"
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get("q") || ""
    const sortBy = (searchParams.get("sortBy") as SearchFilters["sortBy"]) || "relevance"
    const category = searchParams.get("category") || undefined
    const dateRange = (searchParams.get("dateRange") as SearchFilters["dateRange"]) || "all"
    const page = Number.parseInt(searchParams.get("page") || "1")
    const limit = Number.parseInt(searchParams.get("limit") || "10")

    const response = await fetch("https://jsonplaceholder.typicode.com/posts")
    const allPosts = await response.json()

    const usersResponse = await fetch("https://jsonplaceholder.typicode.com/users")
    const users = await usersResponse.json()

    const commentsResponse = await fetch("https://jsonplaceholder.typicode.com/comments")
    const comments = await commentsResponse.json()

    // Create a map of comment counts per post
    const commentCounts = comments.reduce((acc: any, comment: any) => {
      acc[comment.postId] = (acc[comment.postId] || 0) + 1
      return acc
    }, {})

    // Create a map of users for quick lookup
    const userMap = users.reduce((acc: any, user: any) => {
      acc[user.id] = user
      return acc
    }, {})

    let filteredPosts = allPosts.filter((post: any) => {
      if (query) {
        return (
          post.title.toLowerCase().includes(query.toLowerCase()) ||
          post.body.toLowerCase().includes(query.toLowerCase())
        )
      }
      return true
    })

    filteredPosts = filteredPosts.map((post: any) => ({
      ...post,
      author: userMap[post.userId],
      commentCount: commentCounts[post.id] || 0,
      createdAt: new Date(Date.now() - Math.random() * 10000000000).toISOString(), // Mock dates
      category: ["technology", "lifestyle", "business", "entertainment", "sports"][Math.floor(Math.random() * 5)],
    }))

    if (category) {
      filteredPosts = filteredPosts.filter((post: any) => post.category === category)
    }

    if (dateRange !== "all") {
      const now = new Date()
      const filterDate = new Date()

      switch (dateRange) {
        case "today":
          filterDate.setHours(0, 0, 0, 0)
          break
        case "week":
          filterDate.setDate(now.getDate() - 7)
          break
        case "month":
          filterDate.setMonth(now.getMonth() - 1)
          break
        case "year":
          filterDate.setFullYear(now.getFullYear() - 1)
          break
      }

      filteredPosts = filteredPosts.filter((post: any) => new Date(post.createdAt) >= filterDate)
    }

    filteredPosts.sort((a: any, b: any) => {
      switch (sortBy) {
        case "date":
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        case "title":
          return a.title.localeCompare(b.title)
        case "comments":
          return b.commentCount - a.commentCount
        case "relevance":
        default:
          if (query) {
            const aRelevance =
              (a.title.toLowerCase().includes(query.toLowerCase()) ? 2 : 0) +
              (a.body.toLowerCase().includes(query.toLowerCase()) ? 1 : 0)
            const bRelevance =
              (b.title.toLowerCase().includes(query.toLowerCase()) ? 2 : 0) +
              (b.body.toLowerCase().includes(query.toLowerCase()) ? 1 : 0)
            return bRelevance - aRelevance
          }
          return b.id - a.id
      }
    })

    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedPosts = filteredPosts.slice(startIndex, endIndex)

    return NextResponse.json({
      posts: paginatedPosts,
      pagination: {
        page,
        limit,
        total: filteredPosts.length,
        totalPages: Math.ceil(filteredPosts.length / limit),
        hasNext: endIndex < filteredPosts.length,
        hasPrev: page > 1,
      },
      filters: {
        query,
        sortBy,
        category,
        dateRange,
      },
    })
  } catch (error) {
    console.error("Search API error:", error)
    return NextResponse.json({ error: "Failed to search posts" }, { status: 500 })
  }
}
