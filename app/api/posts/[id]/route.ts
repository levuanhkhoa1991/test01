import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    const [postResponse, usersResponse] = await Promise.all([
      fetch(`https://jsonplaceholder.typicode.com/posts/${id}`),
      fetch("https://jsonplaceholder.typicode.com/users"),
    ])

    const post = await postResponse.json()
    const users = await usersResponse.json()

    if (!post.id) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 })
    }

    const postWithUser = {
      ...post,
      user: users.find((user: any) => user.id === post.userId),
    }

    return NextResponse.json(postWithUser)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch post" }, { status: 500 })
  }
}
