import { NextResponse } from "next/server"

export async function POST() {
  try {
    const user = {
      id: Math.floor(Math.random() * 1000) + 200,
      name: "Google User",
      email: "user@gmail.com",
      username: "googleuser",
    }

    const token = btoa(JSON.stringify({ id: user.id, email: user.email }))

    const response = NextResponse.json({
      user,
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
    return NextResponse.json({ error: "Google login failed" }, { status: 500 })
  }
}
