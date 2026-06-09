import { Navbar } from '@/components/navbar'
import { HeroSection } from '@/components/hero-section'
import { BrandsMarquee } from '@/components/brands-marquee'
import { ProductsGrid } from '@/components/products-grid'
import { PromoSection } from '@/components/promo-section'
import { Footer } from '@/components/footer'
import { supabase } from '@/lib/supabase'; // <--- ESTA ES LA LÍNEA QUE TE FALTA

export default async function HomePage() {
  const { data: products } = await supabase.from('productos').select('*');
  return (
    <main className="min-h-screen bg-[#1A1A1A]">
      <Navbar />
      <HeroSection />
      <BrandsMarquee />
      <ProductsGrid products={products || []} />
      <PromoSection />
      <Footer />
    </main>
  )
}
