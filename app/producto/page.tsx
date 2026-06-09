import { Navbar } from '@/components/navbar'
import { ProductDetail } from '@/components/product-detail'
import { Footer } from '@/components/footer'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#1A1A1A]">
      <Navbar />
      <ProductDetail />
      <Footer />
    </div>
  )
}
