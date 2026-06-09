'use client'

import Image from 'next/image'
import { ShoppingBag, Star } from 'lucide-react'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation' // <--- IMPORTANTE: Importa esto
import { supabase } from '@/lib/supabase'

// Mantengo tus colores originales para la interfaz
const badgeColors: Record<string, { bg: string; color: string }> = {
  Nuevo: { bg: 'rgba(212,175,55,0.15)', color: '#D4AF37' },
  Exclusivo: { bg: 'rgba(255,255,255,0.1)', color: '#FFFFFF' },
  Oferta: { bg: 'rgba(212,175,55,0.2)', color: '#AA7C11' },
  Limited: { bg: '#D4AF37', color: '#1A1A1A' },
}

const colorDots: Record<string, string> = {
  'Blanco / Rojo': 'linear-gradient(135deg, #fff 50%, #e02020 50%)',
  'Negro': '#1A1A1A',
  'Verde Oliva': '#6B7A3A',
  'Gris Jaspeado': '#9CA3AF',
}

function ProductCard({ product }: { product: any }) {
  const [added, setAdded] = useState(false)
  const router = useRouter() // <--- Inicializa el router
  
  // Como no tenemos columna 'badge' en la DB por ahora, le ponemos 'Nuevo' por defecto
  const badge = badgeColors['Nuevo']

  // Modificamos handleAdd para recibir el evento y detener la propagación
  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation() // <--- ESTO EVITA QUE SE ABRA LA CARTA AL DAR CLIC EN AGREGAR
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }
  return (
    <article 
    onClick={() => router.push(`/producto/${product.id}`)}
    className="card-hover group rounded-none bg-[#1E1E1E] overflow-hidden flex flex-col">
      {/* Contenedor de Imagen */}
      <div className="relative overflow-hidden bg-[#242424] aspect-square">
        <Image
          src={product.imagenes_array[0] || '/placeholder.png'} 
          alt={product.nombre}
          fill
          className="object-cover product-img"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        {/* Badge */}
        <div
          className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest z-10"
          style={{ background: badge.bg, color: badge.color, backdropFilter: 'blur(4px)' }}
        >
          Nuevo
        </div>
      </div>

      {/* Cuerpo de la Tarjeta */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        {/* Marca */}
        <p
          className="text-[10px] font-bold uppercase tracking-[0.2em]"
          style={{ color: '#D4AF37', fontFamily: 'var(--font-barlow)', fontWeight: 700 }}
        >
          {product.marca || 'Sin Marca'}
        </p>

        {/* Nombre */}
        <h3
          className="text-white font-semibold leading-tight"
          style={{ fontSize: '15px', fontFamily: 'var(--font-barlow)', fontWeight: 600, letterSpacing: '0.03em' }}
        >
          {product.nombre}
        </h3>

        {/* Color */}
        <div className="flex items-center gap-2">
          <span
            className="w-3.5 h-3.5 rounded-full border border-white/20 flex-shrink-0"
            // Tomamos el primer color de la lista (ej: "Negro") para el punto, si no existe usamos un color por defecto
            style={{ background: colorDots[product.colorHint?.split(',')[0].trim()] ?? '#1A1A1A' }}
            aria-hidden="true"
          />
          <span className="text-white/35 text-[10px] uppercase tracking-widest">
            {/* Mostramos la lista completa de colores calculada desde variantes */}
            {product.colorHint || 'Color único'}
          </span>
        </div>

        {/* Estrellas */}
        <div className="flex items-center gap-1.5">
          <Star size={11} style={{ color: '#D4AF37', fill: '#D4AF37' }} aria-hidden="true" />
          <span className="text-white/80 text-xs font-medium">{product.estrellas || '0.0'}</span>
        </div>

        {/* Precio */}
        <div className="flex items-center gap-2 mt-auto">
          <span
            className="font-bold"
            style={{ color: '#D4AF37', fontFamily: 'var(--font-barlow)', fontWeight: 700, fontSize: '17px' }}
          >
            ${product.precio_base}
          </span>
        </div>

        {/* Botón Agregar */}
        <button
          onClick={handleAdd}
          className="group/btn flex items-center justify-center gap-2 w-full py-3 border border-[#D4AF37]/30 hover:border-[#D4AF37] text-white/70 hover:text-[#D4AF37] transition-all duration-300 text-xs font-semibold uppercase tracking-widest hover:bg-[#D4AF37]/5"
          style={{ letterSpacing: '0.1em', fontFamily: 'var(--font-barlow)', fontWeight: 600 }}
          aria-label={`Agregar ${product.nombre} al carrito`}
        >
          <ShoppingBag
            size={13}
            className={`transition-all duration-300 ${added ? 'scale-125' : 'group-hover/btn:scale-110'}`}
            style={{ color: added ? '#D4AF37' : undefined }}
            aria-hidden="true"
          />
          {added ? 'Agregado ✓' : 'Agregar'}
        </button>
      </div>
    </article>
  )
}

interface ProductsGridProps {
  products: any[]; // O 'SupabaseProduct[]' si tienes ese tipo definido
}

// OJO: Se usa 'export default' para evitar el error de importación en page.tsx
export function ProductsGrid({ products }: { products: any[] }) {
  const [productos, setProductos] = useState<any[]>([])
  useEffect(() => {
    async function fetchProducts() {
      const { data, error } = await supabase.from('productos').select('*').limit(4)
      if (error) {
        console.error("Error cargando productos:", error)
      } else {
        setProductos(data || [])
      }
    }
    fetchProducts()
  }, [])

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" aria-label="Productos destacados">
      {/* Cabecera original restaurada */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
        <div>
          <p
            className="text-xs uppercase tracking-[0.25em] mb-3"
            style={{ color: '#D4AF37', fontFamily: 'var(--font-barlow)', fontWeight: 700 }}
          >
            — Catalogo
          </p>
          <h2
            className="text-balance uppercase leading-none"
            style={{
              fontFamily: 'var(--font-barlow)',
              fontWeight: 900,
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              color: '#FFFFFF',
              letterSpacing: '-0.01em',
            }}
          >
            Lo ultimo <span style={{ color: '#D4AF37' }}>agregado</span>
          </h2>
        </div>
        <a
          href="/catalogo"
          className="text-xs uppercase tracking-widest text-white/40 hover:text-[#D4AF37] transition-colors duration-300 flex items-center gap-2 whitespace-nowrap"
          style={{ fontFamily: 'var(--font-barlow)', fontWeight: 600, letterSpacing: '0.12em' }}
        >
          Ver todos →
        </a>
      </div>

      {/* Grid de productos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
        {productos.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}