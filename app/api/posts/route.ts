import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = Number.parseInt(searchParams.get("page") || "1")
    const limit = Number.parseInt(searchParams.get("limit") || "10")
    const search = searchParams.get("search") || ""
    const userId = searchParams.get("userId") || ""

    let url = "https://jsonplaceholder.typicode.com/posts"
    if (userId) {
      url += `?userId=${userId}`
    }

    const response = await fetch(url)
    let posts = await response.json()

    // Apply search filter
    if (search) {
      posts = posts.filter(
        (post: any) =>
          post.title.toLowerCase().includes(search.toLowerCase()) ||
          post.body.toLowerCase().includes(search.toLowerCase()),
      )
    }

    // Apply pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedPosts = posts.slice(startIndex, endIndex)

    // Get user info for each post
    const usersResponse = await fetch("https://jsonplaceholder.typicode.com/users")
    const users = await usersResponse.json()

    const postsWithUsers = paginatedPosts.map((post: any) => ({
      ...post,
      user: users.find((user: any) => user.id === post.userId),
    }))

    return NextResponse.json({
      posts: postsWithUsers,
      pagination: {
        page,
        limit,
        total: posts.length,
        totalPages: Math.ceil(posts.length / limit),
      },
    })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch posts" }, { status: 500 })
  }
}
