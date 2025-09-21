import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get("auth-token")?.value

    if (!token) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
    }

    // Decode token (in production, use proper JWT verification)
    const userData = JSON.parse(atob(token))

    // Fetch user details from JSONPlaceholder
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userData.id}`)
    const user = await response.json()

    if (!user.id) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    return NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        username: user.username,
      },
    })
  } catch (error) {
    return NextResponse.json({ error: "Invalid token" }, { status: 401 })
  }
}
