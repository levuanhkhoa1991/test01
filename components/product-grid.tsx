"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/contexts/cart-context"
import { useToast } from "@/hooks/use-toast"
import { Star, ShoppingCart, Heart, Eye } from "lucide-react"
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

export function ProductGrid() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const { addItem } = useCart()
  const { toast } = useToast()

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://fakestoreapi.com/products?limit=12")
        const data = await response.json()

        // Convert prices to VND (multiply by 25000 for realistic Vietnamese prices)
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
  }, [])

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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} className="bg-card rounded-lg p-4 animate-pulse">
            <div className="aspect-square bg-muted rounded-lg mb-4"></div>
            <div className="h-4 bg-muted rounded mb-2"></div>
            <div className="h-4 bg-muted rounded w-2/3 mb-2"></div>
            <div className="h-6 bg-muted rounded w-1/2"></div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-card rounded-lg border border-border overflow-hidden group hover:shadow-lg transition-shadow"
        >
          <div className="relative aspect-square overflow-hidden">
            <Image
              src={product.image || "/placeholder.svg"}
              alt={product.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />

            {/* Overlay buttons */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
              <Button size="sm" variant="secondary" asChild>
                <Link href={`/product/${product.id}`}>
                  <Eye className="w-4 h-4 mr-2" />
                  Xem
                </Link>
              </Button>
              <Button size="sm" variant="secondary">
                <Heart className="w-4 h-4" />
              </Button>
            </div>

            {/* Sale badge */}
            <Badge className="absolute top-2 left-2 bg-destructive">-15%</Badge>
          </div>

          <div className="p-4">
            <div className="mb-2">
              <Badge variant="secondary" className="text-xs">
                {product.category}
              </Badge>
            </div>

            <h3 className="font-semibold text-sm mb-2 line-clamp-2 h-10">{product.title}</h3>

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
      ))}
    </div>
  )
}
