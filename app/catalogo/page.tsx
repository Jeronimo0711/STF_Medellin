import { Navbar } from '@/components/navbar'
import  CatalogPage  from '@/components/catalog-page'
import { Footer } from '@/components/footer'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#1A1A1A]">
      <Navbar />
      <CatalogPage />
      <Footer />
    </div>
  )
}
