import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    const usersResponse = await fetch("https://jsonplaceholder.typicode.com/users")
    const users = await usersResponse.json()

    // Find user by email (simulate)
    const user = users.find((u: any) => u.email.toLowerCase() === email.toLowerCase())

    if (!user || password !== "password123") {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    // Create session token (simplified)
    const token = btoa(JSON.stringify({ id: user.id, email: user.email }))

    const response = NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        username: user.username,
      },
      token,
    })

    // Set HTTP-only cookie
    response.cookies.set("auth-token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    })

    return response
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
