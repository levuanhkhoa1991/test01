"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronDown, Smartphone, Home, Shirt, Book, Heart } from "lucide-react"
import { cn } from "@/lib/utils"

interface MegaMenuProps {
  mobile?: boolean
}

const categories = [
  {
    id: "electronics",
    name: "Điện tử",
    icon: Smartphone,
    subcategories: [
      {
        name: "Điện thoại & Tablet",
        items: ["iPhone", "Samsung", "Xiaomi", "iPad", "Android Tablet"],
      },
      {
        name: "Laptop & Máy tính",
        items: ["MacBook", "Dell", "HP", "Asus", "Gaming Laptop"],
      },
      {
        name: "Phụ kiện",
        items: ["Tai nghe", "Sạc dự phòng", "Ốp lưng", "Cáp sạc", "Loa Bluetooth"],
      },
    ],
  },
  {
    id: "fashion",
    name: "Thời trang",
    icon: Shirt,
    subcategories: [
      {
        name: "Nam",
        items: ["Áo sơ mi", "Quần jean", "Áo thun", "Giày sneaker", "Phụ kiện"],
      },
      {
        name: "Nữ",
        items: ["Váy", "Áo blouse", "Quần tây", "Giày cao gót", "Túi xách"],
      },
      {
        name: "Trẻ em",
        items: ["Áo trẻ em", "Quần trẻ em", "Giày trẻ em", "Đồ chơi", "Sách thiếu nhi"],
      },
    ],
  },
  {
    id: "home",
    name: "Nhà cửa",
    icon: Home,
    subcategories: [
      {
        name: "Nội thất",
        items: ["Sofa", "Bàn ghế", "Tủ quần áo", "Giường ngủ", "Kệ sách"],
      },
      {
        name: "Đồ gia dụng",
        items: ["Nồi cơm điện", "Máy giặt", "Tủ lạnh", "Điều hòa", "Lò vi sóng"],
      },
      {
        name: "Trang trí",
        items: ["Tranh treo tường", "Đèn trang trí", "Cây cảnh", "Gối tựa", "Thảm"],
      },
    ],
  },
  {
    id: "sports",
    name: "Thể thao",
    icon: Heart,
    subcategories: [
      {
        name: "Dụng cụ thể thao",
        items: ["Bóng đá", "Bóng rổ", "Cầu lông", "Tennis", "Bơi lội"],
      },
      {
        name: "Trang phục thể thao",
        items: ["Áo thể thao", "Quần short", "Giày chạy bộ", "Găng tay", "Mũ thể thao"],
      },
      {
        name: "Fitness",
        items: ["Tạ", "Máy chạy bộ", "Thảm yoga", "Dây kháng lực", "Bóng tập"],
      },
    ],
  },
  {
    id: "books",
    name: "Sách",
    icon: Book,
    subcategories: [
      {
        name: "Sách văn học",
        items: ["Tiểu thuyết", "Thơ ca", "Truyện ngắn", "Sách dịch", "Văn học Việt Nam"],
      },
      {
        name: "Sách kỹ năng",
        items: ["Phát triển bản thân", "Kinh doanh", "Đầu tư", "Lãnh đạo", "Giao tiếp"],
      },
      {
        name: "Sách học tập",
        items: ["Sách giáo khoa", "Sách tham khảo", "Từ điển", "Sách ngoại ngữ", "Sách thiếu nhi"],
      },
    ],
  },
]

export function MegaMenu({ mobile = false }: MegaMenuProps) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  const getDropdownStyle = (categoryIndex: number) => {
    // For first two items, align to left edge to prevent left overflow
    if (categoryIndex < 2) {
      return { left: "0", transform: "none" }
    }
    // For last two items, align to right edge to prevent right overflow
    if (categoryIndex >= categories.length - 2) {
      return { right: "0", transform: "none" }
    }
    // For middle items, center align
    return { left: "50%", transform: "translateX(-50%)" }
  }

  if (mobile) {
    return (
      <nav className="space-y-2">
        {categories.map((category) => {
          const Icon = category.icon
          return (
            <div key={category.id} className="border-b border-border pb-2">
              <button
                className="flex items-center justify-between w-full py-2 text-left hover:text-primary"
                onClick={() => setActiveCategory(activeCategory === category.id ? null : category.id)}
              >
                <div className="flex items-center space-x-2">
                  <Icon className="w-4 h-4" />
                  <span>{category.name}</span>
                </div>
                <ChevronDown
                  className={cn("w-4 h-4 transition-transform", activeCategory === category.id && "rotate-180")}
                />
              </button>

              {activeCategory === category.id && (
                <div className="mt-2 ml-6 space-y-2">
                  {category.subcategories.map((sub, idx) => (
                    <div key={idx}>
                      <h4 className="font-medium text-sm text-muted-foreground mb-1">{sub.name}</h4>
                      <div className="space-y-1">
                        {sub.items.map((item, itemIdx) => (
                          <Link
                            key={itemIdx}
                            href={`/category/${category.id}/${item.toLowerCase().replace(/\s+/g, "-")}`}
                            className="block text-sm hover:text-primary py-1"
                          >
                            {item}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </nav>
    )
  }

  return (
    <nav className="relative">
      <div className="flex items-center space-x-8">
        {categories.map((category, categoryIndex) => {
          const Icon = category.icon
          return (
            <div
              key={category.id}
              className="relative group"
              onMouseEnter={() => setActiveCategory(category.id)}
              onMouseLeave={() => setActiveCategory(null)}
            >
              <button className="flex items-center space-x-1 py-4 text-foreground hover:text-primary transition-colors">
                <Icon className="w-4 h-4" />
                <span>{category.name}</span>
                <ChevronDown className="w-3 h-3" />
              </button>

              {/* Mega Menu Dropdown */}
              <div
                className={cn(
                  "absolute top-full left-0 w-screen max-w-4xl bg-background border border-border rounded-lg shadow-lg z-50 transition-all duration-200",
                  activeCategory === category.id
                    ? "opacity-100 visible translate-y-0"
                    : "opacity-0 invisible -translate-y-2",
                )}
                style={getDropdownStyle(categoryIndex)}
              >
                <div className="p-6">
                  <div className="grid grid-cols-3 gap-8">
                    {category.subcategories.map((subcategory, idx) => (
                      <div key={idx}>
                        <h3 className="font-semibold text-foreground mb-3 pb-2 border-b border-border">
                          {subcategory.name}
                        </h3>
                        <ul className="space-y-2">
                          {subcategory.items.map((item, itemIdx) => (
                            <li key={itemIdx}>
                              <Link
                                href={`/category/${category.id}/${item.toLowerCase().replace(/\s+/g, "-")}`}
                                className="text-sm text-muted-foreground hover:text-primary transition-colors block py-1"
                              >
                                {item}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {/* Featured Section */}
                  <div className="mt-6 pt-6 border-t border-border">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-foreground">Sản phẩm nổi bật</h4>
                        <p className="text-sm text-muted-foreground">Khám phá những sản phẩm hot nhất</p>
                      </div>
                      <Link
                        href={`/category/${category.id}`}
                        className="text-sm text-primary hover:underline font-medium"
                      >
                        Xem tất cả →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </nav>
  )
}
