"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/contexts/cart-context"
import { useToast } from "@/hooks/use-toast"
import { ChevronLeft, ChevronRight, Star, ShoppingCart } from "lucide-react"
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

interface ProductSwiperProps {
  title: string
  category?: string
}

export function ProductSwiper({ title, category }: ProductSwiperProps) {
  const [products, setProducts] = useState<Product[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [loading, setLoading] = useState(true)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const { addItem } = useCart()
  const { toast } = useToast()
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const itemsPerView = {
    mobile: 1,
    tablet: 2,
    desktop: 4,
  }

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const url = category
          ? `https://fakestoreapi.com/products/category/${category}?limit=8`
          : "https://fakestoreapi.com/products?limit=8"

        const response = await fetch(url)
        const data = await response.json()

        const productsWithVNDPrices = data.map((product: Product) => ({
          ...product,
          price: Math.round(product.price * 25000),
        }))

        setProducts(productsWithVNDPrices)
      } catch (error) {
        console.error("Failed to fetch products:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [category])

  const nextSlide = () => {
    setCurrentIndex((prev) => {
      const maxIndex = Math.max(0, products.length - itemsPerView.desktop)
      return prev >= maxIndex ? 0 : prev + 1
    })
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => {
      const maxIndex = Math.max(0, products.length - itemsPerView.desktop)
      return prev <= 0 ? maxIndex : prev - 1
    })
  }

  // Auto-play functionality
  useEffect(() => {
    if (isAutoPlaying && products.length > itemsPerView.desktop) {
      intervalRef.current = setInterval(nextSlide, 4000)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isAutoPlaying, products.length])

  const handleMouseEnter = () => {
    setIsAutoPlaying(false)
  }

  const handleMouseLeave = () => {
    setIsAutoPlaying(true)
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price)
  }

  const handleAddToCart = (product: Product) => {
    addItem({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
    })

    toast({
      title: "Đã thêm vào giỏ hàng",
      description: `${product.title} đã được thêm vào giỏ hàng của bạn`,
    })
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
      />
    ))
  }

  if (loading) {
    return (
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">{title}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="bg-card rounded-lg p-4 animate-pulse">
                <div className="aspect-square bg-muted rounded-lg mb-4"></div>
                <div className="h-4 bg-muted rounded mb-2"></div>
                <div className="h-4 bg-muted rounded w-2/3 mb-2"></div>
                <div className="h-6 bg-muted rounded w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold">{title}</h2>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={prevSlide}
              className="w-10 h-10 p-0 rounded-full bg-transparent"
              disabled={products.length <= itemsPerView.desktop}
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={nextSlide}
              className="w-10 h-10 p-0 rounded-full bg-transparent"
              disabled={products.length <= itemsPerView.desktop}
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div className="relative overflow-hidden" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(-${currentIndex * (100 / itemsPerView.desktop)}%)`,
            }}
          >
            {products.map((product) => (
              <div key={product.id} className="w-full md:w-1/2 lg:w-1/4 flex-shrink-0 px-3">
                <div className="bg-card rounded-lg border border-border overflow-hidden group hover:shadow-lg transition-shadow">
                  <div className="relative aspect-square overflow-hidden">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />

                    <Badge className="absolute top-2 left-2 bg-destructive">-15%</Badge>
                  </div>

                  <div className="p-4">
                    <div className="mb-2">
                      <Badge variant="secondary" className="text-xs">
                        {product.category}
                      </Badge>
                    </div>

                    <h3 className="font-semibold text-sm mb-2 line-clamp-2 h-10">
                      <Link href={`/product/${product.id}`} className="hover:text-primary">
                        {product.title}
                      </Link>
                    </h3>

                    <div className="flex items-center space-x-1 mb-2">
                      {renderStars(product.rating.rate)}
                      <span className="text-xs text-muted-foreground ml-1">({product.rating.count})</span>
                    </div>

                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <span className="text-lg font-bold text-primary">{formatPrice(product.price)}</span>
                        <span className="text-sm text-muted-foreground line-through ml-2">
                          {formatPrice(Math.round(product.price * 1.15))}
                        </span>
                      </div>
                    </div>

                    <Button className="w-full" size="sm" onClick={() => handleAddToCart(product)}>
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Thêm vào giỏ
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Dots */}
        {products.length > itemsPerView.desktop && (
          <div className="flex justify-center mt-6 space-x-2">
            {Array.from(
              {
                length: Math.max(1, products.length - itemsPerView.desktop + 1),
              },
              (_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === currentIndex ? "bg-primary scale-125" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                />
              ),
            )}
          </div>
        )}
      </div>
    </section>
  )
}
