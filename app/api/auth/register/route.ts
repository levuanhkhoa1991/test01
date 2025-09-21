import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { name, email, password } = await request.json()

    const newUser = {
      id: Math.floor(Math.random() * 1000) + 100,
      name,
      email,
      username: email.split("@")[0],
    }

    // Create session token
    const token = btoa(JSON.stringify({ id: newUser.id, email: newUser.email }))

    const response = NextResponse.json({
      user: newUser,
      token,
    })

    response.cookies.set("auth-token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
    })

    return response
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
