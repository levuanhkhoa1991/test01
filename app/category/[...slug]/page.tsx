import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BackToTop } from "@/components/back-to-top"
import { ProductGrid } from "@/components/product-grid"

interface CategoryPageProps {
  params: {
    slug: string[]
  }
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const [categoryId, subcategory] = params.slug

  // Decode URL-encoded Vietnamese text
  const decodedCategory = decodeURIComponent(categoryId || "")
  const decodedSubcategory = subcategory ? decodeURIComponent(subcategory).replace(/-/g, " ") : ""

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <nav className="text-sm text-muted-foreground mb-4">
            <span>Trang chủ</span>
            <span className="mx-2">/</span>
            <span className="capitalize">{decodedCategory}</span>
            {decodedSubcategory && (
              <>
                <span className="mx-2">/</span>
                <span className="capitalize">{decodedSubcategory}</span>
              </>
            )}
          </nav>

          <h1 className="text-3xl font-bold capitalize">{decodedSubcategory || decodedCategory}</h1>
          <p className="text-muted-foreground mt-2">
            Khám phá bộ sưu tập {decodedSubcategory || decodedCategory} chất lượng cao
          </p>
        </div>

        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <aside className="w-64 hidden lg:block">
            <div className="bg-card rounded-lg p-6">
              <h3 className="font-semibold mb-4">Bộ lọc</h3>

              <div className="space-y-6">
                <div>
                  <h4 className="font-medium mb-2">Giá</h4>
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">Dưới 500.000đ</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">500.000đ - 1.000.000đ</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">1.000.000đ - 5.000.000đ</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">Trên 5.000.000đ</span>
                    </label>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Thương hiệu</h4>
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">Apple</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">Samsung</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">Xiaomi</span>
                    </label>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Đánh giá</h4>
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">5 sao</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">4 sao trở lên</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">3 sao trở lên</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Products */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-muted-foreground">Hiển thị 1-20 trong 156 sản phẩm</p>

              <select className="border border-border rounded-md px-3 py-2 text-sm">
                <option>Sắp xếp theo</option>
                <option>Giá: Thấp đến cao</option>
                <option>Giá: Cao đến thấp</option>
                <option>Mới nhất</option>
                <option>Bán chạy nhất</option>
                <option>Đánh giá cao nhất</option>
              </select>
            </div>

            <ProductGrid />
          </div>
        </div>
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
