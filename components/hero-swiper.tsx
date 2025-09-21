"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const heroSlides = [
  {
    id: 1,
    title: "Khuyến mãi lớn cuối năm",
    subtitle: "Giảm giá lên đến 50% cho tất cả sản phẩm",
    description: "Cơ hội vàng để sở hữu những sản phẩm yêu thích với giá tốt nhất",
    image: "/modern-electronics-sale-banner.jpg",
    buttonText: "Mua ngay",
    buttonLink: "/category/electronics",
  },
  {
    id: 2,
    title: "Bộ sưu tập thời trang mới",
    subtitle: "Xu hướng thời trang 2024",
    description: "Khám phá những thiết kế độc đáo và phong cách hiện đại",
    image: "/fashion-collection-banner-modern-style.jpg",
    buttonText: "Khám phá",
    buttonLink: "/category/fashion",
  },
  {
    id: 3,
    title: "Nội thất cao cấp",
    subtitle: "Tạo không gian sống hoàn hảo",
    description: "Những món đồ nội thất chất lượng cao cho ngôi nhà của bạn",
    image: "/luxury-home-furniture-banner.jpg",
    buttonText: "Xem thêm",
    buttonLink: "/category/home",
  },
  {
    id: 4,
    title: "Thiết bị thể thao",
    subtitle: "Khỏe mạnh mỗi ngày",
    description: "Dụng cụ thể thao chất lượng cao cho lối sống năng động",
    image: "/sports-equipment-fitness-banner.jpg",
    buttonText: "Tập luyện ngay",
    buttonLink: "/category/sports",
  },
]

export function HeroSwiper() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  // Auto-play functionality
  useEffect(() => {
    if (isAutoPlaying) {
      intervalRef.current = setInterval(nextSlide, 5000) // Change slide every 5 seconds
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
  }, [isAutoPlaying])

  // Pause auto-play on hover
  const handleMouseEnter = () => {
    setIsAutoPlaying(false)
  }

  const handleMouseLeave = () => {
    setIsAutoPlaying(true)
  }

  return (
    <div
      className="relative h-[500px] md:h-[600px] overflow-hidden bg-gradient-to-r from-primary/10 to-accent/10"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Slides */}
      <div className="relative h-full">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-700 ease-in-out ${
              index === currentSlide
                ? "opacity-100 translate-x-0"
                : index < currentSlide
                  ? "opacity-0 -translate-x-full"
                  : "opacity-0 translate-x-full"
            }`}
          >
            <div className="relative h-full">
              {/* Background Image */}
              <div className="absolute inset-0">
                <Image
                  src={slide.image || "/placeholder.svg"}
                  alt={slide.title}
                  fill
                  className="object-cover"
                  priority={index === 0}
                />
                <div className="absolute inset-0 bg-black/30" />
              </div>

              {/* Content */}
              <div className="relative h-full flex items-center">
                <div className="container mx-auto px-4">
                  <div className="max-w-2xl text-white">
                    <h2 className="text-sm md:text-base font-medium text-accent mb-2 uppercase tracking-wide">
                      {slide.subtitle}
                    </h2>
                    <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">{slide.title}</h1>
                    <p className="text-lg md:text-xl mb-8 text-gray-200 leading-relaxed">{slide.description}</p>
                    <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                      <Link href={slide.buttonLink}>{slide.buttonText}</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-800 hover:bg-gray-50 transition-colors z-10 group"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6 group-hover:scale-110 transition-transform" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-800 hover:bg-gray-50 transition-colors z-10 group"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6 group-hover:scale-110 transition-transform" />
      </button>

      {/* Pagination Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? "bg-white scale-125" : "bg-white/50 hover:bg-white/75"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20">
        <div
          className="h-full bg-primary transition-all duration-300 ease-linear"
          style={{
            width: `${((currentSlide + 1) / heroSlides.length) * 100}%`,
          }}
        />
      </div>
    </div>
  )
}
