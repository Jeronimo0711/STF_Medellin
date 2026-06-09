'use client'


import { ProductsGrid } from '@/components/products-grid'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import {
  ShoppingBag,
  Heart,
  Share2,
  Star,
  ChevronDown,
  ArrowLeft,
  Truck,
  RotateCcw,
  Shield,
} from 'lucide-react'

// ─── Interfaces de TypeScript ──────────────────────────────────────────────────

export interface SupabaseProduct {
  id: string | number
  name?: string
  nombre?: string
  imagenes_array: string[]
  brand?: string
  marca?: string
  price?: number
  precio?: number
  original_price?: number
  originalPrice?: number
  precio_base?: number    // <--- AGRÉGALA AQUÍ
  basePrice?: number
  sku?: string
  colorHint?: string
  images?: string[] | { src: string; alt: string }[] | string
  image_url?: string
  imageUrl?: string
  imagen?: string        // <--- AÑADE ESTA LÍNEA
  sizes?: string[]
  tallas?: string[]
  description?: string
  descripcion?: string
  shipping?: string
  care?: string
  rating?: number
  reviews?: number
  variantes?: any[]      // <--- AÑADE ESTA LÍNEA (Resuelve el error principal)
}

interface ProductDetailProps {
  product: SupabaseProduct
  allProducts?: any[] // <--- Agrega esto para poder filtrar
}

// ─── Data Estática (Fallbacks y Relacionados) ──────────────────────────────────

const FALLBACK_STATIC = {
  images: [
    { src: '/products/detail-hoodie-front.png', alt: 'Vista frontal' },
    { src: '/products/detail-hoodie-back.png',  alt: 'Vista trasera' },
  ],
  shipping: `Despachos desde Medellín a toda Colombia en 2-5 días hábiles con Servientrega y Coordinadora. Envío gratis en compras mayores a $250.000 COP.`,
  care: `• Lavar a máquina máx. 30°C, vuelta al revés\n• No usar secadora — secar al aire extendido`,
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

const fmt = (n: number) =>
  '$' + n.toLocaleString('es-CO', { minimumFractionDigits: 0 })

// ─── Sub-components ───────────────────────────────────────────────────────────

function StarRow({ rating, reviews }: { rating: number; reviews: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-0.5" aria-label={`${rating} de 5 estrellas`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={13}
            fill={i < Math.floor(rating) ? '#D4AF37' : 'transparent'}
            stroke={i < Math.floor(rating) ? '#D4AF37' : 'rgba(255,255,255,0.2)'}
          />
        ))}
      </div>
      <span className="text-white/35 text-xs" style={{ fontFamily: 'var(--font-inter)' }}>
        {rating} ({reviews} reseñas)
      </span>
    </div>
  )
}

function Accordion({
  title,
  children,
  defaultOpen = false,
}: {
  title: string
  children: React.ReactNode
  defaultOpen?: boolean
}) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-b border-white/8">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-4 text-left group"
        aria-expanded={open}
      >
        <span
          className="text-[11px] uppercase tracking-[0.2em] font-bold transition-colors duration-200 group-hover:text-[#D4AF37]"
          style={{
            fontFamily: 'var(--font-barlow)',
            fontWeight: 700,
            color: open ? '#D4AF37' : 'rgba(255,255,255,0.7)',
          }}
        >
          {title}
        </span>
        <ChevronDown
          size={15}
          className="transition-transform duration-300 flex-shrink-0 ml-4"
          style={{
            color: open ? '#D4AF37' : 'rgba(255,255,255,0.3)',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
          aria-hidden="true"
        />
      </button>
      <div
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{ maxHeight: open ? '600px' : '0px' }}
      >
        <div className="pb-5 pr-4">{children}</div>
      </div>
    </div>
  )
}


// ─── Main component ────────────────────────────────────────────────────────────

export function ProductDetail({ product, allProducts }: ProductDetailProps) {
  const [activeImg, setActiveImg] = useState(0)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [qty, setQty] = useState(1)
  const [wished, setWished] = useState(false)
  const [added, setAdded] = useState(false)

  // Protección por si el objeto viene vacío
  if (!product) return null

  // ── Normalización de Datos de Supabase ──
  const name = product.name || product.nombre || 'Producto sin nombre'
  const brand = product.brand || product.marca || 'Y/OUT'
  // Añadimos product.precio_base para que lea correctamente tu columna de la BD
  const price = product.price || product.precio || product.precio_base || product.basePrice || 0
  const originalPrice = product.original_price || product.originalPrice || price
  const sku = product.sku || `YOUT-SKU-${product.id}`
  const colorHint = product.colorHint || 'General'
  const description = product.description || product.descripcion || 'Sin descripción disponible.'
  const shipping = product.shipping || FALLBACK_STATIC.shipping
  const care = product.care || FALLBACK_STATIC.care
  const rating = product.rating || 4.8
  const reviews = product.reviews || 74

  // 1. Extraemos las tallas únicas de la tabla de variantes adjunta
  const tallasDesdeVariantes = product.variantes && Array.isArray(product.variantes)
    ? Array.from(new Set(product.variantes.map((v: any) => v.talla || v.size || v.tallas).filter(Boolean)))
    : []

  // 2. Definimos las tallas definitivas (si hay variantes reales las usa; si no, recurre al producto o al fallback)
  const sizes = tallasDesdeVariantes.length > 0
    ? tallasDesdeVariantes
    : (product.sizes || product.tallas || ['XS', 'S', 'M', 'L', 'XL', 'XXL'])

  // 3. Procesamiento de imágenes (Priorizando tu array de Supabase)
  let images = FALLBACK_STATIC.images;

  // Prioridad: Usar el array que viene de Supabase 'imagenes_array'
  if (product.imagenes_array && Array.isArray(product.imagenes_array) && product.imagenes_array.length > 0) {
    images = product.imagenes_array.map((url: string, idx: number) => ({
      src: url,
      alt: `${name} vista ${idx + 1}`
    }));
  } 
  // Fallback: Si no hay array, intenta con 'images' o 'image_url' (para mantener compatibilidad)
  else if (product.images && Array.isArray(product.images) && product.images.length > 0) {
    images = product.images.map((img: any, idx: number) => 
      typeof img === 'string' ? { src: img, alt: `${name} vista ${idx + 1}` } : img
    );
  } else {
    const urlUnicaImagen = product.image_url || product.imageUrl || product.imagen;
    if (urlUnicaImagen) {
      images = [{ src: urlUnicaImagen, alt: name }];
    }
  }

  const handleAddToCart = () => {
    if (!selectedSize) return
    setAdded(true)
    setTimeout(() => setAdded(false), 2200)
  }

  const discount = originalPrice > price ? Math.round((1 - price / originalPrice) * 100) : 0

  return (
    <main className="bg-[#1A1A1A] min-h-screen pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 mb-8" aria-label="Breadcrumb">
          <a
            href="#"
            className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-white/30 hover:text-[#D4AF37] transition-colors duration-200"
            style={{ fontFamily: 'var(--font-barlow)', fontWeight: 600 }}
          >
            <ArrowLeft size={12} aria-hidden="true" />
            Catálogo
          </a>
          <span className="text-white/15 text-xs">/</span>
          <span className="text-[10px] uppercase tracking-widest text-white/30" style={{ fontFamily: 'var(--font-barlow)' }}>
            Productos
          </span>
          <span className="text-white/15 text-xs">/</span>
          <span
            className="text-[10px] uppercase tracking-widest"
            style={{ fontFamily: 'var(--font-barlow)', color: '#D4AF37', fontWeight: 600 }}
          >
            {name}
          </span>
        </nav>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16">

          {/* LEFT: Image Gallery */}
          <section aria-label="Galería de imágenes del producto">
            <div
              className="relative w-full bg-[#222] overflow-hidden mb-3"
              style={{ aspectRatio: '1 / 1' }}
            >
              <Image
                src={images[activeImg]?.src || images[0].src}
                alt={images[activeImg]?.alt || name}
                fill
                className="object-cover transition-opacity duration-300"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              {discount > 0 && (
                <span
                  className="absolute top-4 left-4 px-3 py-1 text-[10px] font-bold uppercase tracking-widest"
                  style={{ background: '#D4AF37', color: '#1A1A1A', fontFamily: 'var(--font-barlow)', fontWeight: 800 }}
                >
                  -{discount}%
                </span>
              )}
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-2" role="group" aria-label="Miniaturas de producto">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImg(idx)}
                    className="relative aspect-square overflow-hidden transition-all duration-200"
                    style={{
                      border: activeImg === idx
                        ? '2px solid #D4AF37'
                        : '2px solid rgba(255,255,255,0.08)',
                      boxShadow: activeImg === idx ? '0 0 12px rgba(212,175,55,0.35)' : 'none',
                      background: '#222',
                    }}
                    aria-label={img.alt}
                    aria-pressed={activeImg === idx}
                  >
                    <Image
                      src={img.src}
                      alt=""
                      fill
                      className="object-cover transition-opacity duration-200"
                      style={{ opacity: activeImg === idx ? 1 : 0.5 }}
                      sizes="120px"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            )}
          </section>

          {/* RIGHT: Product Info */}
          <section aria-label="Información del producto" className="flex flex-col">

            <div className="flex items-start justify-between mb-3">
              <span
                className="text-[10px] uppercase tracking-[0.35em] font-bold"
                style={{ color: '#D4AF37', fontFamily: 'var(--font-barlow)', fontWeight: 700 }}
              >
                {brand}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setWished(!wished)}
                  aria-label={wished ? 'Quitar de favoritos' : 'Agregar a favoritos'}
                  className="p-2 transition-colors duration-200 hover:text-[#D4AF37]"
                  style={{ color: wished ? '#D4AF37' : 'rgba(255,255,255,0.3)' }}
                >
                  <Heart size={18} fill={wished ? '#D4AF37' : 'none'} aria-hidden="true" />
                </button>
                <button
                  aria-label="Compartir producto"
                  className="p-2 text-white/30 hover:text-[#D4AF37] transition-colors duration-200"
                >
                  <Share2 size={18} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Title */}
            <h1
              className="text-balance uppercase mb-3 leading-none"
              style={{
                fontFamily: 'var(--font-barlow)',
                fontWeight: 900,
                fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                color: '#FFFFFF',
                letterSpacing: '-0.01em',
              }}
            >
              {name}
            </h1>

            {/* Rating */}
            <StarRow rating={rating} reviews={reviews} />

            {/* SKU */}
            <p className="text-white/20 text-[10px] uppercase tracking-widest mt-1 mb-5" style={{ fontFamily: 'var(--font-inter)' }}>
              SKU: {sku}
            </p>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-7">
              <span
                className="leading-none"
                style={{
                  fontFamily: 'var(--font-barlow)',
                  fontWeight: 900,
                  fontSize: 'clamp(1.7rem, 3.5vw, 2.4rem)',
                  color: '#D4AF37',
                  textShadow: '0 0 20px rgba(212,175,55,0.3)',
                }}
              >
                {fmt(price)}
              </span>
              {originalPrice > price && (
                <>
                  <span
                    className="text-white/25 line-through"
                    style={{ fontFamily: 'var(--font-inter)', fontSize: '1rem' }}
                  >
                    {fmt(originalPrice)}
                  </span>
                  <span
                    className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider"
                    style={{ background: 'rgba(212,175,55,0.12)', color: '#D4AF37', border: '1px solid rgba(212,175,55,0.25)', fontFamily: 'var(--font-barlow)' }}
                  >
                    -{discount}%
                  </span>
                </>
              )}
            </div>

            <div className="border-t border-white/6 mb-6" />

            {/* Size selector */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <p
                  className="text-[10px] uppercase tracking-[0.2em] font-bold"
                  style={{ fontFamily: 'var(--font-barlow)', fontWeight: 700, color: 'rgba(255,255,255,0.6)' }}
                >
                  Talla
                  {selectedSize && (
                    <span style={{ color: '#D4AF37', marginLeft: '8px' }}>— {selectedSize}</span>
                  )}
                </p>
                <a
                  href="#"
                  className="text-[10px] uppercase tracking-widest underline underline-offset-2 transition-colors duration-200 hover:text-[#D4AF37]"
                  style={{ fontFamily: 'var(--font-inter)', color: 'rgba(255,255,255,0.25)' }}
                >
                  Guía de tallas
                </a>
              </div>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Seleccionar talla">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className="w-12 h-12 flex items-center justify-center text-[12px] font-bold uppercase transition-all duration-200"
                    style={{
                      fontFamily: 'var(--font-barlow)',
                      fontWeight: 700,
                      border: selectedSize === size
                        ? '2px solid #D4AF37'
                        : '2px solid rgba(255,255,255,0.1)',
                      color: selectedSize === size ? '#D4AF37' : 'rgba(255,255,255,0.45)',
                      background: selectedSize === size ? 'rgba(212,175,55,0.1)' : 'transparent',
                      boxShadow: selectedSize === size ? '0 0 14px rgba(212,175,55,0.3)' : 'none',
                    }}
                    aria-pressed={selectedSize === size}
                    aria-label={`Talla ${size}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {!selectedSize && (
                <p className="text-[10px] mt-2" style={{ color: 'rgba(212,175,55,0.5)', fontFamily: 'var(--font-inter)' }}>
                  Selecciona una talla para continuar
                </p>
              )}
            </div>

            {/* Quantity + CTA row */}
            <div className="flex items-stretch gap-3 mb-5">
              <div
                className="flex items-center border"
                style={{ borderColor: 'rgba(255,255,255,0.1)' }}
              >
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Reducir cantidad"
                  className="w-11 h-full flex items-center justify-center text-white/40 hover:text-[#D4AF37] text-lg transition-colors duration-200 font-light"
                >
                  −
                </button>
                <span
                  className="w-10 text-center text-sm font-bold text-white"
                  style={{ fontFamily: 'var(--font-barlow)', fontWeight: 700 }}
                  aria-live="polite"
                  aria-label={`Cantidad: ${qty}`}
                >
                  {qty}
                </span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Aumentar cantidad"
                  className="w-11 h-full flex items-center justify-center text-white/40 hover:text-[#D4AF37] text-lg transition-colors duration-200 font-light"
                >
                  +
                </button>
              </div>

              {/* Add to cart */}
              <button
                onClick={handleAddToCart}
                disabled={!selectedSize}
                className="flex-1 flex items-center justify-center gap-3 py-4 text-[11px] uppercase tracking-[0.2em] font-bold transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
                style={{
                  fontFamily: 'var(--font-barlow)',
                  fontWeight: 800,
                  background: added
                    ? 'rgba(212,175,55,0.15)'
                    : selectedSize
                    ? 'linear-gradient(135deg, #D4AF37 0%, #AA7C11 100%)'
                    : 'rgba(255,255,255,0.06)',
                  color: added ? '#D4AF37' : selectedSize ? '#1A1A1A' : 'rgba(255,255,255,0.25)',
                  border: added ? '2px solid #D4AF37' : '2px solid transparent',
                  boxShadow: added
                    ? '0 0 20px rgba(212,175,55,0.4), 0 0 40px rgba(212,175,55,0.15)'
                    : selectedSize
                    ? '0 0 24px rgba(212,175,55,0.45), 0 0 50px rgba(212,175,55,0.18)'
                    : 'none',
                }}
                aria-label="Agregar al carrito"
              >
                <ShoppingBag size={17} aria-hidden="true" />
                {added ? '¡Agregado al Carrito!' : 'Agregar al Carrito'}
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 mb-7">
              {[
                { Icon: Truck,     label: 'Envío gratis', sub: '+$250.000' },
                { Icon: RotateCcw, label: 'Devoluciones', sub: '30 días' },
                { Icon: Shield,    label: 'Pago seguro',  sub: '100% seguro' },
              ].map(({ Icon, label, sub }) => (
                <div
                  key={label}
                  className="flex flex-col items-center text-center p-3 gap-1.5"
                  style={{ border: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.02)' }}
                >
                  <Icon size={16} style={{ color: '#D4AF37' }} aria-hidden="true" />
                  <span className="text-white text-[10px] font-semibold" style={{ fontFamily: 'var(--font-barlow)', fontWeight: 700 }}>
                    {label}
                  </span>
                  <span className="text-white/30 text-[9px]" style={{ fontFamily: 'var(--font-inter)' }}>
                    {sub}
                  </span>
                </div>
              ))}
            </div>

            {/* Accordions */}
            <div className="border-t border-white/8">
              <Accordion title="Descripción del producto" defaultOpen>
                <p
                  className="text-white/50 text-sm leading-relaxed whitespace-pre-line"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  {description}
                </p>
              </Accordion>
              <Accordion title="Detalles de envío">
                <p
                  className="text-white/50 text-sm leading-relaxed whitespace-pre-line"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  {shipping}
                </p>
              </Accordion>
              <Accordion title="Cuidados de la prenda">
                <p
                  className="text-white/50 text-sm leading-relaxed whitespace-pre-line"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  {care}
                </p>
              </Accordion>
            </div>

          </section>
        </div>

        {/* Related Products */}
        <section className="mt-20 pt-12 border-t border-white/6" aria-label="Productos relacionados">
          <div
            className="flex gap-4 overflow-x-auto pb-4 lg:grid lg:grid-cols-4 lg:overflow-visible"
            style={{ scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch' }}
            role="list"
            aria-label="Carrusel de productos relacionados"
          >
            {/* Sección de Catálogo */}
            <section className="">
            </section>
          </div>
          {/* Aquí muestras todos los productos sin filtros */}
              <ProductsGrid products={allProducts || []} />
        </section>
      </div>
    </main>
  )
}