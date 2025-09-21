import { NextResponse } from "next/server"

export async function POST() {
  try {
    const user = {
      id: Math.floor(Math.random() * 1000) + 300,
      name: "Facebook User",
      email: "user@facebook.com",
      username: "facebookuser",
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
    return NextResponse.json({ error: "Facebook login failed" }, { status: 500 })
  }
}
