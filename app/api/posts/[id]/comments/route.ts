import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`)
    const comments = await response.json()

    return NextResponse.json(comments)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch comments" }, { status: 500 })
  }
}

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    const { name, email, body } = await request.json()

    const newComment = {
      postId: Number.parseInt(id),
      id: Math.floor(Math.random() * 1000) + 500,
      name,
      email,
      body,
    }

    // In real app, save to database
    // For demo, just return the new comment
    return NextResponse.json(newComment, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create comment" }, { status: 500 })
  }
}
