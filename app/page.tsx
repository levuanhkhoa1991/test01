import { Header } from "@/components/header"
import { HeroSwiper } from "@/components/hero-swiper"
import { ProductSwiper } from "@/components/product-swiper"
import { Footer } from "@/components/footer"
import { BackToTop } from "@/components/back-to-top"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSwiper />

        <section className="container mx-auto px-4 py-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Bài viết mới nhất</h2>
            <p className="text-muted-foreground">Khám phá những bài viết thú vị và hữu ích</p>
          </div>
          <div className="text-center">
            <Link href="/posts">
              <Button size="lg">Xem tất cả bài viết</Button>
            </Link>
          </div>
        </section>

        <ProductSwiper title="Sản phẩm nổi bật" />

        <ProductSwiper title="Điện tử" category="electronics" />

        <ProductSwiper title="Thời trang nam" category="men's clothing" />

        <ProductSwiper title="Trang sức" category="jewelery" />

        <div className="container mx-auto px-4 py-12">
          <section className="bg-gradient-to-r from-primary to-accent rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Đăng ký nhận thông tin khuyến mãi</h2>
            <p className="text-lg mb-8 opacity-90">Nhận ngay mã giảm giá 10% cho đơn hàng đầu tiên</p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Nhập email của bạn"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500"
              />
              <button className="px-6 py-3 bg-white text-primary font-semibold rounded-lg hover:bg-gray-100 transition-colors">
                Đăng ký
              </button>
            </div>
          </section>
        </div>
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
