"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BackToTop } from "@/components/back-to-top"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { useAuth } from "@/contexts/auth-context"
import { User, MessageCircle, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"

interface Post {
  id: number
  title: string
  body: string
  userId: number
  user?: {
    id: number
    name: string
    username: string
    email: string
  }
}

interface Comment {
  id: number
  postId: number
  name: string
  email: string
  body: string
}

export default function PostDetailPage() {
  const params = useParams()
  const { user } = useAuth()
  const { toast } = useToast()
  const [post, setPost] = useState<Post | null>(null)
  const [comments, setComments] = useState<Comment[]>([])
  const [loading, setLoading] = useState(true)
  const [commentForm, setCommentForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    body: "",
  })

  useEffect(() => {
    if (params.id) {
      fetchPost()
      fetchComments()
    }
  }, [params.id])

  useEffect(() => {
    if (user) {
      setCommentForm((prev) => ({
        ...prev,
        name: user.name,
        email: user.email,
      }))
    }
  }, [user])

  const fetchPost = async () => {
    try {
      const response = await fetch(`/api/posts/${params.id}`)
      const data = await response.json()
      setPost(data)
    } catch (error) {
      console.error("Failed to fetch post:", error)
    }
  }

  const fetchComments = async () => {
    try {
      const response = await fetch(`/api/posts/${params.id}/comments`)
      const data = await response.json()
      setComments(data)
    } catch (error) {
      console.error("Failed to fetch comments:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!user) {
      toast({
        title: "Yêu cầu đăng nhập",
        description: "Bạn cần đăng nhập để bình luận",
        variant: "destructive",
      })
      return
    }

    try {
      const response = await fetch(`/api/posts/${params.id}/comments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(commentForm),
      })

      if (response.ok) {
        const newComment = await response.json()
        setComments((prev) => [...prev, newComment])
        setCommentForm((prev) => ({ ...prev, body: "" }))
        toast({
          title: "Thành công",
          description: "Bình luận đã được thêm",
        })
      }
    } catch (error) {
      toast({
        title: "Lỗi",
        description: "Không thể thêm bình luận",
        variant: "destructive",
      })
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>
            <div className="space-y-4">
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3"></div>
            </div>
          </div>
        </main>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Không tìm thấy bài viết</h1>
            <Link href="/posts">
              <Button>Quay lại danh sách</Button>
            </Link>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Link href="/posts">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Quay lại danh sách
            </Button>
          </Link>
        </div>

        <article className="max-w-4xl mx-auto">
          <header className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">{post.title}</h1>
            {post.user && (
              <div className="flex items-center gap-4 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span>{post.user.name}</span>
                  <Badge variant="secondary">@{post.user.username}</Badge>
                </div>
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4" />
                  <span>{comments.length} bình luận</span>
                </div>
              </div>
            )}
          </header>

          <div className="prose max-w-none mb-12">
            <p className="text-lg leading-relaxed">{post.body}</p>
          </div>

          <Separator className="my-8" />

          <section>
            <h2 className="text-2xl font-bold mb-6">Bình luận ({comments.length})</h2>

            {user ? (
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle>Thêm bình luận</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleCommentSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        placeholder="Tên của bạn"
                        value={commentForm.name}
                        onChange={(e) => setCommentForm((prev) => ({ ...prev, name: e.target.value }))}
                        required
                      />
                      <Input
                        type="email"
                        placeholder="Email của bạn"
                        value={commentForm.email}
                        onChange={(e) => setCommentForm((prev) => ({ ...prev, email: e.target.value }))}
                        required
                      />
                    </div>
                    <Textarea
                      placeholder="Viết bình luận của bạn..."
                      value={commentForm.body}
                      onChange={(e) => setCommentForm((prev) => ({ ...prev, body: e.target.value }))}
                      required
                      rows={4}
                    />
                    <Button type="submit">Gửi bình luận</Button>
                  </form>
                </CardContent>
              </Card>
            ) : (
              <Card className="mb-8">
                <CardContent className="pt-6">
                  <p className="text-center text-muted-foreground">
                    <Link href="/posts" className="text-primary hover:underline">
                      Đăng nhập
                    </Link>{" "}
                    để thêm bình luận
                  </p>
                </CardContent>
              </Card>
            )}

            <div className="space-y-6">
              {comments.map((comment) => (
                <Card key={comment.id}>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      <span className="font-semibold">{comment.name}</span>
                      <span className="text-sm text-muted-foreground">{comment.email}</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p>{comment.body}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {comments.length === 0 && (
              <div className="text-center py-8">
                <p className="text-muted-foreground">Chưa có bình luận nào.</p>
              </div>
            )}
          </section>
        </article>
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
