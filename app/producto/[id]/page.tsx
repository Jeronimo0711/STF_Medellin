import { Navbar } from '@/components/navbar'
import { ProductDetail } from '@/components/product-detail'
import { Footer } from '@/components/footer'
import { supabase } from '@/lib/supabase' // Asegúrate de que esta ruta a tu cliente de supabase sea la correcta

// 1. Actualizamos la interfaz para indicar que params ahora es una Promesa
interface ProductPageProps {
  params: Promise<{
    id: string
  }>
}



// Transformamos la función en async para poder usar await con Supabase
export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params

  // Buscamos el producto en la tabla 'productos' usando el ID de la URL
  const { data: product, error } = await supabase
    .from('productos') // Tu tabla en español
    .select('*, variantes(*)') // 👈 Esto hace un "join" automático y trae la lista de variantes
    .eq('id', id)
    .single() // Traemos solo un objeto, no un array

    if (error) {
    console.error("DETALLE DEL ERROR DE SUPABASE:", error);
    }
  // Si hubo un error o el producto no existe, mostramos el mensaje de error estructurado
  if (error || !product) {
    return (
      <div className="min-h-screen bg-[#1A1A1A] flex flex-col justify-between">
        <Navbar />
        <div className="flex-1 flex items-center justify-center text-white text-xl">
          <p>El producto no existe o hubo un error al cargarlo.</p>
        </div>
        <Footer />
      </div>
    )
  }

  // Si todo está bien, le pasamos el objeto 'product' al componente
  return (
    <div className="min-h-screen bg-[#1A1A1A]">
      <Navbar />
      <ProductDetail product={product} />
      <Footer />
    </div>
  )
}