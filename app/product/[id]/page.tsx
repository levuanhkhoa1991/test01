"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BackToTop } from "@/components/back-to-top"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { useCart } from "@/contexts/cart-context"
import { useAuth } from "@/contexts/auth-context"
import { useToast } from "@/hooks/use-toast"
import { Star, ShoppingCart, Heart, Plus, Minus, ArrowLeft, MessageCircle } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface Product {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
  rating: {
    rate: number
    count: number
  }
}

interface Comment {
  id: number
  postId: number
  name: string
  email: string
  body: string
}

interface ProductPageProps {
  params: {
    id: string
  }
}

export default function ProductPage({ params }: ProductPageProps) {
  const [product, setProduct] = useState<Product | null>(null)
  const [comments, setComments] = useState<Comment[]>([])
  const [newComment, setNewComment] = useState("")
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)
  const { addItem } = useCart()
  const { user } = useAuth()
  const { toast } = useToast()

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const [productResponse, commentsResponse] = await Promise.all([
          fetch(`https://fakestoreapi.com/products/${params.id}`),
          fetch(`https://jsonplaceholder.typicode.com/posts/${params.id}/comments`),
        ])

        const productData = await productResponse.json()
        const commentsData = await commentsResponse.json()

        // Convert price to VND
        setProduct({
          ...productData,
          price: Math.round(productData.price * 25000),
        })
        setComments(commentsData)
      } catch (error) {
        console.error("Failed to fetch product:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [params.id])

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price)
  }

  const handleAddToCart = () => {
    if (!product) return

    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
      })
    }

    toast({
      title: "Đã thêm vào giỏ hàng",
      description: `${quantity} x ${product.title} đã được thêm vào giỏ hàng`,
    })
  }

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user || !newComment.trim()) return

    const comment: Comment = {
      id: Date.now(),
      postId: Number.parseInt(params.id),
      name: user.name,
      email: user.email,
      body: newComment.trim(),
    }

    setComments((prev) => [comment, ...prev])
    setNewComment("")

    toast({
      title: "Bình luận đã được thêm",
      description: "Cảm ơn bạn đã chia sẻ ý kiến!",
    })
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
      />
    ))
  }

  if (loading) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-4 bg-muted rounded w-1/4 mb-6"></div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
                <Image src="/placeholder.svg" alt="Loading" fill className="object-cover" />
              </div>
              <div className="space-y-4">
                <div className="h-8 bg-muted rounded"></div>
                <div className="h-4 bg-muted rounded w-1/2"></div>
                <div className="h-6 bg-muted rounded w-1/3"></div>
                <div className="h-20 bg-muted rounded"></div>
              </div>
            </div>
          </div>
        </main>
        <Footer />
        <BackToTop />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="text-center py-16">
            <h1 className="text-2xl font-bold mb-4">Không tìm thấy sản phẩm</h1>
            <Button asChild>
              <Link href="/">Quay về trang chủ</Link>
            </Button>
          </div>
        </main>
        <Footer />
        <BackToTop />
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-primary mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Quay lại
        </Link>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Product Image */}
          <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
            <Image src={product.image || "/placeholder.svg"} alt={product.title} fill className="object-cover" />
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <Badge variant="secondary" className="mb-2">
                {product.category}
              </Badge>
              <h1 className="text-3xl font-bold mb-4">{product.title}</h1>

              <div className="flex items-center space-x-2 mb-4">
                <div className="flex items-center space-x-1">{renderStars(product.rating.rate)}</div>
                <span className="text-muted-foreground">({product.rating.count} đánh giá)</span>
              </div>

              <div className="flex items-center space-x-4 mb-6">
                <span className="text-3xl font-bold text-primary">{formatPrice(product.price)}</span>
                <span className="text-xl text-muted-foreground line-through">
                  {formatPrice(Math.round(product.price * 1.15))}
                </span>
                <Badge className="bg-destructive">-15%</Badge>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Mô tả sản phẩm</h3>
              <p className="text-muted-foreground leading-relaxed">{product.description}</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <span className="font-medium">Số lượng:</span>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="font-medium text-lg w-12 text-center">{quantity}</span>
                  <Button variant="outline" size="sm" onClick={() => setQuantity(quantity + 1)}>
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="flex space-x-4">
                <Button className="flex-1" size="lg" onClick={handleAddToCart}>
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Thêm vào giỏ hàng
                </Button>
                <Button variant="outline" size="lg">
                  <Heart className="w-5 h-5" />
                </Button>
              </div>
            </div>

            <div className="bg-card rounded-lg p-4 border border-border">
              <h4 className="font-semibold mb-2">Thông tin vận chuyển</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Miễn phí vận chuyển cho đơn hàng trên 500.000đ</li>
                <li>• Giao hàng trong 2-3 ngày làm việc</li>
                <li>• Hỗ trợ đổi trả trong 7 ngày</li>
                <li>• Bảo hành chính hãng</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Comments Section */}
        <div className="border-t border-border pt-8">
          <div className="flex items-center space-x-2 mb-6">
            <MessageCircle className="w-5 h-5" />
            <h2 className="text-2xl font-bold">Bình luận ({comments.length})</h2>
          </div>

          {/* Comment Form */}
          {user ? (
            <form onSubmit={handleSubmitComment} className="mb-8">
              <div className="bg-card rounded-lg p-4 border border-border">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <Textarea
                      placeholder="Viết bình luận của bạn..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      className="mb-3"
                      rows={3}
                    />
                    <Button type="submit" disabled={!newComment.trim()}>
                      Gửi bình luận
                    </Button>
                  </div>
                </div>
              </div>
            </form>
          ) : (
            <div className="bg-muted rounded-lg p-6 text-center mb-8">
              <p className="text-muted-foreground mb-4">Đăng nhập để viết bình luận</p>
              <Button variant="outline">Đăng nhập</Button>
            </div>
          )}

          {/* Comments List */}
          <div className="space-y-4">
            {comments.map((comment) => (
              <div key={comment.id} className="bg-card rounded-lg p-4 border border-border">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center text-secondary-foreground font-semibold">
                    {comment.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="font-semibold">{comment.name}</h4>
                      <span className="text-xs text-muted-foreground">vừa xong</span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">{comment.body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
